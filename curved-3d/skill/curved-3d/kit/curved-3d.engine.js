/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const zh=({start:n,by:e},t)=>Math.min(e,Math.max(0,t-n)),Hh=({element:n,from:e},t)=>Math.max(0,n.getBoundingClientRect().top+t-e),rf=(n,e)=>n.reduce((t,{to:i,by:r})=>t-Math.min(r,Math.max(0,e-i)),e),os=(n,e)=>n.reduce((t,i)=>t-zh(i,e),e),Vh=(n,e)=>n.reduce((t,{start:i,by:r})=>t>i?t+r:t,e),Gh=(n,e)=>n.find(({start:t,by:i})=>e>=t&&e<=t+i)??null;function sf(n,e,t){for(const i of n){if(e<i.from)break;if(e<=i.to)return e+zh(i,t)-t;e+=i.by}return e-t}const Wh=new WeakMap,Xh=n=>{const{width:e,height:t}=n.getBoundingClientRect();return n.matches("script,style,template,noscript")?!1:n.matches("img,video,canvas,svg,iframe")||[...n.childNodes].some(i=>i.nodeType===3&&i.data.trim())?e>4&&t>4:[...n.children].some(Xh)};function Ha(n,e,t){const i=n.parentElement,r=`${Math.round(i.getBoundingClientRect().height)} ${n.offsetHeight} ${t}`,s=Wh.get(n),a=i.getBoundingClientRect().top+e;if(s?.size===r)return s.hold&&{...s.hold,...af(s.hold,a)};const{getComputedStyle:o}=i.ownerDocument.defaultView,l=o(n),h=parseFloat(l.top);let c=null;if(Number.isFinite(h)&&Math.abs(h)<t*.3){const u=n.getAttribute("style");n.style.setProperty("position","relative","important"),n.style.setProperty("inset","auto","important");const d=n.getBoundingClientRect();u===null?n.removeAttribute("style"):n.setAttribute("style",u);const p=o(i),f=i.getBoundingClientRect().bottom-parseFloat(p.paddingBottom)-parseFloat(p.borderBottomWidth)-Math.max(0,parseFloat(l.marginBottom)),v=Math.round(f-d.bottom);v>t*.5&&![...i.children].some(m=>m!==n&&m.getBoundingClientRect().bottom>d.bottom+4&&Xh(m))&&(c={element:n,start:d.top+e-h,by:v,from:d.top+e,to:d.bottom+e})}return Wh.set(n,{size:r,hold:c}),c&&qh.set(n,a),c}const qh=new WeakMap,af=({element:n,start:e,from:t,to:i},r)=>{const s=r-(qh.get(n)??r);return{start:e+s,from:t+s,to:i+s}},On=new WeakMap,pn=new WeakSet,Va=new WeakMap,of=9e3,lf=n=>performance.now()-(Va.get(n)??-1e6)<of,hf=n=>[n,...n.children].some(e=>pn.has(e)),cf=n=>{const e=Ga.get(n);return On.get(n)??(e&&wr(n)?e:n)},uf=420,df=6e3,pf=[90,700,1600,3200];let Li=null;function jh(n,e){if(e.every((i,r)=>r%4!==3||i===0))return!0;if(n.tagName!=="CANVAS"||!e.every((i,r)=>i===(r%4===3?255:0)))return!1;const t=n;try{return t.getContext("2d")?!1:!(t.getContext("webgl2")??t.getContext("webgl"))?.getContextAttributes()?.preserveDrawingBuffer}catch{return!1}}function wr(n){Li??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Li.clearRect(0,0,24,24);try{return Li.drawImage(n,0,0,24,24),jh(n,Li.getImageData(0,0,24,24).data)}catch{return!1}}const Ga=new WeakMap;function ff(n,e){const t=n.width*n.height;if(!t||On.has(n)||pn.has(n))return n;const i=Ga.get(n);if(!e)return i&&wr(n)?i:n;if(t>4e6||wr(n))return n;const r=i&&i.width===n.width&&i.height===n.height?i:Object.assign(document.createElement("canvas"),{width:n.width,height:n.height}),s=r.getContext("2d");return s.clearRect(0,0,r.width,r.height),s.drawImage(n,0,0),Ga.set(n,r),n}const $h=new WeakMap;function mf(n,e){if(!n.width||!n.height||!n.isConnected)return!1;Li??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Li.clearRect(0,0,24,24);let t;try{Li.drawImage(n,0,0,24,24),{data:t}=Li.getImageData(0,0,24,24)}catch{return Li=null,!1}if(jh(n,t))return!1;const i=String.fromCharCode(...t);return $h.get(n)===i&&!e?!1:($h.set(n,i),Yh(n),!0)}function gf(n){return!n.width||!n.height||!n.isConnected?!1:(Yh(n),!0)}function Yh(n){const e=On.get(n)??(pn.has(n)||Va.has(n)?document.createElement("canvas"):null);if(e){(e.width!==n.width||e.height!==n.height)&&([e.width,e.height]=[n.width,n.height]);const t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),t.drawImage(n,0,0),On.set(n,e)}}function vf(n,e){return Promise.all([...new Set(n)].map(t=>{if(t?.tagName!=="CANVAS"||On.has(t)||pn.has(t)||lf(t))return;pn.add(t);const i=t;return!i.width||!i.height||!wr(i)?void pn.delete(t):new Promise(r=>{const s=i.ownerDocument.defaultView;let a=!1;const o=[i,i.parentElement].filter(m=>m!==null),l=o.map(m=>m.getAttribute("style")),h=()=>o.forEach((m,g)=>l[g]===null?m.removeAttribute("style"):m.setAttribute("style",l[g])),c=()=>{a||(a=!0,pn.delete(i),p.disconnect(),h(),r())};let u=!0;const d=()=>{if(a||wr(i))return;const m=document.createElement("canvas");[m.width,m.height]=[i.width,i.height],m.getContext("2d").drawImage(i,0,0),On.set(i,m),u||e(i),c()},p=new s.ResizeObserver(()=>{d(),s.requestAnimationFrame(d)});o.forEach(m=>p.observe(m));const f=()=>{a||s.requestAnimationFrame(()=>{d(),setTimeout(f)})};f();const v=()=>{if(!a){s.dispatchEvent(new s.Event("resize"));for(const m of o)m!==i&&(m.style.width=`${m.getBoundingClientRect().width-1}px`);setTimeout(()=>!a&&h(),90)}};for(const m of pf)setTimeout(v,m);setTimeout(()=>{u=!1,r()},uf),setTimeout(()=>{a||Va.set(i,performance.now()),c()},df)})}))}const Kh=12,xf=900,yf=300,Zh=4,Wa=8,_f=24e6,Xa=()=>window.ImageDecoder;class wf{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>_f)throw new Error;const r=this.decoder=new(Xa())({data:i,type:"image/gif"});if(await Promise.all([r.tracks.ready,r.completed]),this.count=r.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:r}=this;r.width!==i.displayWidth&&([r.width,r.height]=[i.displayWidth,i.displayHeight]);const s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.drawImage(i,0,0);const a=(i.duration??0)/1e3;this.due=performance.now()+(a>10?a:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}const Jh=n=>[n.offsetWidth,n.offsetHeight,n.parentElement?.offsetWidth??0,n.parentElement?.offsetHeight??0];function Mf(n){const e=n.size,t=n.live;if(!e?.[0]||!e[1]||!t?.offsetWidth||n.turn)return n;const i=Jh(t);return i[0]===e[0]&&i[1]===e[1]||i[2]!==e[2]||i[3]!==e[3]?n:{...n,w:n.w*i[0]/e[0],h:n.h*i[1]/e[1]}}class bf{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.group||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||ln(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!Xa()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),r=[];for(const s of e.filter(a=>a.next<=t).sort((a,o)=>a.next-o.next)){if(performance.now()-i>Zh)break;const{op:a}=s;if(!a.live){let l=this.reels.get(a.src);l||this.reels.set(a.src,l=new wf(a.src)),l.dead?s.next=1/0:l.turn(t)&&(s.time=t,s.paint({...a,src:"",live:l.canvas}),s.next=t+s.cost*Wa);continue}if(a.live.tagName==="CANVAS"){r.push(s);continue}const o=a.live;W1(o),s.next=t+Math.max(Kh,s.cost*Wa),!(o.readyState<2||s.ready&&o.currentTime===s.time)&&(s.time=o.currentTime,s.paint(a))}this.waiting=r,r.length&&this.copy()}waiting=[];copy(){this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const e=performance.now(),t=this.waiting;this.waiting=[];for(const i of t){const r=performance.now();if(r-e>Zh)break;const s=i.ready&&i.rest===0&&r-(i.looked??0)<xf,a=s?gf(i.op.live):mf(i.op.live,!i.ready);s||(i.looked=r),i.rest=a?0:i.rest+1,i.next=r+(i.rest>6?yf:Math.max(Kh,i.cost*Wa)),a&&i.paint(Mf(i.op))}t.length&&this.copy()})))}}const ls=new WeakMap,Qh=(n,e)=>{const[t,i]=[n.x+n.w/2,n.y+n.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},hs=(n,e)=>Math.abs(n.w-e.w)<8&&Math.abs(n.h-e.h)<8,Sf=(n,e)=>{const[t,i]=[Math.max(n.y,...n.clips.map(a=>a.y)),Math.max(n.x,...n.clips.map(a=>a.x))],[r,s]=[Math.min(n.y+n.h,...n.clips.map(a=>a.y+a.h)),Math.min(n.x+n.w,...n.clips.map(a=>a.x+a.w))];return r-t>e.h*1.6||s-i>e.w*1.6},Ef=(n,e)=>{const t=n.mover?.element??n.element;return!t||e.contains(t)||t.contains(e)},Tf=(n,e)=>Qh(n,e)&&!Sf(n,e)&&!hs(n,e)&&n.clips.every(t=>t.x<n.x+n.w&&t.x+t.w>n.x&&t.y<Math.min(n.y+n.h,e.y+e.h)&&t.y+t.h>Math.max(n.y,e.y));function ec(n,e,t){if(!e&&!t)return n;const i=s=>({...s,x:s.x+e,y:s.y+t}),r={...i(n),clips:n.clips.map(i),masks:n.masks?.map(i)};return r.kind==="text"&&(r.over&&=i(r.over),r.baseline+=t,r.lines=r.lines.map(s=>({...s,y:s.y+t}))),r}function Af(n){const e=n.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=g=>{for(;g;g=g.on)if(g===t)return!0;return!1},r=n.ops.filter(g=>Tf(g,t)&&Ef(g,t.element)),s=n.solids.filter(g=>g!==t&&i(g)),a=n.cuts.filter(g=>i(g.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:r.flatMap(g=>g.mover?.again?g.mover.ops:g.mover?[]:[g]),solids:s,cuts:a,bare:0}),l=ls.get(t.element),h=performance.now(),c=r.reduce((g,M)=>g+(M.mover?M.mover.ops.length:1),0)+s.length+a.length;if(c&&(!l||!hs(l,t)||c>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){ls.set(t.element,o());continue}if(!l||!hs(l,t))continue;const u=t.element.getBoundingClientRect();if(!(u.bottom>0&&u.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(h-(l.bare||=h)>1200){c?ls.set(t.element,o()):ls.delete(t.element);continue}if(c){const[g,M,S]=[new Set(r),new Set(s),new Set(a)];n.ops=n.ops.filter(y=>!g.has(y)),n.solids=n.solids.filter(y=>!M.has(y)),n.cuts=n.cuts.filter(y=>!S.has(y))}const[d,p]=[t.x-l.x,t.y-l.y],f=new Map;for(const g of l.solids)f.set(g,{...g,x:g.x+d,y:g.y+p,cy:g.cy+p,link:t.link});for(const g of f.values())g&&(g.on=f.get(g.on)??t);let v=-1;n.ops.forEach((g,M)=>{Qh(g,t)&&hs(g,t)&&(v=M)});const m=new Map(l.ops.map(g=>[g,ec(g,d,p)]));n.ops.splice(v+1||n.ops.length,0,...m.values()),n.solids.push(...f.values()),n.cuts.push(...l.cuts.map(g=>({...g,op:m.get(g.op)??ec(g.op,d,p),cy:g.cy+p,link:t.link,on:f.get(g.on)??t})))}}const Gt=n=>n?.currentCSSZoom||1;function ge(n,e){const t=n.ownerDocument.defaultView.getComputedStyle(n,e),i=Gt(n);if(i===1||n.ownerSVGElement)return t;const r=s=>s.includes("px")?s.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(a,o)=>`${parseFloat(o)*i}px`):s;return new Proxy(t,{get:(s,a)=>{const o=Reflect.get(s,a,s);return typeof o=="string"?r(o):a==="getPropertyValue"?l=>r(s.getPropertyValue(l)):typeof o=="function"?o.bind(s):o}})}const tc=({ops:n,solids:e})=>n.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(r=>t.x>=r.x-1&&t.y>=r.y-1&&t.x+t.w<=r.x+r.w+1&&t.y+t.h<=r.y+r.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(r=>r.top))}]}),cs=new WeakMap,us=new WeakSet,Rf=n=>cs.get(n),Cf=n=>us.has(n),Lf=(n,{w:e,h:t})=>n.ownerDocument===document&&"showPopover"in n&&!n.hasAttribute("popover")&&e>=160&&t>=90,Pf=n=>1-(1-n)**3,ic=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},nc=n=>1-ic(-.05,.17,n)*(1+(.78-1)*ic(.72,1.05,n)),Df=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${nc(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,If=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${(1-nc(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function rc(n,e,t,[i,r,s,a]){const[o,l,h,c]=[r.x-s.x,a.x-s.x,r.y-s.y,a.y-s.y],[u,d]=[i.x-r.x+s.x-a.x,i.y-r.y+s.y-a.y],p=o*c-l*h||1e-9,f=(u*c-l*d)/p,v=(o*d-u*h)/p,[m,g,M]=[(r.x-i.x+f*r.x)/n,(r.y-i.y+f*r.y)/n,f/n],[S,y,w]=[(a.x-i.x+v*a.x)/t,(a.y-i.y+v*a.y)/t,v/t];return`matrix3d(${[m,g,0,M,S,y,0,w,0,0,1,0,i.x-S*e,i.y-y*e,0,1-w*e].map(E=>E.toFixed(9)).join(",")})`}class Nf{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(us.has(e.target)||cs.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>cs.has(i))}set(e,t,i){const{style:r}=e.frame,s=e.ours.get(t);s?s.mine=i:e.ours.set(t,{value:r.getPropertyValue(t),priority:r.getPropertyPriority(t),mine:i}),r.setProperty(t,i,"important"),e.ours.get(t).mine=r.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[r,s]=[e.offsetWidth,e.offsetHeight],a=document.createElement("div");for(const c of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])a.style.setProperty(c,i.getPropertyValue(c));Object.assign(a.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${r}px`,height:`${s}px`,maxWidth:"100%",pointerEvents:"none"}),a.setAttribute("aria-hidden","true");const o=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(c=>[c,i.getPropertyValue(c)]),l={frame:e,place:a,box:t,w:r,h:s,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};cs.set(a,e),us.add(e);for(const[c,u]of o)u&&this.set(l,c,u);const h={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${r}px`,height:`${s}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[c,u]of Object.entries(h))this.set(l,c,u);e.after(a),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:r,ours:s,watch:a}=e;a.disconnect(),r.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[o,{value:l,priority:h,mine:c}]of s)t.style.getPropertyValue(o)!==c||!t.style.getPropertyPriority(o)||(l?t.style.setProperty(o,l,h):t.style.removeProperty(o));i.remove(),us.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:r,seen:s}]of this.panes)if(!(s<.5||r.length<4)&&r.every((a,o)=>(r[(o+1)%4].x-a.x)*(t-a.y)-(r[(o+1)%4].y-a.y)*(e-a.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const r=this.fit(i,t);i.h*r>t.height-88&&this.set(i,"height",`${(t.height-88)/r}px`)}fit({w:e,h:t},i){const r=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(r,(i.height-150)/t),i.width<768?r:Math.min(r,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:r,view:s},a){const o=performance.now(),l=Math.min(50,o-this.last);if(this.last=o,!a.length&&!this.panes.size)return;const h=new Map(a.map(c=>[c.frame,c]));for(const c of[...this.panes.values()])(!c.frame.isConnected||!c.place.isConnected||!h.has(c.frame))&&(this.front===c&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(c));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[c,{box:u,h:d}]of h){r===1&&!this.panes.has(c)&&c.isConnected&&this.lift(c,u);const p=this.panes.get(c);if(!p)continue;p.box=u;const f=this.front===p,v=Math.max(u.y,i+t.top-60),m=Math.min(u.y+u.h,i+t.bottom+60),g=m-v>8,M=f||g&&r>.98?1:0;if(p.seen=this.reduced?M:M>p.seen?Math.min(1,p.seen+l/260):r<1?Math.max(0,p.seen-l/120):M,this.set(p,"opacity",p.seen.toFixed(3)),this.set(p,"visibility",p.seen>0?"visible":"hidden"),p.veil.style.visibility=p.seen>0&&!f?"visible":"hidden",!g&&!f)continue;const[S,y]=g?[v,m]:[u.y,u.y+u.h],w=(A,P)=>t.project(A-e.width/2,P-i,d);let E=[w(u.x,S),w(u.x+u.w,S),w(u.x+u.w,y),w(u.x,y)];const[_,x]=[(S-u.y)/u.h*p.h,(y-S)/u.h*p.h];if(f){const A=this.fit(p,s),[P,T]=[(s.width-p.w*A)/2,Math.max(72,(s.height-p.h*A)/2+22)],L=[[0,_],[p.w,_],[p.w,_+x],[0,_+x]],D=Pf(this.near);E=E.map((I,O)=>({x:I.x+(P+L[O][0]*A-I.x)*D,y:I.y+(T+L[O][1]*A-I.y)*D}))}p.quad=E,this.set(p,"transform",rc(p.w,_,x,E)),p.veil.style.clipPath=`polygon(${E.map(A=>`${A.x.toFixed(1)}px ${A.y.toFixed(1)}px`).join(",")})`,p.veil.style.opacity=p.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const qa="186",Uf=0,sc=1,Of=2,ds=1,kf=2,Mr=3,fn=0,kt=1,Ft=2,Pi=0,br=1,ac=2,oc=3,lc=4,kn=5,ci=100,Ff=101,Bf=102,zf=103,Hf=104,hc=200,Zt=201,Vf=202,cc=203,uc=204,Jt=205,Gf=206,Wf=207,Xf=208,dc=209,qf=210,jf=211,$f=212,Yf=213,Kf=214,ja=0,$a=1,Ya=2,Sr=3,Ka=4,Za=5,Ja=6,Qa=7,pc=0,Zf=1,Jf=2,wi=0,fc=1,mc=2,gc=3,vc=4,xc=5,yc=6,_c=7,wc=300,mn=301,Fn=302,eo=303,to=304,ps=306,io=1e3,Di=1001,no=1002,Et=1003,Qf=1004,fs=1005,Tt=1006,ro=1007,Ii=1008,Qt=1009,Mc=1010,bc=1011,Er=1012,so=1013,Mi=1014,ui=1015,bi=1016,ao=1017,oo=1018,Tr=1020,Sc=35902,Ec=35899,Tc=1021,Ac=1022,ei=1023,Ni=1026,gn=1027,Rc=1028,lo=1029,vn=1030,ho=1031,co=1033,ms=33776,gs=33777,vs=33778,xs=33779,uo=35840,po=35841,fo=35842,mo=35843,go=36196,vo=37492,xo=37496,yo=37488,_o=37489,ys=37490,wo=37491,Mo=37808,bo=37809,So=37810,Eo=37811,To=37812,Ao=37813,Ro=37814,Co=37815,Lo=37816,Po=37817,Do=37818,Io=37819,No=37820,Uo=37821,Oo=36492,ko=36494,Fo=36495,Bo=36283,zo=36284,_s=36285,Ho=36286,em=3200,Cc=0,tm=1,ji="",ti="srgb",Ar="srgb-linear",ws="linear",at="srgb",Vo=7680,Lc=7682,Pc=514,im=519,nm=512,rm=513,sm=514,Go=515,am=516,om=517,Wo=518,lm=519,hm=35044,xn="300 es",Si=2e3,Ms=2001;function cm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function um(){const n=bs("canvas");return n.style.display="block",n}const Dc={};function Ic(...n){const e="THREE."+n.shift();console.log(e,...n)}function Nc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Nc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Nc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bn(...n){const e=n.join(" ");e in Dc||(Dc[e]=!0,Ge(...n))}function dm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const pm={[ja]:$a,[Ya]:Ja,[Ka]:Qa,[Sr]:Za,[$a]:ja,[Ja]:Ya,[Qa]:Ka,[Za]:Sr};class yn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xo=Math.PI/180,qo=180/Math.PI;function Rr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function fm(n,e){return(n%e+e)%e}function jo(n,e,t){return(1-t)*n+t*e}function Cr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Ze{static{Ze.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],c=i[r+2],u=i[r+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(u!==v||l!==d||h!==p||c!==f){let m=l*d+h*p+c*f+u*v;m<0&&(d=-d,p=-p,f=-f,v=-v,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),S=Math.sin(M);g=Math.sin(g*M)/S,o=Math.sin(o*M)/S,l=l*g+d*o,h=h*g+p*o,c=c*g+f*o,u=u*g+v*o}else{l=l*g+d*o,h=h*g+p*o,c=c*g+f*o,u=u*g+v*o;const M=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=M,h*=M,c*=M,u*=M}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],h=i[r+2],c=i[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+c*u+l*p-h*d,e[t+1]=l*f+c*d+h*u-o*p,e[t+2]=h*f+c*p+o*d-l*u,e[t+3]=c*f-o*u-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(r/2),u=o(s/2),d=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"YZX":this._x=d*c*u+h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u-d*p*f;break;case"XZY":this._x=d*c*u-h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u+d*p*f;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+r*h-s*l,this._y=r*c+a*l+s*o-i*h,this._z=s*c+a*h+i*l-r*o,this._w=a*c-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{static{ne.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),c=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*h+a*u-o*c,this.y=i+l*c+o*h-s*u,this.z=r+l*u+s*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $o.copy(this).projectOnVector(e),this.sub($o)}reflect(e){return this.sub($o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $o=new ne,Uc=new zn;class We{static{We.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],f=i[8],v=r[0],m=r[3],g=r[6],M=r[1],S=r[4],y=r[7],w=r[2],E=r[5],_=r[8];return s[0]=a*v+o*M+l*w,s[3]=a*m+o*S+l*E,s[6]=a*g+o*y+l*_,s[1]=h*v+c*M+u*w,s[4]=h*m+c*S+u*E,s[7]=h*g+c*y+u*_,s[2]=d*v+p*M+f*w,s[5]=d*m+p*S+f*E,s[8]=d*g+p*y+f*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*s*c+i*o*l+r*s*h-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*s,p=h*s-a*l,f=t*u+i*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/f;return e[0]=u*v,e[1]=(r*h-c*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(c*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(i*l-h*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yo.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yo.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new We,Oc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){const n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=Hn(r.r),r.g=Hn(r.g),r.b=Hn(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ji?ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Bn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Bn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ar]:{primaries:e,whitePoint:i,transfer:ws,toXYZ:Oc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Oc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}const Ke=mm();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Vn;class gm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vn===void 0&&(Vn=bs("canvas")),Vn.width=e.width,Vn.height=e.height;const r=Vn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=bs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ui(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vm=0;class Ko{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Zo(r[a].image)):s.push(Zo(r[a]))}else s=Zo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let xm=0;const Jo=new ne;class It extends yn{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=Di,r=Di,s=Tt,a=Ii,o=ei,l=Qt,h=It.DEFAULT_ANISOTROPY,c=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Rr(),this.name="",this.source=new Ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case io:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case io:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=wc,It.DEFAULT_ANISOTROPY=1;class rt{static{rt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const a=e.elements,o=a[0],l=a[4],h=a[8],c=a[1],u=a[5],d=a[9],p=a[2],f=a[6],v=a[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-f)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+f)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(o+1)/2,M=(u+1)/2,S=(v+1)/2,y=(l+c)/4,w=(h+p)/4,E=(d+f)/4;return g>M&&g>S?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=y/i,s=w/i):M>S?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=y/r,s=E/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=w/s,r=E/s),this.set(i,r,s,t),this}let m=Math.sqrt((f-d)*(f-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(f-d)/m,this.y=(h-p)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ym extends yn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new It(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ko(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends ym{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fc extends It{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _m extends It{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class gt{static{gt.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,h,c,u,d,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,c,u,d,p,f,v,m)}set(e,t,i,r,s,a,o,l,h,c,u,d,p,f,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Gn.setFromMatrixColumn(e,0).length(),s=1/Gn.setFromMatrixColumn(e,1).length(),a=1/Gn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*c,p=a*u,f=o*c,v=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=p+f*h,t[5]=d-v*h,t[9]=-o*l,t[2]=v-d*h,t[6]=f+p*h,t[10]=a*l}else if(e.order==="YXZ"){const d=l*c,p=l*u,f=h*c,v=h*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*c,p=l*u,f=h*c,v=h*u;t[0]=d-v*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*c,t[9]=v-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*c,p=a*u,f=o*c,v=o*u;t[0]=l*c,t[4]=f*h-p,t[8]=d*h+v,t[1]=l*u,t[5]=v*h+d,t[9]=p*h-f,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*h,f=o*l,v=o*h;t[0]=l*c,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,p=a*h,f=o*l,v=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+v,t[5]=a*c,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*c,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wm,e,Mm)}lookAt(e,t,i){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),$i.crossVectors(i,Wt),$i.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),$i.crossVectors(i,Wt)),$i.normalize(),Ss.crossVectors(Wt,$i),r[0]=$i.x,r[4]=Ss.x,r[8]=Wt.x,r[1]=$i.y,r[5]=Ss.y,r[9]=Wt.y,r[2]=$i.z,r[6]=Ss.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],M=i[3],S=i[7],y=i[11],w=i[15],E=r[0],_=r[4],x=r[8],A=r[12],P=r[1],T=r[5],L=r[9],D=r[13],I=r[2],O=r[6],z=r[10],F=r[14],K=r[3],$=r[7],ee=r[11],le=r[15];return s[0]=a*E+o*P+l*I+h*K,s[4]=a*_+o*T+l*O+h*$,s[8]=a*x+o*L+l*z+h*ee,s[12]=a*A+o*D+l*F+h*le,s[1]=c*E+u*P+d*I+p*K,s[5]=c*_+u*T+d*O+p*$,s[9]=c*x+u*L+d*z+p*ee,s[13]=c*A+u*D+d*F+p*le,s[2]=f*E+v*P+m*I+g*K,s[6]=f*_+v*T+m*O+g*$,s[10]=f*x+v*L+m*z+g*ee,s[14]=f*A+v*D+m*F+g*le,s[3]=M*E+S*P+y*I+w*K,s[7]=M*_+S*T+y*O+w*$,s[11]=M*x+S*L+y*z+w*ee,s[15]=M*A+S*D+y*F+w*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],p=e[14],f=e[3],v=e[7],m=e[11],g=e[15],M=l*p-h*d,S=o*p-h*u,y=o*d-l*u,w=a*p-h*c,E=a*d-l*c,_=a*u-o*c;return t*(v*M-m*S+g*y)-i*(f*M-m*w+g*E)+r*(f*S-v*w+g*_)-s*(f*y-v*E+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(a*c-o*h)-i*(s*c-o*l)+r*(s*h-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],M=t*o-i*a,S=t*l-r*a,y=t*h-s*a,w=i*l-r*o,E=i*h-s*o,_=r*h-s*l,x=c*v-u*f,A=c*m-d*f,P=c*g-p*f,T=u*m-d*v,L=u*g-p*v,D=d*g-p*m,I=M*D-S*L+y*T+w*P-E*A+_*x;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return e[0]=(o*D-l*L+h*T)*O,e[1]=(r*L-i*D-s*T)*O,e[2]=(v*_-m*E+g*w)*O,e[3]=(d*E-u*_-p*w)*O,e[4]=(l*P-a*D-h*A)*O,e[5]=(t*D-r*P+s*A)*O,e[6]=(m*y-f*_-g*S)*O,e[7]=(c*_-d*y+p*S)*O,e[8]=(a*L-o*P+h*x)*O,e[9]=(i*P-t*L-s*x)*O,e[10]=(f*E-v*y+g*M)*O,e[11]=(u*y-c*E-p*M)*O,e[12]=(o*A-a*T-l*x)*O,e[13]=(t*T-i*A+r*x)*O,e[14]=(v*S-f*w-m*M)*O,e[15]=(c*w-u*S+d*M)*O,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,c=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,c*o+i,c*l-r*a,0,h*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,c=a+a,u=o+o,d=s*h,p=s*c,f=s*u,v=a*c,m=a*u,g=o*u,M=l*h,S=l*c,y=l*u,w=i.x,E=i.y,_=i.z;return r[0]=(1-(v+g))*w,r[1]=(p+y)*w,r[2]=(f-S)*w,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(d+g))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(f+S)*_,r[9]=(m-M)*_,r[10]=(1-(d+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Gn.set(r[0],r[1],r[2]).length();const o=Gn.set(r[4],r[5],r[6]).length(),l=Gn.set(r[8],r[9],r[10]).length();s<0&&(a=-a),pi.copy(this);const h=1/a,c=1/o,u=1/l;return pi.elements[0]*=h,pi.elements[1]*=h,pi.elements[2]*=h,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Si,l=!1){const h=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let f,v;if(l)f=s/(a-s),v=a*s/(a-s);else if(o===Si)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Ms)f=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Si,l=!1){const h=this.elements,c=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let f,v;if(l)f=1/(a-s),v=a/(a-s);else if(o===Si)f=-2/(a-s),v=-(a+s)/(a-s);else if(o===Ms)f=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Gn=new ne,pi=new gt,wm=new ne(0,0,0),Mm=new ne(1,1,1),$i=new ne,Ss=new ne,Wt=new ne,Bc=new gt,zc=new zn;class In{constructor(e=0,t=0,i=0,r=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],c=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Hc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bm=0;const Vc=new ne,Wn=new zn,Oi=new gt,Es=new ne,Lr=new ne,Sm=new ne,Em=new zn,Gc=new ne(1,0,0),Wc=new ne(0,1,0),Xc=new ne(0,0,1),qc={type:"added"},Tm={type:"removed"},Xn={type:"childadded",child:null},Qo={type:"childremoved",child:null};class Vt extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new ne,t=new In,i=new zn,r=new ne(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new We}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.premultiply(Wn),this}rotateX(e){return this.rotateOnAxis(Gc,e)}rotateY(e){return this.rotateOnAxis(Wc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gc,e)}translateY(e){return this.translateOnAxis(Wc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Es.copy(e):Es.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Lr,Es,this.up):Oi.lookAt(Es,Lr,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),Wn.setFromRotationMatrix(Oi),this.quaternion.premultiply(Wn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qc),Xn.child=e,this.dispatchEvent(Xn),Xn.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qc),Xn.child=e,this.dispatchEvent(Xn),Xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,Sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new ne(0,1,0),Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pr extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Am={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,f=.005;h.inputState.pinching&&d>p+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function tl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=fm(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=tl(a,s,e+1/3),this.g=tl(a,s,e),this.b=tl(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=ti){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const i=jc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Ke.workingToColorSpace(Ct.copy(this),e),Math.round(Ye(Ct.r*255,0,255))*65536+Math.round(Ye(Ct.g*255,0,255))*256+Math.round(Ye(Ct.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,s=Ct.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=ti){Ke.workingToColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Ts);const i=jo(Yi.h,Ts.h,t),r=jo(Yi.s,Ts.s,t),s=jo(Yi.l,Ts.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new et;et.NAMES=jc;class Rm extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fi=new ne,ki=new ne,il=new ne,Fi=new ne,qn=new ne,jn=new ne,$c=new ne,nl=new ne,rl=new ne,sl=new ne,al=new rt,ol=new rt,ll=new rt;class xi{constructor(e=new ne,t=new ne,i=new ne){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fi.subVectors(e,t),r.cross(fi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){fi.subVectors(r,t),ki.subVectors(i,t),il.subVectors(e,t);const a=fi.dot(fi),o=fi.dot(ki),l=fi.dot(il),h=ki.dot(ki),c=ki.dot(il),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(h*l-o*c)*d,f=(a*c-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return al.setScalar(0),ol.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,i),ll.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(al,s.x),a.addScaledVector(ol,s.y),a.addScaledVector(ll,s.z),a}static isFrontFacing(e,t,i,r){return fi.subVectors(i,t),ki.subVectors(e,t),fi.cross(ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),fi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return xi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;qn.subVectors(r,i),jn.subVectors(s,i),nl.subVectors(e,i);const l=qn.dot(nl),h=jn.dot(nl);if(l<=0&&h<=0)return t.copy(i);rl.subVectors(e,r);const c=qn.dot(rl),u=jn.dot(rl);if(c>=0&&u<=c)return t.copy(r);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(qn,a);sl.subVectors(e,s);const p=qn.dot(sl),f=jn.dot(sl);if(f>=0&&p<=f)return t.copy(s);const v=p*h-l*f;if(v<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(i).addScaledVector(jn,o);const m=c*f-p*u;if(m<=0&&u-c>=0&&p-f>=0)return $c.subVectors(s,r),o=(u-c)/(u-c+(p-f)),t.copy(r).addScaledVector($c,o);const g=1/(m+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(qn,a).addScaledVector(jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Dr{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),Rs.subVectors(this.max,Ir),$n.subVectors(e.a,Ir),Yn.subVectors(e.b,Ir),Kn.subVectors(e.c,Ir),Ki.subVectors(Yn,$n),Zi.subVectors(Kn,Yn),_n.subVectors($n,Kn);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-_n.z,_n.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,_n.z,0,-_n.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-_n.y,_n.x,0];return!hl(t,$n,Yn,Kn,Rs)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,$n,Yn,Kn,Rs))?!1:(Cs.crossVectors(Ki,Zi),t=[Cs.x,Cs.y,Cs.z],hl(t,$n,Yn,Kn,Rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],mi=new ne,As=new Dr,$n=new ne,Yn=new ne,Kn=new ne,Ki=new ne,Zi=new ne,_n=new ne,Ir=new ne,Rs=new ne,Cs=new ne,wn=new ne;function hl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){wn.fromArray(n,s);const o=r.x*Math.abs(wn.x)+r.y*Math.abs(wn.y)+r.z*Math.abs(wn.z),l=e.dot(wn),h=t.dot(wn),c=i.dot(wn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const _t=new ne,Ls=new Ze;let Cm=0;class pt extends yn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hm,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Yc extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Kc extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class gi extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Lm=new Dr,Nr=new ne,cl=new ne;class Ps{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const t=Nr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Nr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(cl)),this.expandByPoint(Nr.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Pm=0;const ii=new gt,ul=new Vt,Zn=new ne,Xt=new Dr,Ur=new Dr,At=new ne;class Ot extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cm(e)?Kc:Yc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zn).negate(),this.translate(Zn.x,Zn.y,Zn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gi(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Xt.min,Ur.min),Xt.expandByPoint(At),At.addVectors(Xt.max,Ur.max),Xt.expandByPoint(At)):(Xt.expandByPoint(Ur.min),Xt.expandByPoint(Ur.max))}Xt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)At.fromBufferAttribute(o,h),l&&(Zn.fromBufferAttribute(e,h),At.add(Zn)),r=Math.max(r,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new ne,l[x]=new ne;const h=new ne,c=new ne,u=new ne,d=new Ze,p=new Ze,f=new Ze,v=new ne,m=new ne;function g(x,A,P){h.fromBufferAttribute(i,x),c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),d.fromBufferAttribute(s,x),p.fromBufferAttribute(s,A),f.fromBufferAttribute(s,P),c.sub(h),u.sub(h),p.sub(d),f.sub(d);const T=1/(p.x*f.y-f.x*p.y);isFinite(T)&&(v.copy(c).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-f.x).multiplyScalar(T),o[x].add(v),o[A].add(v),o[P].add(v),l[x].add(m),l[A].add(m),l[P].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,A=M.length;x<A;++x){const P=M[x],T=P.start,L=P.count;for(let D=T,I=T+L;D<I;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new ne,y=new ne,w=new ne,E=new ne;function _(x){w.fromBufferAttribute(r,x),E.copy(w);const A=o[x];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),y.crossVectors(E,A);const P=y.dot(l[x])<0?-1:1;a.setXYZW(x,S.x,S.y,S.z,P)}for(let x=0,A=M.length;x<A;++x){const P=M[x],T=P.start,L=P.count;for(let D=T,I=T+L;D<I;D+=3)_(e.getX(D+0)),_(e.getX(D+1)),_(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new ne,s=new ne,a=new ne,o=new ne,l=new ne,h=new ne,c=new ne,u=new ne;if(e)for(let d=0,p=e.count;d<p;d+=3){const f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let p=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let g=0;g<c;g++)d[f++]=h[p++]}return new pt(d,c,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],h=e(l,i);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const p=h[u];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const h in r){const c=r[h];this.setAttribute(h,c.clone(t))}const s=e.morphAttributes;for(const h in s){const c=[],u=s[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dl=new ne,Dm=new ne,Im=new We;class Ji{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=dl.subVectors(i,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(dl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Im.getNormalMatrix(e),r=this.coplanarPoint(dl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Nm=0;class Or extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=br,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=Jt,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new ne,pl=new ne,Ds=new ne,Is=new ne;class Zc{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){pl.copy(e).add(t).multiplyScalar(.5),Ds.copy(t).sub(e).normalize(),Is.copy(this.origin).sub(pl);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ds),o=Is.dot(this.direction),l=-Is.dot(Ds),h=Is.lengthSq(),c=Math.abs(1-a*a);let u,d,p,f;if(c>0)if(u=a*l-o,d=a*o-l,f=s*c,u>=0)if(d>=-f)if(d<=f){const v=1/c;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pl).addScaledVector(Ds,d),p}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,r=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,r=(e.min.x-d.x)*h),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,f=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,M=i.y-a.y,S=i.z-a.z,y=Math.abs(l),w=Math.abs(h),E=Math.abs(c);let _,x,A,P,T,L,D,I,O,z,F,K;if(y>=w&&y>=E?(A=l,L=u,O=f,K=g,l>=0?(_=h,x=c,P=d,T=p,D=v,I=m,z=M,F=S):(_=c,x=h,P=p,T=d,D=m,I=v,z=S,F=M)):w>=E?(A=h,L=d,O=v,K=M,h>=0?(_=c,x=l,P=p,T=u,D=m,I=f,z=S,F=g):(_=l,x=c,P=u,T=p,D=f,I=m,z=g,F=S)):(A=c,L=p,O=m,K=S,c>=0?(_=l,x=h,P=u,T=d,D=f,I=v,z=g,F=M):(_=h,x=l,P=d,T=u,D=v,I=f,z=M,F=g)),A===0)return null;const $=_/A,ee=x/A,le=1/A,ye=P-$*L,_e=T-ee*L,ze=D-$*O,De=I-ee*O,Xe=z-$*K,oe=F-ee*K,de=Xe*De-oe*ze,Se=ye*oe-_e*Xe,Pe=ze*_e-De*ye;if(r){if(de<0||Se<0||Pe<0)return null}else if((de<0||Se<0||Pe<0)&&(de>0||Se>0||Pe>0))return null;const we=de+Se+Pe;if(we===0)return null;const Ne=le*(de*L+Se*O+Pe*K);return(we>0?Ne<0:Ne>0)?null:this.at(Ne/we,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jc extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qc=new gt,Mn=new Zc,Ns=new Ps,eu=new ne,Us=new ne,Os=new ne,ks=new ne,fl=new ne,Fs=new ne,tu=new ne,Bs=new ne;class zt extends Vt{constructor(e=new Ot,t=new Jc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Fs.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const c=o[l],u=s[l];c!==0&&(fl.fromBufferAttribute(u,e),a?Fs.addScaledVector(fl,c):Fs.addScaledVector(fl.sub(t),c))}t.add(Fs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ns.copy(i.boundingSphere),Ns.applyMatrix4(s),Mn.copy(e.ray).recast(e.near),!(Ns.containsPoint(Mn.origin)===!1&&(Mn.intersectSphere(Ns,eu)===null||Mn.origin.distanceToSquared(eu)>(e.far-e.near)**2))&&(Qc.copy(s).invert(),Mn.copy(e.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&Mn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){const m=d[f],g=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,w=S;y<w;y+=3){const E=o.getX(y),_=o.getX(y+1),x=o.getX(y+2);r=zs(this,g,e,i,h,c,u,E,_,x),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){const M=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);r=zs(this,a,e,i,h,c,u,M,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){const m=d[f],g=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,w=S;y<w;y+=3){const E=y,_=y+1,x=y+2;r=zs(this,g,e,i,h,c,u,E,_,x),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){const M=m,S=m+1,y=m+2;r=zs(this,a,e,i,h,c,u,M,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Um(n,e,t,i,r,s,a,o){let l;if(e.side===kt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===fn,o),l===null)return null;Bs.copy(o),Bs.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Bs);return h<t.near||h>t.far?null:{distance:h,point:Bs.clone(),object:n}}function zs(n,e,t,i,r,s,a,o,l,h){n.getVertexPosition(o,Us),n.getVertexPosition(l,Os),n.getVertexPosition(h,ks);const c=Um(n,e,t,i,Us,Os,ks,tu);if(c){const u=new ne;xi.getBarycoord(tu,Us,Os,ks,u),r&&(c.uv=xi.getInterpolatedAttribute(r,o,l,h,u,new Ze)),s&&(c.uv1=xi.getInterpolatedAttribute(s,o,l,h,u,new Ze)),a&&(c.normal=xi.getInterpolatedAttribute(a,o,l,h,u,new ne),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new ne,materialIndex:0};xi.getNormal(Us,Os,ks,d.normal),c.face=d,c.barycoord=u}return c}class iu extends It{constructor(e=null,t=1,i=1,r,s,a,o,l,h=Et,c=Et,u,d){super(null,a,o,l,h,c,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bn=new Ps,Om=new Ze(.5,.5),Hs=new ne;class nu{constructor(e=new Ji,t=new Ji,i=new Ji,r=new Ji,s=new Ji,a=new Ji){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],h=s[3],c=s[4],u=s[5],d=s[6],p=s[7],f=s[8],v=s[9],m=s[10],g=s[11],M=s[12],S=s[13],y=s[14],w=s[15];if(r[0].setComponents(h-a,p-c,g-f,w-M).normalize(),r[1].setComponents(h+a,p+c,g+f,w+M).normalize(),r[2].setComponents(h+o,p+u,g+v,w+S).normalize(),r[3].setComponents(h-o,p-u,g-v,w-S).normalize(),i)r[4].setComponents(l,d,m,y).normalize(),r[5].setComponents(h-l,p-d,g-m,w-y).normalize();else if(r[4].setComponents(h-l,p-d,g-m,w-y).normalize(),t===Si)r[5].setComponents(h+l,p+d,g+m,w+y).normalize();else if(t===Ms)r[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bn)}intersectsSprite(e){bn.center.set(0,0,0);const t=Om.distanceTo(e.center);return bn.radius=.7071067811865476+t,bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(bn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Hs.x=r.normal.x>0?e.max.x:e.min.x,Hs.y=r.normal.y>0?e.max.y:e.min.y,Hs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class km extends Or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vs=new ne,Gs=new ne,ru=new gt,kr=new Zc,Ws=new Ps,ml=new ne,su=new ne;class Fm extends Vt{constructor(e=new Ot,t=new km){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Vs.fromBufferAttribute(t,r-1),Gs.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Vs.distanceTo(Gs);e.setAttribute("lineDistance",new gi(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(r),Ws.radius+=s,e.ray.intersectsSphere(Ws)===!1)return;ru.copy(r).invert(),kr.copy(e.ray).applyMatrix4(ru);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,v=p-1;f<v;f+=h){const m=c.getX(f),g=c.getX(f+1),M=Xs(this,e,kr,l,m,g,f);M&&t.push(M)}if(this.isLineLoop){const f=c.getX(p-1),v=c.getX(d),m=Xs(this,e,kr,l,f,v,p-1);m&&t.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,v=p-1;f<v;f+=h){const m=Xs(this,e,kr,l,f,f+1,f);m&&t.push(m)}if(this.isLineLoop){const f=Xs(this,e,kr,l,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xs(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Vs.fromBufferAttribute(o,r),Gs.fromBufferAttribute(o,s),t.distanceSqToSegment(Vs,Gs,ml,su)>i)return;ml.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ml);if(!(l<e.near||l>e.far))return{distance:l,point:su.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const au=new ne,ou=new ne;class lu extends Fm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)au.fromBufferAttribute(t,r),ou.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+au.distanceTo(ou);e.setAttribute("lineDistance",new gi(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hu extends It{constructor(e=[],t=mn,i,r,s,a,o,l,h,c){super(e,t,i,r,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cu extends It{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fr extends It{constructor(e,t,i=Mi,r,s,a,o=Et,l=Et,h,c=Ni,u=1){if(c!==Ni&&c!==gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ko(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bm extends Fr{constructor(e,t=Mi,i=mn,r,s,a=Et,o=Et,l,h=Ni){const c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,i,r,s,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class uu extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rs extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],c=[],u=[];let d=0,p=0;f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new gi(h,3)),this.setAttribute("normal",new gi(c,3)),this.setAttribute("uv",new gi(u,2));function f(v,m,g,M,S,y,w,E,_,x,A){const P=y/_,T=w/x,L=y/2,D=w/2,I=E/2,O=_+1,z=x+1;let F=0,K=0;const $=new ne;for(let ee=0;ee<z;ee++){const le=ee*T-D;for(let ye=0;ye<O;ye++){const _e=ye*P-L;$[v]=_e*M,$[m]=le*S,$[g]=I,h.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=E>0?1:-1,c.push($.x,$.y,$.z),u.push(ye/_),u.push(1-ee/x),F+=1}}for(let ee=0;ee<x;ee++)for(let le=0;le<_;le++){const ye=d+le+O*ee,_e=d+le+O*(ee+1),ze=d+(le+1)+O*(ee+1),De=d+(le+1)+O*ee;l.push(ye,_e,De),l.push(_e,ze,De),K+=6}o.addGroup(p,K,A),p+=K,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fa extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,c=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<c;g++){const M=g*d-a;for(let S=0;S<h;S++){const y=S*u-s;f.push(y,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const S=M+h*g,y=M+h*(g+1),w=M+1+h*(g+1),E=M+1+h*g;p.push(S,y,E),p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new gi(f,3)),this.setAttribute("normal",new gi(v,3)),this.setAttribute("uv",new gi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.width,e.height,e.widthSegments,e.heightSegments)}}function Jn(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(du(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(du(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Ut(n){const e={};for(let t=0;t<n.length;t++){const i=Jn(n[t]);for(const r in i)e[r]=i[r]}return e}function du(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Hm={clone:Jn,merge:Ut};var Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ei extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jn(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"v3":this.uniforms[i].value=new ne().fromArray(r.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Qn extends Ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Wm extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xm extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const qs=new ne,js=new zn,Ti=new ne;class fu extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qs,js,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,js,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(qs,js,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,js,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new ne,mu=new Ze,gu=new Ze;class ni extends fu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vu extends fu{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const er=-90,tr=1;class qm extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ni(er,tr,e,t);r.layers=this.layers,this.add(r);const s=new ni(er,tr,e,t);s.layers=this.layers,this.add(s);const a=new ni(er,tr,e,t);a.layers=this.layers,this.add(a);const o=new ni(er,tr,e,t);o.layers=this.layers,this.add(o);const l=new ni(er,tr,e,t);l.layers=this.layers,this.add(l);const h=new ni(er,tr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const h of t)this.remove(h);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}}class jm extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Yp{static{Yp.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}}function xu(n,e,t,i){const r=$m(i);switch(t){case Tc:return n*e;case Rc:return n*e/r.components*r.byteLength;case lo:return n*e/r.components*r.byteLength;case vn:return n*e*2/r.components*r.byteLength;case ho:return n*e*2/r.components*r.byteLength;case Ac:return n*e*3/r.components*r.byteLength;case ei:return n*e*4/r.components*r.byteLength;case co:return n*e*4/r.components*r.byteLength;case ms:case gs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vs:case xs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case po:case mo:return Math.max(n,16)*Math.max(e,8)/4;case uo:case fo:return Math.max(n,8)*Math.max(e,8)/2;case go:case vo:case yo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xo:case ys:case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oo:case ko:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bo:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _s:case Ho:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $m(n){switch(n){case Qt:case Mc:return{byteLength:1,components:1};case Er:case bc:case bi:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Mi:case so:case ui:return{byteLength:4,components:1};case Sc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}})),typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);function yu(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ym(n){const e=new WeakMap;function t(o,l){const h=o.array,c=o.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){const c=l.array,u=l.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,c);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){const f=u[d],v=u[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){const v=u[p];n.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:r,remove:s,update:a}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,_g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,$g=`uniform sampler2D dfgLUT;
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
}`,Yg=`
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,fv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,gv=`#define NORMAL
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
}`,vv=`#define NORMAL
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
}`,xv=`#define PHONG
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
}`,yv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,wv=`#define STANDARD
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
}`,Mv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Km,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Qm,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ig,aomap_pars_fragment:ng,batching_pars_vertex:rg,batching_vertex:sg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:lg,iridescence_fragment:hg,bumpmap_pars_fragment:cg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:fg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:vg,color_vertex:xg,common:yg,cube_uv_reflection_fragment:_g,defaultnormal_vertex:wg,displacementmap_pars_vertex:Mg,displacementmap_vertex:bg,emissivemap_fragment:Sg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Lg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Vg,envmap_vertex:Dg,fog_vertex:Ig,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Fg,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:zg,lights_pars_begin:Hg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:jg,lights_physical_pars_fragment:$g,lights_fragment_begin:Yg,lights_fragment_maps:Kg,lights_fragment_end:Zg,lightprobes_pars_fragment:Jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:i0,map_fragment:n0,map_pars_fragment:r0,map_particle_fragment:s0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:h0,morphcolor_vertex:c0,morphnormal_vertex:u0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:f0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:v0,normal_vertex:x0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:b0,opaque_fragment:S0,packing:E0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:I0,shadowmap_vertex:N0,shadowmask_pars_fragment:U0,skinbase_vertex:O0,skinning_pars_vertex:k0,skinning_vertex:F0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:H0,tonemapping_fragment:V0,tonemapping_pars_fragment:G0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:q0,uv_pars_vertex:j0,uv_vertex:$0,worldpos_vertex:Y0,background_vert:K0,background_frag:Z0,backgroundCube_vert:J0,backgroundCube_frag:Q0,cube_vert:ev,cube_frag:tv,depth_vert:iv,depth_frag:nv,distance_vert:rv,distance_frag:sv,equirect_vert:av,equirect_frag:ov,linedashed_vert:lv,linedashed_frag:hv,meshbasic_vert:cv,meshbasic_frag:uv,meshlambert_vert:dv,meshlambert_frag:pv,meshmatcap_vert:fv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:vv,meshphong_vert:xv,meshphong_frag:yv,meshphysical_vert:_v,meshphysical_frag:wv,meshtoon_vert:Mv,meshtoon_frag:bv,points_vert:Sv,points_frag:Ev,shadow_vert:Tv,shadow_frag:Av,sprite_vert:Rv,sprite_frag:Cv},Me={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ne},probesMax:{value:new ne},probesResolution:{value:new ne}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ai={basic:{uniforms:Ut([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ut([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ut([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ut([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ut([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new et(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ut([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ut([Me.points,Me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ut([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ut([Me.common,Me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ut([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ut([Me.sprite,Me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Ut([Me.common,Me.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Ut([Me.lights,Me.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ai.physical={uniforms:Ut([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const $s={r:0,b:0,g:0},Lv=new gt,_u=new We;_u.set(-1,0,0,0,1,0,0,0,1);function Pv(n,e,t,i,r,s){const a=new et(0);let o=r===!0?0:1,l,h,c=null,u=0,d=null;function p(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){const y=M.backgroundBlurriness>0;S=e.get(S,y)}return S}function f(M){let S=!1;const y=p(M);y===null?m(a,o):y&&y.isColor&&(m(y,1),S=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,S){const y=p(S);y&&(y.isCubeTexture||y.mapping===ps)?(h===void 0&&(h=new zt(new rs(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Jn(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(_u),h.material.toneMapped=Ke.getTransfer(y.colorSpace)!==at,(c!==y||u!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,c=y,u=y.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new zt(new Fa(2,2),new Ei({name:"BackgroundMaterial",uniforms:Jn(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(y.colorSpace)!==at,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,S){M.getRGB($s,pu(n)),t.buffers.color.setClear($s.r,$s.g,$s.b,S,s)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:f,addToRenderList:v,dispose:g}}function Dv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(T,L,D,I,O){let z=!1;const F=u(T,I,D,L);s!==F&&(s=F,h(s.object)),z=p(T,I,D,O),z&&f(T,I,D,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(T,L,D,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function h(T){return n.bindVertexArray(T)}function c(T){return n.deleteVertexArray(T)}function u(T,L,D,I){const O=I.wireframe===!0;let z=i[L.id];z===void 0&&(z={},i[L.id]=z);const F=T.isInstancedMesh===!0?T.id:0;let K=z[F];K===void 0&&(K={},z[F]=K);let $=K[D.id];$===void 0&&($={},K[D.id]=$);let ee=$[O];return ee===void 0&&(ee=d(l()),$[O]=ee),ee}function d(T){const L=[],D=[],I=[];for(let O=0;O<t;O++)L[O]=0,D[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:I,object:T,attributes:{},index:null}}function p(T,L,D,I){const O=s.attributes,z=L.attributes;let F=0;const K=D.getAttributes();for(const $ in K)if(K[$].location>=0){const ee=O[$];let le=z[$];if(le===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(le=T.instanceColor)),ee===void 0||ee.attribute!==le||le&&ee.data!==le.data)return!0;F++}return s.attributesNum!==F||s.index!==I}function f(T,L,D,I){const O={},z=L.attributes;let F=0;const K=D.getAttributes();for(const $ in K)if(K[$].location>=0){let ee=z[$];ee===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor));const le={};le.attribute=ee,ee&&ee.data&&(le.data=ee.data),O[$]=le,F++}s.attributes=O,s.attributesNum=F,s.index=I}function v(){const T=s.newAttributes;for(let L=0,D=T.length;L<D;L++)T[L]=0}function m(T){g(T,0)}function g(T,L){const D=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;D[T]=1,I[T]===0&&(n.enableVertexAttribArray(T),I[T]=1),O[T]!==L&&(n.vertexAttribDivisor(T,L),O[T]=L)}function M(){const T=s.newAttributes,L=s.enabledAttributes;for(let D=0,I=L.length;D<I;D++)L[D]!==T[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function S(T,L,D,I,O,z,F){F===!0?n.vertexAttribIPointer(T,L,D,O,z):n.vertexAttribPointer(T,L,D,I,O,z)}function y(T,L,D,I){v();const O=I.attributes,z=D.getAttributes(),F=L.defaultAttributeValues;for(const K in z){const $=z[K];if($.location>=0){let ee=O[K];if(ee===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor)),ee!==void 0){const le=ee.normalized,ye=ee.itemSize,_e=e.get(ee);if(_e===void 0)continue;const ze=_e.buffer,De=_e.type,Xe=_e.bytesPerElement,oe=De===n.INT||De===n.UNSIGNED_INT||ee.gpuType===so;if(ee.isInterleavedBufferAttribute){const de=ee.data,Se=de.stride,Pe=ee.offset;if(de.isInstancedInterleavedBuffer){for(let we=0;we<$.locationSize;we++)g($.location+we,de.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let we=0;we<$.locationSize;we++)m($.location+we);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let we=0;we<$.locationSize;we++)S($.location+we,ye/$.locationSize,De,le,Se*Xe,(Pe+ye/$.locationSize*we)*Xe,oe)}else{if(ee.isInstancedBufferAttribute){for(let de=0;de<$.locationSize;de++)g($.location+de,ee.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<$.locationSize;de++)m($.location+de);n.bindBuffer(n.ARRAY_BUFFER,ze);for(let de=0;de<$.locationSize;de++)S($.location+de,ye/$.locationSize,De,le,ye*Xe,ye/$.locationSize*de*Xe,oe)}}else if(F!==void 0){const le=F[K];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv($.location,le);break;case 3:n.vertexAttrib3fv($.location,le);break;case 4:n.vertexAttrib4fv($.location,le);break;default:n.vertexAttrib1fv($.location,le)}}}}M()}function w(){A();for(const T in i){const L=i[T];for(const D in L){const I=L[D];for(const O in I){const z=I[O];for(const F in z)c(z[F].object),delete z[F];delete I[O]}}delete i[T]}}function E(T){if(i[T.id]===void 0)return;const L=i[T.id];for(const D in L){const I=L[D];for(const O in I){const z=I[O];for(const F in z)c(z[F].object),delete z[F];delete I[O]}}delete i[T.id]}function _(T){for(const L in i){const D=i[L];for(const I in D){const O=D[I];if(O[T.id]===void 0)continue;const z=O[T.id];for(const F in z)c(z[F].object),delete z[F];delete O[T.id]}}}function x(T){for(const L in i){const D=i[L],I=T.isInstancedMesh===!0?T.id:0,O=D[I];if(O!==void 0){for(const z in O){const F=O[z];for(const K in F)c(F[K].object),delete F[K];delete O[z]}delete D[I],Object.keys(D).length===0&&delete i[L]}}}function A(){P(),a=!0,s!==r&&(s=r,h(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Iv(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,c){c!==0&&(n.drawArraysInstanced(i,l,h,c),t.update(h,i,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Nv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==ei&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const x=_===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Qt&&_!==ui&&!x&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(Ge("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:E}}function Uv(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ji,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,p){const f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!r||f===null||f.length===0||s&&!m)s?c(null):h();else{const M=s?0:i,S=M*4;let y=g.clippingState||null;l.value=y,y=c(f,d,S,p);for(let w=0;w!==S;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,d,p,f){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,f!==!0||m===null){const g=p+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=p;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const ir=4,Ov=6,kv=20,Fv=256,Br=new vu,wu=new et;let gl=null,vl=0,xl=0,yl=!1;const Bv=new ne,Sn=new ne;class Mu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Bv}=s;gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,vl,xl),this._renderer.xr.enabled=yl,e.scissorTest=!1,nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mn||e.mapping===Fn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:bi,format:ei,colorSpace:Ar,depthBuffer:!1},r=bu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=zv(s)),this._blurMaterial=Vv(s,e,t),this._ggxMaterial=Hv(s,e,t)}return r}_compileMaterial(e){const t=new zt(new Ot,e);this._renderer.compile(t,Br)}_sceneToCubeUV(e,t,i,r,s){const a=new ni(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,u=h.toneMapping;h.getClearColor(wu),h.toneMapping=wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new rs,new Jc({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,p=d.material;let f=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,f=!0):(p.color.copy(wu),f=!0);for(let m=0;m<6;m++){const g=m%3;g===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[m],s.y,s.z)):g===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[m]));const M=this._cubeSize;nr(r,g*M,m>2?M:0,M,M),h.setRenderTarget(r),f&&h.render(d,a),h.render(e,a)}h.toneMapping=u,h.autoClear=c,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===mn||e.mapping===Fn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;nr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Br)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,h=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),u=Math.sqrt(h*h-c*c),d=h*1.25,p=u*d,{_lodMax:f}=this,v=this._sizeLods[i],m=3*v*(i>f-ir?i-f+ir:0),g=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=f-t,nr(s,m,g,3*v,2*v),r.setRenderTarget(s),r.render(o,Br),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=f-i,nr(e,m,g,3*v,2*v),r.setRenderTarget(e),r.render(o,Br)}_blur(e,t,i,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,a),this._blurPass(s,e,i,i,a)}_blurPass(e,t,i,r,s){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=s,h.mipInt.value=this._lodMax-i;const c=this._sizeLods[r],u=3*c*(r>this._lodMax-ir?r-this._lodMax+ir:0),d=4*(this._cubeSize-c);nr(t,u,d,3*c,2*c),a.setRenderTarget(t),a.render(l,Br)}}function zv(n){const e=[],t=[];let i=n;const r=n-ir+1+Ov;for(let s=0;s<r;s++){const a=Math.pow(2,i);e.push(a);const o=1/(a-2),l=-o,h=1+o,c=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,d=6,p=3,f=new Float32Array(p*d*u),v=new Float32Array(p*d*u);for(let g=0;g<u;g++){const M=g%3*2/3-1,S=g>2?0:-1,y=[M,S,0,M+2/3,S,0,M+2/3,S+1,0,M,S,0,M+2/3,S+1,0,M,S+1,0];f.set(y,p*d*g);for(let w=0;w<d;w++){const E=c[w*2]*2-1,_=c[w*2+1]*2-1;g===0?Sn.set(1,_,E):g===1?Sn.set(-E,1,-_):g===2?Sn.set(-E,_,1):g===3?Sn.set(-1,_,-E):g===4?Sn.set(-E,-1,_):Sn.set(E,_,-1),Sn.toArray(v,(g*d+w)*p)}}const m=new Ot;m.setAttribute("position",new pt(f,p)),m.setAttribute("outputDirection",new pt(v,p)),t.push(new zt(m,null)),i>ir&&i--}return{lodMeshes:t,sizeLods:e}}function bu(n,e,t){const i=new di(n,e,t);return i.texture.mapping=ps,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Hv(n,e,t){return new Ei({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Fv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Vv(n,e,t){return new Ei({name:"SphericalGaussianBlur",defines:{SAMPLES:kv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Su(){return new Ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Eu(){return new Ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ys(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ys(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Tu extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new hu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rs(5,5,5),s=new Ei({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:Pi});s.uniforms.tEquirect.value=t;const a=new zt(r,s),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Tt),new qm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function Gv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===eo||p===to)if(e.has(d)){const f=e.get(d).texture;return o(f,d.mapping)}else{const f=d.image;if(f&&f.height>0){const v=new Tu(f.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const p=d.mapping,f=p===eo||p===to,v=p===mn||p===Fn;if(f||v){let m=t.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Mu(n)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return f&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Mu(n)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function o(d,p){return p===eo?d.mapping=mn:p===to&&(d.mapping=Fn),d}function l(d){let p=0;const f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function h(d){const p=d.target;p.removeEventListener("dispose",h);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function Wv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Bn("WebGLRenderer: "+i+" extension not supported."),r}}}function Xv(n,e,t,i){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const f in d.attributes)e.remove(d.attributes[f]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function h(u){const d=[],p=u.index,f=u.attributes.position;let v=0;if(f===void 0)return;if(p!==null){const M=p.array;v=p.version;for(let S=0,y=M.length;S<y;S+=3){const w=M[S+0],E=M[S+1],_=M[S+2];d.push(w,E,E,_,_,w)}}else{const M=f.array;v=f.version;for(let S=0,y=M.length/3-1;S<y;S+=3){const w=S+0,E=S+1,_=S+2;d.push(w,E,E,_,_,w)}}const m=new(f.count>=65535?Kc:Yc)(d,1);m.version=v;const g=s.get(u);g&&e.remove(g),s.set(u,m)}function c(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function qv(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*a),t.update(d,i,1)}function h(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,u*a,p),t.update(d,i,p))}function c(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let f=0;for(let v=0;v<p;v++)f+=d[v];t.update(f,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function jv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $v(n,e,t){const i=new WeakMap,r=new rt;function s(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let p=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*u),x=new Fc(_,w,E,u);x.type=ui,x.needsUpdate=!0;const A=y*4;for(let P=0;P<u;P++){const T=g[P],L=M[P],D=S[P],I=w*E*4*P;for(let O=0;O<T.count;O++){const z=O*A;f===!0&&(r.fromBufferAttribute(T,O),_[I+z+0]=r.x,_[I+z+1]=r.y,_[I+z+2]=r.z,_[I+z+3]=0),v===!0&&(r.fromBufferAttribute(L,O),_[I+z+4]=r.x,_[I+z+5]=r.y,_[I+z+6]=r.z,_[I+z+7]=0),m===!0&&(r.fromBufferAttribute(D,O),_[I+z+8]=r.x,_[I+z+9]=r.y,_[I+z+10]=r.z,_[I+z+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:x,size:new Ze(w,E)},i.set(o,d),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];const f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Yv(n,e,t,i,r){let s=new WeakMap;function a(h){const c=r.render.frame,u=h.geometry,d=e.get(h,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){const p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const Kv={[fc]:"LINEAR_TONE_MAPPING",[mc]:"REINHARD_TONE_MAPPING",[gc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function Zv(n,e,t,i,r,s){const a=new di(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const h=new Ot;h.setAttribute("position",new gi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gi([0,2,0,0,2,0],2));const c=new Qn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(h,c),d=new vu(-1,1,1,-1,0,1);let p=null,f=null,v=!1,m,g=null,M=[],S=!1;this.setSize=function(y,w){a.setSize(y,w),o!==null&&o.setSize(y,w),l!==null&&l.setSize(y,w);for(let E=0;E<M.length;E++){const _=M[E];_.setSize&&_.setSize(y,w)}},this.setEffects=function(y){M=y,S=M.length>0&&M[0].isRenderPass===!0;const w=a.width,E=a.height;M.length>0&&o===null&&(o=new di(w,E,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new di(w,E,{type:bi,depthBuffer:!1,stencilBuffer:!1}));for(let _=0;_<M.length;_++){const x=M[_];x.setSize&&x.setSize(w,E)}},this.begin=function(y,w){if(v||y.toneMapping===wi&&M.length===0)return!1;if(g=w,w!==null){const E=w.width,_=w.height;(a.width!==E||a.height!==_)&&this.setSize(E,_)}return S===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=wi,!0},this.hasRenderPass=function(){return S},this.end=function(y,w){y.toneMapping=m,v=!0;let E=a,_=o;for(let x=0;x<M.length;x++){const A=M[x];A.enabled!==!1&&(A.render(y,_,E,w),A.needsSwap!==!1&&(E=_,_=_===o?l:o))}if(p!==y.outputColorSpace||f!==y.toneMapping){p=y.outputColorSpace,f=y.toneMapping,c.defines={},Ke.getTransfer(p)===at&&(c.defines.SRGB_TRANSFER="");const x=Kv[f];x&&(c.defines[x]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(g),y.render(u,d),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),c.dispose()}}const Au=new It,_l=new Fr(1,1),Ru=new Fc,Cu=new _m,Lu=new hu,Pu=[],Du=[],Iu=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function rr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Pu[r];if(s===void 0&&(s=new Float32Array(r),Pu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ks(n,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function ix(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),bt(t,i)}}function nx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),bt(t,i)}}function rx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Iu.set(i),n.uniformMatrix4fv(this.addr,!1,Iu),bt(t,i)}}function sx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function hx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function px(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(_l.compareFunction=t.isReversedDepthBuffer()?Wo:Go,s=_l):s=Au,t.setTexture2D(e||s,r)}function fx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Cu,r)}function mx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Lu,r)}function gx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ru,r)}function vx(n){switch(n){case 5126:return Jv;case 35664:return Qv;case 35665:return ex;case 35666:return tx;case 35674:return ix;case 35675:return nx;case 35676:return rx;case 5124:case 35670:return sx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return hx;case 36294:return cx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function xx(n,e){n.uniform1fv(this.addr,e)}function yx(n,e){const t=rr(e,this.size,2);n.uniform2fv(this.addr,t)}function _x(n,e){const t=rr(e,this.size,3);n.uniform3fv(this.addr,t)}function wx(n,e){const t=rr(e,this.size,4);n.uniform4fv(this.addr,t)}function Mx(n,e){const t=rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bx(n,e){const t=rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sx(n,e){const t=rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ex(n,e){n.uniform1iv(this.addr,e)}function Tx(n,e){n.uniform2iv(this.addr,e)}function Ax(n,e){n.uniform3iv(this.addr,e)}function Rx(n,e){n.uniform4iv(this.addr,e)}function Cx(n,e){n.uniform1uiv(this.addr,e)}function Lx(n,e){n.uniform2uiv(this.addr,e)}function Px(n,e){n.uniform3uiv(this.addr,e)}function Dx(n,e){n.uniform4uiv(this.addr,e)}function Ix(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=_l:a=Au;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Nx(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Cu,s[a])}function Ux(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Lu,s[a])}function Ox(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ru,s[a])}function kx(n){switch(n){case 5126:return xx;case 35664:return yx;case 35665:return _x;case 35666:return wx;case 35674:return Mx;case 35675:return bx;case 35676:return Sx;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Lx;case 36295:return Px;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Ox}}class Fx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vx(t.type)}}class Bx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kx(t.type)}}class zx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function Ou(n,e){n.seq.push(e),n.map[e.id]=e}function Hx(n,e,t){const i=n.name,r=i.length;for(wl.lastIndex=0;;){const s=wl.exec(i),a=wl.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){Ou(t,h===void 0?new Fx(o,n,e):new Bx(o,n,e));break}else{let c=t.map[o];c===void 0&&(c=new zx(o),Ou(t,c)),t=c}}}class Zs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Hx(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ku(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Vx=37297;let Gx=0;function Wx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Fu=new We;function Xx(n){Ke._getMatrix(Fu,Ke.workingColorSpace,n);const e=`mat3( ${Fu.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case ws:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Wx(n.getShaderSource(e),a)}else return r}function qx(n,e){const t=Xx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const jx={[fc]:"Linear",[mc]:"Reinhard",[gc]:"Cineon",[vc]:"ACESFilmic",[yc]:"AgX",[_c]:"Neutral",[xc]:"Custom"};function $x(n,e){const t=jx[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Js=new ne;function Yx(){Ke.getLuminanceCoefficients(Js);const n=Js.x.toFixed(4),e=Js.y.toFixed(4),t=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Zx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Jx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zr(n){return n!==""}function zu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(n){return n.replace(Qx,ty)}const ey=new Map;function ty(n,e){let t=qe[e];if(t===void 0){const i=ey.get(e);if(i!==void 0)t=qe[i],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ml(t)}const iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(n){return n.replace(iy,ny)}function ny(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const ry={[ds]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function sy(n){return ry[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ay={[mn]:"ENVMAP_TYPE_CUBE",[Fn]:"ENVMAP_TYPE_CUBE",[ps]:"ENVMAP_TYPE_CUBE_UV"};function oy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":ay[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const ly={[Fn]:"ENVMAP_MODE_REFRACTION"};function hy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cy={[pc]:"ENVMAP_BLENDING_MULTIPLY",[Zf]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function uy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cy[n.combine]||"ENVMAP_BLENDING_NONE"}function dy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function py(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=sy(t),h=oy(t),c=hy(t),u=uy(t),d=dy(t),p=Kx(t),f=Zx(s),v=r.createProgram();let m,g,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),g.length>0&&(g+=`
`)):(m=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),g=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?qe.tonemapping_pars_fragment:"",t.toneMapping!==wi?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Yx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=Ml(a),a=zu(a,t),a=Hu(a,t),o=Ml(o),o=zu(o,t),o=Hu(o,t),a=Vu(a),o=Vu(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===xn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=M+m+a,y=M+g+o,w=ku(r,r.VERTEX_SHADER,S),E=ku(r,r.FRAGMENT_SHADER,y);r.attachShader(v,w),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function _(T){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",D=r.getShaderInfoLog(w)||"",I=r.getShaderInfoLog(E)||"",O=L.trim(),z=D.trim(),F=I.trim();let K=!0,$=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,w,E);else{const ee=Bu(r,w,"vertex"),le=Bu(r,E,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+ee+`
`+le)}else O!==""?Ge("WebGLProgram: Program Info Log:",O):(z===""||F==="")&&($=!1);$&&(T.diagnostics={runnable:K,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:F,prefix:g}})}r.deleteShader(w),r.deleteShader(E),x=new Zs(r,v),A=Jx(r,v)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let A;this.getAttributes=function(){return A===void 0&&_(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(v,Vx)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}let fy=0;class my{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new gy(e),t.set(e,i)),i}}class gy{constructor(e){this.id=fy++,this.code=e,this.usedTimes=0}}function vy(n){return n===vn||n===ys||n===_s}function xy(n,e,t,i,r,s){const a=new Hc,o=new my,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,A,P,T,L,D){const I=T.fog,O=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=e.get(x.envMap||z,F),$=K&&K.mapping===ps?K.image.height:null,ee=p[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const le=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=le!==void 0?le.length:0;let _e=0;O.morphAttributes.position!==void 0&&(_e=1),O.morphAttributes.normal!==void 0&&(_e=2),O.morphAttributes.color!==void 0&&(_e=3);let ze,De,Xe,oe;if(ee){const wt=Ai[ee];ze=wt.vertexShader,De=wt.fragmentShader}else{ze=x.vertexShader,De=x.fragmentShader;const wt=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,wt,st),Xe=wt.id,oe=st.id}const de=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,we=L.isBatchedMesh===!0,Ne=!!x.map,Je=!!x.matcap,Re=!!K,ke=!!x.aoMap,ft=!!x.lightMap,vt=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,N=!!x.displacementMap,q=!!x.emissiveMap,X=!!x.metalnessMap,Y=!!x.roughnessMap,U=x.anisotropy>0,J=x.clearcoat>0,W=x.dispersion>0,R=x.retroreflectivity>0,b=x.iridescence>0,V=x.sheen>0,G=x.transmission>0,B=U&&!!x.anisotropyMap,te=J&&!!x.clearcoatMap,Z=J&&!!x.clearcoatNormalMap,H=J&&!!x.clearcoatRoughnessMap,ae=b&&!!x.iridescenceMap,pe=b&&!!x.iridescenceThicknessMap,fe=V&&!!x.sheenColorMap,ce=V&&!!x.sheenRoughnessMap,Ue=!!x.specularMap,Ee=!!x.specularColorMap,Be=!!x.specularIntensityMap,he=G&&!!x.transmissionMap,k=G&&!!x.thicknessMap,re=!!x.gradientMap,ue=!!x.alphaMap,xe=x.alphaTest>0,Ce=!!x.alphaHash,me=!!x.extensions;let He=wi;x.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(He=n.toneMapping);const Te={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:ze,fragmentShader:De,defines:x.defines,customVertexShaderID:Xe,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:we,batchingColor:we&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:Je,envMap:Re,envMapMode:Re&&K.mapping,envMapCubeUVHeight:$,aoMap:ke,lightMap:ft,bumpMap:vt,normalMap:ct,displacementMap:N,emissiveMap:q,normalMapObjectSpace:ct&&x.normalMapType===tm,normalMapTangentSpace:ct&&x.normalMapType===Cc,packedNormalMap:ct&&x.normalMapType===Cc&&vy(x.normalMap.format),metalnessMap:X,roughnessMap:Y,anisotropy:U,anisotropyMap:B,clearcoat:J,clearcoatMap:te,clearcoatNormalMap:Z,clearcoatRoughnessMap:H,dispersion:W,retroreflection:R,iridescence:b,iridescenceMap:ae,iridescenceThicknessMap:pe,sheen:V,sheenColorMap:fe,sheenRoughnessMap:ce,specularMap:Ue,specularColorMap:Ee,specularIntensityMap:Be,transmission:G,transmissionMap:he,thicknessMap:k,gradientMap:re,opaque:x.transparent===!1&&x.blending===br&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:xe,alphaHash:Ce,combine:x.combine,mapUv:Ne&&f(x.map.channel),aoMapUv:ke&&f(x.aoMap.channel),lightMapUv:ft&&f(x.lightMap.channel),bumpMapUv:vt&&f(x.bumpMap.channel),normalMapUv:ct&&f(x.normalMap.channel),displacementMapUv:N&&f(x.displacementMap.channel),emissiveMapUv:q&&f(x.emissiveMap.channel),metalnessMapUv:X&&f(x.metalnessMap.channel),roughnessMapUv:Y&&f(x.roughnessMap.channel),anisotropyMapUv:B&&f(x.anisotropyMap.channel),clearcoatMapUv:te&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:Z&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(x.sheenRoughnessMap.channel),specularMapUv:Ue&&f(x.specularMap.channel),specularColorMapUv:Ee&&f(x.specularColorMap.channel),specularIntensityMapUv:Be&&f(x.specularIntensityMap.channel),transmissionMapUv:he&&f(x.transmissionMap.channel),thicknessMapUv:k&&f(x.thicknessMap.channel),alphaMapUv:ue&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ct||U),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ne||ue),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:_e,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:q&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ft,flipSided:x.side===kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&x.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function m(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)A.push(P),A.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(A,x),M(A,x),A.push(n.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function g(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function M(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){const A=p[x.type];let P;if(A){const T=Ai[A];P=Hm.clone(T.uniforms)}else P=x.uniforms;return P}function y(x,A){let P=c.get(A);return P!==void 0?++P.usedTimes:(P=new py(n,A,x,r),h.push(P),c.set(A,P)),P}function w(x){if(--x.usedTimes===0){const A=h.indexOf(x);h[A]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function _(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:S,acquireProgram:y,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:_}}function yy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function _y(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,v,m,g){let M=n[e];return M===void 0?(M={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},n[e]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=f,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,p,f,v,m,g,M){M.reversedDepth===!0&&(m=-m);const S=o(d,p,f,v,m,g);f.transmission>0?i.push(S):f.transparent===!0?r.push(S):t.push(S)}function h(d,p,f,v,m,g){const M=o(d,p,f,v,m,g);f.transmission>0?i.unshift(M):f.transparent===!0?r.unshift(M):t.unshift(M)}function c(d,p){t.length>1&&t.sort(d||_y),i.length>1&&i.sort(p||Wu),r.length>1&&r.sort(p||Wu)}function u(){for(let d=e,p=n.length;d<p;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:h,finish:u,sort:c}}function wy(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Xu,n.set(i,[a])):r>=s.length?(a=new Xu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function My(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new et};break;case"SpotLight":t={position:new ne,direction:new ne,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return n[e.id]=t,t}}}function by(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Sy=0;function Ey(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ty(n){const e=new My,t=by(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ne);const r=new ne,s=new gt,a=new gt;function o(h){let c=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,f=0,v=0,m=0,g=0,M=0,S=0,y=0,w=0,E=0,_=0,x=0,A=0,P=0;h.sort(Ey);for(let L=0,D=h.length;L<D;L++){const I=h[L],O=I.color,z=I.intensity,F=I.distance;let K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===vn?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=O.r*z,u+=O.g*z,d+=O.b*z;else if(I.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(I.sh.coefficients[$],z);P++}else if(I.isSunLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ee=I.shadow,le=t.get(I);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[f]=le,i.sunShadowMap[f]=K;const ye=ee.getViewportCount();for(let _e=0;_e<ye;_e++)i.sunShadowMatrix[v+_e]=ee.getMatrix(_e),i.sunShadowCascade[v+_e]=ee._cascadeData[_e];v+=ye,f++}i.sun[p]=$,p++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ee=I.shadow,le=t.get(I);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=$,m++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(O).multiplyScalar(z),$.distance=F,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[M]=$;const ee=I.shadow;if(I.map&&(i.spotLightMap[x]=I.map,x++,ee.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[M]=ee.matrix,I.castShadow){const le=t.get(I);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,i.spotShadow[M]=le,i.spotShadowMap[M]=K,_++}M++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(O).multiplyScalar(z),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=$,S++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const ee=I.shadow,le=t.get(I);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,le.shadowCameraNear=ee.camera.near,le.shadowCameraFar=ee.camera.far,i.pointShadow[g]=le,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=I.shadow.matrix,E++}i.point[g]=$,g++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(z),$.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[y]=$,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;const T=i.hash;(T.sunLength!==p||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==M||T.rectAreaLength!==S||T.hemiLength!==y||T.numSunShadows!==f||T.numDirectionalShadows!==w||T.numPointShadows!==E||T.numSpotShadows!==_||T.numSpotMaps!==x||T.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=m,i.spot.length=M,i.rectArea.length=S,i.point.length=g,i.hemi.length=y,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+x-A,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,T.sunLength=p,T.directionalLength=m,T.pointLength=g,T.spotLength=M,T.rectAreaLength=S,T.hemiLength=y,T.numSunShadows=f,T.numDirectionalShadows=w,T.numPointShadows=E,T.numSpotShadows=_,T.numSpotMaps=x,T.numLightProbes=P,i.version=Sy++)}function l(h,c){let u=0,d=0,p=0,f=0,v=0,m=0;const g=c.matrixWorldInverse;for(let M=0,S=h.length;M<S;M++){const y=h[M];if(y.isSunLight){const w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(y.isSpotLight){const w=i.spot[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function qu(n){const e=new Ty(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){r.push(d)}function h(){e.setup(t)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Ay(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new qu(n),e.set(r,[o])):s>=a.length?(o=new qu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cy=`uniform sampler2D shadow_pass;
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
}`,Ly=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],Py=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],ju=new gt,Hr=new ne,bl=new ne;function Dy(n,e,t){let i=new nu;const r=new Ze,s=new Ze,a=new rt,o=new Wm,l=new Xm,h={},c=t.maxTextureSize,u={[fn]:kt,[kt]:fn,[Ft]:Ft},d=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Ry,fragmentShader:Cy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const f=new Ot;f.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new zt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let g=this.type;this.render=function(E,_,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===kf&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);const A=n.getRenderTarget(),P=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Pi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=g!==this.type;D&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=E.length;I<O;I++){const z=E[I],F=z.shadow;if(F===void 0){Ge("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const K=F.getFrameExtents();r.multiply(K),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/K.x),r.x=s.x*K.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/K.y),r.y=s.y*K.y,F.mapSize.y=s.y));const $=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=$,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Mr){if(z.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new di(r.x,r.y,{format:vn,type:bi,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new Fr(r.x,r.y,ui),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=Ni,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Et,F.map.depthTexture.magFilter=Et}else z.isPointLight?(F.map=new Tu(r.x),F.map.depthTexture=new Bm(r.x,Mi)):(F.map=new di(r.x,r.y),F.map.depthTexture=new Fr(r.x,r.y,Mi)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=Ni,this.type===ds?(F.map.depthTexture.compareFunction=$?Wo:Go,F.map.depthTexture.minFilter=Tt,F.map.depthTexture.magFilter=Tt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Et,F.map.depthTexture.magFilter=Et);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const ee=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,x);for(let le=0;le<ee;le++){const ye=F.getCamera(le);if(z.isPointLight){const _e=F.camera,ze=F.matrix,De=z.distance||_e.far;De!==_e.far&&(_e.far=De,_e.updateProjectionMatrix()),Hr.setFromMatrixPosition(z.matrixWorld),_e.position.copy(Hr),bl.copy(_e.position),bl.add(Ly[le]),_e.up.copy(Py[le]),_e.lookAt(bl),_e.updateMatrixWorld(),ze.makeTranslation(-Hr.x,-Hr.y,-Hr.z),ju.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ju,_e.coordinateSystem,_e.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,le),n.clear();else{le===0&&(n.setRenderTarget(F.map),n.clear());const _e=F.getViewport(le);a.set(s.x*_e.x,s.y*_e.y,s.x*_e.z,s.y*_e.w),L.viewport(a)}i=F.getFrustum(le),y(_,x,ye,z,this.type)}F.isPointLightShadow!==!0&&this.type===Mr&&M(F,x),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,P,T)};function M(E,_){const x=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new di(r.x,r.y,{format:vn,type:bi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,x,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,x,p,v,null)}function S(E,_,x,A){let P=null;const T=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)P=T;else if(P=x.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=P.uuid,D=_.uuid;let I=h[L];I===void 0&&(I={},h[L]=I);let O=I[D];O===void 0&&(O=P.clone(),I[D]=O,_.addEventListener("dispose",w)),P=O}if(P.visible=_.visible,P.wireframe=_.wireframe,A===Mr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=n.properties.get(P);L.light=x}return P}function y(E,_,x,A,P){if(E.visible===!1)return;if(E.layers.test(_.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Mr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);const L=e.update(E),D=E.material;if(Array.isArray(D)){const I=L.groups;for(let O=0,z=I.length;O<z;O++){const F=I[O],K=D[F.materialIndex];if(K&&K.visible){const $=S(E,K,A,P);E.onBeforeShadow(n,E,_,x,L,$,F),n.renderBufferDirect(x,null,L,$,E,F),E.onAfterShadow(n,E,_,x,L,$,F)}}}else if(D.visible){const I=S(E,D,A,P);E.onBeforeShadow(n,E,_,x,L,I,null),n.renderBufferDirect(x,null,L,I,E,null),E.onAfterShadow(n,E,_,x,L,I,null)}}const T=E.children;for(let L=0,D=T.length;L<D;L++)y(T[L],_,x,A,P)}function w(E){E.target.removeEventListener("dispose",w);for(const _ in h){const x=h[_],A=E.target.uuid;A in x&&(x[A].dispose(),delete x[A])}}}function Iy(n,e){function t(){let k=!1;const re=new rt;let ue=null;const xe=new rt(0,0,0,0);return{setMask:function(Ce){ue!==Ce&&!k&&(n.colorMask(Ce,Ce,Ce,Ce),ue=Ce)},setLocked:function(Ce){k=Ce},setClear:function(Ce,me,He,Te,wt){wt===!0&&(Ce*=Te,me*=Te,He*=Te),re.set(Ce,me,He,Te),xe.equals(re)===!1&&(n.clearColor(Ce,me,He,Te),xe.copy(re))},reset:function(){k=!1,ue=null,xe.set(-1,0,0,0)}}}function i(){let k=!1,re=!1,ue=null,xe=null,Ce=null;return{setReversed:function(me){if(re!==me){const He=e.get("EXT_clip_control");me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),re=me;const Te=Ce;Ce=null,this.setClear(Te)}},getReversed:function(){return re},setTest:function(me){me?de(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(me){ue!==me&&!k&&(n.depthMask(me),ue=me)},setFunc:function(me){if(re&&(me=pm[me]),xe!==me){switch(me){case ja:n.depthFunc(n.NEVER);break;case $a:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case Ja:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=me}},setLocked:function(me){k=me},setClear:function(me){Ce!==me&&(Ce=me,re&&(me=1-me),n.clearDepth(me))},reset:function(){k=!1,ue=null,xe=null,Ce=null,re=!1}}}function r(){let k=!1,re=null,ue=null,xe=null,Ce=null,me=null,He=null,Te=null,wt=null;return{setTest:function(st){k||(st?de(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(st){re!==st&&!k&&(n.stencilMask(st),re=st)},setFunc:function(st,hi,yi){(ue!==st||xe!==hi||Ce!==yi)&&(n.stencilFunc(st,hi,yi),ue=st,xe=hi,Ce=yi)},setOp:function(st,hi,yi){(me!==st||He!==hi||Te!==yi)&&(n.stencilOp(st,hi,yi),me=st,He=hi,Te=yi)},setLocked:function(st){k=st},setClear:function(st){wt!==st&&(n.clearStencil(st),wt=st)},reset:function(){k=!1,re=null,ue=null,xe=null,Ce=null,me=null,He=null,Te=null,wt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,h=new WeakMap;let c={},u={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,M=null,S=null,y=null,w=null,E=null,_=null,x=new et(0,0,0),A=0,P=!1,T=null,L=null,D=null,I=null,O=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,K=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec($)[1]),F=K>=1):$.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=K>=2);let ee=null,le={};const ye=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),ze=new rt().fromArray(ye),De=new rt().fromArray(_e);function Xe(k,re,ue,xe){const Ce=new Uint8Array(4),me=n.createTexture();n.bindTexture(k,me),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<ue;He++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(re+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return me}const oe={};oe[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(Sr),vt(!1),ct(sc),de(n.CULL_FACE),ke(Pi);function de(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function Se(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function Pe(k,re){return d[k]!==re?(n.bindFramebuffer(k,re),d[k]=re,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=re),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=re),!0):!1}function we(k,re){let ue=f,xe=!1;if(k){ue=p.get(re),ue===void 0&&(ue=[],p.set(re,ue));const Ce=k.textures;if(ue.length!==Ce.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let me=0,He=Ce.length;me<He;me++)ue[me]=n.COLOR_ATTACHMENT0+me;ue.length=Ce.length,xe=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,xe=!0);xe&&n.drawBuffers(ue)}function Ne(k){return v!==k?(n.useProgram(k),v=k,!0):!1}const Je={[ci]:n.FUNC_ADD,[Ff]:n.FUNC_SUBTRACT,[Bf]:n.FUNC_REVERSE_SUBTRACT};Je[zf]=n.MIN,Je[Hf]=n.MAX;const Re={[hc]:n.ZERO,[Zt]:n.ONE,[Vf]:n.SRC_COLOR,[uc]:n.SRC_ALPHA,[qf]:n.SRC_ALPHA_SATURATE,[Xf]:n.DST_COLOR,[Gf]:n.DST_ALPHA,[cc]:n.ONE_MINUS_SRC_COLOR,[Jt]:n.ONE_MINUS_SRC_ALPHA,[dc]:n.ONE_MINUS_DST_COLOR,[Wf]:n.ONE_MINUS_DST_ALPHA,[jf]:n.CONSTANT_COLOR,[$f]:n.ONE_MINUS_CONSTANT_COLOR,[Yf]:n.CONSTANT_ALPHA,[Kf]:n.ONE_MINUS_CONSTANT_ALPHA};function ke(k,re,ue,xe,Ce,me,He,Te,wt,st){if(k===Pi){m===!0&&(Se(n.BLEND),m=!1);return}if(m===!1&&(de(n.BLEND),m=!0),k!==kn){if(k!==g||st!==P){if((M!==ci||w!==ci)&&(n.blendEquation(n.FUNC_ADD),M=ci,w=ci),st)switch(k){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFunc(n.ONE,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",k);break}else switch(k){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case oc:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",k);break}S=null,y=null,E=null,_=null,x.set(0,0,0),A=0,g=k,P=st}return}Ce=Ce||re,me=me||ue,He=He||xe,(re!==M||Ce!==w)&&(n.blendEquationSeparate(Je[re],Je[Ce]),M=re,w=Ce),(ue!==S||xe!==y||me!==E||He!==_)&&(n.blendFuncSeparate(Re[ue],Re[xe],Re[me],Re[He]),S=ue,y=xe,E=me,_=He),(Te.equals(x)===!1||wt!==A)&&(n.blendColor(Te.r,Te.g,Te.b,wt),x.copy(Te),A=wt),g=k,P=!1}function ft(k,re){k.side===Ft?Se(n.CULL_FACE):de(n.CULL_FACE);let ue=k.side===kt;re&&(ue=!ue),vt(ue),k.blending===br&&k.transparent===!1?ke(Pi):ke(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);const xe=k.stencilWrite;o.setTest(xe),xe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),q(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(k){T!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),T=k)}function ct(k){k!==Uf?(de(n.CULL_FACE),k!==L&&(k===sc?n.cullFace(n.BACK):k===Of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),L=k}function N(k){k!==D&&(F&&n.lineWidth(k),D=k)}function q(k,re,ue){k?(de(n.POLYGON_OFFSET_FILL),(I!==re||O!==ue)&&(I=re,O=ue,a.getReversed()&&(re=-re),n.polygonOffset(re,ue))):Se(n.POLYGON_OFFSET_FILL)}function X(k){k?de(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Y(k){k===void 0&&(k=n.TEXTURE0+z-1),ee!==k&&(n.activeTexture(k),ee=k)}function U(k,re,ue){ue===void 0&&(ee===null?ue=n.TEXTURE0+z-1:ue=ee);let xe=le[ue];xe===void 0&&(xe={type:void 0,texture:void 0},le[ue]=xe),(xe.type!==k||xe.texture!==re)&&(ee!==ue&&(n.activeTexture(ue),ee=ue),n.bindTexture(k,re||oe[k]),xe.type=k,xe.texture=re)}function J(){const k=le[ee];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function W(){try{n.compressedTexImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function b(){try{n.texSubImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function V(){try{n.texSubImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function B(){try{n.compressedTexSubImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function te(){try{n.texStorage2D(...arguments)}catch(k){it("WebGLState:",k)}}function Z(){try{n.texStorage3D(...arguments)}catch(k){it("WebGLState:",k)}}function H(){try{n.texImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function ae(){try{n.texImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function pe(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function fe(k,re){u[k]!==re&&(n.pixelStorei(k,re),u[k]=re)}function ce(k){ze.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ze.copy(k))}function Ue(k){De.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),De.copy(k))}function Ee(k,re){let ue=h.get(re);ue===void 0&&(ue=new WeakMap,h.set(re,ue));let xe=ue.get(k);xe===void 0&&(xe=n.getUniformBlockIndex(re,k.name),ue.set(k,xe))}function Be(k,re){const ue=h.get(re).get(k);l.get(re)!==ue&&(n.uniformBlockBinding(re,ue,k.__bindingPointIndex),l.set(re,ue))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},u={},ee=null,le={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,M=null,S=null,y=null,w=null,E=null,_=null,x=new et(0,0,0),A=0,P=!1,T=null,L=null,D=null,I=null,O=null,ze.set(0,0,n.canvas.width,n.canvas.height),De.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:Se,bindFramebuffer:Pe,drawBuffers:we,useProgram:Ne,setBlending:ke,setMaterial:ft,setFlipSided:vt,setCullFace:ct,setLineWidth:N,setPolygonOffset:q,setScissorTest:X,activeTexture:Y,bindTexture:U,unbindTexture:J,compressedTexImage2D:W,compressedTexImage3D:R,texImage2D:H,texImage3D:ae,pixelStorei:fe,getParameter:pe,updateUBOMapping:Ee,uniformBlockBinding:Be,texStorage2D:te,texStorage3D:Z,texSubImage2D:b,texSubImage3D:V,compressedTexSubImage2D:G,compressedTexSubImage3D:B,scissor:ce,viewport:Ue,reset:he}}function Ny(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ze,c=new WeakMap,u=new Set;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,b){return f?new OffscreenCanvas(R,b):bs("canvas")}function m(R,b,V){let G=1;const B=W(R);if((B.width>V||B.height>V)&&(G=V/Math.max(B.width,B.height)),G<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const te=Math.floor(G*B.width),Z=Math.floor(G*B.height);d===void 0&&(d=v(te,Z));const H=b?v(te,Z):d;return H.width=te,H.height=Z,H.getContext("2d").drawImage(R,0,0,te,Z),Ge("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+te+"x"+Z+")."),H}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),R;return R}function g(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,b,V,G,B,te=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z;G&&(Z=e.get("EXT_texture_norm16"),Z||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=b;if(b===n.RED&&(V===n.FLOAT&&(H=n.R32F),V===n.HALF_FLOAT&&(H=n.R16F),V===n.UNSIGNED_BYTE&&(H=n.R8),V===n.UNSIGNED_SHORT&&Z&&(H=Z.R16_EXT),V===n.SHORT&&Z&&(H=Z.R16_SNORM_EXT)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(H=n.R8UI),V===n.UNSIGNED_SHORT&&(H=n.R16UI),V===n.UNSIGNED_INT&&(H=n.R32UI),V===n.BYTE&&(H=n.R8I),V===n.SHORT&&(H=n.R16I),V===n.INT&&(H=n.R32I)),b===n.RG&&(V===n.FLOAT&&(H=n.RG32F),V===n.HALF_FLOAT&&(H=n.RG16F),V===n.UNSIGNED_BYTE&&(H=n.RG8),V===n.UNSIGNED_SHORT&&Z&&(H=Z.RG16_EXT),V===n.SHORT&&Z&&(H=Z.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(H=n.RG8UI),V===n.UNSIGNED_SHORT&&(H=n.RG16UI),V===n.UNSIGNED_INT&&(H=n.RG32UI),V===n.BYTE&&(H=n.RG8I),V===n.SHORT&&(H=n.RG16I),V===n.INT&&(H=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(H=n.RGB8UI),V===n.UNSIGNED_SHORT&&(H=n.RGB16UI),V===n.UNSIGNED_INT&&(H=n.RGB32UI),V===n.BYTE&&(H=n.RGB8I),V===n.SHORT&&(H=n.RGB16I),V===n.INT&&(H=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),V===n.UNSIGNED_INT&&(H=n.RGBA32UI),V===n.BYTE&&(H=n.RGBA8I),V===n.SHORT&&(H=n.RGBA16I),V===n.INT&&(H=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_SHORT&&Z&&(H=Z.RGB16_EXT),V===n.SHORT&&Z&&(H=Z.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),b===n.RGBA){const ae=te?ws:Ke.getTransfer(B);V===n.FLOAT&&(H=n.RGBA32F),V===n.HALF_FLOAT&&(H=n.RGBA16F),V===n.UNSIGNED_BYTE&&(H=ae===at?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&Z&&(H=Z.RGBA16_EXT),V===n.SHORT&&Z&&(H=Z.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function w(R,b){let V;return R?b===null||b===Mi||b===Tr?V=n.DEPTH24_STENCIL8:b===ui?V=n.DEPTH32F_STENCIL8:b===Er&&(V=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===Tr?V=n.DEPTH_COMPONENT24:b===ui?V=n.DEPTH_COMPONENT32F:b===Er&&(V=n.DEPTH_COMPONENT16),V}function E(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Et&&R.minFilter!==Tt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function _(R){const b=R.target;b.removeEventListener("dispose",_),A(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&u.delete(b)}function x(R){const b=R.target;b.removeEventListener("dispose",x),T(b)}function A(R){const b=i.get(R);if(b.__webglInit===void 0)return;const V=R.source,G=p.get(V);if(G){const B=G[b.__cacheKey];B.usedTimes--,B.usedTimes===0&&P(R),Object.keys(G).length===0&&p.delete(V)}i.remove(R)}function P(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const V=R.source,G=p.get(V);delete G[b.__cacheKey],a.memory.textures--}function T(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let B=0;B<b.__webglFramebuffer[G].length;B++)n.deleteFramebuffer(b.__webglFramebuffer[G][B]);else n.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)n.deleteFramebuffer(b.__webglFramebuffer[G]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=R.textures;for(let G=0,B=V.length;G<B;G++){const te=i.get(V[G]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(V[G])}i.remove(R)}let L=0;function D(){L=0}function I(){return L}function O(R){L=R}function z(){const R=L;return R>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function F(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function K(R,b){const V=i.get(R);if(R.isVideoTexture&&U(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const G=R.image;if(G===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function $(R,b){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Se(V,R,b);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function ee(R,b){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Se(V,R,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function le(R,b){const V=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&V.__version!==R.version){Pe(V,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const ye={[io]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[no]:n.MIRRORED_REPEAT},_e={[Et]:n.NEAREST,[Qf]:n.NEAREST_MIPMAP_NEAREST,[fs]:n.NEAREST_MIPMAP_LINEAR,[Tt]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},ze={[nm]:n.NEVER,[lm]:n.ALWAYS,[rm]:n.LESS,[Go]:n.LEQUAL,[sm]:n.EQUAL,[Wo]:n.GEQUAL,[am]:n.GREATER,[om]:n.NOTEQUAL};function De(R,b){if(b.type===ui&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Tt||b.magFilter===ro||b.magFilter===fs||b.magFilter===Ii||b.minFilter===Tt||b.minFilter===ro||b.minFilter===fs||b.minFilter===Ii)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ye[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ye[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ye[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,_e[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,_e[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ze[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Et||b.minFilter!==fs&&b.minFilter!==Ii||b.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Xe(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",_));const G=b.source;let B=p.get(G);B===void 0&&(B={},p.set(G,B));const te=F(b);if(te!==R.__cacheKey){B[te]===void 0&&(B[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),B[te].usedTimes++;const Z=B[R.__cacheKey];Z!==void 0&&(B[R.__cacheKey].usedTimes--,Z.usedTimes===0&&P(b)),R.__cacheKey=te,R.__webglTexture=B[te].texture}return V}function oe(R,b,V){return Math.floor(Math.floor(R/V)/b)}function de(R,b,V,G){const B=R.updateRanges;if(B.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,G,b.data);else{B.sort((pe,fe)=>pe.start-fe.start);let te=0;for(let pe=1;pe<B.length;pe++){const fe=B[te],ce=B[pe],Ue=fe.start+fe.count,Ee=oe(ce.start,b.width,4),Be=oe(fe.start,b.width,4);ce.start<=Ue+1&&Ee===Be&&oe(ce.start+ce.count-1,b.width,4)===Ee?fe.count=Math.max(fe.count,ce.start+ce.count-fe.start):(++te,B[te]=ce)}B.length=te+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),H=t.getParameter(n.UNPACK_SKIP_PIXELS),ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let pe=0,fe=B.length;pe<fe;pe++){const ce=B[pe],Ue=Math.floor(ce.start/4),Ee=Math.ceil(ce.count/4),Be=Ue%b.width,he=Math.floor(Ue/b.width),k=Ee;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(n.UNPACK_SKIP_ROWS,he),t.texSubImage2D(n.TEXTURE_2D,0,Be,he,k,1,V,G,b.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,H),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function Se(R,b,V){let G=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=n.TEXTURE_3D);const B=Xe(R,b),te=b.source;t.bindTexture(G,R.__webglTexture,n.TEXTURE0+V);const Z=i.get(te);if(te.version!==Z.__version||B===!0){if(t.activeTexture(n.TEXTURE0+V),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){const re=Ke.getPrimaries(Ke.workingColorSpace),ue=b.colorSpace===ji?null:Ke.getPrimaries(b.colorSpace),xe=b.colorSpace===ji||re===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let H=m(b.image,!1,r.maxTextureSize);H=J(b,H);const ae=s.convert(b.format,b.colorSpace),pe=s.convert(b.type);let fe=y(b.internalFormat,ae,pe,b.normalized,b.colorSpace,b.isVideoTexture);De(G,b);let ce;const Ue=b.mipmaps,Ee=b.isVideoTexture!==!0,Be=Z.__version===void 0||B===!0,he=te.dataReady,k=E(b,H);if(b.isDepthTexture)fe=w(b.format===gn,b.type),Be&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,fe,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,fe,H.width,H.height,0,ae,pe,null));else if(b.isDataTexture)if(Ue.length>0){Ee&&Be&&t.texStorage2D(n.TEXTURE_2D,k,fe,Ue[0].width,Ue[0].height);for(let re=0,ue=Ue.length;re<ue;re++)ce=Ue[re],Ee?he&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ce.width,ce.height,ae,pe,ce.data):t.texImage2D(n.TEXTURE_2D,re,fe,ce.width,ce.height,0,ae,pe,ce.data);b.generateMipmaps=!1}else Ee?(Be&&t.texStorage2D(n.TEXTURE_2D,k,fe,H.width,H.height),he&&de(b,H,ae,pe)):t.texImage2D(n.TEXTURE_2D,0,fe,H.width,H.height,0,ae,pe,H.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ee&&Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,k,fe,Ue[0].width,Ue[0].height,H.depth);for(let re=0,ue=Ue.length;re<ue;re++)if(ce=Ue[re],b.format!==ei)if(ae!==null)if(Ee){if(he)if(b.layerUpdates.size>0){const xe=xu(ce.width,ce.height,b.format,b.type);for(const Ce of b.layerUpdates){const me=ce.data.subarray(Ce*xe/ce.data.BYTES_PER_ELEMENT,(Ce+1)*xe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Ce,ce.width,ce.height,1,ae,me)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ce.width,ce.height,H.depth,ae,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,fe,ce.width,ce.height,H.depth,0,ce.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ce.width,ce.height,H.depth,ae,pe,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,fe,ce.width,ce.height,H.depth,0,ae,pe,ce.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ee&&Be&&t.texStorage2D(n.TEXTURE_2D,k,fe,Ue[0].width,Ue[0].height);for(let re=0,ue=Ue.length;re<ue;re++)ce=Ue[re],b.format!==ei?ae!==null?Ee?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,ce.width,ce.height,ae,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,re,fe,ce.width,ce.height,0,ce.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?he&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ce.width,ce.height,ae,pe,ce.data):t.texImage2D(n.TEXTURE_2D,re,fe,ce.width,ce.height,0,ae,pe,ce.data)}else if(b.isDataArrayTexture)if(Ee){if(Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,k,fe,H.width,H.height,H.depth),he)if(b.layerUpdates.size>0){const re=xu(H.width,H.height,b.format,b.type);for(const ue of b.layerUpdates){const xe=H.data.subarray(ue*re/H.data.BYTES_PER_ELEMENT,(ue+1)*re/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,H.width,H.height,1,ae,pe,xe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ae,pe,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,H.width,H.height,H.depth,0,ae,pe,H.data);else if(b.isData3DTexture)Ee?(Be&&t.texStorage3D(n.TEXTURE_3D,k,fe,H.width,H.height,H.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ae,pe,H.data)):t.texImage3D(n.TEXTURE_3D,0,fe,H.width,H.height,H.depth,0,ae,pe,H.data);else if(b.isFramebufferTexture){if(Be)if(Ee)t.texStorage2D(n.TEXTURE_2D,k,fe,H.width,H.height);else{let re=H.width,ue=H.height;for(let xe=0;xe<k;xe++)t.texImage2D(n.TEXTURE_2D,xe,fe,re,ue,0,ae,pe,null),re>>=1,ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),H.parentNode!==re){re.appendChild(H),u.add(b),re.onpaint=ue=>{const xe=ue.changedElements;for(const Ce of u)xe.includes(Ce.image)&&(Ce.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,H);else{const ue=n.RGBA,xe=n.RGBA,Ce=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ue,xe,Ce,H)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ee&&Be){const re=W(Ue[0]);t.texStorage2D(n.TEXTURE_2D,k,fe,re.width,re.height)}for(let re=0,ue=Ue.length;re<ue;re++)ce=Ue[re],Ee?he&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ae,pe,ce):t.texImage2D(n.TEXTURE_2D,re,fe,ae,pe,ce);b.generateMipmaps=!1}else if(Ee){if(Be){const re=W(H);t.texStorage2D(n.TEXTURE_2D,k,fe,re.width,re.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,pe,H)}else t.texImage2D(n.TEXTURE_2D,0,fe,ae,pe,H);g(b)&&M(G),Z.__version=te.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pe(R,b,V){if(b.image.length!==6)return;const G=Xe(R,b),B=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);const te=i.get(B);if(B.version!==te.__version||G===!0){t.activeTexture(n.TEXTURE0+V);const Z=Ke.getPrimaries(Ke.workingColorSpace),H=b.colorSpace===ji?null:Ke.getPrimaries(b.colorSpace),ae=b.colorSpace===ji||Z===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const pe=b.isCompressedTexture||b.image[0].isCompressedTexture,fe=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let me=0;me<6;me++)!pe&&!fe?ce[me]=m(b.image[me],!0,r.maxCubemapSize):ce[me]=fe?b.image[me].image:b.image[me],ce[me]=J(b,ce[me]);const Ue=ce[0],Ee=s.convert(b.format,b.colorSpace),Be=s.convert(b.type),he=y(b.internalFormat,Ee,Be,b.normalized,b.colorSpace),k=b.isVideoTexture!==!0,re=te.__version===void 0||G===!0,ue=B.dataReady;let xe=E(b,Ue);De(n.TEXTURE_CUBE_MAP,b);let Ce;if(pe){k&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,he,Ue.width,Ue.height);for(let me=0;me<6;me++){Ce=ce[me].mipmaps;for(let He=0;He<Ce.length;He++){const Te=Ce[He];b.format!==ei?Ee!==null?k?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,he,Te.width,Te.height,0,Te.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,0,0,Te.width,Te.height,Ee,Be,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,he,Te.width,Te.height,0,Ee,Be,Te.data)}}}else{if(Ce=b.mipmaps,k&&re){Ce.length>0&&xe++;const me=W(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,he,me.width,me.height)}for(let me=0;me<6;me++)if(fe){k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ce[me].width,ce[me].height,Ee,Be,ce[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,he,ce[me].width,ce[me].height,0,Ee,Be,ce[me].data);for(let He=0;He<Ce.length;He++){const Te=Ce[He].image[me].image;k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,0,0,Te.width,Te.height,Ee,Be,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,he,Te.width,Te.height,0,Ee,Be,Te.data)}}else{k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ee,Be,ce[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,he,Ee,Be,ce[me]);for(let He=0;He<Ce.length;He++){const Te=Ce[He];k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,0,0,Ee,Be,Te.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,he,Ee,Be,Te.image[me])}}}g(b)&&M(n.TEXTURE_CUBE_MAP),te.__version=B.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function we(R,b,V,G,B,te){const Z=s.convert(V.format,V.colorSpace),H=s.convert(V.type),ae=y(V.internalFormat,Z,H,V.normalized,V.colorSpace),pe=i.get(b),fe=i.get(V);if(fe.__renderTarget=b,!pe.__hasExternalTextures){const ce=Math.max(1,b.width>>te),Ue=Math.max(1,b.height>>te);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,te,ae,ce,Ue,b.depth,0,Z,H,null):t.texImage2D(B,te,ae,ce,Ue,0,Z,H,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Y(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,B,fe.__webglTexture,0,X(b)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,B,fe.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(R,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const G=b.depthTexture,B=G&&G.isDepthTexture?G.type:null,te=w(b.stencilBuffer,B),Z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Y(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X(b),te,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,X(b),te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,te,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,R)}else{const G=b.textures;for(let B=0;B<G.length;B++){const te=G[B],Z=s.convert(te.format,te.colorSpace),H=s.convert(te.type),ae=y(te.internalFormat,Z,H,te.normalized,te.colorSpace);Y(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X(b),ae,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,X(b),ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Je(R,b,V){const G=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const B=i.get(b.depthTexture);if(B.__renderTarget=b,(!B.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G){if(B.__webglInit===void 0&&(B.__webglInit=!0,b.depthTexture.addEventListener("dispose",_)),B.__webglTexture===void 0){B.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),De(n.TEXTURE_CUBE_MAP,b.depthTexture);const pe=s.convert(b.depthTexture.format),fe=s.convert(b.depthTexture.type);let ce;b.depthTexture.format===Ni?ce=n.DEPTH_COMPONENT24:b.depthTexture.format===gn&&(ce=n.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,ce,b.width,b.height,0,pe,fe,null)}}else K(b.depthTexture,0);const te=B.__webglTexture,Z=X(b),H=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ae=b.depthTexture.format===gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ni)Y(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,H,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ae,H,te,0);else if(b.depthTexture.format===gn)Y(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,H,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ae,H,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(R){const b=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const G=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){const B=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",B)};G.addEventListener("dispose",B),b.__depthDisposeCallback=B}b.__boundDepthTexture=G}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let G=0;G<6;G++)Je(b.__webglFramebuffer[G],R,G);else{const G=R.texture.mipmaps;G&&G.length>0?Je(b.__webglFramebuffer[0],R,0):Je(b.__webglFramebuffer,R,0)}else if(V){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=n.createRenderbuffer(),Ne(b.__webglDepthbuffer[G],R,!1);else{const B=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,te)}}else{const G=R.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ne(b.__webglDepthbuffer,R,!1);else{const B=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(R,b,V){const G=i.get(R);b!==void 0&&we(G.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Re(R)}function ft(R){const b=R.texture,V=i.get(R),G=i.get(b);R.addEventListener("dispose",x);const B=R.textures,te=R.isWebGLCubeRenderTarget===!0,Z=B.length>1;if(Z||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=b.version,a.memory.textures++),te){V.__webglFramebuffer=[];for(let H=0;H<6;H++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[H]=[];for(let ae=0;ae<b.mipmaps.length;ae++)V.__webglFramebuffer[H][ae]=n.createFramebuffer()}else V.__webglFramebuffer[H]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let H=0;H<b.mipmaps.length;H++)V.__webglFramebuffer[H]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Z)for(let H=0,ae=B.length;H<ae;H++){const pe=i.get(B[H]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Y(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let H=0;H<B.length;H++){const ae=B[H];V.__webglColorRenderbuffer[H]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[H]);const pe=s.convert(ae.format,ae.colorSpace),fe=s.convert(ae.type),ce=y(ae.internalFormat,pe,fe,ae.normalized,ae.colorSpace,R.isXRRenderTarget===!0),Ue=X(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,V.__webglColorRenderbuffer[H])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ne(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),De(n.TEXTURE_CUBE_MAP,b);for(let H=0;H<6;H++)if(b.mipmaps&&b.mipmaps.length>0)for(let ae=0;ae<b.mipmaps.length;ae++)we(V.__webglFramebuffer[H][ae],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ae);else we(V.__webglFramebuffer[H],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);g(b)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Z){for(let H=0,ae=B.length;H<ae;H++){const pe=B[H],fe=i.get(pe);let ce=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,fe.__webglTexture),De(ce,pe),we(V.__webglFramebuffer,R,pe,n.COLOR_ATTACHMENT0+H,ce,0),g(pe)&&M(ce)}t.unbindTexture()}else{let H=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(H=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,G.__webglTexture),De(H,b),b.mipmaps&&b.mipmaps.length>0)for(let ae=0;ae<b.mipmaps.length;ae++)we(V.__webglFramebuffer[ae],R,b,n.COLOR_ATTACHMENT0,H,ae);else we(V.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,H,0);g(b)&&M(H),t.unbindTexture()}R.depthBuffer&&Re(R)}function vt(R){const b=R.textures;for(let V=0,G=b.length;V<G;V++){const B=b[V];if(g(B)){const te=S(R),Z=i.get(B).__webglTexture;t.bindTexture(te,Z),M(te),t.unbindTexture()}}}const ct=[],N=[];function q(R){if(R.samples>0){if(Y(R)===!1){const b=R.textures,V=R.width,G=R.height;let B=n.COLOR_BUFFER_BIT;const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=i.get(R),H=b.length>1;if(H)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer);const ae=R.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Z.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),H){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Z.__webglColorRenderbuffer[pe]);const fe=i.get(b[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,V,G,0,0,V,G,B,n.NEAREST),l===!0&&(ct.length=0,N.length=0,ct.push(n.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(ct.push(te),N.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),H)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Z.__webglColorRenderbuffer[pe]);const fe=i.get(b[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function X(R){return Math.min(r.maxSamples,R.samples)}function Y(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function U(R){const b=a.render.frame;c.get(R)!==b&&(c.set(R,b),R.update())}function J(R,b){const V=R.colorSpace,G=R.format,B=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ar&&V!==ji&&(Ke.getTransfer(V)===at?(G!==ei||B!==Qt)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",V)),b}function W(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.getTextureUnits=I,this.setTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=ee,this.setTextureCube=le,this.rebindTextures=ke,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Y,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Uy(n,e){function t(i,r=ji){let s;const a=Ke.getTransfer(r);if(i===Qt)return n.UNSIGNED_BYTE;if(i===ao)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mc)return n.BYTE;if(i===bc)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===so)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===Tc)return n.ALPHA;if(i===Ac)return n.RGB;if(i===ei)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===gn)return n.DEPTH_STENCIL;if(i===Rc)return n.RED;if(i===lo)return n.RED_INTEGER;if(i===vn)return n.RG;if(i===ho)return n.RG_INTEGER;if(i===co)return n.RGBA_INTEGER;if(i===ms||i===gs||i===vs||i===xs)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uo||i===po||i===fo||i===mo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===po)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===vo||i===xo||i===yo||i===_o||i===ys||i===wo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===go||i===vo)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===yo)return s.COMPRESSED_R11_EAC;if(i===_o)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ys)return s.COMPRESSED_RG11_EAC;if(i===wo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mo||i===bo||i===So||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===Lo||i===Po||i===Do||i===Io||i===No||i===Uo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Mo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===To)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ao)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ro)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Co)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Po)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Do)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===No)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===ko||i===Fo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Oo)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ko)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bo||i===zo||i===_s||i===Ho)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Bo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_s)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ho)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`;class Fy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ei({vertexShader:Oy,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Fa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class By extends yn{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,f=null;const v=typeof XRWebGLBinding<"u",m=new Fy,g={},M=t.getContextAttributes();let S=null,y=null;const w=[],E=[],_=new Ze;let x=null,A=null;const P=new ni;P.viewport=new rt;const T=new ni;T.viewport=new rt;const L=[P,T],D=new jm;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let de=w[oe];return de===void 0&&(de=new el,w[oe]=de),de.getTargetRaySpace()},this.getControllerGrip=function(oe){let de=w[oe];return de===void 0&&(de=new el,w[oe]=de),de.getGripSpace()},this.getHand=function(oe){let de=w[oe];return de===void 0&&(de=new el,w[oe]=de),de.getHandSpace()};function z(oe){const de=E.indexOf(oe.inputSource);if(de===-1)return;const Se=w[de];Se!==void 0&&(Se.update(oe.inputSource,oe.frame,h||a),Se.dispatchEvent({type:oe.type,data:oe.inputSource}))}function F(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",K);for(let oe=0;oe<w.length;oe++){const de=E[oe];de!==null&&(E[oe]=null,w[oe].disconnect(de))}I=null,O=null,m.reset();for(const oe in g)delete g[oe];if(e.setRenderTarget(S),p=null,d=null,u=null,r=null,y=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),A!==null){const oe=A.camera;oe.fov=A.fov,oe.zoom=A.zoom,oe.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(oe){h=oe},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(oe){if(r=oe,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",F),r.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Se=null,Pe=null;M.depth&&(Pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?gn:Ni,Se=M.stencil?Tr:Mi);const we={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(we),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new di(d.textureWidth,d.textureHeight,{format:ei,type:Qt,depthTexture:new Fr(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new di(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),Xe.setContext(r),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(oe){for(let de=0;de<oe.removed.length;de++){const Se=oe.removed[de],Pe=E.indexOf(Se);Pe>=0&&(E[Pe]=null,w[Pe].disconnect(Se))}for(let de=0;de<oe.added.length;de++){const Se=oe.added[de];let Pe=E.indexOf(Se);if(Pe===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=E.length){E.push(Se),Pe=Ne;break}else if(E[Ne]===null){E[Ne]=Se,Pe=Ne;break}if(Pe===-1)break}const we=w[Pe];we&&we.connect(Se)}}const $=new ne,ee=new ne;function le(oe,de,Se){$.setFromMatrixPosition(de.matrixWorld),ee.setFromMatrixPosition(Se.matrixWorld);const Pe=$.distanceTo(ee),we=de.projectionMatrix.elements,Ne=Se.projectionMatrix.elements,Je=we[14]/(we[10]-1),Re=we[14]/(we[10]+1),ke=(we[9]+1)/we[5],ft=(we[9]-1)/we[5],vt=(we[8]-1)/we[0],ct=(Ne[8]+1)/Ne[0],N=Je*vt,q=Je*ct,X=Pe/(-vt+ct),Y=X*-vt;if(de.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(Y),oe.translateZ(X),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),we[10]===-1)oe.projectionMatrix.copy(de.projectionMatrix),oe.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const U=Je+X,J=Re+X,W=N-Y,R=q+(Pe-Y),b=ke*Re/J*U,V=ft*Re/J*U;oe.projectionMatrix.makePerspective(W,R,b,V,U,J),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function ye(oe,de){de===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(de.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(r===null)return;let de=oe.near,Se=oe.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),D.near=T.near=P.near=de,D.far=T.far=P.far=Se,(I!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,O=D.far),D.layers.mask=oe.layers.mask|6,P.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;const Pe=oe.parent,we=D.cameras;ye(D,Pe);for(let Ne=0;Ne<we.length;Ne++)ye(we[Ne],Pe);we.length===2?le(D,P,T):D.projectionMatrix.copy(P.projectionMatrix),A===null&&oe.isPerspectiveCamera&&(A={camera:oe,fov:oe.fov,zoom:oe.zoom}),_e(oe,D,Pe)};function _e(oe,de,Se){Se===null?oe.matrix.copy(de.matrixWorld):(oe.matrix.copy(Se.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(de.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(de.projectionMatrix),oe.projectionMatrixInverse.copy(de.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=qo*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(oe){l=oe,d!==null&&(d.fixedFoveation=oe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(oe){return g[oe]};let ze=null;function De(oe,de){if(c=de.getViewerPose(h||a),f=de,c!==null){const Se=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Pe=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let Ne=0;Ne<Se.length;Ne++){const Je=Se[Ne];let Re=null;if(p!==null)Re=p.getViewport(Je);else{const ft=u.getViewSubImage(d,Je);Re=ft.viewport,Ne===0&&(e.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(y))}let ke=L[Ne];ke===void 0&&(ke=new ni,ke.layers.enable(Ne),ke.viewport=new rt,L[Ne]=ke),ke.matrix.fromArray(Je.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Je.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Re.x,Re.y,Re.width,Re.height),Ne===0&&(D.matrix.copy(ke.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(ke)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Ne=u.getDepthInformation(Se[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,r.renderState)}if(we&&we.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Ne=0;Ne<Se.length;Ne++){const Je=Se[Ne].camera;if(Je){let Re=g[Je];Re||(Re=new uu,g[Je]=Re);const ke=u.getCameraImage(Je);Re.sourceTexture=ke}}}}for(let Se=0;Se<w.length;Se++){const Pe=E[Se],we=w[Se];Pe!==null&&we!==void 0&&we.update(Pe,de,h||a)}ze&&ze(oe,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),f=null}const Xe=new yu;Xe.setAnimationLoop(De),this.setAnimationLoop=function(oe){ze=oe},this.dispose=function(){}}}const zy=new gt,$u=new We;$u.set(-1,0,0,0,1,0,0,0,1);function Hy(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,pu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,M,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),f(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,S):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===kt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===kt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),S=M.envMap,y=M.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($u),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Vy(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const E=w.program;i.uniformBlockBinding(y,E)}function h(y,w){let E=r[y.id];E===void 0&&(m(y),E=c(y),r[y.id]=E,y.addEventListener("dispose",M));const _=w.program;i.updateUBOMapping(y,_);const x=e.render.frame;s[y.id]!==x&&(d(y),s[y.id]=x)}function c(y){const w=u();y.__bindingPointIndex=w;const E=n.createBuffer(),_=y.__size,x=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,_,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,E),E}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const w=r[y.id],E=y.uniforms,_=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let x=0,A=E.length;x<A;x++){const P=E[x];if(Array.isArray(P))for(let T=0,L=P.length;T<L;T++)p(P[T],x,T,_);else p(P,x,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,w,E,_){if(v(y,w,E,_)===!0){const x=y.__offset,A=y.value;if(Array.isArray(A)){let P=0;for(let T=0;T<A.length;T++){const L=A[T],D=g(L);f(L,y.__data,P),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(A,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,y.__data)}}function f(y,w,E){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,E)}function v(y,w,E,_){const x=y.value,A=w+"_"+E;if(_[A]===void 0)return typeof x=="number"||typeof x=="boolean"?_[A]=x:ArrayBuffer.isView(x)?_[A]=x.slice():_[A]=x.clone(),!0;{const P=_[A];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return _[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function m(y){const w=y.uniforms;let E=0;const _=16;for(let A=0,P=w.length;A<P;A++){const T=Array.isArray(w[A])?w[A]:[w[A]];for(let L=0,D=T.length;L<D;L++){const I=T[L],O=Array.isArray(I.value)?I.value:[I.value];for(let z=0,F=O.length;z<F;z++){const K=O[z],$=g(K),ee=E%_,le=ee%$.boundary,ye=ee+le;E+=le,ye!==0&&_-ye<$.storage&&(E+=_-ye),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=E,E+=$.storage}}}const x=E%_;return x>0&&(E+=_-x),y.__size=E,y.__cache={},this}function g(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),w}function M(y){const w=y.target;w.removeEventListener("dispose",M);const E=a.indexOf(w.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function S(){for(const y in r)n.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:h,dispose:S}}const Gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ri=null;function Wy(){return Ri===null&&(Ri=new iu(Gy,16,16,vn,bi),Ri.name="DFG_LUT",Ri.minFilter=Tt,Ri.magFilter=Tt,Ri.wrapS=Di,Ri.wrapT=Di,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}class Xy{constructor(e={}){const{canvas:t=um(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Qt}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const v=p,m=new Set([co,ho,lo]),g=new Set([Qt,Mi,Er,Tr,ao,oo]),M=new Uint32Array(4),S=new Int32Array(4),y=new ne;let w=null,E=null;const _=[],x=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let T=!1,L=null,D=null,I=null,O=null;this._outputColorSpace=ti;let z=0,F=0,K=null,$=-1,ee=null;const le=new rt,ye=new rt;let _e=null;const ze=new et(0);let De=0,Xe=t.width,oe=t.height,de=1,Se=null,Pe=null;const we=new rt(0,0,Xe,oe),Ne=new rt(0,0,Xe,oe);let Je=!1;const Re=new nu;let ke=!1,ft=!1;const vt=new gt,ct=new ne,N=new rt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function Y(){return K===null?de:1}let U=i;function J(C,j){return t.getContext(C,j)}let W,R,b,V,G,B,te,Z,H,ae,pe,fe,ce,Ue,Ee,Be,he,k,re,ue,xe,Ce,me;try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qa}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",hi,!1),U===null){const j="webgl2";if(U=J(j,C),U===null)throw J(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(C){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",hi,!1),it("WebGLRenderer: "+C.message),C}function He(){W=new Wv(U),W.init(),xe=new Uy(U,W),R=new Nv(U,W,e,xe),b=new Iy(U,W),R.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),D=U.createFramebuffer(),I=U.createFramebuffer(),O=U.createFramebuffer(),V=new jv(U),G=new yy,B=new Ny(U,W,b,G,R,xe,V),te=new Gv(P),Z=new Ym(U),Ce=new Dv(U,Z),H=new Xv(U,Z,V,Ce),ae=new Yv(U,H,Z,Ce,V),k=new $v(U,R,B),Ee=new Uv(G),pe=new xy(P,te,W,R,Ce,Ee),fe=new Hy(P,G),ce=new wy,Ue=new Ay(W),he=new Pv(P,te,b,ae,f,l),Be=new Dy(P,ae,R),me=new Vy(U,V,R,b),re=new Iv(U,W,V),ue=new qv(U,W,V),V.programs=pe.programs,P.capabilities=R,P.extensions=W,P.properties=G,P.renderLists=ce,P.shadowMap=Be,P.state=b,P.info=V}v!==Qt&&(A=new Zv(v,t.width,t.height,o,r,s));const Te=new By(P,U);this.xr=Te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=W.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=W.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(C){C!==void 0&&(de=C,this.setSize(Xe,oe,!1))},this.getSize=function(C){return C.set(Xe,oe)},this.setSize=function(C,j,se=!0){if(Te.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=C,oe=j,t.width=Math.floor(C*de),t.height=Math.floor(j*de),se===!0&&(t.style.width=C+"px",t.style.height=j+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(Xe*de,oe*de).floor()},this.setDrawingBufferSize=function(C,j,se){Xe=C,oe=j,de=se,t.width=Math.floor(C*se),t.height=Math.floor(j*se),this.setViewport(0,0,C,j)},this.setEffects=function(C){if(v===Qt){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let j=0;j<C.length;j++)if(C[j].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(le)},this.getViewport=function(C){return C.copy(we)},this.setViewport=function(C,j,se,ie){C.isVector4?we.set(C.x,C.y,C.z,C.w):we.set(C,j,se,ie),b.viewport(le.copy(we).multiplyScalar(de).round())},this.getScissor=function(C){return C.copy(Ne)},this.setScissor=function(C,j,se,ie){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,j,se,ie),b.scissor(ye.copy(Ne).multiplyScalar(de).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(C){b.setScissorTest(Je=C)},this.setOpaqueSort=function(C){Se=C},this.setTransparentSort=function(C){Pe=C},this.getClearColor=function(C){return C.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,se=!0){let ie=0;if(C){let Q=!1;if(K!==null){const ve=K.texture.format;Q=m.has(ve)}if(Q){const ve=K.texture.type,be=g.has(ve),Ae=he.getClearColor(),Ie=he.getClearAlpha(),Ve=Ae.r,je=Ae.g,Qe=Ae.b;be?(M[0]=Ve,M[1]=je,M[2]=Qe,M[3]=Ie,U.clearBufferuiv(U.COLOR,0,M)):(S[0]=Ve,S[1]=je,S[2]=Qe,S[3]=Ie,U.clearBufferiv(U.COLOR,0,S))}else ie|=U.COLOR_BUFFER_BIT}j&&(ie|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ie|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&U.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",hi,!1),he.dispose(),ce.dispose(),Ue.dispose(),G.dispose(),te.dispose(),ae.dispose(),Ce.dispose(),me.dispose(),pe.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ph),Te.removeEventListener("sessionend",Dh),un.stop()};function wt(C){C.preventDefault(),Ic("WebGLRenderer: Context Lost."),T=!0}function st(){Ic("WebGLRenderer: Context Restored."),T=!1;const C=V.autoReset,j=Be.enabled,se=Be.autoUpdate,ie=Be.needsUpdate,Q=Be.type;He(),V.autoReset=C,Be.enabled=j,Be.autoUpdate=se,Be.needsUpdate=ie,Be.type=Q}function hi(C){it("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function yi(C){const j=C.target;j.removeEventListener("dispose",yi),Kp(j)}function Kp(C){Zp(C),G.remove(C)}function Zp(C){const j=G.get(C).programs;j!==void 0&&(j.forEach(function(se){pe.releaseProgram(se)}),C.isShaderMaterial&&pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,se,ie,Q,ve){j===null&&(j=q);const be=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ae=ef(C,j,se,ie,Q);b.setMaterial(ie,be);let Ie=se.index,Ve=1;if(ie.wireframe===!0){if(Ie=H.getWireframeAttribute(se),Ie===void 0)return;Ve=2}const je=se.drawRange,Qe=se.attributes.position;let Fe=je.start*Ve,ot=(je.start+je.count)*Ve;ve!==null&&(Fe=Math.max(Fe,ve.start*Ve),ot=Math.min(ot,(ve.start+ve.count)*Ve)),Ie!==null?(Fe=Math.max(Fe,0),ot=Math.min(ot,Ie.count)):Qe!=null&&(Fe=Math.max(Fe,0),ot=Math.min(ot,Qe.count));const yt=ot-Fe;if(yt<0||yt===1/0)return;Ce.setup(Q,ie,Ae,se,Ie);let ut,dt=re;if(Ie!==null&&(ut=Z.get(Ie),dt=ue,dt.setIndex(ut)),Q.isMesh)ie.wireframe===!0?(b.setLineWidth(ie.wireframeLinewidth*Y()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(Q.isLine){let mt=ie.linewidth;mt===void 0&&(mt=1),b.setLineWidth(mt*Y()),Q.isLineSegments?dt.setMode(U.LINES):Q.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else Q.isPoints?dt.setMode(U.POINTS):Q.isSprite&&dt.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(W.get("WEBGL_multi_draw"))dt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const mt=Q._multiDrawStarts,Oe=Q._multiDrawCounts,Nt=Q._multiDrawCount,dn=Ie?Z.get(Ie).bytesPerElement:1,Kt=G.get(ie).currentProgram.getUniforms();for(let _i=0;_i<Nt;_i++)Kt.setValue(U,"_gl_DrawID",_i),dt.render(mt[_i]/dn,Oe[_i])}else if(Q.isInstancedMesh)dt.renderInstances(Fe,yt,Q.count);else if(se.isInstancedBufferGeometry){const mt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Oe=Math.min(se.instanceCount,mt);dt.renderInstances(Fe,yt,Oe)}else dt.render(Fe,yt)};function Lh(C,j,se,ie){L!==null&&C.isNodeMaterial&&L.setObject(ie,C),ke===!0&&Ee.setState(C,se,!1),C.transparent===!0&&C.side===Ft&&C.forceSinglePass===!1?(C.side=kt,C.needsUpdate=!0,as(C,j,ie),C.side=fn,C.needsUpdate=!0,as(C,j,ie),C.side=Ft):as(C,j,ie)}this.compile=function(C,j,se=null){se===null&&(se=C),L!==null&&L.renderStart(C,j,se),E=Ue.get(se),E.init(j),x.push(E),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),C!==se&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),ft=this.localClippingEnabled,ke=Ee.init(this.clippingPlanes,ft),ke===!0&&Ee.setGlobalState(this.clippingPlanes,j),L!==null&&Be.render(E.state.shadowsArray,se,j);const ie=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const ve=Q.material;if(ve)if(Array.isArray(ve))for(let be=0;be<ve.length;be++){const Ae=ve[be];Lh(Ae,se,j,Q),ie.add(Ae)}else Lh(ve,se,j,Q),ie.add(ve)}),E=x.pop(),L!==null&&L.renderEnd(),ie},this.compileAsync=function(C,j,se=null){const ie=this.compile(C,j,se);return new Promise(Q=>{function ve(){if(ie.forEach(function(be){const Ae=G.get(be).currentProgram;(Ae===void 0||Ae.isReady())&&ie.delete(be)}),ie.size===0){Q(C);return}setTimeout(ve,10)}W.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Ba=null;function Jp(C){Ba&&Ba(C)}function Ph(){un.stop()}function Dh(){un.start()}const un=new yu;un.setAnimationLoop(Jp),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(C){Ba=C,Te.setAnimationLoop(C),C===null?un.stop():un.start()},Te.addEventListener("sessionstart",Ph),Te.addEventListener("sessionend",Dh),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(C,j);const se=Te.enabled===!0&&Te.isPresenting===!0,ie=A!==null&&(K===null||se)&&A.begin(P,K);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(j),j=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,j,K),E=Ue.get(C,x.length),E.init(j),E.state.textureUnits=B.getTextureUnits(),x.push(E),vt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Re.setFromProjectionMatrix(vt,Si,j.reversedDepth),ft=this.localClippingEnabled,ke=Ee.init(this.clippingPlanes,ft),w=ce.get(C,_.length),w.init(),_.push(w),Te.enabled===!0&&Te.isPresenting===!0){const ve=P.xr.getDepthSensingMesh();ve!==null&&za(ve,j,-1/0,P.sortObjects)}za(C,j,0,P.sortObjects),w.finish(),L!==null&&L.updateLights(E.state.lightsArray),P.sortObjects===!0&&w.sort(Se,Pe),X=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,X&&he.addToRenderList(w,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ke===!0&&Ee.beginShadows();const Q=E.state.shadowsArray;if(Be.render(Q,C,j),ke===!0&&Ee.endShadows(),(ie&&A.hasRenderPass())===!1){const ve=w.opaque,be=w.transmissive;if(E.setupLights(),j.isArrayCamera){const Ae=j.cameras;if(be.length>0)for(let Ie=0,Ve=Ae.length;Ie<Ve;Ie++){const je=Ae[Ie];Nh(ve,be,C,je)}X&&he.render(C);for(let Ie=0,Ve=Ae.length;Ie<Ve;Ie++){const je=Ae[Ie];Ih(w,C,je,je.viewport)}}else be.length>0&&Nh(ve,be,C,j),X&&he.render(C),Ih(w,C,j)}K!==null&&F===0&&(B.updateMultisampleRenderTarget(K),B.updateRenderTargetMipmap(K)),ie&&A.end(P),C.isScene===!0&&C.onAfterRender(P,C,j),Ce.resetDefaultState(),$=-1,ee=null,x.pop(),x.length>0?(E=x[x.length-1],B.setTextureUnits(E.state.textureUnits),ke===!0&&Ee.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,L!==null&&L.renderEnd()};function za(C,j,se,ie){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLightProbeGrid)E.pushLightProbeGrid(C);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(Re)){ie&&N.setFromMatrixPosition(C.matrixWorld).applyMatrix4(vt);const ve=ae.update(C),be=C.material;be.visible&&w.push(C,ve,be,se,N.z,null,j)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(Re))){const ve=ae.update(C),be=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),N.copy(C.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),N.copy(ve.boundingSphere.center)),N.applyMatrix4(C.matrixWorld).applyMatrix4(vt)),Array.isArray(be)){const Ae=ve.groups;for(let Ie=0,Ve=Ae.length;Ie<Ve;Ie++){const je=Ae[Ie],Qe=be[je.materialIndex];Qe&&Qe.visible&&w.push(C,ve,Qe,se,N.z,je,j)}}else be.visible&&w.push(C,ve,be,se,N.z,null,j)}}const Q=C.children;for(let ve=0,be=Q.length;ve<be;ve++)za(Q[ve],j,se,ie)}function Ih(C,j,se,ie){const{opaque:Q,transmissive:ve,transparent:be}=C;E.setupLightsView(se),ke===!0&&Ee.setGlobalState(P.clippingPlanes,se),ie&&b.viewport(le.copy(ie)),Q.length>0&&ss(Q,j,se),ve.length>0&&ss(ve,j,se),be.length>0&&ss(be,j,se),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Nh(C,j,se,ie){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ie.id]===void 0){const Qe=W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ie.id]=new di(1,1,{generateMipmaps:!0,type:Qe?bi:Qt,minFilter:Ii,samples:Math.max(4,R.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const Q=E.state.transmissionRenderTarget[ie.id],ve=ie.viewport||le;Q.setSize(ve.z*P.transmissionResolutionScale,ve.w*P.transmissionResolutionScale);const be=P.getRenderTarget(),Ae=P.getActiveCubeFace(),Ie=P.getActiveMipmapLevel();P.setRenderTarget(Q),P.getClearColor(ze),De=P.getClearAlpha(),De<1&&P.setClearColor(16777215,.5),P.clear(),X&&he.render(se);const Ve=P.toneMapping;P.toneMapping=wi;const je=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),E.setupLightsView(ie),ke===!0&&Ee.setGlobalState(P.clippingPlanes,ie),ss(C,se,ie),B.updateMultisampleRenderTarget(Q),B.updateRenderTargetMipmap(Q),W.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Fe=0,ot=j.length;Fe<ot;Fe++){const yt=j[Fe],{object:ut,geometry:dt,material:mt,group:Oe}=yt;if(mt.side===Ft&&ut.layers.test(ie.layers)){const Nt=mt.side;mt.side=kt,mt.needsUpdate=!0,Uh(ut,se,ie,dt,mt,Oe),mt.side=Nt,mt.needsUpdate=!0,Qe=!0}}Qe===!0&&(B.updateMultisampleRenderTarget(Q),B.updateRenderTargetMipmap(Q))}P.setRenderTarget(be,Ae,Ie),P.setClearColor(ze,De),je!==void 0&&(ie.viewport=je),P.toneMapping=Ve}function ss(C,j,se){const ie=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,ve=C.length;Q<ve;Q++){const be=C[Q],{object:Ae,geometry:Ie,group:Ve}=be;let je=be.material;je.allowOverride===!0&&ie!==null&&(je=ie),Ae.layers.test(se.layers)&&Uh(Ae,j,se,Ie,je,Ve)}}function Uh(C,j,se,ie,Q,ve){L!==null&&Q.isNodeMaterial&&L.setObject(C,Q),C.onBeforeRender(P,j,se,ie,Q,ve),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(P,j,se,ie,C,ve),Q.transparent===!0&&Q.side===Ft&&Q.forceSinglePass===!1?(Q.side=kt,Q.needsUpdate=!0,P.renderBufferDirect(se,j,ie,Q,C,ve),Q.side=fn,Q.needsUpdate=!0,P.renderBufferDirect(se,j,ie,Q,C,ve),Q.side=Ft):P.renderBufferDirect(se,j,ie,Q,C,ve),C.onAfterRender(P,j,se,ie,Q,ve)}function as(C,j,se){j.isScene!==!0&&(j=q);const ie=G.get(C),Q=E.state.lights,ve=E.state.shadowsArray,be=Q.state.version,Ae=pe.getParameters(C,Q.state,ve,j,se,E.state.lightProbeGridArray),Ie=pe.getProgramCacheKey(Ae);let Ve=ie.programs;ie.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?j.environment:null,ie.fog=j.fog;const je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ie.envMap=te.get(C.envMap||ie.environment,je),ie.envMapRotation=ie.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",yi),Ve=new Map,ie.programs=Ve);let Qe=Ve.get(Ie);if(Qe!==void 0){if(ie.currentProgram===Qe&&ie.lightsStateVersion===be)return kh(C,Ae),Qe}else Ae.uniforms=pe.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,se,Ae),C.onBeforeCompile(Ae,P),Qe=pe.acquireProgram(Ae,Ie),Ve.set(Ie,Qe),ie.uniforms=Ae.uniforms;const Fe=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Fe.clippingPlanes=Ee.uniform),kh(C,Ae),ie.needsLights=nf(C),ie.lightsStateVersion=be,ie.needsLights&&(Fe.ambientLightColor.value=Q.state.ambient,Fe.lightProbe.value=Q.state.probe,Fe.sunLights.value=Q.state.sun,Fe.sunLightShadows.value=Q.state.sunShadow,Fe.directionalLights.value=Q.state.directional,Fe.directionalLightShadows.value=Q.state.directionalShadow,Fe.spotLights.value=Q.state.spot,Fe.spotLightShadows.value=Q.state.spotShadow,Fe.rectAreaLights.value=Q.state.rectArea,Fe.ltc_1.value=Q.state.rectAreaLTC1,Fe.ltc_2.value=Q.state.rectAreaLTC2,Fe.pointLights.value=Q.state.point,Fe.pointLightShadows.value=Q.state.pointShadow,Fe.hemisphereLights.value=Q.state.hemi,Fe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Fe.sunShadowCascade.value=Q.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Q.state.spotLightMatrix,Fe.spotLightMap.value=Q.state.spotLightMap,Fe.pointShadowMatrix.value=Q.state.pointShadowMatrix),ie.lightProbeGrid=E.state.lightProbeGridArray.length>0,ie.currentProgram=Qe,ie.uniformsList=null,Qe}function Oh(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=Zs.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function kh(C,j){const se=G.get(C);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.batchingColor=j.batchingColor,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.instancingMorph=j.instancingMorph,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}function Qp(C,j){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition(j.matrixWorld);for(let se=0,ie=C.length;se<ie;se++){const Q=C[se];if(Q.texture!==null&&Q.boundingBox.containsPoint(y))return Q}return null}function ef(C,j,se,ie,Q){j.isScene!==!0&&(j=q),B.resetTextureUnits();const ve=j.fog,be=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?j.environment:null,Ae=K===null?P.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ke.workingColorSpace,Ie=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ve=te.get(ie.envMap||be,Ie),je=ie.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Qe=!!se.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Fe=!!se.morphAttributes.position,ot=!!se.morphAttributes.normal,yt=!!se.morphAttributes.color;let ut=wi;ie.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ut=P.toneMapping);const dt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,mt=dt!==void 0?dt.length:0,Oe=G.get(ie),Nt=E.state.lights;if(ke===!0&&(ft===!0||C!==ee)){const ht=C===ee&&ie.id===$;Ee.setState(ie,C,ht)}let dn=!1;ie.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Nt.state.version||Oe.outputColorSpace!==Ae||Q.isBatchedMesh&&Oe.batching===!1||!Q.isBatchedMesh&&Oe.batching===!0||Q.isBatchedMesh&&Oe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Oe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Oe.instancing===!1||!Q.isInstancedMesh&&Oe.instancing===!0||Q.isSkinnedMesh&&Oe.skinning===!1||!Q.isSkinnedMesh&&Oe.skinning===!0||Q.isInstancedMesh&&Oe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Oe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Oe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Oe.instancingMorph===!1&&Q.morphTexture!==null||Oe.envMap!==Ve||ie.fog===!0&&Oe.fog!==ve||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Ee.numPlanes||Oe.numIntersection!==Ee.numIntersection)||Oe.vertexAlphas!==je||Oe.vertexTangents!==Qe||Oe.morphTargets!==Fe||Oe.morphNormals!==ot||Oe.morphColors!==yt||Oe.toneMapping!==ut||Oe.morphTargetsCount!==mt||!!Oe.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(dn=!0):(dn=!0,Oe.__version=ie.version);let Kt=Oe.currentProgram;dn===!0&&(Kt=as(ie,j,Q),L&&ie.isNodeMaterial&&L.onUpdateProgram(ie,Kt,Oe));let _i=!1,Xi=!1,Nn=!1;const lt=Kt.getUniforms(),xt=Oe.uniforms;if(b.useProgram(Kt.program)&&(_i=!0,Xi=!0,Nn=!0),ie.id!==$&&($=ie.id,Xi=!0),Oe.needsLights){const ht=Qp(E.state.lightProbeGridArray,Q);Oe.lightProbeGrid!==ht&&(Oe.lightProbeGrid=ht,Xi=!0)}if(_i||ee!==C){b.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),lt.setValue(U,"projectionMatrix",C.projectionMatrix),lt.setValue(U,"viewMatrix",C.matrixWorldInverse);const ht=lt.map.cameraPosition;ht!==void 0&&ht.setValue(U,ct.setFromMatrixPosition(C.matrixWorld)),R.logarithmicDepthBuffer&&lt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&lt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),ee!==C&&(ee=C,Xi=!0,Nn=!0)}if(Oe.needsLights&&(Nt.state.sunShadowMap.length>0&&lt.setValue(U,"sunShadowMap",Nt.state.sunShadowMap,B),Nt.state.directionalShadowMap.length>0&&lt.setValue(U,"directionalShadowMap",Nt.state.directionalShadowMap,B),Nt.state.spotShadowMap.length>0&&lt.setValue(U,"spotShadowMap",Nt.state.spotShadowMap,B),Nt.state.pointShadowMap.length>0&&lt.setValue(U,"pointShadowMap",Nt.state.pointShadowMap,B)),Q.isSkinnedMesh){lt.setOptional(U,Q,"bindMatrix"),lt.setOptional(U,Q,"bindMatrixInverse");const ht=Q.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),lt.setValue(U,"boneTexture",ht.boneTexture,B))}Q.isBatchedMesh&&(lt.setOptional(U,Q,"batchingTexture"),lt.setValue(U,"batchingTexture",Q._matricesTexture,B),lt.setOptional(U,Q,"batchingIdTexture"),lt.setValue(U,"batchingIdTexture",Q._indirectTexture,B),lt.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&lt.setValue(U,"batchingColorTexture",Q._colorsTexture,B));const qi=se.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&k.update(Q,se,Kt),(Xi||Oe.receiveShadow!==Q.receiveShadow)&&(Oe.receiveShadow=Q.receiveShadow,lt.setValue(U,"receiveShadow",Q.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&j.environment!==null&&(xt.envMapIntensity.value=j.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=Wy()),Xi){if(lt.setValue(U,"toneMappingExposure",P.toneMappingExposure),Oe.needsLights&&tf(xt,Nn),ve&&ie.fog===!0&&fe.refreshFogUniforms(xt,ve),fe.refreshMaterialUniforms(xt,ie,de,oe,E.state.transmissionRenderTarget[C.id]),Oe.needsLights&&Oe.lightProbeGrid){const ht=Oe.lightProbeGrid;xt.probesSH.value=ht.texture,xt.probesMin.value.copy(ht.boundingBox.min),xt.probesMax.value.copy(ht.boundingBox.max),xt.probesResolution.value.copy(ht.resolution)}Zs.upload(U,Oh(Oe),xt,B)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Zs.upload(U,Oh(Oe),xt,B),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&lt.setValue(U,"center",Q.center),lt.setValue(U,"modelViewMatrix",Q.modelViewMatrix),lt.setValue(U,"normalMatrix",Q.normalMatrix),lt.setValue(U,"modelMatrix",Q.matrixWorld),ie.uniformsGroups!==void 0){const ht=ie.uniformsGroups;for(let _r=0,Un=ht.length;_r<Un;_r++){const Bh=ht[_r];me.update(Bh,Kt),me.bind(Bh,Kt)}}return Kt}function tf(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.sunLights.needsUpdate=j,C.sunLightShadows.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function nf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(C,j,se){const ie=G.get(C);ie.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),G.get(C.texture).__webglTexture=j,G.get(C.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:se,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){const se=G.get(C);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,se=0){K=C,z=j,F=se;let ie=null,Q=!1,ve=!1;if(C){const be=G.get(C);if(be.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(U.FRAMEBUFFER,be.__webglFramebuffer),le.copy(C.viewport),ye.copy(C.scissor),_e=C.scissorTest,b.viewport(le),b.scissor(ye),b.setScissorTest(_e),$=-1;return}else if(be.__webglFramebuffer===void 0)B.setupRenderTarget(C);else if(be.__hasExternalTextures)B.rebindTextures(C,G.get(C.texture).__webglTexture,G.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ve=C.depthTexture;if(be.__boundDepthTexture!==Ve){if(Ve!==null&&G.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(C)}}const Ae=C.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);const Ie=G.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ie[j])?ie=Ie[j][se]:ie=Ie[j],Q=!0):C.samples>0&&B.useMultisampledRTT(C)===!1?ie=G.get(C).__webglMultisampledFramebuffer:Array.isArray(Ie)?ie=Ie[se]:ie=Ie,le.copy(C.viewport),ye.copy(C.scissor),_e=C.scissorTest}else le.copy(we).multiplyScalar(de).floor(),ye.copy(Ne).multiplyScalar(de).floor(),_e=Je;if(se!==0&&(ie=D),b.bindFramebuffer(U.FRAMEBUFFER,ie)&&b.drawBuffers(C,ie),b.viewport(le),b.scissor(ye),b.setScissorTest(_e),Q){const be=G.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,be.__webglTexture,se)}else if(ve){const be=j;for(let Ae=0;Ae<C.textures.length;Ae++){const Ie=G.get(C.textures[Ae]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ae,Ie.__webglTexture,se,be)}}else if(C!==null&&se!==0){const be=G.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,se)}$=-1};function Fh(C){const j=G.get(C);return(j.__readFormat!==C.format||j.__readType!==C.type)&&(j.__readFormat=C.format,j.__readType=C.type,j.__formatReadable=R.textureFormatReadable(C.format),j.__typeReadable=R.textureTypeReadable(C.type)),j}this.readRenderTargetPixels=function(C,j,se,ie,Q,ve,be,Ae=0){if(!(C&&C.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=G.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ie=Ie[be]),Ie){b.bindFramebuffer(U.FRAMEBUFFER,Ie);try{const Ve=C.textures[Ae],je=Ve.format,Qe=Ve.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae);const Fe=Fh(Ve);if(Fe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-ie&&se>=0&&se<=C.height-Q&&U.readPixels(j,se,ie,Q,xe.convert(je),xe.convert(Qe),ve)}finally{const Ve=K!==null?G.get(K).__webglFramebuffer:null;b.bindFramebuffer(U.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,j,se,ie,Q,ve,be,Ae=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=G.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ie=Ie[be]),Ie)if(j>=0&&j<=C.width-ie&&se>=0&&se<=C.height-Q){b.bindFramebuffer(U.FRAMEBUFFER,Ie);const Ve=C.textures[Ae],je=Ve.format,Qe=Ve.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae);const Fe=Fh(Ve);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.bufferData(U.PIXEL_PACK_BUFFER,ve.byteLength,U.STREAM_READ),U.readPixels(j,se,ie,Q,xe.convert(je),xe.convert(Qe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const yt=K!==null?G.get(K).__webglFramebuffer:null;b.bindFramebuffer(U.FRAMEBUFFER,yt);const ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await dm(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ve),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ot),U.deleteSync(ut),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,se=0){const ie=Math.pow(2,-se),Q=Math.floor(C.image.width*ie),ve=Math.floor(C.image.height*ie),be=j!==null?j.x:0,Ae=j!==null?j.y:0;B.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,se,0,0,be,Ae,Q,ve),b.unbindTexture()},this.copyTextureToTexture=function(C,j,se=null,ie=null,Q=0,ve=0){let be,Ae,Ie,Ve,je,Qe,Fe,ot,yt;const ut=C.isCompressedTexture?C.mipmaps[ve]:C.image;if(se!==null)be=se.max.x-se.min.x,Ae=se.max.y-se.min.y,Ie=se.isBox3?se.max.z-se.min.z:1,Ve=se.min.x,je=se.min.y,Qe=se.isBox3?se.min.z:0;else{const xt=Math.pow(2,-Q);be=Math.floor(ut.width*xt),Ae=Math.floor(ut.height*xt),C.isDataArrayTexture?Ie=ut.depth:C.isData3DTexture?Ie=Math.floor(ut.depth*xt):Ie=1,Ve=0,je=0,Qe=0}ie!==null?(Fe=ie.x,ot=ie.y,yt=ie.z):(Fe=0,ot=0,yt=0);const dt=xe.convert(j.format),mt=xe.convert(j.type);let Oe;j.isData3DTexture?(B.setTexture3D(j,0),Oe=U.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(B.setTexture2DArray(j,0),Oe=U.TEXTURE_2D_ARRAY):(B.setTexture2D(j,0),Oe=U.TEXTURE_2D),b.activeTexture(U.TEXTURE0),b.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),b.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),b.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);const Nt=b.getParameter(U.UNPACK_ROW_LENGTH),dn=b.getParameter(U.UNPACK_IMAGE_HEIGHT),Kt=b.getParameter(U.UNPACK_SKIP_PIXELS),_i=b.getParameter(U.UNPACK_SKIP_ROWS),Xi=b.getParameter(U.UNPACK_SKIP_IMAGES);b.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),b.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),b.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),b.pixelStorei(U.UNPACK_SKIP_ROWS,je),b.pixelStorei(U.UNPACK_SKIP_IMAGES,Qe);const Nn=C.isDataArrayTexture||C.isData3DTexture,lt=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){const xt=G.get(C),qi=G.get(j),ht=G.get(xt.__renderTarget),_r=G.get(qi.__renderTarget);b.bindFramebuffer(U.READ_FRAMEBUFFER,ht.__webglFramebuffer),b.bindFramebuffer(U.DRAW_FRAMEBUFFER,_r.__webglFramebuffer);for(let Un=0;Un<Ie;Un++)Nn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(C).__webglTexture,Q,Qe+Un),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(j).__webglTexture,ve,yt+Un)),U.blitFramebuffer(Ve,je,be,Ae,Fe,ot,be,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);b.bindFramebuffer(U.READ_FRAMEBUFFER,null),b.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||G.has(C)){const xt=G.get(C),qi=G.get(j);b.bindFramebuffer(U.READ_FRAMEBUFFER,I),b.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let ht=0;ht<Ie;ht++)Nn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.__webglTexture,Q,Qe+ht):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,Q),lt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qi.__webglTexture,ve,yt+ht):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qi.__webglTexture,ve),Q!==0?U.blitFramebuffer(Ve,je,be,Ae,Fe,ot,be,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):lt?U.copyTexSubImage3D(Oe,ve,Fe,ot,yt+ht,Ve,je,be,Ae):U.copyTexSubImage2D(Oe,ve,Fe,ot,Ve,je,be,Ae);b.bindFramebuffer(U.READ_FRAMEBUFFER,null),b.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else lt?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Oe,ve,Fe,ot,yt,be,Ae,Ie,dt,mt,ut.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D(Oe,ve,Fe,ot,yt,be,Ae,Ie,dt,ut.data):U.texSubImage3D(Oe,ve,Fe,ot,yt,be,Ae,Ie,dt,mt,ut):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ve,Fe,ot,be,Ae,dt,mt,ut.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ve,Fe,ot,ut.width,ut.height,dt,ut.data):U.texSubImage2D(U.TEXTURE_2D,ve,Fe,ot,be,Ae,dt,mt,ut);b.pixelStorei(U.UNPACK_ROW_LENGTH,Nt),b.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dn),b.pixelStorei(U.UNPACK_SKIP_PIXELS,Kt),b.pixelStorei(U.UNPACK_SKIP_ROWS,_i),b.pixelStorei(U.UNPACK_SKIP_IMAGES,Xi),ve===0&&j.generateMipmaps&&U.generateMipmap(Oe),b.unbindTexture()},this.initRenderTarget=function(C){G.get(C).__webglFramebuffer===void 0&&B.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?B.setTextureCube(C,0):C.isData3DTexture?B.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?B.setTexture2DArray(C,0):B.setTexture2D(C,0),b.unbindTexture()},this.resetState=function(){z=0,F=0,K=null,b.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const qy=/^(ARTICLE|ASIDE|BLOCKQUOTE|DIV|FOOTER|H[1-6]|HEADER|MAIN|NAV|P|SECTION|SPAN)$/,Yu=["flex-direction","flex-wrap","align-items","align-content","justify-items","justify-content","row-gap","column-gap","grid-template-columns","grid-template-rows","grid-template-areas","grid-auto-flow","grid-auto-columns","grid-auto-rows"],Ku=["top","right","bottom","left"],jy=32,Qs=new WeakMap,sr=new WeakMap,Sl=new WeakMap,$y=12,Zu=new WeakMap,Yy=159;let ea;const ta=()=>{if(ea!==void 0)return ea;const n=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent)?.[1];if(n&&+n<Yy)return ea=!1;const e=document.createElement("canvas");return e.setAttribute("content","drawable"),ea=e.content==="drawable"&&"drawElementImage"in CanvasRenderingContext2D.prototype};function ia(n){return!ta()||n.ownerDocument!==document||!qy.test(n.tagName)||sr.has(n)||n.shadowRoot||n.localName.includes("-")&&!Qs.has(n)?!1:!n.querySelector("iframe,object,embed,curved-3d")}const Ky=n=>performance.now()<(Sl.get(n)?.at??0),Ju=n=>sr.get(n),El=n=>!(n instanceof SVGElement)&&getComputedStyle(n).backfaceVisibility==="hidden",Qu=n=>{const e=[n,...[...n.getElementsByTagName("*")].filter(i=>!i.ownerSVGElement).slice(0,60)],t=n.getBoundingClientRect();return[[n.nextElementSibling?.getBoundingClientRect()?.y??0],...e.map(i=>{const{x:r,y:s,width:a,height:o}=i.getBoundingClientRect();return i===n?[r,s,a,o]:[r-t.x,s-t.y,a,o]})]},ed=(n,e)=>n.x<e.x+e.w&&e.x<n.x+n.w&&n.y<e.y+e.h&&e.y<n.y+n.h,Zy=(n,e)=>n.length!==e.length||n.some((t,i)=>t.some((r,s)=>Math.abs(r-e[i][s])>.75));class Rh{constructor(e,t){this.element=e,this.scale=t,this.was=[e.clientWidth,e.clientHeight],this.root=Qs.get(e)??e.attachShadow({mode:"closed"}),Qs.set(e,this.root),this.root.innerHTML='<div><canvas content="drawable"><div drawable><div><slot></slot></div></div></canvas></div>',this.place=this.root.firstElementChild,this.canvas=this.root.querySelector("canvas"),this.frame=this.canvas.firstElementChild,this.inner=this.frame.firstElementChild,this.pen=this.canvas.getContext("2d"),this.canvas.addEventListener("paint",this.paint),this.sizes=new ResizeObserver(()=>this.fit())}element;scale;w=0;h=0;room={x:0,y:0};version=0;dead=!1;canvas;pen;place;frame;inner;root;sizes;lent=[];was;pictures;static of(e,t,i,r){if(!ia(e))return null;const s=f=>(sr.set(e,f),null),a=Sl.get(e)??{times:0},o=f=>a.times>=$y?s(f):(Sl.set(e,{at:performance.now()+700,times:a.times+1}),null),l=getComputedStyle(e);if(/inline$|contents|list-item|table/.test(l.display)||l.columnCount!=="auto")return s(l.display);const h=[];for(const[f,v]of t.entries()){if(v.kind!=="image"||!v.element)continue;let m=v.element;if(v.live){const y=v.live.tagName==="VIDEO"&&rp(v.live)||v.live;if(!ln(v.live))return v.live.tagName==="VIDEO"?o("film"):s("canvas");if(y.tagName==="VIDEO"&&y===v.live)continue;m=y}else{if(!/^https?:/.test(v.src)||new URL(v.src).origin===location.origin)continue;if(!i.get(v.src))return i.known(v.src)?s("picture"):o("picture");if(m.tagName==="IMG"){const y=m;if(y.crossOrigin===null&&(y.crossOrigin="anonymous"),!y.complete)return o("picture");continue}}const g=t.slice(f+1).some(y=>y.alpha>.02&&y.kind!=="shadow"&&ed(y,v)&&!(y.kind==="image"&&y.live));if(g&&t.slice(0,f).some(y=>y.kind==="fill"&&y.element!==e&&y.alpha>.02&&!$e(y.paint)&&ed(y,v)))return s("between");const{width:M,height:S}=m.getBoundingClientRect();h.push({op:v,at:m,w:M,h:S,under:g})}if(El(e))return s("backface");for(const f of e.querySelectorAll("*")){const{position:v}=getComputedStyle(f);if(v==="fixed"||v==="sticky")return s(v);if(El(f))return s("backface");if(f.localName.includes("-")||f.shadowRoot&&!Qs.has(f))return s("component")}const c=document.activeElement,u=Qu(e),d=(f,v=0,m=0)=>{const g=new Rh(e,r);g.lent=h,g.pictures=i,g.lay(l,f,v,m);const M=Qu(e);if(!Zy(u,M))return g;if(g.dispose(),f||v||m||l.display!=="block")return null;const[S,y]=[(M[2]?.[1]??0)-(u[2]?.[1]??0),u[0][0]-M[0][0]+M[1][1]-u[1][1]];return S>0||y>0?d(!1,Math.max(0,S),Math.max(0,y)):null},p=d(!1)??d(!0);return c!==document.activeElement&&c?.focus?.({preventScroll:!0}),p?(p.sizes.observe(p.inner),p.canvas.requestPaint(),p):s("lies elsewhere")}lay(e,t,i,r){const{element:s,canvas:a,frame:o,inner:l}=this,[h,c]=this.was,u=s.getBoundingClientRect(),d=e.overflowX==="visible"&&e.overflowY==="visible"?Math.max(0,Math.min(jy,u.left+scrollX,document.documentElement.clientWidth-u.right)):0;this.room={x:d,y:d};const p=Object.fromEntries(Ku.map(m=>[m,parseFloat(e.getPropertyValue(`padding-${m}`))||0])),f=/^(-webkit-)?(flow-root|block|inline-block)$/.test(e.display),v=Yu.map(m=>`${m}:inherit`).join(";");this.place.style.cssText=`display:flow-root;flex:none;align-self:flex-start;justify-self:start;grid-area:1/1;position:relative;width:${h}px;height:${c}px;margin:${i-p.top}px ${-p.right}px ${r-p.bottom}px ${-p.left}px;min-width:0;max-width:none;max-height:none;`,a.style.cssText=`display:block;position:absolute;left:${-d}px;top:${-d}px;width:${h+d*2}px;height:${c+d*2}px;max-width:none;max-height:none;`;for(const m of Yu)a.style.setProperty(m,f?"normal":e.getPropertyValue(m));o.style.cssText=`box-sizing:border-box;width:${h+d*2}px;padding:${d}px;${t?`height:${c+d*2}px;`:""}${v}`,l.style.cssText=`box-sizing:border-box;margin-top:${-i}px;width:${h}px;${t?"height:100%":`min-height:${c}px`};padding:${Ku.map(m=>`${p[m]}px`).join(" ")};display:${f?"flow-root":e.display.replace("inline-","")};${e.position!=="static"||e.transform!=="none"?"position:relative;":""}${e.perspective!=="none"?`perspective:${e.perspective};perspective-origin:${e.perspectiveOrigin};`:""}${e.transformStyle==="preserve-3d"?"transform-style:preserve-3d;":""}${v}`,this.size(h,c),this.over=l.offsetHeight-c}over=0;size(e,t){const{canvas:i,room:r,scale:s}=this;[this.w,this.h]=[e+r.x*2,t+r.y*2],i.width=Math.max(1,Math.round(this.w*s)),i.height=Math.max(1,Math.round(this.h*s))}fit(){const{inner:e,canvas:t,room:i}=this,r=e.offsetHeight-this.over+i.y*2;this.dead||Math.abs(r-this.h)<1||(t.style.height=`${r}px`,this.place.style.height=`${r-i.y*2}px`,this.size(this.w-i.x*2,r-i.y*2),t.requestPaint())}missed=0;paint=()=>{const{pen:e,canvas:t,frame:i,w:r,h:s,scale:a}=this;if(!this.dead){e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,t.width,t.height);try{const o=this.lent.length?i.getBoundingClientRect():null;this.lend(o,!0),e.drawElementImage(i,0,0,r*a,s*a),t.clearElementGeometry?.(i),this.lend(o,!1),this.missed=0}catch(o){return!this.element.checkVisibility()||++this.missed<20?void requestAnimationFrame(()=>this.again()):(sr.set(this.element,String(o)),void requestAnimationFrame(()=>this.dispose()))}this.version++}};lend(e,t){if(!e)return;const{pen:i,scale:r,pictures:s}=this;for(const{op:a,at:o,w:l,h,under:c}of this.lent){if(c!==t||!o.isConnected)continue;const u=o.getBoundingClientRect();if(u.width<1||u.height<1||l<1||h<1)continue;const[d,p]=[u.width/l,u.height/h];i.save(),i.setTransform(r*d,0,0,r*p,(u.x-e.x)*r,(u.y-e.y)*r),i.translate(-a.x,-a.y),on(i,a,r,s),i.restore()}}get playing(){return this.lent.some(({op:e})=>!!e.live)}again(){this.dead||this.canvas.requestPaint()}looked=performance.now();get unsafe(){return performance.now()-this.looked<700||(this.looked=performance.now(),![this.element,...this.element.querySelectorAll("*")].some(El))?!1:(sr.set(this.element,"backface"),!0)}get burst(){if(this.inner.scrollWidth<=this.inner.offsetWidth+1||getComputedStyle(this.element).overflowX!=="visible")return!1;const e=(Zu.get(this.element)??0)+1;return Zu.set(this.element,e),e>6&&sr.set(this.element,"burst"),!0}dispose(){this.dead||(this.dead=!0,this.sizes.disconnect(),this.canvas.removeEventListener("paint",this.paint),this.root.replaceChildren(document.createElement("slot")))}}const nt=new Map,td=new WeakMap,ar=new WeakSet,Tl=12,id=260,nd=2e4;let Al=0;const na=n=>Al=Math.max(Al,performance.now()+n),Hi=new Set,rd=n=>parseFloat(/scale\(([\d.]+)/.exec(n.style.transform)?.[1]??"1");function Rl(n){for(const e of Hi)if(!e.isConnected||rd(e)>=.98)Hi.delete(e);else if(n.contains(e)||e.contains(n))return!0;return!1}const sd=(n,e)=>n.width>=4&&n.height>=4&&n.height<=Math.max(420,Math.min(640,e.innerHeight*.7))&&n.width*n.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function ad(n,e=!1){const t=n.ownerDocument.defaultView,i=n.closest("svg")?.parentElement??n;let r=e?i:i.parentElement;for(;r&&(r.matches("span,b,i,em,strong,small,a,button")||ar.has(r)||!r.getClientRects().length);)r=r.parentElement;if(!r||r.matches("body,html,main"))return null;let s=r.getBoundingClientRect();if(!sd(s,t))return null;for(let a=e?null:r.parentElement;a&&!a.matches("body,html,main,header,nav,section,article,footer,li,a,button");a=a.parentElement){const o=a.getBoundingClientRect(),{backgroundColor:l,borderTopWidth:h,boxShadow:c}=t.getComputedStyle(a);if(!sd(o,t)||o.height>s.height*1.25+8||c!=="none"||h!=="0px"||!$e(l))break;[r,s]=[a,o]}return r}const or=n=>{for(let e=n;e&&nt.size;e=e.parentElement)if(nt.has(e))return e;return null},Cl=n=>nt.has(n);function od(n,e,t=!1,i=!1){if(!n?.isConnected)return null;const r=performance.now(),s=or(n);if(s){const c=nt.get(s),{width:u,height:d}=s.getBoundingClientRect();return c.bursts>=99||Math.abs(u-c.w)<1.5&&Math.abs(d-c.h)<1.5?(r-c.last>id&&c.bursts++,Object.assign(c,{dirty:!0,last:r}),"known"):(nt.delete(s),ar.add(s),"found")}if(r<Al)return null;const a=ad(n,t);if(!a||Rl(a)||i&&!e(a))return null;const{width:o,height:l}=a.getBoundingClientRect(),h=td.get(a);if(!h)return td.set(a,{since:r,last:r,bursts:1,w:o,h:l}),null;if(Math.abs(h.w-o)>1.5||Math.abs(h.h-l)>1.5)return h.bursts>1&&ar.add(a),Object.assign(h,{w:o,h:l,last:r}),null;if(r-h.last>id&&Object.assign(h,{bursts:h.bursts+1,since:r}),h.last=r,h.bursts<2?!(r-h.since>200&&e(a)):t&&!e(a))return null;if(nt.size>=Tl){const[c]=[...nt].sort((u,d)=>u[1].last-d[1].last)[0];if(r-nt.get(c).last<nd/2)return null;nt.delete(c)}for(const c of nt.keys())a.contains(c)&&nt.delete(c);return nt.set(a,{dirty:!0,w:o,h:l,last:r,bursts:h.bursts}),"found"}const lr=new Map,ld=3,Jy=({width:n,height:e},t)=>n>=4&&e>=4&&e<=Math.max(640,t.innerHeight*.7)&&n*e<=Math.max(42e4,t.innerWidth*t.innerHeight*.35);function Qy(n,e,t=null,i=!1){const r=n.ownerDocument.defaultView,s=performance.now(),a=n.closest("svg")??n,o=p=>!!p&&!p.matches("body,html,main")&&!ar.has(p)&&Jy(p.getBoundingClientRect(),r),l=a.getBoundingClientRect(),h=p=>{const{left:f,top:v,right:m,bottom:g}=p.getBoundingClientRect();return p===a||l.left>f-24&&l.right<m+24&&l.top>v-24&&l.bottom<g+24};let c=[ad(n),a.parentElement,a].find(p=>o(p)&&h(p)&&e(p))??null;if(!c){if(i)return!1;for(const[p,f]of lr)(s-f>1500||!p.isConnected||t&&!t.contains(p))&&lr.delete(p);if(lr.set(a,s),lr.size<ld)return!1;for(let p=a.parentElement;p&&o(p);p=p.parentElement)if(!([...lr.keys()].filter(f=>p.contains(f)).length<ld)){c=p;break}if(!c)return!1;lr.clear()}if(nt.has(c)||Rl(c))return!1;const{width:u,height:d}=c.getBoundingClientRect();for(const p of nt.keys())if(p.contains(c))return!1;for(const p of nt.keys())c.contains(p)&&nt.delete(p);if(nt.size>=Tl){const[p]=[...nt].sort((f,v)=>f[1].last-v[1].last)[0];if(s-nt.get(p).last<700)return!1;nt.delete(p)}return nt.set(c,{dirty:!0,w:u,h:d,last:s,bursts:1}),!0}const Ll=new WeakMap,e_=650;function t_(n){const e=n.ownerDocument.defaultView;for(let t=(n.closest("svg")??n).parentElement;t&&!t.matches("body,html,main");t=t.parentElement){if(ar.has(t)||!ia(t))continue;const{width:i,height:r}=t.getBoundingClientRect();if(!(i<4||r<4)){if(i>e.innerWidth*1.3||r>e.innerHeight*1.6)return null;if(!(Ll.get(t)?.sum||e.getComputedStyle(t).position==="sticky"))return t}}return null}function i_(n){if(!ta()||or(n))return!1;const e=performance.now(),t=Ll.get(n)??{last:e,sum:0};if(Ll.set(n,t),e-t.last<240&&(t.sum+=e-t.last),t.last=e,t.sum<e_)return!1;const i=t_(n);if(!i||Rl(i))return!1;for(const a of nt.keys())i.contains(a)&&nt.delete(a);if(nt.size>=Tl*2)return!1;const{width:r,height:s}=i.getBoundingClientRect();return nt.set(i,{dirty:!0,w:r,h:s,last:e,bursts:99}),!0}function n_(n){(nt.get(n)?.bursts??0)<99||(nt.delete(n),ar.add(n))}function r_(){for(const[n,{last:e,bursts:t}]of nt)(!n.isConnected||t<3&&performance.now()-e>nd)&&nt.delete(n)}function s_(n){const e=nt.get(n),t=!e||e.dirty;return e&&(e.dirty=!1),t||n.getAnimations({subtree:!0}).some(tn)}const hd=n=>{const e=nt.get(n);e&&(e.dirty=!0)},Vr=64,a_=130,o_=650,cd=4e3,ud=900,l_=.25,Vi=new Set,ra=new Set,h_=.01,dd=["transform","translate","scale","rotate","opacity","filter"],c_=/^(transform|translate|scale|rotate|opacity)$/,pd=n=>dd.some(e=>n.getPropertyValue(e)),u_=({style:n})=>`${n.transform}|${n.translate}|${n.scale}|${n.opacity}`;class d_{constructor(e,t,i){this.host=e,this.top=t,this.quiet=i,this.texture.minFilter=this.texture.magFilter=Et,this.texture.generateMipmaps=!1}host;top;quiet;all=[];awake=0;latest=0;looked=0;shown=0;usual=16;seen=new WeakMap;habits=new WeakSet;texture=new iu(new Float32Array(Vr*4*4),Vr,4,ei,ui);uniforms={uActs:{value:this.texture},uActing:{value:0}};playing=[];wake(e=1500){this.awake=Math.max(this.awake,performance.now()+e),e>1e3&&(this.latest=this.awake+4e3)}get busy(){return this.playing.length>0}get leaves(){return this.playing.some(e=>e.leaving&&e.element.isConnected)}get large(){return this.all.some(({rest:e,shots:t})=>{const i=e??t[0];return(i.r-i.l)*(i.b-i.top)>innerWidth*innerHeight*.2})}note(e){if(this.quiet||!(e instanceof HTMLElement))return;const t=performance.now(),i=u_(e),r=this.seen.get(e);if(r?.key===i)return;const s=r&&t-r.at<220?r.times+1:0,a=(r?.alone??0)+(s===1&&t>this.awake?1:0);this.seen.set(e,{key:i,at:t,times:s,alone:a}),a>1&&this.habits.add(e),s>0&&t<this.awake&&this.add(e)}enter(e){const t=performance.now();if(!(this.quiet||t>this.awake)){this.awake=Math.max(this.awake,Math.min(this.latest,t+1200));for(const i of e)if(!(!(i instanceof HTMLElement)||i===this.host||!i.isConnected))for(const r of[i,...i.querySelectorAll("[style]")]){if(!(r instanceof HTMLElement)||!pd(r.style))continue;const{opacity:s,transform:a,translate:o}=getComputedStyle(r),l=a!=="none"||o!=="none";(parseFloat(s)<.6||l&&(r.style.willChange||p_(r)))&&this.add(r)}}}add(e){if(this.all.length>=Vr||Vi.has(e)||this.habits.has(e)||!this.fits(e))return;const t={element:e,shots:[],last:Pl(),rest:null,room:null,clip:null,late:!1,delay:0,doubt:null,doubts:0,leaving:!1,done:!1,stays:!1,fresh:!0},i=this.shot(e);i&&(t.shots.push(i),this.all.push(t),Vi.add(e),this.found.push(t))}found=[];fits(e){if(e.closest('[aria-hidden="true"]')||this.host.contains(e)||e===document.body||e===document.documentElement||Gr(e)||or(e))return!1;const{width:t,height:i,top:r,bottom:s}=e.getBoundingClientRect();if(t*i<40||s<-innerHeight||r>innerHeight*4)return!1;const a=ge(e);if(a.display==="inline"||a.display==="contents"||Nl(e,a))return!1;for(let o=e;o&&o!==document.body;o=o.parentElement){const{position:l,overflowX:h}=o===e?a:getComputedStyle(o);if(l==="fixed"||l==="sticky"||o!==e&&h!=="visible"&&o.clientWidth<innerWidth*.95&&e.scrollWidth>o.clientWidth*1.3)return!1}return!0}shot(e){if(!e.isConnected)return null;const t=e.getBoundingClientRect();if(!t.width&&!t.height)return null;const i=this.top();let r=1;for(let s=e;s&&s!==document.body;s=s.parentElement){const{opacity:a}=getComputedStyle(s);a!=="1"&&(r*=parseFloat(a))}return{t:Pl(),l:t.left,r:t.right,top:t.top+i,b:t.bottom+i,alpha:r}}follow(e){const t=this.looked;if(this.looked=e,e<this.awake)for(const i of document.getAnimations()){const{target:r,pseudoElement:s}=i.effect??{};if(!(r instanceof HTMLElement)||s||Vi.has(r)||!tn(i))continue;const{iterations:a,endTime:o}=i.effect.getComputedTiming();a===1/0||Number(o)>cd||Number(o)<60||i.effect.getKeyframes().some(l=>Object.keys(l).some(h=>c_.test(h)))&&this.add(r)}for(const i of this.all){const r=i.shots[i.shots.length-1],s=this.shot(i.element);if(!s){i.leaving=!0;continue}const a=s.alpha-r.alpha,o=i.shots.length>1?r.alpha-i.shots[i.shots.length-2].alpha:0;if(Math.abs(a)>.3&&a*o<0&&(i.doubt||i.last>t-1)&&!(i.doubts>3&&e-i.doubt.t>300)){i.doubts++,i.doubt??=s;continue}i.doubt=null,i.doubts=0,Math.abs(s.l-r.l)+Math.abs(s.r-r.r)+Math.abs(s.top-r.top)+Math.abs(s.b-r.b)>.05||Math.abs(s.alpha-r.alpha)>.002?(t-r.t>40&&i.shots.length>1&&i.shots.push({...r,t}),i.shots.push(s),i.last=e,i.done=i.stays=!1,i.fresh||(s.alpha<r.alpha?i.leaving||=s.alpha<i.shots[0].alpha*.6:i.leaving&&s.alpha>r.alpha+.01&&this.found.push(Object.assign(i,{leaving:!1,done:!1,stays:!1,fresh:!0,shots:[r,s],again:!0})))):i.shots.length===1&&(r.t=e),i.shots.length>400&&i.shots.splice(1,100)}}at(e,t){const{shots:i,rest:r,element:s}=e,a=i[i.length-1],o=t-e.delay;if(i.length>1&&o<a.t){let h=i.length-1;for(;h>0&&i[h-1].t>o;)h--;const[c,u]=[i[Math.max(0,h-1)],i[h]];return c===u||u.t-c.t<.1?u:f_(c,u,Math.max(0,Math.min(1,(o-c.t)/(u.t-c.t))))}if(e.leaving)return a;const l=m_(a,r);return l&&i.length>1&&t-e.last>a_?null:(t-Math.max(...this.all.map(h=>h.last))<o_||s.isConnected&&s.getAnimations().some(tn))&&t-i[0].t<cd+e.delay?a:(l||this.habits.add(s),e.stays=!l,null)}show(e,t,i){const{playing:r}=this,s=this.texture.image.data;let a=!1;const o=e-this.shown,l=Math.max(0,o-Math.max(34,this.usual*1.6));if(o<400&&(this.usual+=(o-this.usual)*.15),this.shown=e,!l)for(const h of r)h.late&&h.shots.length>2&&(h.delay=Math.max(0,h.delay-o*l_));if(l&&l<1e3)for(const h of r)h.late&&!h.done&&(h.delay=Math.min(ud,h.delay+l)),h.last=Math.min(e,h.last+l);return r.forEach((h,c)=>{const u=h.rest,d=h.done?null:this.at(h,e);d||(h.done=!0);const p=(g,...M)=>s.set(M,(g*Vr+c)*4),f=d??(h.stays?h.shots[h.shots.length-1]:u),v=h.room;p(0,v.x,v.y,v.x+v.w,v.y+v.h),p(1,(f.l+f.r-u.l-u.r)/2,(f.top+f.b-u.top-u.b)/2,(f.r-f.l)/Math.max(.01,u.r-u.l),(f.b-f.top)/Math.max(.01,u.b-u.top));const{clip:m}=h;m?p(2,m.x-t,m.y+i,m.x+m.w-t,m.y+m.h+i):p(2,-1e6,-1e6,1e6,1e6),p(3,u.alpha>.01?Math.min(1,f.alpha/u.alpha):f.alpha,(u.l+u.r)/2-t,(u.top+u.b)/2+i,0)}),r.length&&r.every(h=>h.done||h.leaving&&(!h.element.isConnected||e-h.last>400))&&(a=!0),this.uniforms.uActing.value=r.length,this.texture.needsUpdate=r.length>0,a}play(e,t){const i=Pl();for(const r of e)r.fresh=!1,r.delay=t?Math.min(ud,Math.max(0,i-r.shots[0].t)):0,r.late=t;this.playing=[...this.playing.filter(r=>!e.includes(r)),...e].sort((r,s)=>r.element.compareDocumentPosition(s.element)&Node.DOCUMENT_POSITION_PRECEDING?1:-1).slice(0,Vr),this.found=this.found.filter(r=>!e.includes(r))}clear(e=this.all){const t=new Set(e);for(const{element:i}of t)Vi.delete(i),ra.delete(i);this.all=this.all.filter(i=>!t.has(i)),this.found=this.found.filter(i=>!t.has(i)),this.playing=this.playing.filter(i=>!t.has(i)),this.playing.length||(this.uniforms.uActing.value=0)}rested(e,t=null){if(!this.all.length)return e();const i=!!t,r=t?this.all.filter(a=>t.some(o=>a.element.contains(o.element))):this.all,s=[];if(!t){ra.clear();for(const{element:a,leaving:o}of this.all)o&&ra.add(a)}for(const{element:a}of r){if(!a.isConnected)continue;const o=a.getAnimations().filter(u=>{const d=u.effect?.getComputedTiming();return d&&d.iterations!==1/0&&tn(u)});for(const u of o){const d=u.currentTime;u.currentTime=i?0:Number(u.effect.getComputedTiming().endTime)-h_,s.push(()=>u.currentTime=d)}if(o.some(u=>"transitionProperty"in u)||!pd(a.style))continue;const l=a.getAttribute("style"),{style:h}=a,c=[["transition","none"]];for(const u of dd)h.getPropertyValue(u)&&c.push([u,u==="opacity"?"1":"none"]);for(const[u,d]of c)h.setProperty(u,d,"important");s.push(()=>{const u=()=>l===null?a.removeAttribute("style"):a.setAttribute("style",l);u(),h.setProperty("transition","none","important"),a.getBoundingClientRect(),u()})}try{const a=e();for(const o of t??this.all)o.rest&&!o.again||(o.again=!1,o.rest=this.shot(o.element),o.clip=this.clipOf(o.element));return a}finally{for(const a of s)a()}}clipOf(e){let t=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){const{overflowX:r,overflowY:s}=getComputedStyle(i);if(r==="visible"&&s==="visible")continue;const a=i.getBoundingClientRect();if(a.width>innerWidth*.97)continue;const o=t??{l:-1e6,t:-1e6,r:1e6,b:1e6},l=this.top();r!=="visible"&&([o.l,o.r]=[Math.max(o.l,a.left),Math.min(o.r,a.right)]),s!=="visible"&&([o.t,o.b]=[Math.max(o.t,a.top+l),Math.min(o.b,a.bottom+l)]),t=o}return t&&{x:t.l,y:t.t,w:t.r-t.l,h:t.b-t.t}}dispose(){this.clear(),this.texture.dispose()}}const p_=n=>{const{left:e,right:t}=n.getBoundingClientRect();return e>=innerWidth*.98||t<=innerWidth*.02},Pl=()=>Number(document.timeline.currentTime??performance.now()),f_=(n,e,t)=>({t:n.t+(e.t-n.t)*t,l:n.l+(e.l-n.l)*t,r:n.r+(e.r-n.r)*t,top:n.top+(e.top-n.top)*t,b:n.b+(e.b-n.b)*t,alpha:n.alpha+(e.alpha-n.alpha)*t}),m_=(n,e)=>Math.abs(n.l-e.l)+Math.abs(n.r-e.r)+Math.abs(n.top-e.top)+Math.abs(n.b-e.b)<1.5&&Math.abs(n.alpha-e.alpha)<.02,Dl=20,fd=n=>n.ownerDocument.defaultView;function hr(n){const{transform:e,translate:t}=fd(n).getComputedStyle(n),i=Gt(n),r={x:0,y:0};if(e&&e!=="none"){const s=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!s)return null;const a=s[2].split(",").map(Number),[o,l,h,c,u,d]=s[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(o-1)>.001||Math.abs(c-1)>.001||Math.abs(l)>.001||Math.abs(h)>.001)return null;[r.x,r.y]=[u*i,d*i]}if(t&&t!=="none"){const{offsetWidth:s=0,offsetHeight:a=0}=n,[o,l="0"]=t.split(" "),h=(c,u)=>i*(parseFloat(c)||0)*(c.endsWith("%")?u/100:1);r.x+=h(o,s),r.y+=h(l,a)}return r}const en=new Map,Il=new WeakMap,md=500;function g_(n){const{transform:e,translate:t,opacity:i,filter:r,scale:s}=n.style??{},a=`${e} ${t}`,o=`${i} ${r} ${s}`,l=performance.now(),h=Il.get(n);if(h?.at===a&&h.look===o)return!1;if(!h||l-h.since>md||h.look!==o)return en.delete(n),Il.set(n,{at:a,look:o,since:l,times:1,looked:h&&h.look!==o?l:h?.looked??0}),!1;if(Object.assign(h,{at:a,since:l,times:h.times+1}),h.times<4||l-h.looked<600)return!1;const c=!en.has(n);return en.set(n,l),c}const v_=n=>en.has(n)||(Il.get(n)?.times??0)>1;function x_(){let n=!1;for(const[e,t]of en)performance.now()-t<md&&e.isConnected||(en.delete(e),n=!0);return n}const tn=({playState:n,timeline:e})=>n==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),gd=n=>xd(n)||y_(n),y_=({element:n,slides:e})=>!!e&&n.isConnected&&(en.has(n)||n.getAnimations().some(tn));function __(n){const e=new Set,t=new Set,i=new Map;for(const r of n.getAnimations?.()??[]){const s=r.effect;if(!tn(r)||!s?.target||s.pseudoElement||Vi.has(s.target))continue;const a=s.getKeyframes();if("transitionProperty"in r){for(const[u,d]of Object.entries(a[a.length-1]??{}))/color$|^boxShadow$/i.test(u)&&i.set(s.target,{...i.get(s.target),[u]:String(d)});const c=parseFloat(String(a[a.length-1]?.opacity??""));(c<.02||c>.98)&&i.set(s.target,{...i.get(s.target),opacity:String(c)})}const o=a.some(c=>"transform"in c||"translate"in c),l=!a.some(c=>"scale"in c||"rotate"in c||/scale|rotate|skew/.test(String(c.transform??""))),h=s.getComputedTiming().iterations===1/0;o&&l&&(h||"transitionProperty"in r)?e.add(s.target):h&&t.add(s.target)}for(const r of en.keys())r.ownerDocument===n&&!Vi.has(r)&&e.add(r);return{slides:e,idle:t,ends:i}}function Nl(n,e){if(e.transform==="none"&&e.translate==="none")return null;const t=fd(n);let i=n.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const r=i.getBoundingClientRect();if(r.width<160||r.height<60||r.height>t.innerHeight*.95&&r.width>t.innerWidth*.95)return null;const s=l=>l.width>r.width*.8&&l.width<r.width*1.1&&l.height<r.height*1.1,a=l=>{const[h,c]=[Math.max(...l.map(u=>u.right))-Math.min(...l.map(u=>u.left)),Math.max(...l.map(u=>u.bottom))-Math.min(...l.map(u=>u.top))];return h>r.width*1.7||c>r.height*1.7&&l.every(u=>u.height>r.height*.8)},o=l=>[...l.children].filter(h=>h.getClientRects().length&&h.getBoundingClientRect().height>20);for(const[l,h]of[[n,!0],[n.parentElement,!1]]){const c=o(l);if(c.length<2||c.length>(h?24:8)||!h&&!c.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const u=c.map(d=>d.getBoundingClientRect());if(u.every(s)&&a(u))return{window:i,slides:c}}return null}const vi=n=>n.some(e=>e.mover)?n.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):n;function Ul(n){if(!n.mover)return n;const{box:e,ride:t}=n.mover;if(t){const a=kl(n,n.mover),[o,l]=[Math.max(e.x,a.x),Math.max(e.y,a.y)];return{x:o,y:l,w:Math.max(0,Math.min(e.x+e.w,a.x+a.w)-o),h:Math.max(0,Math.min(e.y+e.h,a.y+a.h)-l)}}const i=hr(n.mover.element)??{x:0,y:0},[r,s]=[Math.max(e.x,n.x+i.x),Math.max(e.y,n.y+i.y)];return{x:r,y:s,w:Math.max(0,Math.min(e.x+e.w,n.x+i.x+n.w)-r),h:Math.max(0,Math.min(e.y+e.h,n.y+i.y+n.h)-s)}}const w_=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,M_=48,b_=24,S_=4e3,sa=new WeakSet,Ol=new WeakSet,Ci=new Set,vd=3,aa=n=>n.ownerDocument.defaultView,cr=n=>aa(n).getComputedStyle(n),oa=n=>!!n&&w_.test(`${n.getAttribute("class")??""} ${n.getAttribute("aria-roledescription")??""} ${n.getAttribute("data-slot")??""} ${n.tagName}`),la=n=>[...n.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function E_(n){return Ol.has(n)||sa.has(n)?!1:(Ol.add(n),!0)}function T_(n){const e=n.parentElement;if(!e||Ci.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=n.getBoundingClientRect();if(t.width<200||t.height<120||t.height>aa(n).innerHeight*1.1)return!1;const i=[...e.children].filter(r=>{const s=r.getBoundingClientRect();return Math.abs(s.left-t.left)<40&&Math.abs(s.top-t.top)<40&&Math.abs(s.width-t.width)<24&&Math.abs(s.height-t.height)<24});for(const r of Ci)r.isConnected||Ci.delete(r);return i.length<2||i.length<la(e).length||Ci.size>=vd||!i.every(r=>r.querySelector("img,video,picture")||r.matches("img,video,picture")||r.textContent.trim())||e.querySelector("iframe,canvas")?!1:(Ci.add(e),!0)}function A_(n){const e=n.childElementCount;if(e<2||e>12||Ci.size>=vd)return!1;const t=la(n);if(t.length<2||t.some(a=>a.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>aa(n).innerHeight*1.1||!t.every(a=>{const o=a.getBoundingClientRect();return Math.abs(o.left-i.left)<2&&Math.abs(o.top-i.top)<2&&Math.abs(o.width-i.width)<2&&Math.abs(o.height-i.height)<2}))return!1;const r=t.map(a=>parseFloat(cr(a).opacity));if(r.filter(a=>a>.98).length!==1||r.filter(a=>a<.02).length!==t.length-1)return!1;const s=t.map(a=>a.matches("img,video,picture")||!!a.querySelector("img,video,picture"));return s.some(a=>a!==s[0])||!s[0]&&!t.every(a=>a.textContent.trim())||n.querySelector("iframe,canvas")?!1:(Ci.add(n),!0)}function Gr(n){for(let e=n;e;e=e.parentElement)if(sa.has(e)||Ci.has(e))return!0;return!1}function R_(n,e,t){if(Ci.has(n)||A_(n)){const M=la(n);if(M.length>1)return{window:n,row:n,slides:M,down:!1,native:!1,alone:!0}}const[i,r]=[e.overflowX,e.overflowY].map(M=>M!=="visible");if(!i&&!r||n.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:s,clientHeight:a,scrollWidth:o,scrollHeight:l}=n;if(s<120||a<40)return null;const h=n.getBoundingClientRect(),c=aa(n);if(h.height>c.innerHeight*1.2)return null;const u=/auto|scroll/.test(e.overflowX)&&o>s+8,d=!u&&/auto|scroll/.test(e.overflowY)&&l>a+8&&Ol.has(n),p=u||d,f=p||sa.has(n),[v,m]=[h.width,h.height];let g=n;for(let M=0;M<6;M++){const S=la(g),y=S.filter(z=>cr(z).position!=="absolute"),w=y.length?y:S;if(!w.length)return null;const E=w.map(z=>z.getBoundingClientRect()),[_,x]=[Math.min(...E.map(z=>z.left)),Math.max(...E.map(z=>z.right))],[A,P]=[Math.min(...E.map(z=>z.top)),Math.max(...E.map(z=>z.bottom))],T=E.filter(z=>Math.min(z.bottom,E[0].bottom)-Math.max(z.top,E[0].top)>Math.min(z.height,E[0].height)*.5).length>w.length*.8,L=E.filter(z=>Math.abs(z.left-E[0].left)<24).length>w.length*.8,D=w.length>1&&T&&i&&x-_>v+8,I=w.length>1&&!D&&L&&r&&P-A>m+8;if((D||I)&&(!p||D===u)){if(w.length>M_||E.some($=>$.width<40||$.height<24))return null;const z=E.every($=>D?$.width>v*.8:$.height>m*.8);if(!f){if(g.getAnimations().some(ze=>ze.effect?.getComputedTiming().iterations===1/0)||z||I&&!z)return null;const $=[g,...w],ee=$.some(ze=>t.has(ze)),le=ee&&$.some(ze=>ze.getAnimations().length);if(ee&&!le)return null;const ye=$.some(ze=>{const De=hr(ze);return!De||Math.abs(De.x)+Math.abs(De.y)>1}),_e=oa(n)||oa(g)||oa(n.parentElement)||oa(n.closest("[aria-roledescription]"))||/transform/.test(cr(g).willChange);if(!le&&!ye&&!_e)return null}if(n.querySelector("iframe")||Nl(g,cr(g)))return null;const F=w.map($=>{const ee=cr($);return`${ee.transform} ${ee.translate} ${ee.scale} ${ee.rotate} ${ee.opacity}`}),K=!p&&w.length<=b_&&F.some($=>$!==F[0]);return sa.add(n),{window:n,row:g,slides:w,down:!D,native:p,alone:K}}const[O]=[...w].sort((z,F)=>F.scrollWidth*F.scrollHeight-z.scrollWidth*z.scrollHeight);if(w.length>1&&O.getBoundingClientRect().height<(P-A)*.7)return null;g=O}return null}function C_(n){if(hr(n))return()=>{};const{style:e}=n,t=n.getAttribute("style");for(const[i,r]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,r,"important");return()=>{t===null?n.removeAttribute("style"):n.setAttribute("style",t),e.setProperty("transition","none","important"),n.getBoundingClientRect(),t===null?n.removeAttribute("style"):n.setAttribute("style",t)}}function L_({window:n,native:e,down:t,slides:i},r){const[s,a]=[n.getBoundingClientRect(),r.getBoundingClientRect()],o={x:a.left-s.left,y:a.top-s.top};if(Ci.has(n))return o;if(!e)return t?{x:o.x,y:0}:{x:0,y:o.y};const l=Gt(n);return{x:o.x+n.scrollLeft*l,y:o.y+n.scrollTop*l}}const P_={x:0,y:0,sx:1,sy:1,alpha:1};function ha(n){const{ride:e}=n;if(!e)return{...P_,...n.element.isConnected&&hr(n.element)};const t=performance.now(),{live:i,window:r,ref:s,rest:a,size:o}=e;if(t-i.at<3||!s.isConnected)return i;const[l,h]=[r.getBoundingClientRect(),s.getBoundingClientRect()];if(i.at=t,!h.width||!h.height)return i.alpha=0,i;const c={x:h.left-l.left-a.x,y:h.top-l.top-a.y,sx:1,sy:1,alpha:1};if(e.alone){const[u,d]=[h.width/o.w,h.height/o.h];Math.abs(u-1)>.004&&(c.sx=u),Math.abs(d-1)>.004&&(c.sy=d);const{opacity:p,visibility:f}=cr(s);c.alpha=f==="visible"?parseFloat(p):0}return(Math.abs(c.x-i.x)+Math.abs(c.y-i.y)>.2||Math.abs(c.alpha-i.alpha)>.01||Math.abs(c.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,c)}const xd=({ride:n})=>!!n&&performance.now()-n.moved<170&&performance.now()-n.began<S_;function kl({x:n,y:e,w:t,h:i},r){const s=ha(r),a=r.ride?.slides[0]??{x:0,y:0};return{x:a.x+(n-a.x)*s.sx+s.x,y:a.y+(e-a.y)*s.sy+s.y,w:t*s.sx,h:i*s.sy}}const Fl=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function yd(n){let e=n;for(;e.on?.ride;)e=e.on;return e}function D_(n,e){const t=kl(yd(n),e),{box:i}=e,[r,s]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:a,alpha:o}=ha(e);return Fl(.6,.95,Math.max(0,r)*Math.max(0,s)/(t.w*t.h||1))*Fl(.9,.995,a)*Fl(.6,.98,o)}const _d=(n,e)=>{const t=e.on?.top??0;return t+(n.top-t)*D_(n,e)},ca=new Map,ua=new Set;function Bl(n){if(!ca.has(n)){ca.set(n,null);const e=I_(n).then(t=>{ca.set(n,t)},()=>{});ua.add(e),e.finally(()=>ua.delete(e))}return ca.get(n)}async function wd(n){return ua.size?(await Promise.race([Promise.all(ua),new Promise(e=>setTimeout(e,n))]),!0):!1}async function I_(n){const e=await fetch(n,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,r)=>{const s=new FileReader;s.onload=()=>i(s.result),s.onerror=r,s.readAsDataURL(t)})}const Wr="data-curved-hover",N_=450,U_=70,O_=900,zl=new WeakMap,k_=2500;function Hl(n){const e=performance.now();for(let t=n;t&&!t.matches("body,html,main");t=t.parentElement)if((t.hasAttribute(Wr)||e-(zl.get(t)??-1e9)<k_)&&(t===n||t.getBoundingClientRect().height<=640))return!0;return!1}class F_{constructor(e,t){this.changed=e,this.moved=t}changed;moved;sheet=null;bases="";known=new WeakMap;on=null;chain=[];menu=null;going=0;resting=0;until=0;looked=new WeakSet;down=null;whole=null;get answering(){return performance.now()<this.until}over(e){const t=e&&e.element.ownerDocument===document?H_(e.element):[];if(this.menu)if(t.includes(this.menu.item))clearTimeout(this.going),this.going=0;else{if(this.going||=window.setTimeout(()=>{this.menu=null,this.going=0,this.over(null)},N_),!e||!this.dropOf(e.element))return;clearTimeout(this.going),this.going=0,this.menu=null}const i=this.on;if(e&&i?.element===e.element){if(Math.abs(i.x-e.x)+Math.abs(i.y-e.y)<.5)return;this.on=e,nn(e.element,"move",e,null,this.down?1:0);return}if(!e&&!i)return;this.rules();const r=this.chain.filter(h=>!t.includes(h)),s=t.filter(h=>!this.chain.includes(h));[this.on,this.chain]=[e,t];const a=s.findLast(h=>{const{width:c,height:u}=h.getBoundingClientRect();return u<=640&&c<innerWidth*.86&&!h.matches("body,main")});a&&!this.whole?.contains(a)&&(this.whole=a),this.whole&&zl.set(this.whole,performance.now());for(const h of r)zl.set(h,performance.now());ri.touched=e?performance.now():0;const o=!!this.bases&&[...r,...s].some(h=>h.matches(this.bases));for(const h of r)h.removeAttribute(Wr);for(const h of s)h.setAttribute(Wr,"");const l=this.down?1:0;if(i?.element.isConnected){nn(i.element,"out",i,e?.element??document.body,l);for(const h of r)nn(h,"leave",i,e?.element??document.body,l)}if(e){nn(e.element,"over",e,i?.element??document.body,l);for(const c of s.toReversed())nn(c,"enter",e,i?.element??document.body,l);nn(e.element,"move",e,null,l);const h=this.dropOf(e.element);h&&(this.menu={item:h.parentElement,drop:h})}this.expect(),(o||this.menu)&&this.rest()}expect(e=O_){this.until=Math.max(this.until,performance.now()+e)}rest(){clearTimeout(this.resting),this.resting=window.setTimeout(()=>{this.changed(),this.resting=window.setTimeout(this.changed,260)},U_)}watch(){if(this.answering)for(const e of document.getAnimations()){if(this.looked.has(e)||!tn(e))continue;this.looked.add(e);const{target:t,getComputedTiming:i}=e.effect;if(!t||Gr(t)||i.call(e.effect).iterations===1/0)continue;const r="transitionProperty"in e?[e.transitionProperty]:e.effect.getKeyframes().flatMap(s=>Object.keys(s));r.some(s=>Md.test(s))&&this.moved(t,r.every(s=>z_.test(s)||!Md.test(s)))}}press(e,t){this.down=e?.element??null,e&&nn(e.element,"down",e,null,1,t),this.expect()}release(e,t){const i=e??this.on,{down:r}=this;this.down=null;const s=i?.element??r;r&&s&&nn(s,"up",i??{x:t.clientX,y:t.clientY},null,0,t),this.expect()}get pressing(){return this.down!==null}dropOf(e){const t=this.known.get(e);if(t!==void 0)return t?.isConnected?t:null;let i=null;for(let r=e.parentElement,s=0;r&&s<4&&!i&&!/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(r.tagName)&&!(r.getBoundingClientRect().height>120);r=r.parentElement,s++)for(const a of r.children){if(!(a instanceof HTMLElement)||a.contains(e)||!a.querySelector("a,button"))continue;const{position:o,display:l,visibility:h,opacity:c}=getComputedStyle(a);(l==="none"||h==="hidden"||parseFloat(c)<.05||a.closest(`[${Wr}]`))&&(o==="absolute"||o==="fixed")&&(i=a)}return this.known.set(e,i),i}rules(){if(this.sheet)return;const e=new Set,t=s=>{for(const a of Ht(s)){const o=a.search(da);if(o<0)continue;const l=a.slice(0,o).trim();(l.match(/\(/g)?.length??0)===(l.match(/\)/g)?.length??0)&&(l.match(/\[/g)?.length??0)===(l.match(/\]/g)?.length??0)&&l&&!/::|&/.test(l)&&e.add(/[\s>+~]$/.test(a.slice(0,o))?`${l} *`:l)}},i=s=>{const{cssText:a}=s;if(!da.test(a))return"";const o=s.cssRules,{selectorText:l}=s;if(l&&da.test(l))return t(l),a.replace(B_,`[${Wr}]`);if(!o?.length)return"";if(l)for(const h of o)da.test(h.cssText)&&t((h.selectorText??"&:hover").replace(/&/g,`:is(${l})`));return`${a.slice(0,a.indexOf("{")+1)}${[...o].map(i).join(`
`)}}`};this.sheet=new CSSStyleSheet;let r="";for(const s of[...document.styleSheets,...document.adoptedStyleSheets])try{const a=[...s.cssRules].map(i).join(`
`);r+=s.media.length?`@media ${s.media.mediaText}{${a}}`:a}catch{}this.sheet.replaceSync(r),this.bases=[...e].filter(s=>{try{return document.createElement("i").matches(s),!0}catch{return!1}}).join(","),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}renew(){this.sheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.sheet),this.sheet=null,this.known=new WeakMap)}dispose(){clearTimeout(this.resting),clearTimeout(this.going),this.menu=null,this.changed=()=>{},this.over(null),clearTimeout(this.resting),this.renew()}}const da=/(?<!\\):hover\b/,B_=/(?<!\\):hover\b/g,z_=/^(filter|backdropFilter|backdrop-filter)$/,Md=/^(transform|translate|scale|rotate|opacity|filter|backdropFilter|clipPath|width|height|top|left|right|bottom|margin\w*|padding\w*|inset\w*|borderRadius|backgroundPosition\w*|backgroundSize|strokeDash\w*|d|gap|letterSpacing|maskPosition\w*|offsetDistance|stroke-dash\w*|clip-path|background-position\w*|background-size|max-height|max-width|maxHeight|maxWidth|backdrop-filter|margin-\w+|padding-\w+|letter-spacing|--[\w-]+)$/,H_=n=>{const e=[];for(let t=n;t&&t!==document.documentElement;t=t.parentElement)e.push(t);return e};function nn(n,e,{x:t,y:i},r,s=0,a){const o=e==="enter"||e==="leave",{ctrlKey:l,metaKey:h,shiftKey:c,altKey:u}=a??{},d={bubbles:!o,cancelable:!o,composed:!0,view:window,clientX:t,clientY:i,screenX:t,screenY:i,relatedTarget:r,buttons:s,button:0,detail:e==="down"||e==="up"?1:0,ctrlKey:l,metaKey:h,shiftKey:c,altKey:u},p=e==="down"||e==="up";n.dispatchEvent(new PointerEvent(`pointer${e}`,{...d,button:p?0:-1,pointerId:1,pointerType:"mouse",isPrimary:!0,pressure:s?.5:0})),n.dispatchEvent(new MouseEvent(`mouse${e}`,d))}const V_="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class G_{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:r,by:s}of e.raise??[])for(const a of i.querySelectorAll(r))this.raised.set(a,s);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),r=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",s=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",a=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!r&&!(s&&i>=15||a)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,r,s){if(e.matches(V_)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!r.filled&&!r.lined&&!r.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const a=this.guess(e,t,i,r,s);if(!a||s&&Math.abs(s.w-i.w)<6&&Math.abs(s.h-i.h)<6)return null;let o=0;for(let l=s;l;l=l.on)o++;return o>2?null:[a[0],a[1]*this.k]}guess(e,t,i,{filled:r,lined:s,shadow:a},o){const{w:l,h}=i,c=r||s||a,u=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(h>640||u||l<10||h<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||h<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,h)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?c?["field",3]:null:!c||t.display==="inline"?null:d&&h<=84&&l<=460?["button",h<26?3:5]:h<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:l<=96&&h<=96?Math.abs(l-h)<16?["tile",4]:null:l>=90&&h>=40?l/h>24?null:["card",o?4:6]:null}stands(e,t,i,r){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(r?3:4.5)*this.k}}const pa=60,qt=[0,0,0,0],Xr=n=>/^(difference|exclusion)$/.test(n.blend||n.group?.blend||""),rn="dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]",W_="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",X_='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',fa="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",q_=n=>{const e=/gradient\(/.test(n)?n.match(/(?:rgba?|hsla?|oklab|oklch|lab|lch|color)\([^()]*\)|\btransparent\b/g)??[]:[];return e.length>1&&($e(e[0])||$e(e[e.length-1]))},$e=n=>!n||n==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(n);function Ht(n){const e=[];let t=0,i=0,r="";for(let s=0;s<n.length;s++){const a=n[s];a==="\\"?s++:r?r=a===r?"":r:a==='"'||a==="'"?r=a:a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(n.slice(i,s).trim()),i=s+1)}return e.push(n.slice(i).trim()),e}const ma=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,ga=n=>/^url\((["']?)(.*)\1\)$/s.exec(n)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function bd(n,e){const t=n&&(n.on?Le.doc.querySelector(n.on):Le.doc.documentElement);if(!n||!t)return e();const i={cls:t.getAttribute("class"),attr:n.attribute&&t.getAttribute(n.attribute[0])},r=new CSSStyleSheet;r.replaceSync("*,*::before,*::after{transition:none!important}"),Le.doc.adoptedStyleSheets=[...Le.doc.adoptedStyleSheets,r],n.remove&&t.classList.remove(...n.remove.split(/\s+/)),n.add&&t.classList.add(...n.add.split(/\s+/)),n.attribute&&t.setAttribute(...n.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),n.attribute&&(i.attr==null?t.removeAttribute(n.attribute[0]):t.setAttribute(n.attribute[0],i.attr)),ge(t).color,Le.doc.adoptedStyleSheets=Le.doc.adoptedStyleSheets.filter(s=>s!==r)}}const Lt={at:null};function j_(n,e,t){const i=Math.min(...n.map(u=>u.reach.from)),r=Math.max(...n.map(u=>u.reach.to)),s=n.some(u=>u.anchor()),a=Math.abs(i+r-e)/2,o=!s&&a<e*.12?e/2:(i+r)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:s?Math.round(o-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,r-o)+40)*2)),h=Math.round(s?o-l/2:Math.min(e-l,Math.max(0,o-l/2)));if(s||Lt.at?.view!==e)return{left:h,width:l};if(Lt.at.loose&&l<Lt.at.width*.94&&n.some(u=>!u.slight()))return{left:h,width:l};if(!s&&a<e*.12){const u=Math.max(l/2,e/2-Lt.at.left,Lt.at.left+Lt.at.width-e/2);return{left:Math.round(e/2-u),width:Math.round(u*2)}}const c=Math.min(h,Lt.at.left);return{left:c,width:Math.max(h+l,Lt.at.left+Lt.at.width)-c}}const ri={at:null,touched:0,refused:""};function $_(n,e,{scroller:t,settings:i}){const r=performance.now(),{at:s}=ri,a=t.most+t.view,o=location.pathname+location.search;if(i.width||e.some(c=>c.anchor()))return n;const l=s&&s.view===t.width&&s.path===o&&Math.abs(s.tall-a)<a*.03;if(l&&s.left===n.left&&s.width===n.width)return n;const h=`${n.left} ${n.width}`;return l&&n.width>s.width&&ri.touched&&(r-ri.touched<2500||ri.refused===h)?(ri.refused=h,{left:s.left,width:s.width}):(ri.refused="",l&&r-s.since>3e3&&(!Lt.at||Lt.at.loose)&&e.every(c=>c.beyond(s.left,s.left+s.width)<.06)?{left:s.left,width:s.width}:(ri.at={...n,view:t.width,path:o,tall:a,since:r},n))}function Y_(n,e){const t=[],i=new Map;r_();for(const p of n){Zr(p.doc);const{dark:f}=p.settings,v=__(p.doc),m=bd(f,()=>{const g=p.first?J_(p.scroller):null,M=K_(p.scroller).filter(y=>y!==g?.hung),S=Dd(M,g,p.scroller);try{const y=new Ch(p,e,v);return i.set(y,M),y.lane=g,p.first&&!g&&(y.holds=Z_(p.scroller)),y.collect()?y:null}finally{S()}});if(m)t.push(m);else if(p.first)return null}const r=n[0].scroller.width,{left:s,width:a}=$_(j_(t,r,n[0].settings.width),t,n[0]);if(ri.refused)for(const p of t)p.tuck(s,s+a);let o=0;const l=t.map(p=>{Zr(p.source.doc);const f=Dd(i.get(p),p.lane,p.source.scroller);try{const v=p.finish(a,s,o);return o=v.to,v}finally{f()}}),h=p=>l.flatMap(f=>f[p]),c=[];for(const p of l){const f=c.length;c.push(...p.links);const v=p.ops.flatMap(({mover:m})=>m?.ride?[...m.ride.solids,...m.ride.cuts]:[]);for(const m of[...p.solids,...p.cuts,...p.notes,...v])m.link>=0&&(m.link+=f)}const u={ops:h("ops"),solids:h("solids"),cuts:h("cuts")};Af(u);let d=h("sections");for(;d.length>16;)d=d.filter((p,f)=>f%3!==2);return{left:s+t[0].anchor(),width:a,height:o,gutter:r>=768?24:8,parts:l.map(({from:p,to:f,background:v,doc:m,shift:g})=>({from:p,to:f,background:v,doc:m,shift:g})),background:l[0].background,ground:l[0].ground,...u,links:c,sections:d,notes:h("notes"),find:p=>{for(const f of l){const v=f.find(p);if(v)return v}return null},remarks:h("remarks"),scene:l.some(p=>p.scene),known:l[0].known,holds:l[0].holds}}const Sd=new WeakMap;function Vl({root:n}){const e=n.getElementsByTagName("*"),t=Sd.get(n);if(t&&t.of===e.length&&performance.now()-t.at<(t.of>6e3?Math.max(8e3,t.took*12):40))return t.found;const{defaultView:i}=n.ownerDocument,r=performance.now(),s=[...e].filter(a=>/sticky|fixed/.test(i.getComputedStyle(a).position));return Sd.set(n,{of:e.length,at:performance.now(),took:performance.now()-r,found:s}),s}let ur=[];function K_(n){ur=[];const e=n.top<1;return Vl(n).filter(t=>{const i=ge(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")&&!(Ed(t,n)&&ur.push(t))})}function Ed(n,e){const t=n.getBoundingClientRect();if(t.height<e.view*.7||t.width<e.width*.6)return!1;const i=n.parentElement.getBoundingClientRect().height;return i<t.height+e.view*1.2?!1:Ha(n,e.top,e.view)?!0:[...n.parentElement.children].filter(r=>r!==n&&!/absolute|fixed/.test(ge(r).position)).reduce((r,s)=>r+s.getBoundingClientRect().height,t.height)<i*.6}function Z_(n){if(n.height>n.view*pa)return[];const e=Vl(n).filter(t=>ge(t).position==="sticky"&&(ur.includes(t)||Ed(t,n))).flatMap(t=>Ha(t,n.top,n.view)??[]).sort((t,i)=>t.start-i.start);return e.filter((t,i)=>!e.slice(0,i).some(r=>t.start<r.start+r.by||r.element.contains(t.element)))}const Gl=new Set,qr=new WeakMap;let Td=0;const jr=new Set,dr=new WeakMap;let pr=null;const Ad=new WeakMap,Rd=72;function J_(n){const{width:e,view:t}=n;if(n.inner)return null;const{documentElement:i,body:r}=n.root.ownerDocument,s=n.most<t*.3&&i.scrollWidth>e*1.8&&![i,r].some(o=>/hidden|clip/.test(ge(o).overflowX));if(!s&&n.most<t*1.2)return null;const a=Ad.get(n.root);if(a&&a.hung.isConnected&&a.panels.every(o=>o.isConnected))return a;for(const o of s?[r]:Vl(n)){const{position:l}=ge(o);if(!s&&l!=="fixed"&&l!=="sticky")continue;const h=[...o.querySelectorAll("div,section,article,li,a,main,figure")].flatMap(y=>{const w=y.getBoundingClientRect();return w.width<e*.3||w.height<t*(s?.15:.4)||w.width>e*1.02||w.height>t*1.02||Cn(y)?[]:[{one:y,box:w,left:Math.round(w.left)}]}),c=(y,w)=>Math.abs(y.width-w.width)<=w.width*.1&&Math.abs(y.height-w.height)<=w.height*.1&&Math.abs(y.top-w.top)<=4,u=y=>new Set(h.filter(({box:w})=>c(w,y)).map(({left:w})=>w)).size;let[d,p]=[null,0];for(const{box:y}of h.slice(0,40))u(y)>p&&([d,p]=[y,u(y)]);if(!d||p<3)continue;const f=h.filter(({box:y})=>c(y,d)),v=new Map;for(const{one:y,left:w}of f)!v.has(w)&&!f.some(E=>E.left!==w&&y.contains(E.one))&&v.set(w,y);const m=[...v].sort(([y],[w])=>y-w).map(([,y])=>y);if(m.length<3)continue;const g=m.slice(1).map((y,w)=>y.getBoundingClientRect().left-m[w].getBoundingClientRect().left);if(g.some(y=>y<d.width*.9||y>d.width*1.6)||Math.max(...g)*m.length<e*1.8)continue;const M=(n.root.textContent??"").length-(o.textContent??"").length;if(l==="fixed"&&M>(o.textContent??"").length+400||l==="sticky"&&(o.parentElement?.getBoundingClientRect().height??0)<n.height*.7)continue;const S={hung:o,panels:m,to:0};return Ad.set(n.root,S),S}return null}function Q_(n,e){const t=[],i=n.panels[0].getBoundingClientRect().width/(n.panels[0].offsetWidth*Gt(n.panels[0])||1),r=n.panels[0].offsetWidth*Gt(n.panels[0])<=e.width*1.02,s=r?1:i||1;if(r&&Math.abs(i-1)>.002&&i>.05){const l=n.hung.getAttribute("style");n.hung.style.setProperty("scale",String(1/i),"important"),t.push(()=>l===null?n.hung.removeAttribute("style"):n.hung.setAttribute("style",l))}const a=n.panels[0].getBoundingClientRect();let o=Math.max(Rd,Math.min(a.top,160));return n.panels.forEach(l=>{const h=l.getAttribute("style");l.style.setProperty("translate","none","important");const c=l.getBoundingClientRect(),u=Math.max(0,...[...l.children].map(d=>d.getBoundingClientRect()).filter(d=>d.width).map(d=>c.top-d.top));o+=u,l.style.setProperty("translate",`${((e.width-c.width)/2-c.left)/s}px ${(o-e.top-c.top)/s}px`,"important"),o+=c.height+Rd,t.push(()=>h===null?l.removeAttribute("style"):l.setAttribute("style",h))}),n.to=o,()=>t.forEach(l=>l())}function e1(n){const e=[];for(const t of n){Gl.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{Gl.clear(),e.forEach(t=>t())}}const Cd=new WeakMap;function t1(n){const e=Kr.get(n.root.ownerDocument);if(!e?.isConnected)return null;const t=[e,...e.querySelectorAll("*")].slice(0,600);for(let a=e.parentElement;a;a=a.parentElement)t.push(a);if(n.top<8)return void Cd.set(e,new Map(t.map(a=>[a,a.getAttribute("style")])));const i=Cd.get(e);if(!i)return null;const r=(a,o)=>o===null?a.removeAttribute("style"):a.setAttribute("style",o),s=t.flatMap(a=>{const o=a.getAttribute("style");return i.has(a)&&i.get(a)!==o?[[a,o]]:[]});for(const[a]of s)r(a,i.get(a));return()=>s.forEach(([a,o])=>r(a,o))}function Ld(n){for(const t of jr)t.isConnected||jr.delete(t);const e=n.root.ownerDocument.getAnimations().flatMap(({timeline:t,effect:i})=>t&&!(t instanceof DocumentTimeline)&&i?.target||[]);for(const t of new Set([...jr,...e,...n.root.querySelectorAll('[style*="opacity"]')])){const{top:i,bottom:r,height:s}=t.getBoundingClientRect(),{opacity:a,position:o}=getComputedStyle(t);dr.has(t)?parseFloat(a)>.001&&dr.set(t,1/0):o==="absolute"&&parseFloat(a)<.001&&s>1&&i>=0&&r<=n.view&&dr.set(t,performance.now()),s>4&&r>0&&i<n.view&&parseFloat(getComputedStyle(t).opacity)>=.95&&qr.set(t,++Td)}for(const t of new Set([...e,...n.root.querySelectorAll('[style*="translate"],[style*="matrix"]')])){const i=t.getBoundingClientRect();if(i.height<40||i.width<40||i.bottom<-n.view||i.top>n.view*2)continue;const r=Xl(t,i);r!==null&&r>=(Wl.get(t)?.shown??.6)&&Wl.set(t,{shown:r,x:i.left,y:i.top+n.top-Pd(t,n)})}}const Pd=(n,e)=>{for(const t of ur){const i=t.contains(n)&&Ha(t,e.top,e.view);if(i)return Hh(i,e.top)}return 0},Wl=new WeakMap;function Xl(n,e){for(let t=n.parentElement,i=0;t&&i<5&&t!==t.ownerDocument.body;t=t.parentElement,i++){if(!/hidden|clip/.test(ge(t).overflowY))continue;const r=t.getBoundingClientRect();return r.height<40?null:Math.max(0,Math.min(e.bottom,r.bottom)-Math.max(e.top,r.top))/Math.min(e.height,r.height)}return null}function Dd(n,e,t){const i=e1(n),r=e&&Q_(e,t),s=t1(t),a=r1(t),o=n1(t);return pr=e,()=>{pr=null,o(),a?.(),s?.(),r?.(),i()}}const Id=new WeakSet,ql=new WeakSet,$r=new WeakMap,Yr=new WeakMap,Nd=n=>{const[,e,t]=/translate\((-?[\d.]+)px(?:, *(-?[\d.]+)px)?/.exec(Ud.get(n)??"")??[];return Math.hypot(parseFloat(e??"0"),parseFloat(t??"0"))},Ud=new WeakMap,i1=n=>{if(!Hi.size||!/scale\(/.test(n.style?.transform??"")||Hi.has(n))return!1;const e=n.getBoundingClientRect();return[...Hi].some(t=>{if(Nd(t)<40||!t.textContent.trim()||t.contains(n)||n.contains(t))return!1;const i=t.getBoundingClientRect();return e.height<i.height*.6&&e.left<i.right&&e.right>i.left-i.height&&e.top<i.bottom&&e.bottom>i.top})};function n1(n){const e=[];for(const t of n.root.querySelectorAll('[style*="scale("]')){const{transform:i,opacity:r}=t.style,s=rd(t);if((Hi.has(t)?s>=.98:!(parseFloat(r)<=.02?s<.7:s<.35&&t.textContent.trim())||t.getBoundingClientRect().top<n.view*.2)||/rotate/.test(i)||t.style.zIndex||t.offsetHeight<(t.querySelector("svg")&&!t.textContent.trim()?16:40)||/absolute|fixed/.test(ge(t).position)||t.closest("nav,button"))continue;let a=t.parentElement;for(;a&&ge(a).position!=="fixed";)a=a.parentElement;if(a)continue;Hi.has(t)||Ud.set(t,i),Hi.add(t);const o=t.getAttribute("style");t.style.setProperty("transition","none","important"),t.style.setProperty("transform","none","important"),e.push(()=>t.setAttribute("style",o))}return()=>e.forEach(t=>t())}const va=40,Od=new WeakSet,jl=new Set;function r1(n){if(n.top<8)return null;const e=i=>getComputedStyle(i).visibility==="hidden"||parseFloat(getComputedStyle(i).opacity)<.95,t=[...jl].filter(i=>i.isConnected&&n.root.ownerDocument===i.ownerDocument||(jl.delete(i),!1)).filter(e).map(i=>{const r=i.getAttribute("style");i.style.setProperty("transition","none","important");const s=i.getAttribute("style");return i.style.setProperty("opacity","1","important"),i.style.setProperty("visibility","visible","important"),()=>{i.setAttribute("style",s),getComputedStyle(i).opacity,r===null?i.removeAttribute("style"):i.setAttribute("style",r)}});return()=>t.forEach(i=>i())}const En=new WeakMap;class jt{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((r,s)=>[r,s]).sort((r,s)=>r[0].z-s[0].z||r[1]-s[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const s1=6,xa={most:110,kept:84,titleMost:52,titleKept:36},kd=new WeakMap;function Fd(n){const e=n.root.ownerDocument,t=kd.get(e);if(t!==void 0&&(!t||t.isConnected))return t;let i=null;if(!n.inner&&n.most>200){const r=o=>o.matches("script,style,template,noscript")?0:o.childElementCount?[...o.children].reduce((l,h)=>l+r(h),0):o.textContent.trim().length,s=r(e.body);let a=[...e.body.children];for(let o=0;o<6&&s>80&&!i&&a.length;o++)a=a.filter(l=>r(l)>s*.7),i=a.find(l=>{const{width:h,height:c,top:u}=l.getBoundingClientRect();return ge(l).position==="fixed"&&h>n.width*.95&&c>n.view*.9&&Math.abs(u)<8&&!l.matches(rn)})??null,a=a.flatMap(l=>[...l.children]);i&&![...i.querySelectorAll("*")].slice(0,800).some(o=>o.getBoundingClientRect().top>n.view*1.2)&&(i=null)}return kd.set(e,i),i}const Kr=new WeakMap,$l=new WeakMap;class Ch{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new G_(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new jt(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,r=null){if(this.mover||i.turn||this.movers>=Dl||t.position==="fixed")return!1;const s=hr(e),a=e.getBoundingClientRect();if(!s||a.width<24||a.height<8)return!1;const o=(t.position==="absolute"?i.held:i.clips).filter(v=>!v.turn),[l,h]=[Math.max(-1e4,...o.map(v=>v.x)),Math.max(-1e4,...o.map(v=>v.y))],c={x:l,y:h,w:Math.min(1e6,...o.map(v=>v.x+v.w))-l,h:Math.min(1e6,...o.map(v=>v.y+v.h))-h};if(c.w<8||c.h<8)return!1;const u={element:e,box:c,masks:Yl(i.masks,o,c),ops:[],on:i.solid};r&&(u.slides=r.slides,this.paged.push(u),this.plates.has(r.window)||this.plates.set(r.window,this.plate(r.slides,c,i)),u.on=this.plates.get(r.window)??i.solid);const d=new jt(0);if(this.mover=u,this.slid=s,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},u.ops=d.flat([]).filter(v=>v.alpha>.02),this.tidy(u.ops),!u.ops.length)return!0;if(c.h>this.scroller.view*1.6){const[v,m]=[Math.min(...u.ops.map(M=>M.y)),Math.max(...u.ops.map(M=>M.y+M.h))],g=Math.max(c.y,v+s.y-160);[c.h,c.y]=[Math.min(c.y+c.h,m+s.y+160)-g,g]}this.movers++;const p=parseInt(t.zIndex),f=new jt(Number.isNaN(p)?0:p);return(f.z<0?i.context.under:i.context.over).push(f),f.flow.push({...this.common(c,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:qt,mover:u}),!0}tidy(e){const t=r=>Math.round(r*64)/64,i=new Set;for(const r of e)for(const s of[r,...r.clips,...r.masks??[],...r.kind==="text"?[...r.lines,r.over]:[]])if(!(!s||i.has(s))){i.add(s);for(const a of["x","y","w","h","baseline"])typeof s[a]=="number"&&(s[a]=t(s[a]))}}rows=new Map;alone=null;ride(e,t,i,r){const s=i.clips.filter(m=>!m.turn),a=this.boxOf(r.window.getBoundingClientRect()),[o,l]=[Math.max(a.x,...s.map(m=>m.x)),Math.max(a.y,...s.map(m=>m.y))],h={x:o,y:l,w:Math.min(a.x+a.w,...s.map(m=>m.x+m.w))-o,h:Math.min(a.y+a.h,...s.map(m=>m.y+m.h))-l};if(this.mover||i.turn||this.movers>=Dl||h.w<40||h.h<24)return!1;this.movers++;const{window:c,slides:u,alone:d}=r,p=this.slot(u,h),f=(m,g,M)=>{const S=d?C_(m):()=>{},[y,w]=[c.getBoundingClientRect(),m.getBoundingClientRect()],E=L_(r,m),_=new jt(0),x={element:d?m:e,box:{...h},masks:Yl(i.masks,s,h),ops:[],on:i.solid,slides:g};this.mover=x,this.slid={x:w.left-y.left-E.x,y:w.top-y.top-E.y},x.ride={window:c,ref:m,rest:E,alone:d,size:{w:w.width,h:w.height},slides:g.map(D=>this.boxOf(D.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[A,P,T]=[this.solids.length,this.cuts.length,this.links.length];M({...i,clips:[],held:[],masks:void 0,context:_,layer:_}),this.mover=null,this.slid={x:0,y:0},S();for(const D of[...this.solids.slice(A),...this.cuts.slice(P)])D.ride=x;x.ops=_.flat([]).filter(D=>D.alpha>.02);const L=new Set([...x.ride.slides,...this.solids.slice(A),...this.links.slice(T)]);for(const D of L)for(const I of["x","y","w","h"])D[I]=Math.round(D[I]*64)/64;return this.tidy(x.ops),x.ops.length?(this.paged.push({...x,element:e,slides:u,box:d?p:x.ride.slides[0]}),x):null},v=m=>{m&&i.layer.flow.push({...this.common(m.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:qt,mover:m})};if(!d)v(f(u[0],u,m=>this.inside(e,t,m)));else{const m=u.map(g=>({mover:f(g,[g],M=>{this.alone=g,this.walk(g,M),this.alone=null}),z:parseInt(ge(g).zIndex)||0}));for(const{mover:g}of m.sort((M,S)=>M.z-S.z))v(g)}return!0}slot(e,t){const i=e.map(h=>{const c=this.boxOf(h.getBoundingClientRect()),[u,d]=[Math.max(c.x,t.x),Math.max(c.y,t.y)],p={x:u,y:d,w:Math.max(0,Math.min(c.x+c.w,t.x+t.w)-u),h:Math.max(0,Math.min(c.y+c.h,t.y+t.h)-d)};return{seen:p,much:p.w*p.h*parseFloat(ge(h).opacity)}}),r=Math.max(...i.map(h=>h.much)),{x:s,y:a,w:o,h:l}=(i.find(h=>h.much>r*.9)??i[0]).seen;return{x:Math.round(s),y:Math.round(a),w:o,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const r=e[0].getBoundingClientRect(),s=p=>{for(let f=p;f;){const[v,m]=[f.getBoundingClientRect(),ge(f)];if(v.width<r.width*.85||v.height<t.h*.8)return null;const g=this.surface(m,i.behind);if(g.filled||g.lined||g.shadow)return f;const M=[...f.children].filter(S=>S.getClientRects().length);f=M.length===1?M[0]:void 0}return null},a=e.map(s);if(!a[0])return null;const o=p=>{if(!p)return"";const f=ge(p),{width:v,height:m}=p.getBoundingClientRect();return[Math.round(v),Math.round(m),f.backgroundColor,f.backgroundImage,f.border,f.borderRadius,f.boxShadow,f.opacity].join("|")};if(a.some(p=>o(p)!==o(a[0])))return null;const[l,h]=[ge(a[0]),a[0].getBoundingClientRect()],c={x:t.x+h.left-r.left,y:t.y+h.top-r.top,w:h.width,h:h.height},[u,d]=[{...i},wa(l,c)];this.raise(a[0],l,c,d,u,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,c,d,u,a[0]);for(const p of a)this.faces.add(p);return u.solid===i.solid?null:u.solid}lies(e){const t=this.amid(e,()=>this.boxOf(e.getBoundingClientRect()));this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(a=>a.element.contains(e)),r=i?.slides.find(a=>a.contains(e));if(!i||!r)return t;const s=this.boxOf(r.getBoundingClientRect());return i.ride?.alone&&s.w&&([t.w,t.h]=[t.w/s.w*i.box.w,t.h/s.h*i.box.h]),{...t,x:i.box.x+t.x-s.x,y:i.box.y+t.y-s.y}}beats(e){if(this.mover||this.movers>=s1||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=Dl||t.position==="fixed")return!1;const r=this.boxOf(e.getBoundingClientRect());if(r.w<2||r.h<2)return!1;const s=Math.min(40,10+r.h*.5),a=[...t.position==="absolute"?i.held:i.clips].filter(T=>!T.turn),[o,l]=[Math.max(r.x-s,...a.map(T=>T.x)),Math.max(r.y-s,...a.map(T=>T.y))],h={x:o,y:l,w:Math.min(r.x+r.w+s,...a.map(T=>T.x+T.w))-o,h:Math.min(r.y+r.h+s,...a.map(T=>T.y+T.h))-l};if(h.w<4||h.h<4)return!1;const{source:c,pictures:u,moving:d,holds:p}=this,f={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let v=null;const m={x:r.x+this.left,y:r.y},g={element:e,box:h,at:{...r},masks:void 0,ops:[],on:i.solid,again:()=>{Zr(c.doc),v||((v=new Ch(c,u,d)).holds=p);const T=bd(c.settings.dark,()=>v.part(e,f));return{...T,dx:T.x+v.left-m.x,dy:T.y-m.y}}},M=new jt(0);this.mover=g,this.place(e,t,{...r},{...i,clips:[],held:[],masks:void 0,context:M,layer:M},{...i,context:M,layer:M},t.position!=="static",t.position==="absolute"),this.mover=null,g.ops=M.flat([]);const S=240,y=g.ops.flatMap(T=>T.alpha>.02?[An(T)]:[]).filter(T=>T.w>0&&T.h>0&&T.x>h.x-S&&T.y>h.y-S&&T.x+T.w<h.x+h.w+S&&T.y+T.h<h.y+h.h+S),[w,E]=[Math.max(Math.min(h.x,...y.map(T=>T.x-8)),...a.map(T=>T.x)),Math.max(Math.min(h.y,...y.map(T=>T.y-8)),...a.map(T=>T.y))],[_,x]=[Math.min(Math.max(h.x+h.w,...y.map(T=>T.x+T.w+8)),...a.map(T=>T.x+T.w)),Math.min(Math.max(h.y+h.h,...y.map(T=>T.y+T.h+8)),...a.map(T=>T.y+T.h))];Object.assign(h,{x:w,y:E,w:_-w,h:x-E}),g.masks=Yl(i.masks,a,h),this.movers++;const A=parseInt(t.zIndex),P=new jt(Number.isNaN(A)?0:A);return(P.z<0?i.context.under:i.context.over).push(P),P.flow.push({...this.common(h,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:qt,mover:g}),!0}drawing(e,t){if(!this.drawn)return qd(e,t);const i=`${ge(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,r=this.drawn.get(e);if(r?.as===i)return r.src;const s=qd(e,t);return this.drawn.set(e,{as:i,src:s}),s}drawn=null;part(e,t){return this.offset.y=this.scroller.top,this.amid(e,()=>this.apart(e,t))}apart(e,t){this.links=[],this.drawn??=new WeakMap;const i=ge(e),r=this.boxOf(e.getBoundingClientRect()),s=new jt(0);return this.mover={element:e,box:r,ops:[],on:null,again:()=>({ops:[],x:0,y:0,dx:0,dy:0})},this.place(e,i,{...r},{...t,context:s,layer:s},{...t,context:s,layer:s},i.position!=="static",i.position==="absolute"),{ops:s.flat([]).filter(a=>a.alpha>.004),x:r.x,y:r.y}}collect(){this.background=this.ground(this.scope);const{view:e}=this.scroller;this.scroller.height>e*pa&&this.source.first&&this.source.last&&(this.span={from:-e*pa*.3,to:e*pa*.5});const t={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,t),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(t),this.raw=this.page.flat([]),this.reach=this.across(),this.menus.length&&this.lay(),this.hangs.length&&this.hang();const{width:i,height:r}=this.scroller;for(const a of this.raw)a.kind!=="fill"||a.paint.includes("gradient(")||a.masks||a.alpha<1||a.turn||a.element&&(Vi.has(a.element)||ge(a.element).position==="fixed")||a.w<i*.97||a.h<r*.92||a.clips.some(o=>o.h<r*.92)||(this.background=Tn(a.paint,this.background));const s=this.raw.filter(a=>a.kind==="fill"&&!a.paint.includes("gradient(")&&zd(a.paint)&&!a.masks&&a.alpha===1&&!a.turn&&!a.mover&&a.h>r*.92&&a.w>120&&a.w<i*.97);for(const{paint:a}of s)s.filter(o=>o.paint===a).reduce((o,l)=>o+l.w,0)>i*.96&&(this.background=a);return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==Le.doc.body;i=i.parentElement)for(const r of i.parentElement.children){const s=r.getBoundingClientRect();if(r===i||s.height<8)continue;const a=s.height>this.scroller.view*.7&&s.bottom>this.scroller.view*.95;s.top>=(a?this.scroller.view*.25:60)||(s.height<180&&s.width>200?(this.offset.y=this.tucked(r,s),this.walk(r,e),this.offset.y=0):a&&this.behind(r,s,e))}this.offset.y=t}behind(e,t,i){const{scroller:r}=this,s=t.width>120&&t.width<r.width*.4,a=t.width>r.width*.97;if(!s&&!(a&&!e.matches(rn)&&this.free()))return;const o=new jt(a?-1:0);(a?i.context.under:i.context.over).push(o),this.pinned=!0;const l=this.solids.length;this.walk(e,{...i,context:o,layer:o}),this.pinned=!1;for(const c of[...o.flat([]),...this.solids.slice(l)])this.outside.add(c);if(a){const c=Math.round(r.view*.3),u=o.flat([]).at(-1),d=Dt(this.background).map(p=>Math.round(p*255)).join(" ");u&&o.over.push(Object.assign(new jt(1e9),{flow:[{...u,kind:"fill",x:0,y:r.view-c,w:r.width,h:c+1,clips:[],masks:void 0,alpha:1,turn:null,filter:"",blend:"",r:qt,mover:void 0,paint:`linear-gradient(rgb(${d} / 0), rgb(${d}))`}]}))}const h=!/fixed|absolute/.test(ge(e).position);if(s&&h)for(const c of o.flat([]))c.kind==="fill"&&c.h>t.height*.97&&c.x<t.left+2&&c.w>t.width-2&&(c.h=Math.max(c.h,r.height-c.y))}held=[];outside=new Set;free(){const{scroller:e}=this;return!this.page.flat([]).some(t=>t.alpha>.2&&t.y<e.view*.6&&t.y+t.h>100&&t.w>40&&t.h>8&&t.kind!=="shadow"&&!(t.kind==="fill"&&($e(t.paint)||/gradient\(.*[, /]0\)/.test(t.paint))))}span=null;lane=null;banner=[];row=new Set;bar(e,t){const i=this.raw.filter(u=>u.kind!=="shadow"&&u.alpha>.1&&u.y>=t&&u.y+u.h<t+130&&u.w<this.scroller.width*.5).filter(u=>u.kind==="text"||u.kind==="image"||u.kind==="ring"),r=[i.filter(u=>u.x<8),i.filter(u=>u.x+u.w>e-8)].map((u,d)=>{if(!u.some(m=>d?m.x+m.w>e+2:m.x<-2))return null;const p=new Set(u);for(const m of p)for(const g of i)Math.max(m.x-g.x-g.w,g.x-m.x-m.w)<48&&g.y<m.y+m.h&&g.y+g.h>m.y&&p.add(g);const f=[...p],v={x:Math.min(...f.map(m=>m.x)),y:Math.min(...f.map(m=>m.y)),w:0,h:0};return v.w=Math.max(...f.map(m=>m.x+m.w))-v.x,v.h=Math.max(...f.map(m=>m.y+m.h))-v.y,{box:v,by:d?e-28-v.x-v.w:28-v.x,group:p}}),[s,a]=r;if(!s&&!a)return;const o=i.filter(u=>!s?.group.has(u)&&!a?.group.has(u)&&u.x<e&&u.x+u.w>0),l=r.filter(u=>u!==null),[h,c]=[s?28+s.box.w+20:0,a?e-28-a.box.w-20:e];if(!(h>c||o.some(u=>l.some(({box:d})=>u.y<d.y+d.h&&u.y+u.h>d.y)&&(u.x<h-20||u.x+u.w>c+20))))for(const{box:u,by:d}of l){const p=new Set,f=v=>v.x>u.x-26&&v.x+v.w<u.x+u.w+26&&v.y>u.y-26&&v.y+v.h<u.y+u.h+26;this.each(this.raw,v=>{f(v)&&p.add(v)},v=>v);for(const v of p)v.x+=d}}finish(e,t,i){const{settings:r,scroller:s,scope:a,source:o}=this,l=this.boxOf(a.getBoundingClientRect());let h=Math.round(a===s.root?this.lane?.to??this.tall:l.y+l.h),c=o.first||a===s.root?0:l.y;const u=o.first&&!o.last&&s.most<4;for(const w of this.raw)!w.element||w.mover||!this.backdrops.some(E=>E.contains(w.element))||(w.kind==="fill"&&w.w>s.width*.95&&w.h>s.view*.85?([w.y,w.h]=[0,Math.max(h,w.h)],w.clips=w.clips.filter(E=>E.w<s.width*.9||E.h<s.view*.85)):w.kind==="image"&&w.h>s.view*.6&&h>w.y+w.h+40&&!w.masks&&w.src&&/svg/.test(w.src.slice(0,40))&&(w.masks=[{x:w.x,y:w.y,w:w.w,h:w.h,r:qt,turn:null,paint:"linear-gradient(#000 70%, transparent)",fit:{size:"auto",position:"0% 0%",repeat:"repeat"}}]));if(!o.first||!o.last){const w=this.raw.filter(x=>x.alpha>.1&&(x.kind==="text"||x.kind==="ring"||x.kind==="image"&&x.h<s.view*.9)),[E,_]=[Math.min(...w.map(x=>x.y)),Math.max(...w.map(x=>x.y+x.h))];(!o.first||u)&&Number.isFinite(E)&&(c=Math.max(c,E-72)),Number.isFinite(_)&&(h=Math.min(h,Math.round(_+(o.last?48:72))))}const d=i-Math.round(c);this.shift(this.raw,Math.round(t+this.anchor()),d),h+=this.extra;let p=o.first&&!u?h+d:this.fold(i,h+d);const f=this.banner.filter(w=>w.w>e&&this.scenery(w)).map(w=>({...w}));for(const w of this.banner){if(w.w<=e)continue;const E=(e-24)/w.w;if(f.some(x=>Math.abs(x.y-w.y)<40&&Math.abs(x.h-w.h)<80)){w.x=(e-w.w)/2;continue}const _=w.y+w.h;Object.assign(w,{x:12,w:w.w*E,h:w.h*E}),o.last&&_>p-40&&!this.raw.some(x=>x!==w&&x.alpha>.1&&(x.kind==="text"||x.kind==="image")&&x.y+x.h>w.y+w.h)&&(p=Math.round(Math.max(w.y+w.h+24,p-(_-w.y-w.h))))}o.first&&s.width>=768&&this.bar(e,i);const[v,m]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],g=this.raw.filter(w=>s.width>=768&&w.kind!=="fill"&&w.w<220&&w.h<220&&!this.row.has(w)&&(w.x+w.w<=v+1||w.x>=m-1)),M=new Set(g.filter(w=>w.x<-2||w.x+w.w>e+2)),S=[...M];for(const w of M)for(const E of g)Math.max(w.x-E.x-E.w,E.x-w.x-w.w)<30&&Math.max(w.y-E.y-E.h,E.y-w.y-w.h)<24&&M.add(E);if(M.size>S.length*2)for(const w of[...M])S.includes(w)||M.delete(w);const y=this.raw.filter(w=>w.x<e&&w.x+w.w>0&&w.y<p&&w.y+w.h>i&&!M.has(w));if(this.cuts=this.cuts.filter(w=>!M.has(w.op)),!o.first||!o.last){const w={x:-10,y:i,w:e+20,h:p-i,r:qt,turn:null};for(const E of y)(E.y<i||E.y+E.h>p)&&(E.clips=[...E.clips,w])}return this.under(),this.level(e,i,p),this.laid(y),{from:i,to:p,shift:d,doc:o.doc,background:this.background,ground:Dt(this.background),ops:y,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(a,e,i,p),notes:r.names===!1?[]:this.notes(a,e),find:w=>{const E=o.doc.querySelector(w),_=E&&this.boxOf(E.getBoundingClientRect());return _&&_.w>0?_:null},remarks:this.remarks,scene:this.staged||ur.length>0,holds:this.holds,known:this.span&&{from:s.top+this.span.from,to:s.top+this.span.to}}}beyond(e,t){let[i,r]=[0,0];for(const s of this.raw){if(s.kind!=="text"&&s.kind!=="image"||s.alpha<.5||s.w>this.scroller.width*.9)continue;const a=Math.min(s.h,400)*s.w;i+=a,(s.x+s.w>t+4||s.x<e-4)&&(r+=a)}return i?r/i:0}tuck(e,t){for(const i of this.raw){const{mover:r}=i;if(!r?.again||!r.at||r.masks||i.w>(t-e)*.6)continue;const s=Math.min(0,t-12-i.x-i.w)||Math.max(0,e+12-i.x);if(s){i.x+=s;for(const a of new Set([r.box,r.at]))a.x+=s}}}slight(){return this.scroller.most<4&&this.raw.filter(e=>e.kind==="text"||e.kind==="image"||e.kind==="ring").length<6}scenery(e){const t=e.live&&ln(e.live)?e.live:this.pictures.get(e.src);if(!t)return!e.live&&!!e.src&&!/svg/.test(e.src.slice(0,60))&&!/\.svg/.test(e.src);const i=24,r=Object.assign(document.createElement("canvas"),{width:i,height:i}).getContext("2d",{willReadFrequently:!0});try{r.drawImage(t,0,0,i,i);const{data:s}=r.getImageData(0,0,i,i);let a=0;for(let l=3;l<s.length;l+=4)s[l]>90&&a++;const o=Array.from({length:i},(l,h)=>[h*i,h*i+i-1]).flat().filter(l=>s[l*4+3]>90).length;return a>i*i*.55||a>i*i*.4&&o>i}catch{return!1}}ground(e){for(let i=e;i;i=i.parentElement){const r=ge(i).backgroundColor;if($e(r))continue;const{width:s,height:a}=i.getBoundingClientRect();if(s>2&&a>2||i===Le.doc.body||i===Le.doc.documentElement)return r}const t=ge(Le.doc.body).backgroundColor;return $e(t)?ge(Le.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen||this.staged)return{from:0,to:e};let t=[];for(const _ of this.raw){if(_.alpha<.25||_.y+_.h<=0)continue;if(_.mover?.again&&_.w>e*.9){const{box:L}=_.mover,D=_.mover.ops.filter(z=>z.alpha>.25&&z.kind!=="shadow"&&(z.kind!=="fill"||!$e(z.paint))&&z.w<e*.9).map(An).filter(z=>z.w>1&&z.h>1),[I,O]=[Math.max(L.x,Math.min(...D.map(z=>z.x))),Math.min(L.x+L.w,Math.max(...D.map(z=>z.x+z.w)))];O-I>2&&t.push({from:I,to:O,y:_.y,much:Math.min(_.h,400)*(O-I),text:!1,op:_,off:!1});continue}if(_.w>e*.9&&!_.mover?.ride||_.kind==="image"&&_.live?.tagName==="CANVAS"&&!_.live.hasAttribute("width")&&_.live.width===300&&_.live.height===150||_.kind!=="text"&&_.kind!=="image"&&_.kind!=="ring"&&!_.mover)continue;const x=_.turn?_a(_,_.turn):_;let[A,P]=[x.x,x.x+x.w];for(const L of _.clips.map(D=>D.turn?_a(D,D.turn):D))[A,P]=[Math.max(A,L.x),Math.min(P,L.x+L.w)];if(P-A<2)continue;const T=_.kind==="ring"||_.clips.some(L=>this.frames.has(L))?0:Math.min(_.h,400)*(P-A);t.push({from:A,to:P,y:_.y,much:T,text:_.kind==="text",op:_,off:_.h>24&&(_.mover?.ride?_.mover.ride.slides.some(L=>L.x+L.w>e+8):!_.mover&&_.x+_.w>e+8)&&P>e-2})}if(!t.length)return{from:0,to:e};if(this.scroller.most<4&&this.source.last&&this.raw.some(_=>(_.kind==="image"||_.mover)&&_.alpha>.4&&_.w>e*.6&&_.h>this.scroller.view*.6))return{from:0,to:e};const i=t.filter(_=>_.op.alpha>.4&&_.op.h>6);if(this.scroller.most<4&&this.source.last&&i.some(_=>_.from<e*.12)&&i.some(_=>_.to>e*.88))return{from:0,to:e};const r=this.source.last&&this.source.first&&this.scroller.most<this.scroller.view*.3?0:.02,s=(_,x)=>{let A=0;const P=_.reduce((L,D)=>L+D.much,0),T=[..._].sort((L,D)=>x(L)-x(D));return x(T.find(L=>(A+=L.much)>P*r)??T[0])},a=t.filter(_=>_.off);let o=null;if(a.length){const _=I=>a.some(O=>I.y+I.op.h>O.y-4&&I.y<O.y+O.op.h+4),x=t.filter(I=>!_(I)),A=I=>I.op.mover?.ride?.slides[0]?.x??-1,P=a.some(I=>A(I)>=0),T=x.filter(I=>I.text&&(P||I.from<Math.min(...a.map(O=>O.from))-110)),[L,D]=T.length?[s(T,I=>I.from),-s(T,I=>-I.to)]:[0,e];if(T.length>3&&Math.abs(L+D-e)/2<e*.1){const I=F=>(F.from>D||F.to<L)&&a.some(K=>F.y>K.y&&F.y<K.y+K.op.h+260);this.row=new Set(t.filter(F=>_(F)||I(F)).map(F=>F.op)),t=x.filter(F=>!I(F));const O=Math.min(...a.map(F=>A(F)>=0?A(F):F.from)),z=L-O;(O>40||P)&&z>60&&(o=[O-24,D+z+24])}}const l=t.filter(_=>_.text),h=l.length?-s(l,_=>-_.to)-s(l,_=>_.from):e;this.banner=this.raw.filter(_=>_.kind==="image"&&_.y>this.tall-this.scroller.view&&_.w>h*1.35&&Math.abs(_.x+_.w/2-e/2)<20);for(const _ of this.banner){const x=t.findIndex(A=>!A.text&&A.y===_.y&&A.to-A.from>h);x>=0&&t.splice(x,1)}let[c,u]=[s(t,_=>_.from),-s(t,_=>-_.to)];const d=t.reduce((_,x)=>_+x.much,0);for(const _ of[!0,!1]){const x=t.filter(D=>D.much).sort((D,I)=>_?D.from-I.from:I.to-D.to);let[A,P]=[0,_?-1/0:1/0];const T=x.findIndex(D=>isFinite(P)&&(_?D.from-P:P-D.to)>120||D.text||D.to-D.from>e*.12?!0:(A+=D.much,P=_?Math.max(P,D.to):Math.min(P,D.from),!1));if(T<1||A>d*.06||this.scroller.most<this.scroller.view)continue;const L=x[T];(_?L.from-P:P-L.to)>120&&([c,u]=_?[Math.max(c,L.from),u]:[c,Math.min(u,L.to)])}const p=[];let f=null;for(const _ of[...t].sort((x,A)=>x.y-A.y||x.from-A.from))_.text?f&&Math.abs(_.y-f.y)<2&&_.from>=f.to-4&&_.from-f.to<f.h*.6?f.to=Math.max(f.to,_.to):p.push(f={from:_.from,to:_.to,y:_.y,h:_.op.h}):p.push(_);for(let _=0;_<3;_++)for(const x of p)x.from<c&&x.to>c+20&&(c=x.from),x.to>u&&x.from<u-20&&(u=x.to);for(const _ of t)_.text&&_.op.h>90&&_.op.alpha>.5&&_.to<e+2&&_.from>-2&&([c,u]=[Math.min(c,_.from-24),Math.max(u,_.to+24)]);o&&([c,u]=[Math.min(c,o[0]),Math.max(u,o[1])]);const v=this.scroller.view,m=this.raw.find(_=>(_.kind==="image"||_.kind==="fill"&&/url\(/.test(_.paint))&&!_.mover&&_.alpha>.5&&_.y<v*.3&&_.w>e*.97&&_.h>v*.5&&_.h<v*1.6),g=_=>!!_&&(ge(_).position==="fixed"||g(_.parentElement));if(m?.kind==="image"&&m.live&&this.source.first&&this.holds.some(({from:_})=>_<v*.5))[c,u]=[0,e];else if(m&&this.source.first&&e>=768&&!g(m.element??(m.kind==="image"?m.live:null))){const _=x=>x.w>14&&x.h>14&&x.w<e*.5&&x.y>90&&x.y+x.h<m.y+m.h+40&&x.x>-x.w*.3&&x.x+x.w*.7<e&&(x.x+x.w*.6<c||x.x+x.w*.4>u);t.filter(x=>!x.text&&x.op!==m&&x.op.alpha>.4&&_(x.op)).length+this.links.filter(_).length&&([c,u]=[0,e])}const[M,S]=[c,u],y=_=>_<160||_>this.tall-160?e*.06:4;for(const _ of t)_.from<c&&_.from>M-y(_.y)&&(c=_.from),_.to>u&&_.to<S+y(_.y)&&(u=_.to);for(const _ of this.raw)_.kind!=="fill"||_.alpha<.5||_.w<160||_.h<160||_.w>e*.5||_.x>=c&&_.x+_.w<=u||_.paint.includes("gradient(")||Tn(_.paint,this.background)===Tn(this.background,this.background)||t.filter(x=>x.text&&x.from>=_.x&&x.to<=_.x+_.w&&x.y>=_.y&&x.y<=_.y+_.h).length>3&&([c,u]=[Math.min(c,_.x),Math.max(u,_.x+_.w)]);if(this.source.first&&this.source.last&&e>=768)for(const _ of Le.doc.querySelectorAll("nav,aside")){const x=_.getBoundingClientRect();x.height<this.scroller.view*.6||x.width<100||x.width>e*.25||x.left<-2||x.right>e+2||x.left>e*.08&&x.right<e*.92||x.left>=c&&x.right<=u||t.filter(A=>A.text&&A.op.alpha>.4&&A.from>=x.left-2&&A.to<=x.right+2&&A.op.element&&_.contains(A.op.element)).length>3&&([c,u]=[Math.min(c,x.left),Math.max(u,x.right)])}if(this.source.first&&this.source.last&&e>=768)for(const _ of[!0,!1]){const x=this.links.filter(T=>T.y<this.scroller.view&&T.w>12&&T.h>8&&T.h<72&&T.w<e*.25&&T.x>=-2&&T.x+T.w<=e+2&&(_?T.x+T.w*.5<c:T.x+T.w*.5>u)&&(T.element.textContent.trim().length>1||!!T.element.getAttribute("aria-label"))),A=new Set(x.map(T=>Math.round(T.y/12)));if(A.size<3||x.length>A.size*3)continue;const P=_?Math.min(...x.map(T=>T.x))-16:Math.max(...x.map(T=>T.x+T.w))+16;Math.abs(P-(_?c:u))>(u-c)*.6||(_?c=Math.min(c,P):u=Math.max(u,P))}const w=_=>t.filter(x=>x.text&&x.op.alpha>.4&&x.op.h>14&&x.y>160&&x.y<this.tall-400&&x.from>=-2&&x.to<=e+2&&(_?x.from<e*.06:x.to>e*.94));if(e>=768&&c<e*.06!=u>e*.94){const _=w(c>=e*.06);_.length&&w(c<e*.06).some(x=>_.some(A=>Math.abs(x.y-A.y)<60))&&([c,u]=[Math.min(c,..._.map(x=>x.from)),Math.max(u,..._.map(x=>x.to))])}u-c<e*.98&&this.banner.push(...this.raw.filter(_=>_.kind==="image"&&!!_.live&&!this.banner.includes(_)&&_.live.tagName==="CANVAS"&&_.w>e*.95&&_.h<this.scroller.view*.9&&_.y+_.h>this.scroller.height-160&&!l.some(x=>x.y>_.y&&x.y<_.y+_.h)));const E=this.anchor();return{from:Math.max(0,c)-E,to:Math.min(e,u)-E}}aside({left:e,right:t,top:i,bottom:r}){const{width:s,view:a}=this.scroller;return e>s-2||t<2||i>a-2||r<2}stays(e){if(e===this.scroller.root||e===Fd(this.scroller))return!0;if(!this.source.first||this.scroller.most>=4&&!this.staged)return!1;if(this.source.last&&this.onScreen)return!0;const t=i=>i.matches(rn)&&!(i.matches("[aria-live],[role=status]")&&i.textContent.trim()&&!i.matches("[class*=toast i]"))&&ge(i).display!=="none";return!t(e)&&![...e.children].some(t)}get onScreen(){return this.wholly()}get staged(){return this.scene??=(()=>{const{scroller:e}=this;if(e.inner||e.most<e.view||!this.source.last)return!1;const t=Le.doc.createTreeWalker(this.scope,1,r=>ge(r).position==="fixed"||ge(r).display==="none"?2:1);let i=0;for(let r=t.nextNode(),s=0;r;r=t.nextNode()){if((r.matches("img,video,canvas,svg,iframe")||[...r.childNodes].some(a=>a.nodeType===3&&a.data.trim()))&&!r.matches("script,style,noscript,template")){const a=r.getBoundingClientRect();if(a.width>4&&a.height>4&&Xl(r,a)!==0&&!r.closest("[id*=template]")&&++i>4)return!1}if(++s>4e3)return!1}return[...this.scope.querySelectorAll("*")].some(r=>{if(ge(r).position!=="fixed")return!1;const{width:s,height:a}=r.getBoundingClientRect(),o=l=>{const h=l.getBoundingClientRect();return h.width>40&&h.height>8&&(h.top>e.view*2||h.bottom<-e.view)};return s>e.width*.9&&a>e.view*.9&&!!r.textContent.trim()&&![...r.querySelectorAll("*")].slice(0,600).some(o)})})()}scene;wholly(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(ge(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,r=>{r.x-=t,r.y+=i},r=>r+i),this.left=t,this.offset.y+=i}each(e,t,i){const r=new Set,s=a=>{!a||r.has(a)||(r.add(a),t(a))};for(const a of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(s(a),a.mover&&(s(a.mover.box),s(a.mover.at??null),a.mover.masks?.forEach(s),a.mover.ride?.slides.forEach(s)),a.clips.forEach(s),a.masks?.forEach(s),a.kind==="text"){s(a.over),a.baseline=i(a.baseline);for(const o of a.lines)o.y=i(o.y)}this.solids.forEach(s),this.links.forEach(s);for(const{box:a}of this.paged)s(a);for(const a of this.cuts)s(a.op),a.cy=a.op.y+a.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(c=>c.lift>=3).map(c=>c.op)),r=this.raw.filter(c=>c.alpha>.1&&c.y<t&&c.y+c.h>e&&(c.kind==="text"||c.h<this.scroller.view*.5||c.kind==="image"&&c.w<this.scroller.width*.9)).map(c=>({top:c.y,bottom:c.y+c.h,title:i.has(c)})).sort((c,u)=>c.top-u.top),s=[];let a=e,o=!1;for(const c of r){const[u,d]=o?[xa.titleMost,xa.titleKept]:[xa.most,xa.kept];c.top-a>u&&s.push({at:a+d/2,by:c.top-a-d}),c.bottom>a&&([a,o]=[c.bottom,c.title])}if(!s.length)return t;const l=c=>s.reduce((u,{at:d,by:p})=>u-Math.min(p,Math.max(0,c-d)),c);this.each(this.raw,c=>{const u=l(c.y);c.h=l(c.y+c.h)-u,c.y=u},l);const{folded:h}=this;return this.folded=c=>l(h(c)),l(t)}folded=e=>this.within?e:rf(this.holds,e);holds=[];within=null;amid(e,t){const i=!this.within&&this.holds.find(a=>a.element.contains(e));if(!i)return t();const{y:r}=this.offset;this.within=i,this.offset.y-=Hh(i,this.scroller.top);const s=t();return this.offset.y=r,this.within=null,s}get tall(){return this.folded(this.scroller.height)}under(){const e=new Map(this.raw.map((a,o)=>[a,o])),t=this.raw.filter(a=>a.kind==="fill"&&!a.mover&&a.w*a.h>4e3&&a.alpha>.9&&!a.turn&&zd(a.paint));if(!t.length)return;const i=(a,o,l,h)=>t.some(c=>{if(e.get(c)<=o||h&&(!c.element||h.contains(c.element)))return!1;let[u,d,p,f]=[c.x,c.y,c.x+c.w,c.y+c.h];for(const g of c.clips)[u,d,p,f]=[Math.max(u,g.x),Math.max(d,g.y),Math.min(p,g.x+g.w),Math.min(f,g.y+g.h)];const v=Math.min(p,a.x+a.w)-Math.max(u,a.x),m=Math.min(f,a.y+a.h)-Math.max(d,a.y);return v>0&&m>0&&v*m>a.w*a.h*l});this.cuts=this.cuts.filter(a=>a.ride||!i(a.op,e.get(a.op)??1/0,.4));const r=new Map;this.raw.forEach((a,o)=>a.element&&!r.has(a.element)&&r.set(a.element,o));const s=new Map(this.solids.map(a=>[a,null]));for(const a of r.keys()){const o=this.solidOf.get(a);o&&s.get(o)===null&&s.set(o,a)}this.solids=this.solids.filter(a=>{const o=s.get(a);return a.ride||!o||!i(a,r.get(o),.85,o)})}level(e,t,i){const r=u=>!!u.ride||u.x>=-1&&u.x+u.w<=e+1&&u.y>=t-1&&u.y+u.h<=i+1;this.links=this.links.map(u=>u.y+u.h>t&&u.y<i?u:{...u,w:0,h:0});const s=Math.min(1.3,Math.max(1,e/820)),a=this.solids.filter(u=>u.kind==="cell"),[o,l]=[Math.min(...a.map(u=>u.lift)),Math.max(...a.map(u=>u.lift))];for(const u of this.solids)u.kind==="cell"&&(u.lift=l-o<.02?0:this.pieces.cell((u.lift-o)/(l-o),u.w)),u.lift*=s;for(const u of this.cuts)u.lift*=s;this.solids=this.solids.filter(u=>u.lift>.3&&r(u));const h=new Set(this.solids),c=u=>{for(;u&&!h.has(u);)u=u.on;return u};for(const u of this.solids){const d=u.on=c(u.on);u.base=d?.top??0,u.top=Math.round((u.base+u.lift)*4)/4,u.cy=d?.cy??u.y+u.h/2,u.delay=d?.delay??u.x/e*.8}this.cuts=this.cuts.filter(u=>u.ride||r(u.op));for(const u of this.cuts)u.on=c(u.on),u.on?Object.assign(u,{cy:u.on.cy,delay:u.on.delay}):u.delay=u.op.x/e*1.1;for(const u of[...this.solids,...this.cuts]){if(!u.ride)continue;const{box:d,ride:p}=u.ride;u.cy=u.ride.on?.cy??d.y+d.h/2,u.delay=u.ride.on?.delay??Math.min(.5,u.delay),"op"in u?p.cuts.push(u):p.solids.push(u)}this.solids=this.solids.filter(u=>!u.ride),this.cuts=this.cuts.filter(u=>!u.ride)}laid(e){const t=new Set(this.cuts.map(u=>u.op)),i=new Map,r=new Map(e.map((u,d)=>[u,d]));e.forEach((u,d)=>u.element&&!i.has(u.element)&&i.set(u.element,d));const s=u=>(u.kind==="image"?!u.live:u.kind!=="fill"||!u.pane)&&!u.mover&&!u.blend&&!u.group&&!u.masks&&u.alpha>.3,a=(u,d)=>Math.max(0,Math.min(u.x+u.w,d.x+d.w)-Math.max(u.x,d.x))*Math.max(0,Math.min(u.y+u.h,d.y+d.h)-Math.max(u.y,d.y))/(u.w*u.h),o=e.filter(u=>u.kind==="image"&&u.w*u.h>12e4&&u.alpha>.5&&!u.blend&&!t.has(u));this.cuts=this.cuts.filter(u=>u.op.kind!=="image"||!o.some(d=>r.get(d)>(r.get(u.op)??1/0)&&a(u.op,d)>.1&&a(u.op,d)<.97));const l=this.cuts.filter(u=>u.op.kind==="text"&&!u.op.turn&&u.op.h>30&&u.lift>2),h=[];for(const[u,d]of e.entries()){if(!s(d)||d.w*d.h>12e4||d.w*d.h<40||t.has(d)||!d.element)continue;const p=d.turn?_a(d,d.turn):d;if(d.clips.filter(y=>!y.path).map(y=>y.turn&&d.turn?{..._a(y,y.turn),turn:null}:y).some(y=>y.turn||p.x<y.x-1||p.y<y.y-1||p.x+p.w>y.x+y.w+1||p.y+p.h>y.y+y.h+1))continue;const f=this.solidOf.get(d.element),v=d.kind==="text";let m=0,g=null,M=null,S=-1;if(!f&&!d.turn&&(v||d.kind==="image"&&Math.min(d.w,d.h)>=14)){const y=v?{...d,y:d.y+d.h*.2,h:d.h*.6}:d,w=Gd(y,this.solids,E=>(i.get(E.element)??1/0)<u&&(!v||!E.element.contains(d.element)),v?6:4);w&&([m,g,S]=[w.top,w,w.element.contains(d.element)?w.link:-1])}for(const y of l){if((r.get(y.op)??1/0)>u||y.op.element===d.element||p.h>y.op.h*.6||a(p,y.op)<.35)continue;const w=(y.on?.top??0)+y.lift;w>m&&([m,g]=[w,y])}if(g)for(const y of h)a(p,y.box??y.op)>.5&&(m=Math.max(m,y.lift-.35));if(v&&!g&&!d.turn&&d.h<60)for(const y of this.solids){const w=y.y-d.y-d.h*.82,E=y.top-y.base;if(w<-d.h*.2||w>E*2||Math.min(y.x+y.w,d.x+d.w)-Math.max(y.x,d.x)<Math.min(d.w*.5,12)||y.element.contains(d.element)||y.on&&!y.on.element.contains(d.element))continue;const _=E-Math.max(0,w)/2;_>m+.5&&([m,g,M]=[_,y,y.on])}g&&h.push({op:d,box:p,over:!0,low:!0,lift:m+.6,on:M,cy:g.cy,delay:g.delay,link:S})}this.cuts.push(...h);const c=new Set(h.filter(u=>u.op.kind!=="text").map(u=>u.op.element));c.size&&(this.solids=this.solids.filter(u=>!c.has(u.element)))}styleOf(e){const t=ge(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(r,s)=>{if(typeof s=="string"&&s in i)return i[s];if(s==="webkitTextFillColor"&&i.color&&r.webkitTextFillColor===r.color)return i.color;const a=Reflect.get(r,s,r);return typeof a=="function"?a.bind(r):a}}):t}walk(e,t){if(Cf(e)||ra.has(e))return;if(!this.within&&!this.pinned&&this.holds.find(f=>f.element===e)){this.amid(e,()=>this.walk(e,t));return}if(e.matches(W_)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const{position:r}=i,s=this.mover?null:Nl(e,i),a=En.has(e)&&e.matches("header,nav,:has(header,nav)");if(!(pr&&pr.hung.contains(e)&&pr.panels.some(f=>e.contains(f)))&&(s||this.moving.slides.has(e)&&!a)&&!this.rows.has(e)&&this.slide(e,i,t,s)||(Cl(e)||this.beats(e))&&this.patch(e,i,t)&&!(Yr.has(e)&&parseFloat(i.opacity)>.98&&t.solid&&this.solidOf.get(t.solid.element)===t.solid&&$r.get(t.solid.element)?.of===e))return;const o={...t};(this.moving.idle.has(e)||Cn(e)&&[...this.moving.idle,...this.moving.slides].some(f=>e.contains(f)))&&(o.idle=!0);const l=e.getBoundingClientRect();if(this.span&&l.height>0&&(l.top>this.span.to||l.bottom<this.span.from)&&r!=="fixed")return;const h=this.boxOf(l);if((r==="sticky"||Gl.has(e))&&l.height<160&&l.width>200&&!e.childElementCount&&!e.textContent.trim())return;const c=r!=="static",u=r==="absolute"||r==="fixed";c&&r!=="fixed"&&this.scroller.top<8&&l.top<60&&l.bottom>4&&l.height<180&&l.width>this.scroller.width*.6&&En.set(e,l.top);const d=r==="relative"&&i.transform!=="none"&&En.has(e)?En.get(e)-l.top-this.scroller.top:0;if(d>4&&d<=l.height+4){const f=this.offset.y;this.offset.y+=d,this.place(e,i,this.boxOf(l),o,t,c,u),this.offset.y=f;return}const p=!this.mover&&Wl.get(e);if(p&&!o.turn&&!this.inWindow(e.parentElement??e)&&Xl(e,l)===0){const{slid:f}=this;this.slid={x:f.x+l.left-p.x,y:f.y+l.top+this.scroller.top-Pd(e,this.scroller)-p.y},this.place(e,i,this.boxOf(l),o,t,c,u),this.slid=f;return}if(!(r==="fixed"&&!this.framing&&!this.pinned&&!this.staged&&this.scroller.most<4&&l.width>40&&l.height>40&&this.aside(l)&&![...e.querySelectorAll("a,button,img,svg,p")].some(f=>!this.aside(f.getBoundingClientRect())))){if(r==="fixed"&&!this.framing&&pr?.hung!==e&&!this.stays(e)){if(this.pinned)return this.place(e,i,h,o,t,c,u);if(this.opens(e,l)){const M=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(l),o,t,c,u),this.pinned=!1,this.offset.y=M;return}if(this.backdrop(e,i,l)){const M=this.offset.y;return this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(l),{...o,solid:null},t,c,u),this.pinned=!1,this.offset.y=M,void this.backdrops.push(e)}if(this.revealed(e,l)){const M=this.offset.y;this.offset.y=this.scroller.height-this.scroller.view,this.pinned=!0,this.place(e,i,this.boxOf(l),o,t,c,u),this.pinned=!1,this.offset.y=M;return}if(this.pinnedUp(e,l))return void this.hangs.push([e,o]);if(this.leads(e,i,l))return void this.menus.push([e,o]);const f=this.dock(e,i,l);if(f)return void this.menus.push([f,o]);const v=l.top+this.tucked(e,l),m=l.width>=16&&l.height>=16&&l.height<=120&&i.pointerEvents!=="none"&&(e.matches("a,button,img,svg")||!!e.querySelector("a,button"))&&l.left>=0&&l.right<=this.scroller.width;if(e.matches(Wd)||e.childElementCount<3&&e.querySelector(`:scope>:is(${Wd})`)){if(l.width<8||l.height>this.scroller.view*.9)return;const M=this.offset.y;[...Le.doc.querySelectorAll("[aria-expanded=true]")].some(S=>{for(let y=S;y;y=y.parentElement)if(ge(y).position==="fixed")return!0;return!1})&&(this.offset.y=0),this.place(e,i,this.boxOf(l),o,t,c,u),this.offset.y=M;return}if(v>60||l.height>180&&!Od.has(e)||l.width<200&&!m||i.visibility==="hidden"||!this.source.first)return;Od.add(e),this.scroller.top<8&&parseFloat(i.opacity)>=.95&&jl.add(e),this.held.push(e);const g=this.offset.y;this.offset.y=this.tucked(e,l),h.y=l.top+this.offset.y,this.place(e,i,h,o,t,c,u),this.offset.y=g;return}if(r==="fixed"&&!this.framing&&!this.pinned&&!this.staged&&l.width<240&&l.height<90&&l.top>this.scroller.view*.8&&(l.right<this.scroller.width*.16||l.left>this.scroller.width*.84)&&this.leads(e,i,l))return void this.menus.push([e,o]);this.place(e,i,h,o,t,c,u)}}pinnedUp(e,t){if(!this.source.first||!this.source.last||this.scroller.width<768||t.width<60||t.height<60||e.matches(rn)||e.textContent.trim().length>60)return!1;const i=[e,...e.querySelectorAll("img,svg")].filter(s=>s.matches("img,svg")).map(s=>s.getBoundingClientRect()),r=i.filter(({width:s,height:a,left:o,right:l})=>s>=56&&a>=56&&s<this.scroller.width*.25&&(l<this.scroller.width*.3||o>this.scroller.width*.7));return r.length>0&&r.length>=i.length*.5}hangs=[];hang(){const e=this.hangs.map(([i])=>i.getBoundingClientRect()).map(i=>i.left+i.width/2);if(!e.some(i=>i<this.scroller.width/2)||!e.some(i=>i>this.scroller.width/2))return;const t=this.offset.y;this.offset.y=0;for(const[i,r]of this.hangs){const s=new jt(0),a=[this.solids.length,this.cuts.length,this.links.length];this.pinned=!0,this.walk(i,{...r,clips:[],held:[],masks:void 0,context:s,layer:s}),this.pinned=!1;const o=s.flat([]),l=o.filter(c=>(c.kind==="image"||c.kind==="text")&&c.alpha>.1),h=l.some(c=>this.raw.some(u=>u.kind==="text"&&u.alpha>.3&&u.x<c.x+c.w&&u.x+u.w>c.x&&u.y<c.y+c.h&&u.y+u.h>c.y));if(!l.length||h){this.solids.length=a[0],this.cuts.length=a[1],this.links.length=a[2];continue}this.page.over.push(s),this.reach={from:Math.min(this.reach.from,...l.map(c=>Math.max(0,c.x-24))),to:Math.max(this.reach.to,...l.map(c=>Math.min(this.scroller.width,c.x+c.w+24)))};for(const c of o)this.row.add(c)}this.offset.y=t,this.raw=this.page.flat([])}backdrop(e,t,i){const{view:r,width:s}=this.scroller;if(!this.source.first||i.width<s*.95||i.height<r*.9||Math.abs(i.top)>r*.15||e.matches(rn)||t.visibility!=="visible"||parseFloat(t.opacity)<.2||e.matches("canvas,video")||e.contains(this.scroller.root)||!e.querySelector("img,svg")&&(e.querySelector("canvas,video")||![e,...e.querySelectorAll("*")].slice(0,40).some(o=>ge(o).backgroundImage!=="none"||!$e(ge(o).backgroundColor)))||e.querySelectorAll("a[href],button,input,h1,h2,p").length>2)return!1;const a=[...this.scope.querySelectorAll("h1,h2,p,a,button")].find(o=>!e.contains(o)&&o.textContent.trim()&&o.getClientRects().length&&ge(o).position!=="fixed");return!!a&&g1(e,a)}backdrops=[];revealed(e,t){const{view:i,width:r,most:s}=this.scroller;return!this.source.last||s<40||t.top<i*.12||t.height<90||t.width<r*.9||t.bottom<i-2||t.bottom>i+40||e.matches(rn)?!1:[...e.parentElement?.children??[]].some(a=>{const{marginBottom:o,paddingBottom:l,position:h}=ge(a);return a===e||h==="fixed"?!1:Math.abs(parseFloat(o)-t.height)<t.height*.15||Math.abs(parseFloat(l)-t.height)<6||!a.textContent.trim()&&Math.abs(a.getBoundingClientRect().height-t.height)<6})}leads(e,t,i){const{width:r,view:s}=this.scroller;if(!this.source.first||!this.source.last||this.settings.content||r<768||this.lane||e.matches(rn)||/chat|widget|banner/i.test(`${e.id} ${e.getAttribute("class")}`)||t.visibility!=="visible"||t.pointerEvents==="none"||parseFloat(t.opacity)<.9||i.width<24||i.height<20||i.left<0||i.right>r||i.top<0||i.bottom>s+2)return!1;const a=i.top>s*.7&&i.height<170,o=i.top>40||i.height>180?i.width<r*.3&&i.height>60&&(i.right<r*.4||i.left>r*.6):!1;return!a&&!o?!1:[...e.querySelectorAll("a[href],button,[role=button],[role=link]")].filter(l=>{const h=l.getBoundingClientRect();return h.width>8&&h.height>8&&ge(l).visibility==="visible"&&!l.parentElement.closest("a[href],button")}).length>1&&!/cookie|consent/i.test(e.textContent)}dock(e,t,i){if(t.pointerEvents!=="none"||i.width<this.scroller.width*.9)return null;let r=[...e.children];for(let s=0;s<4&&r.length&&r.length<40;s++){const a=r.find(o=>{const l=ge(o);return l.pointerEvents!=="none"&&this.leads(o,l,o.getBoundingClientRect())});if(a)return a;r=r.flatMap(o=>[...o.children])}return null}menus=[];extra=0;lay(){const{scroller:e,reach:t}=this,i={...t},r=this.offset.y,{slid:s}=this;for(const[a,o]of this.menus){const l=a.getBoundingClientRect(),h=l.top>e.view*.7&&l.height<170,c=l.left+l.width/2<e.width/2,u=new jt(0);let d=0;if(h&&e.most<4)this.offset.y=0,Math.abs(t.from+t.to-e.width)/2<e.width*.12?d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0):[i.from,i.to]=[Math.min(i.from,l.left),Math.max(i.to,l.right)];else if(h)this.offset.y=e.height+va-l.top,d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0),this.extra=Math.max(this.extra,Math.round(l.height)+va*2);else{this.offset.y=0,d=c?Math.max(0,t.from-va-l.right):Math.min(0,t.to+va-l.left);const[f,v]=[l.left+d,l.right+d];if(this.raw.some(m=>(m.kind==="text"||m.kind==="image")&&m.alpha>.3&&m.w<e.width*.9&&m.x<v&&m.x+m.w>f&&m.y<l.bottom&&m.y+m.h>l.top))continue;i.from=Math.min(i.from,f),i.to=Math.max(i.to,v)}this.slid={x:s.x-d,y:s.y};const p=[this.solids.length,this.cuts.length];this.pinned=!0,this.walk(a,{...o,clips:[],held:[],masks:void 0,context:u,layer:u}),this.pinned=!1,this.page.over.push(u);for(const f of[...u.flat([]),...this.solids.slice(p[0])])this.outside.add(f);for(const f of u.flat([]))this.row.add(f)}if(this.slid=s,this.offset.y=r,Math.abs(t.from+t.to-e.width)/2<e.width*.06){const a=Math.max(t.from-i.from,i.to-t.to);a<(t.to-t.from)*.4&&([i.from,i.to]=[Math.max(0,t.from-a),Math.min(e.width,t.to+a)])}if(this.reach=i,this.raw=this.page.flat([]),this.extra)for(const a of this.raw)a.kind==="fill"&&!a.turn&&!a.mover&&a.w>e.width*.97&&a.y+a.h>this.tall-3&&a.y+a.h<this.tall+3&&(a.h+=this.extra)}title;opening(){return this.title!==void 0?this.title:this.title=this.openingOf()}openingOf(){if(!this.source.first||this.staged)return null;const{scroller:e}=this,t=Le.doc;if(e.top<8&&!Kr.get(t)?.isConnected){let r=null;for(let a=this.scope.querySelector("h1");a&&a!==t.body;a=a.parentElement)ge(a).position==="fixed"&&(r=a);const s=r?.getBoundingClientRect();r&&s&&s.height>e.view*(s.width>e.width*.9?.6:.9)&&Math.abs(s.top)<8&&!r.closest("dialog,[role=dialog],[aria-modal]")&&!r.contains(this.scroller.root)&&ge(r).visibility==="visible"&&parseFloat(ge(r).opacity)>.5&&Kr.set(t,r)}const i=Kr.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening(),r=this.holds.some(({from:s})=>s<this.scroller.view*.5);return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():this.source.first&&t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.textContent.trim()&&!e.matches(rn)&&[e,...e.querySelectorAll("canvas,video")].some(s=>s.matches("canvas,video")&&s.getBoundingClientRect().height>this.scroller.view*.6)&&(r||this.bare())}bare(){return this.empty??=(()=>{const{scroller:e}=this,t=Le.doc.createTreeWalker(this.scope,5,r=>r.nodeType===1&&/^(fixed)$/.test(ge(r).position)?2:1);let i=0;for(let r=t.nextNode();r;r=t.nextNode()){const s=(r.nodeType===3?r.data.trim()?r.parentElement:null:r.matches("img,video,canvas,svg,iframe")?r:null)?.getBoundingClientRect();if(!(!s?.width||!s.height||s.top+e.top>e.view*.7)&&s.bottom+e.top>120&&++i>1)return!1}return!0})()}empty;tucked(e,t){return this.scroller.top<8&&(t.bottom>4||!En.has(e))&&En.set(e,t.top),Math.max(0,(En.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let r=e;r.tagName!=="MAIN";r=r.parentElement){if(r.nextElementSibling&&r.closest("main"))return!1;if(!r.parentElement)break}return!0}place(e,t,i,r,s,a,o){r.element=e;const l=p1(t,s.space);if(r.space=t.transformStyle==="preserve-3d"?l:void 0,l&&t.backfaceVisibility==="hidden"&&f1(l)||i1(e))return;let h=parseFloat(!this.mover&&this.moving.ends.get(e)?.opacity||t.opacity);const c=!!this.within&&this.scroller.top>this.within.start+2||h<.98&&tt(e,"IMG")&&this.cover(e),u=!c&&h<.98&&(Kr.get(Le.doc)===e||this.arriving(e,t,h,o)),d=!c&&!u&&this.lasting(e,h);(u||e===this.alone||d)&&(h=1);const p=u&&parseFloat(t.opacity)<.05&&!o&&!r.turn&&!this.mover&&!Vi.has(e)?hr(e):null;if(p&&(p.x||p.y)&&Math.abs(p.x)+Math.abs(p.y)<240){const{slid:f}=this;this.slid={x:f.x+p.x,y:f.y+p.y},this.put(e,t,this.boxOf(e.getBoundingClientRect()),r,s,a,o,h,!0),this.slid=f;return}this.put(e,t,i,r,s,a,o,h,u||d)}put(e,t,i,r,s,a,o,l,h){if(l<.02)return void(jr.size<400&&jr.add(e));if(o&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(o&&t.clip.startsWith("rect(")){const[P,T,L,D]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(L-P<=1||T-D<=1)return}r.alpha*=l;const c=Vd(t);c&&(r.turn=r.turn?ya(r.turn,c):c);const u=h?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;u!=="none"&&(r.filter=`${r.filter} ${u}`.trim()),t.mixBlendMode!=="normal"&&(e.childElementCount&&!Cn(e)&&!r.group?[r.group,r.blend]=[{blend:t.mixBlendMode},""]:r.blend=t.mixBlendMode),o&&(r.clips=r.held);const d=parseInt(t.zIndex),p=a||/flex|grid/.test(e.parentElement?ge(e.parentElement).display:""),f=p&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||u1(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(a||f){const P=new jt(p&&!Number.isNaN(d)?d:0);(P.z<0?s.context.under:s.context.over).push(P),r.layer=P,f&&(r.context=P)}t.textDecorationLine!=="none"&&t.textDecorationLine?r.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(r.deco=null);const v=r.turn?this.sizeOf(e,t,i,r.turn):i,m=t.visibility==="visible",g=wa(t,v),M=this.linkOf(e,t,i,m);M>=0&&(r.link=M);const S=v.h>this.scroller.view*.8&&/^linear-gradient\(/.test(e.style?.maskImage??"")&&/-?[\d.]+px/.test(e.style.maskImage)&&e.textContent.trim().length>200,y=h||S||v.w<=0||v.h<=0?[]:this.masksOf(t,v,g,r.turn);y.length&&(r.masks=[...r.masks??[],...y]);const w=this.surface(t,r.behind),E=t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"?t.clipPath:"",_=E?v1(E,v):null;if(m&&i.w>2&&i.h>2&&!r.turn&&(!E||_)&&this.raise(e,t,_??i,_&&Math.max(..._.r)>0?_.r:g,r,w),$r.has(e)&&r.solid===s.solid&&!this.mover&&this.frame(e,i,g,r),$e(t.backgroundColor)||(r.behind=Tn(t.backgroundColor,r.behind)),E&&(r.clips=[...r.clips,_?{..._,turn:r.turn}:{...v,r:qt,turn:r.turn,path:E}]),m&&v.w>0&&v.h>0&&e!==Le.doc.documentElement&&!this.faces.has(e)){const P=e===Le.doc.body&&!f?this.page.own:r.layer.own.length||!(a||f)?r.layer.flow:r.layer.own,T=t.display==="inline"&&!r.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(L=>L.width>.5):[];if(T.length>1)for(const[L,D]of T.entries()){const[I,O]=[L===0,L===T.length-1],z=g.map((F,K)=>(K===0||K===3?I:O)?F:0);this.paintBox(P,t,this.boxOf(D),z,r,e)}else this.paintBox(P,t,v,g,r,e)}if(!this.mover&&!r.turn&&e!==this.scroller.root){const P=R_(e,t,this.moving.slides);P&&this.rows.set(P.row,P)}const x=e===this.scroller.root||e===Fd(this.scroller)?null:this.clipOf(t,v,g,r.turn);if(x&&(r.clips=[...r.clips,x]),(a||c)&&(r.held=r.clips),m&&this.replaced(e,t,v,g,r))return;const A=this.rows.get(e);A&&this.ride(e,t,r,A)||this.inside(e,t,r)}inWindow(e){const{top:t,bottom:i,height:r}=e.getBoundingClientRect(),{view:s}=this.scroller;return Math.min(i,s)-Math.max(t,0)>Math.min(r,s)*.3}atEdge(e){const{top:t,bottom:i}=e.getBoundingClientRect(),{view:r}=this.scroller,s=(t+i)/2;return i-t<r*.6&&(s<r*.24||s>r*.76)}lasting(e,t){if(this.inWindow(e)&&(t>=.95?qr.set(e,++Td):this.atEdge(e)||qr.delete(e),t>=.95||!this.atEdge(e)))return!1;const i=qr.get(e);if(t>=.95||!i)return!1;const r=e.getBoundingClientRect();return![...e.parentElement?.children??[]].some(s=>{if(s===e||(qr.get(s)??0)<i)return!1;const a=s.getBoundingClientRect();return Math.min(a.right,r.right)-Math.max(a.left,r.left)>r.width*.5&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>r.height*.5})}arriving(e,t,i,r){if(this.settings.reveal&&e.matches(this.settings.reveal))return!0;if(tt(e,"IMG")||tt(e,"PICTURE"))return!(r&&(this.waits(e)||this.turned(e,i)||this.idle(e)));if(tt(e,"VIDEO")&&e.readyState<2&&!e.poster)return!1;if(Hi.has(e)&&!e.closest("[inert]")&&Nd(e)>=40)return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]")||e.matches(":disabled,[aria-disabled=true]"))return!1;const s=e.style?.opacity;if(r&&this.waits(e)||r&&this.covers(e)||r&&this.stacked(e))return!1;if(s)return r?t.pointerEvents!=="none"&&!this.idle(e):e.getBoundingClientRect().bottom>this.scroller.view*.75||!this.idle(e);if(r||this.doubled(e))return!1;const a=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s",{width:o,height:l}=e.getBoundingClientRect(),h=l>200&&o>this.scroller.width*.4;return i<.05&&(a||h)}turned(e,t){if(t>.02)return!1;const i=e.getBoundingClientRect();return i.width>8&&[...e.parentElement?.children??[]].some(r=>{if(r===e||r.tagName!==e.tagName||ge(r).position!=="absolute"||parseFloat(ge(r).opacity)<.9||tt(r,"IMG")&&(r.currentSrc.startsWith("data:")||r.naturalWidth<64))return!1;const s=r.getBoundingClientRect();return Math.max(0,Math.min(s.right,i.right)-Math.max(s.left,i.left))*Math.max(0,Math.min(s.bottom,i.bottom)-Math.max(s.top,i.top))>Math.min(i.width*i.height,s.width*s.height)*.5})}idle(e){const{top:t,bottom:i,height:r}=e.getBoundingClientRect(),{view:s}=this.scroller;if((r>1||e.scrollHeight>1)&&t>=-2&&i<=s+2&&parseFloat(ge(e).opacity)<.02&&!e.getAnimations().length){const a=performance.now()>4e3&&this.scroller.top<8&&performance.getEntriesByType("navigation")[0]?.name.split("#")[0]===location.href.split("#")[0];dr.has(e)||dr.set(e,a?0:performance.now())}return performance.now()-(dr.get(e)??1/0)>1200}cover(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("video")??[]].some(i=>{const r=i.getBoundingClientRect();return i.readyState>1&&(!i.paused||i.currentTime>0)&&Math.abs(r.width-t.width)<8&&Math.abs(r.height-t.height)<8})}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||tt(i,"IMG")&&(i.currentSrc.startsWith("data:")||i.naturalWidth<64))return!1;const r=i.getBoundingClientRect();return Math.abs(r.left-t.left)+Math.abs(r.top-t.top)+Math.abs(r.width-t.width)+Math.abs(r.height-t.height)<8&&parseFloat(ge(i).opacity)>.9&&ge(i).visibility==="visible"})}stacked(e){const t=e.getBoundingClientRect();return!e.textContent.trim()||t.height<4?!1:[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||!i.textContent.trim())return!1;const r=ge(i);if(r.position!=="absolute"||parseFloat(r.opacity)>.02)return!1;const s=i.getBoundingClientRect();return Math.max(0,Math.min(s.right,t.right)-Math.max(s.left,t.left))*Math.max(0,Math.min(s.bottom,t.bottom)-Math.max(s.top,t.top))>Math.min(t.width*t.height,s.width*s.height)*.6})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const r=i.getBoundingClientRect();return r.width>40&&t.left<r.left+8&&t.right>r.right-8&&t.bottom>r.bottom-8&&t.top<r.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const r=ge(i);if(r.position!=="absolute"||parseFloat(r.opacity)<.3||r.visibility!=="visible"||i.textContent!==e.textContent)return!1;const s=i.getBoundingClientRect();return s.width>=t.width*.9&&s.height>=t.height*.9})}framed(e,t,i,r){let s=null;try{s=e.contentDocument}catch{}if(!s?.defaultView||!s.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const a=()=>[r.layer,r.context].reduce((p,f)=>p+f.flow.length+f.over.length+f.under.length,0),[o,l,h]=[Le.doc,this.slid,a()],c=e.getBoundingClientRect(),[u,d]=[c.left+e.clientLeft,c.top+e.clientTop];this.framing=!0,Zr(s),this.slid={x:l.x-u,y:l.y-d};try{const p=ge(s.body),f={...t,r:i,turn:null};this.frames.add(f);const v=[...r.clips,f],m={...r,clips:v,held:v,title:0};for(const g of[ge(s.documentElement).backgroundColor,p.backgroundColor])$e(g)||(r.layer.flow.push({...this.common(t,r),kind:"fill",paint:g,r:i}),m.behind=Tn(g,m.behind));this.inside(s.body,p,m)}finally{this.slid=l,this.framing=!1,Zr(o)}return a()>h}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const r=e.tagName==="DETAILS"&&!e.open,s=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const a=tt(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(s??e).childNodes;for(const o of a)r&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,...t.group&&{group:t.group},idle:t.idle,element:t.element}}sizeOf(e,t,i,r){const s="offsetWidth"in e;let a=s?e.offsetWidth*Gt(e):parseFloat(t.width),o=s?e.offsetHeight*Gt(e):parseFloat(t.height);return(!a||!o)&&([a,o]=[i.w/(Math.hypot(r[0],r[1])||1),i.h/(Math.hypot(r[2],r[3])||1)]),{x:i.x+(i.w-a)/2,y:i.y+(i.h-o)/2,w:a,h:o}}linkOf(e,t,i,r){if(!e.matches(fa)||t.pointerEvents==="none"||!r)return-1;let s=i;for(const a of e.querySelectorAll(":scope > span")){const o=ge(a);if(o.position!=="absolute"||o.pointerEvents==="none")continue;const l=this.boxOf(a.getBoundingClientRect());l.w*l.h>s.w*s.h&&l.x<=i.x+2&&l.y<=i.y+2&&l.x+l.w>=i.x+i.w-2&&l.y+l.h>=i.y+i.h-2&&(s=l)}for(const a of["::before","::after"]){const o=ge(e,a);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const l=Kl(e),h=l&&this.boxOf(l.getBoundingClientRect());h&&h.w*h.h>s.w*s.h&&(s=h)}}return s.w<2||s.h<2?-1:this.links.push({x:s.x,y:s.y,w:s.w,h:s.h,element:e,field:e.matches(X_),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:r}=this.links[t.link];if(r||t.solid?.link===t.link||Xr(t))return 0;const[s,a]=[this.links[t.link],t.solid],o=this.solids.filter(l=>l.element!==i&&i.contains(l.element)&&!l.element.contains(e));if(o.length){const{x:l,y:h,w:c,h:u}=this.boxOf(e.getBoundingClientRect());if(o.some(d=>l+c/2>d.x&&l+c/2<d.x+d.w&&h+u/2>d.y&&h+u/2<d.y+d.h))return 0}return a&&s.w*s.h>a.w*a.h*.8?(a.link<0&&(a.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}films=[];playing({x:e,y:t,w:i,h:r}){const s=o=>{if(o.alpha<=.5)return!1;const l=An(o);return l.w>i*1.5&&l.x<=e&&l.y<=t&&l.x+l.w>=e+i&&l.y+l.h>=t+r};if(!this.films.some(s))return!1;const a=this.page.flat([]).findLast(o=>s(o)&&(o.kind==="image"||o.kind==="fill"&&!$e(o.paint)));return a?.kind==="image"&&!!a.live}surface(e,t){const i=!$e(e.backgroundColor)&&Hd(e.backgroundColor,t)>.008||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),r=["Top","Right","Bottom","Left"].filter(a=>parseFloat(e[`border${a}Width`])>0&&e[`border${a}Style`]!=="none"&&!$e(e[`border${a}Color`])).length,s=e.boxShadow!=="none"&&Ht(e.boxShadow).some(a=>!$e(ma.exec(a)?.[0]??"")&&c1(a));return{filled:i,lined:r===4,shadow:s}}raise(e,t,i,r,s,a){const o=Hl(e);if(!o&&!this.mover&&!Cl(e)){Id.add(e),ql.delete(e);const _=Yr.get(e);_&&!s.turn&&!Bd(t)&&($r.delete(_),Yr.delete(e))}if(this.mover&&(!this.mover.ride||this.mover.masks))return;const l=this.pieces.title(e,t);if(l&&s.solid?.kind!=="button"&&(s.title=l),a.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,m1(i,t),t.backgroundColor,s.alpha,s);if(tt(e,"IMG")&&!this.sourceOf(e))return;const h=this.pieces.kind(e,t,i,a,s.solid);if(!h||!this.whole(i,s)||/blur/.test(s.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(fa)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(s.layer.z<0||/absolute|fixed/.test(t.position))||!a.filled&&!a.shadow&&!this.pieces.asked(e)&&(Xr(s)||this.playing(i))||o&&Id.has(e)&&!ql.has(e))return;const[c,u]=h,d=_=>!_.childElementCount&&!_.textContent?.trim()&&!_.matches(fa);if(c==="tile"&&!this.pieces.asked(e)&&d(e)&&[...e.parentElement?.children??[]].filter(d).length>5||c==="image"&&this.seeThrough(e,a.filled)&&!(tt(e,"IMG")&&a1(e)&&this.amongRaised(e,s.behind)))return;const p=An({...i,clips:s.clips});if((p.w<i.w-2||p.h<i.h-2)&&(i={x:p.x,y:p.y,w:p.w,h:p.h}),c==="image"&&s.solid&&Math.abs(s.solid.y-i.y)<7&&Math.abs(s.solid.h-i.h)<14)return;const f=!a.lined&&!a.shadow&&$e(t.backgroundColor),v=c!=="image"&&f?ga(Ht(t.backgroundImage)[0]):null;if(v&&this.pictures.seeThrough(this.address(v))||f&&c!=="image"&&c!=="button"&&t.backgroundImage!=="none"&&!e.matches(fa)&&Ht(t.backgroundImage).every(q_))return;const m=v?this.address(v):c==="image"&&tt(e,"IMG")&&!a.lined&&!a.shadow?this.address(this.sourceOf(e)):"";if(tt(e,"VIDEO")&&!a.lined&&!a.shadow&&!a.filled&&this.pictures.filmClear(e))return;const g=tt(e,"VIDEO")&&!a.lined&&!a.shadow?this.pictures.filmGround(e):m&&this.pictures.ground(m);if(g&&Dt(s.behind).every((_,x)=>Math.abs(_-g[x])<.035)&&!(tt(e,"IMG")&&this.amongRaised(e,s.behind))||c==="card"&&!a.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||c==="card"&&!a.filled&&!a.shadow&&Math.max(...r)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const M=s.clips.filter(_=>!_.path&&!_.turn&&Math.abs(_.x-i.x)<6&&Math.abs(_.y-i.y)<6&&Math.abs(_.w-i.w)<12&&Math.abs(_.h-i.h)<12).map(_=>Math.max(..._.r)),S=c==="image"&&tt(e,"IMG")?this.pictures.rounded(this.address(this.sourceOf(e)))*i.w:0;if(Math.max(...r)>40&&Math.max(...r)-Math.min(...r)>Math.min(i.w,i.h)*.3)return;const y=Math.min(Math.max(...r,...M,S),i.w/2,i.h/2),w={...i,r:y,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:c,link:s.link,on:s.solid,element:e};if(this.solids.push(w),this.solidOf.set(e,w),s.solid=w,ql.add(e),c!=="image"||(s.solid?.on??null))return;const E=e.getBoundingClientRect();for(let _=e.parentElement,x=0;_&&x<3;_=_.parentElement,x++){if(!/hidden|clip/.test(ge(_).overflowX))continue;const A=_.getBoundingClientRect();Math.abs(A.left-E.left)+Math.abs(A.top-E.top)+Math.abs(A.width-E.width)+Math.abs(A.height-E.height)<10&&($r.set(_,{of:e,lift:u}),Yr.set(e,_));break}}frame(e,t,i,r){const{of:s,lift:a}=$r.get(e);if(r.turn||!e.contains(s)||!Cl(s)&&!Bd(ge(s))&&!Hl(s)||!this.whole(t,r))return;const o={...t,r:Math.min(Math.max(...i),t.w/2,t.h/2),lift:a,top:a,base:0,cy:t.y+t.h/2,delay:0,kind:"image",link:r.link,on:r.solid,element:e};this.solids.push(o),this.solidOf.set(e,o),r.solid=o}amongRaised(e,t){const[i,r]=[e.offsetWidth,e.offsetHeight];if(i<120||r<70)return!1;const s=Dt(t);for(let a=e,o=0;a.parentElement&&o<7;a=a.parentElement,o++){const l=[...a.parentElement.children].filter(c=>c!==a&&c.tagName===a.tagName).slice(0,40),h=l.flatMap(c=>[...tt(c,"IMG")?[c]:c.querySelectorAll("img")].filter(u=>Math.abs(u.offsetWidth-i)<4&&Math.abs(u.offsetHeight-r)<4).slice(0,1));if(!(h.length<2&&!(h.length&&h.length===l.length)))return h.some(c=>{const u=this.address(this.sourceOf(c));if(!c.complete||!c.naturalWidth||this.pictures.seeThrough(u))return!1;const d=this.pictures.ground(u);return!d||s.some((p,f)=>Math.abs(p-d[f])>=.035)})}return!1}ruled(e,t){if($e(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Dt(t.backgroundColor,"#fff").some((r,s)=>Math.abs(r-Dt(this.background,"#fff")[s])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(r=>{const s=r?.getBoundingClientRect();if(!s?.width)return!1;const a=Math.max(s.left-i.right,i.left-s.right,s.top-i.bottom,i.top-s.bottom);return a>-1.5&&a<2.5})}whole(e,t){if(t.masks)return!1;let[i,r,s,a]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,r,s,a]=[Math.max(i,o.x),Math.max(r,o.y),Math.min(s,o.x+o.w),Math.min(a,o.y+o.h)]);return Math.max(0,s-i)*Math.max(0,a-r)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:Cn(e)?!0:tt(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):tt(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,r){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const s=u=>parseFloat(e[`border${u}Width`])||0,[a,o,l,h]=[s("Top"),s("Right"),s("Bottom"),s("Left")],c={x:t.x+h,y:t.y+a,w:t.w-h-o,h:t.h-a-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(c,{y:c.y-1e4,h:c.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(c,{x:c.x-1e4,w:c.w+2e4}),{...c,r:i.map(u=>Math.max(0,u-Math.max(a,h))),turn:r}}paintBox(e,t,i,r,s,a){const o=this.common(i,s),l=t.boxShadow==="none"?[]:Ht(t.boxShadow).reverse(),h=(u,d)=>{if(u.includes("inset")!==d)return;const p=ma.exec(u)?.[0]??"",[f=0,v=0,m=0,g=0]=(u.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);$e(p)||!f&&!v&&!m&&!g||e.push({...o,kind:"shadow",color:p,r,dx:f,dy:v,blur:m,spread:g,inset:d})};if(l.forEach(u=>h(u,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const u=Ht(t.backgroundImage),d=u.length>1?Math.max(0,u.findIndex(f=>f.includes("gradient(")&&!/transparent|rgba\([^)]*, 0(\.\d+)?\)|\/ 0/.test(f))):0,p=u[d];p.includes("gradient(")?s.ink={paint:p,box:{...i}}:$e(t.backgroundColor)||(s.ink={paint:t.backgroundColor,box:{...i}})}else{if(!$e(t.backgroundColor)){const u=t,[d,p,f,v]=["Top","Right","Bottom","Left"].map(g=>/^(padding|content)-box$/.test(t.backgroundClip)&&$e(u[`border${g}Color`])&&parseFloat(u[`border${g}Width`])||0),m=d||p||f||v?{x:i.x+v,y:i.y+d,w:Math.max(0,i.w-v-p),h:Math.max(0,i.h-d-f)}:i;e.push({...o,...m,kind:"fill",paint:t.backgroundColor,r:m===i?r:r.map(g=>Math.max(0,g-Math.max(d,v)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,r,o,a)}l.forEach(u=>h(u,!0)),this.borders(e,t,o,r);const c=parseFloat(t.outlineWidth);if(c&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!$e(t.outlineColor)){const u=c+(parseFloat(t.outlineOffset)||0);e.push({...o,...d1(i,u),kind:"ring",color:t.outlineColor,r:r.map(d=>d?d+u:0),width:c})}}masksOf(e,t,i,r){const s=e,a=Ht(e.maskImage||s.webkitMaskImage||"none").filter(u=>u!=="none");if(!a.length)return[];const o={...t,r:i,turn:r},l=(u,d)=>{const p=Ht(u);return p[d%p.length]},h=`${e.maskComposite} ${s.webkitMaskComposite}`;if(a.length>1&&/exclude|subtract|xor/.test(h)){const u=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(s[`padding${d}`])||0)+(parseFloat(s[`border${d}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:u("Top"),r:u("Right"),b:u("Bottom"),l:u("Left")}}]}const c=a.flatMap((u,d)=>{const p={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},f=ga(u);return f?[{...o,src:this.address(f),fit:p}]:u.includes("gradient(")?[{...o,paint:u,fit:p}]:[]});return/intersect|source-in/.test(h)||c.length<2?c:[{...c[0],more:c.slice(1)}]}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Le.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Le.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,r,s,a){const o=Ht(t.backgroundImage),l=(h,c)=>{const u=Ht(h);return u[c%u.length]};for(let h=o.length-1;h>=0;h--){const c=o[h];if(c==="none")continue;const u={size:l(t.backgroundSize,h),position:l(t.backgroundPosition,h),repeat:l(t.backgroundRepeat,h)},d=l(t.backgroundBlendMode,h),p=d==="normal"?s:{...s,blend:d};l(t.backgroundAttachment,h)==="fixed"&&u.size==="auto"&&(u.size="cover");const f=ga(c);f?e.push({...p,kind:"image",src:this.address(f),fit:u,r}):c.includes("gradient(")&&a&&a!==Le.doc.body&&!s.turn&&l(t.backgroundAttachment,h)==="fixed"&&ge(Le.doc.body).backgroundImage.includes(c)?e.push({...p,...this.boxOf(Le.doc.body.getBoundingClientRect()),clips:[...p.clips,{...i,r,turn:null}],kind:"fill",paint:c,r:qt,fit:u}):c.includes("gradient(")?e.push({...p,kind:"fill",paint:c,r,fit:u}):a&&!this.remarks.includes(`background ${c.slice(0,24)}`)&&this.remarks.push(`background ${c.slice(0,24)}`)}}borders(e,t,i,r){const s=l=>{const[h,c]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:c==="none"||c==="hidden"||$e(h)?0:parseFloat(t[`border${l}Width`]),color:h,style:c}},a=[s("Top"),s("Right"),s("Bottom"),s("Left")],[o]=a;if(a.every(l=>l.width===o.width&&l.color===o.color&&l.style===o.style)&&o.width&&(o.style==="solid"||r.some(l=>l>0)))e.push({...i,kind:"ring",color:o.color,r,width:o.width});else if(a.some(l=>l.width)){const l=h=>parseFloat(t.getPropertyValue(`border-${h}-width`))||0;e.push({...i,kind:"sides",sides:a,...r.some(h=>h>0)&&{round:{r,by:[l("top"),l("right"),l("bottom"),l("left")]}}})}}replaced(e,t,i,r,s){const a=s.layer.flow,o=()=>{const d=g=>parseFloat(t.getPropertyValue(g))||0,[p,f,v,m]=["top","right","bottom","left"].map(g=>d(`border-${g}-width`)+d(`padding-${g}`));return{x:i.x+m,y:i.y+p,w:i.w-m-f,h:i.h-p-v}},l=d=>{a.push(d),this.pieces.stands(e,t,i,s.solid)&&s.alpha>.5&&!s.turn&&this.cut(d,this.pieces.stands(e,t,i,s.solid),s)},h={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(tt(e,"IMG")){const d=this.sourceOf(e),p=o();if(!d||p.w<1||p.h<1)return!0;const f={...this.common(p,s),kind:"image",src:this.address(d),fit:h,r};return this.solidOf.has(e)||!this.pictures.seeThrough(f.src)?a.push(f):l(f),!0}const c=Cn(e)&&e.querySelector(":scope>foreignObject,:scope>g>foreignObject");if(c&&c.textContent.trim()&&!e.querySelector("path,image,use,circle,text,mask,filter")){const d=c.getScreenCTM();d&&(s.turn=Math.abs(d.a-1)+Math.abs(d.d-1)+Math.abs(d.b)+Math.abs(d.c)<.002?null:[d.a,d.b,d.c,d.d]),s.held=s.clips;for(const p of c.children)this.walk(p,s);return!0}if(Cn(e)){const d=this.cells(e,s),p=o();return p.w>0&&p.h>0&&(d?f=>a.push(f):l)({...this.common(p,s),kind:"image",src:this.drawing(e,p),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:qt}),!0}if(tt(e,"CANVAS")||tt(e,"VIDEO")){const d=tt(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",p={...this.common(o(),s),kind:"image",src:d?this.address(d):"",fit:h,r};return d||(p.live=tt(e,"CANVAS")?ff(e,this.inWindow(e)):G1(e),p.size=tt(e,"CANVAS")?Jh(e):void 0,this.films.push(p)),a.push(p),!0}const u=Rf(e);if(u||tt(e,"IFRAME")){if(!u&&this.framed(e,o(),r,s))return!0;const d=u??e,p=!!u||!s.turn&&s.alpha>.5&&Lf(d,i);return a.push({...this.common(p?i:o(),s),kind:"fill",paint:p?"transparent":"rgba(127, 127, 127, 0.18)",r,...p&&{pane:d}}),this.remarks.push(`iframe ${d.src.slice(0,80)}`),!0}return tt(e,"INPUT")||tt(e,"TEXTAREA")||tt(e,"SELECT")?(this.field(e,t,o(),s),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const r=i[Math.floor(i.length/2)].getBoundingClientRect();if(r.width<3||r.width>26||Math.abs(r.width-r.height)>3)return!1;for(const s of i){const a=ge(s),o=this.boxOf(s.getBoundingClientRect());Math.abs(o.w-r.width)>1||Math.abs(o.h-r.height)>1||this.cell(s,o,a.fill,parseFloat(a.fillOpacity)*parseFloat(a.opacity),t)}return!0}cell(e,t,i,r,s){if(this.mover||s.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const a=Hd(i,s.behind)*r;this.solids.push({...t,r:0,lift:a,top:a,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:s.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const r=a=>Dt(a,i.behind).reduce((o,l)=>o+l,0);e.kind==="image"&&e.src&&e.w>50&&e.h>20&&(e.h<40&&e.w>e.h*2.2||this.pictures.fine(e.src))&&(t=Math.min(t,1.7));const s=e.kind==="image"&&t<2||e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&r(e.paint)<r(i.behind));this.cuts.push({op:e,lift:t,low:s,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,r){if(tt(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const w=e.type==="radio",E=w?[50,50,50,50]:[2,2,2,2],_=this.common(i,r);if(e.type==="range")r.layer.flow.push({..._,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const x=(e.type==="checkbox"||w)&&e.checked;r.layer.flow.push({..._,kind:"fill",paint:x?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:E}),r.layer.flow.push({..._,kind:"ring",color:x?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:E,width:1})}return}const s=tt(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,a=!s&&!tt(e,"SELECT"),o=tt(e,"INPUT")&&e.type==="password",l=a?e.placeholder:o?"\u2022".repeat(s.length):s;if(!l)return;const h=Rn(l,a?ge(e,"::placeholder").textTransform:t.textTransform),c=a?ge(e,"::placeholder").letterSpacing:t.letterSpacing,u=a?ge(e,"::placeholder").color:t.color,d=a&&parseFloat(ge(e,"::placeholder").opacity)||1,p=Ma(t),f=ba(p),v=tt(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),m=ai(h,p,c),g=parseFloat(t.lineHeight)||f.ascent+f.descent,M=tt(e,"TEXTAREA")?i.y+g/2:i.y+i.h/2,S=v||t.textAlign==="center"?i.x+(i.w-m)/2:i.x,y={...i,r:qt,turn:r.turn};r.layer.flow.push({...this.common({x:S,y:M-g/2,w:m,h:g},r),alpha:r.alpha*d,clips:[...r.clips,y],kind:"text",text:h,font:p,paint:u,over:null,spacing:c==="normal"?"0px":c,baseline:M+(f.ascent-f.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const r=t.listStyleType;if(r==="none"||t.visibility!=="visible")return;const s=/^disclosure-(open|closed)$/.exec(r)?.[1],a=Le.doc.createRange();a.selectNodeContents(e);const o=a.getClientRects()[0];if(!o)return;const l=t.listStylePosition==="inside",h=ge(e,"::marker"),c=Ma(h.fontSize?h:t),u=ba(c),d=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(x=>x.tagName==="LI").indexOf(e),f=e.parentElement?.start??1,v=e.value||f+p,m=String.fromCharCode(97+(v-1)%26),g=s?s==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${m}.`,"upper-alpha":`${m.toUpperCase()}.`}[r]??(/^["']/.test(r)?r.slice(1,-1):`${v}.`),M=parseFloat(t.fontSize),S=g==="\u2022"||g==="\u25E6"||g==="\u25AA",y=parseFloat(t.lineHeight)||u.ascent+u.descent,w=S?M*.36:ai(g,c),E=this.boxOf(o).y,_=l?this.boxOf(o).x-w-M*(s?.12:.3):d.x-w-M*.3;if(S){const x=u.ascent*2/3,A=(x+1)/4,P=l?this.boxOf(o).x-A*2-8:d.x-x-8,[T,L]=[P+A,E+(o.height-u.ascent-u.descent)/2+(u.ascent-x)*1.5+A];i.layer.flow.push({...this.common({x:T-A,y:L-A,w:A*2,h:A*2},i),kind:"fill",paint:h.color||t.color,r:g==="\u25AA"?qt:[A,A,A,A]});return}i.layer.flow.push({...this.common({x:_,y:E,w,h:o.height},i),kind:"text",text:g,font:c,paint:h.color||t.color,over:null,spacing:"0px",baseline:E+(Math.min(y,o.height)-u.ascent-u.descent)/2+u.ascent,lines:[],rtl:!1})}counted(e,t,i){return i.replace(/counters?\(([\w-]+)(?:, "[^"]*")?(?:, ([\w-]+))?\)/g,(r,s,a="decimal")=>{let o=0;const l=u=>{const d=m=>new RegExp(`(?:^| )${s} (-?\\d+)`).exec(m)?.[1],[p,f,v]=[d(u.counterReset),d(u.counterIncrement),d(u.counterSet)];p!==void 0&&(o=Number(p)),f!==void 0&&(o+=Number(f)),v!==void 0&&(o=Number(v))},h=Le.doc.createTreeWalker(Le.doc.body,1);l(ge(Le.doc.body));for(let u=h.nextNode();u&&(l(ge(u)),l(ge(u,"::before")),u!==e);u=h.nextNode())l(ge(u,"::after"));t==="::after"&&l(ge(e,t));const c=u=>o>0&&o<27?String.fromCharCode(u+o-1):String(o);return`"${a==="decimal-leading-zero"?String(o).padStart(2,"0"):a==="upper-alpha"||a==="upper-latin"?c(65):a==="lower-alpha"||a==="lower-latin"?c(97):a==="upper-roman"||a==="lower-roman"?o1(o,a[0]==="u"):String(o)}"`})}pseudo(e,t,i,r){const s=ge(e,t),a=s.content.includes("counter")?this.counted(e,t,s.content):s.content;if(a==="none"||a==="normal"||s.display==="none"||s.visibility!=="visible")return;let o=parseFloat(s.opacity);if(o<.02)return;const l=[...a.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(F=>F[1].replace(/\\(.)/g,"$1")).join(""),h=ga(a.split(" / ")[0]),c=Ma(s),u=ba(c),d=Vd(s),p={...r,alpha:r.alpha*o};s.filter!=="none"&&(p.filter=`${p.filter} ${s.filter}`.trim()),s.mixBlendMode!=="normal"&&(p.blend=s.mixBlendMode);const f=F=>parseFloat(F)||0,v={t:f(s.paddingTop)+f(s.borderTopWidth),r:f(s.paddingRight)+f(s.borderRightWidth),b:f(s.paddingBottom)+f(s.borderBottomWidth),l:f(s.paddingLeft)+f(s.borderLeftWidth)},m=parseFloat(s.lineHeight)||u.ascent+u.descent,g=s.boxSizing==="border-box";let M=f(s.width)+(g?0:v.l+v.r),S=f(s.height)+(g?0:v.t+v.b);(s.width==="auto"||s.display==="inline")&&(M=(l?ai(l,c,s.letterSpacing):0)+v.l+v.r),(s.height==="auto"||s.display==="inline")&&(S=(l?m:0)+v.t+v.b);let y,w;const E=s.position==="absolute"||s.position==="fixed";if(E){if(s.position==="fixed")return;const F=Kl(e)??Le.doc.documentElement,K=this.boxOf(F.getBoundingClientRect()),$=ge(F),ee={x:K.x+f($.borderLeftWidth),y:K.y+f($.borderTopWidth)};if(F===Le.doc.documentElement&&Object.assign(ee,{x:-this.left,y:0}),y=ee.x+f(s.left)+f(s.marginLeft),w=ee.y+f(s.top)+f(s.marginTop),r.turn&&F!==Le.doc.documentElement){const{offsetWidth:le=K.w,offsetHeight:ye=K.h}=F,[_e,ze]=[y-K.x+M/2-le/2,w-K.y+S/2-ye/2],[De,Xe,oe,de]=r.turn;y=K.x+K.w/2+De*_e+oe*ze-M/2,w=K.y+K.h/2+Xe*_e+de*ze-S/2}}else{const F=this.boxOf(e.getBoundingClientRect()),K={x:F.x+f(i.borderLeftWidth)+f(i.paddingLeft),y:F.y+f(i.borderTopWidth)+f(i.paddingTop)},$={x:F.x+F.w-f(i.borderRightWidth)-f(i.paddingRight),y:F.y+F.h-f(i.borderBottomWidth)-f(i.paddingBottom)},ee=i.display.includes("flex")||i.display.includes("grid"),le=s.display.startsWith("inline")||ee,ye=Le.doc.createRange();ye.selectNodeContents(e);const _e=[...ye.getClientRects()].filter(Pe=>Pe.width>0),ze=t==="::before"?_e[0]:_e.at(-1),De=ze&&this.boxOf(ze),[Xe,oe,de,Se]=[f(s.marginLeft),f(s.marginRight),f(s.marginTop),f(s.marginBottom)];if(le&&!(ee&&i.flexDirection.startsWith("column"))){const Pe=ee?f(i.columnGap):0;De?y=t==="::before"?De.x-M-oe-Pe:De.x+De.w+Xe+Pe:y=i.textAlign==="center"||ee&&i.justifyContent==="center"?K.x+($.x-K.x-M)/2:K.x+Xe,w=(De&&!ee?De.y+De.h/2:(K.y+$.y)/2)-S/2+(de-Se)/2}else y=K.x+Xe,w=t==="::before"?K.y+de:$.y-S-Se}const _=/matrix(3d)?\(([^)]+)\)/.exec(s.transform);if(_){const F=_[2].split(",").map(Number),[K,$]=_[1]?[F[12],F[13]]:[F[4],F[5]],[ee,le]=s.transformOrigin.split(" ").map(parseFloat),ye=d??[1,0,0,1],[_e,ze]=[M/2-ee,S/2-le];y+=K+ee+ye[0]*_e+ye[2]*ze-M/2,w+=$+le+ye[1]*_e+ye[3]*ze-S/2}if(s.translate&&s.translate!=="none"){const[F,K="0"]=s.translate.split(" "),$=(ee,le)=>f(ee)*(ee.endsWith("%")?le/100:1);y+=$(F,M),w+=$(K,S)}d&&(p.turn=p.turn?ya(p.turn,d):d);const x={x:y,y:w,w:M,h:S};if(M<=0||S<=0)return;const A=parseInt(s.zIndex),P=E||s.position==="relative"?new jt(Number.isNaN(A)?0:A):null;P&&(P.z<0?r.context.under:r.context.over).push(P),E&&(p.clips=Kl(e)===e?r.clips:r.held);const T=P?P.flow:r.layer.flow,L=this.masksOf(s,x,wa(s,x),p.turn);if(L.length&&(p.masks=[...p.masks??[],...L]),this.paintBox(T,s,x,wa(s,x),p,null),h&&T.push({...this.common(x,p),kind:"image",src:this.address(h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:qt}),!l.trim())return;const D=w+v.t+(S-v.t-v.b)/2,I=ai(l,c,s.letterSpacing),O=M-v.l-v.r,z=y+v.l+(s.textAlign==="center"||/flex|grid/.test(s.display)&&s.justifyContent==="center"?(O-I)/2:0);T.push({...this.common({x:z,y:D-m/2,w:I,h:m},p),kind:"text",text:Rn(l,s.textTransform),font:c,paint:Zl(s),over:null,spacing:s.letterSpacing==="normal"?"0px":s.letterSpacing,baseline:D+(u.ascent-u.descent)/2,lines:[],rtl:!1})}text(e,t,i,r){const{data:s}=e;if(!s.trim()||i.fontSize==="0px")return;const a=Ma(i),o=ba(a),l=Le.doc.createRange(),h=i.letterSpacing==="normal"?"0px":i.letterSpacing,c=r.ink&&$e(Zl(i))?r.ink:null,u=c?.paint??Zl(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:p}=i,f=parseFloat(d)>0&&!$e(p)?{color:p,width:parseFloat(d)}:void 0;if($e(u)&&!f)return;const v=parseFloat(i.fontSize),m=i.fontVariationSettings!=="normal"||i.fontOpticalSizing==="none"||i.fontFeatureSettings!=="normal",g=i.direction==="rtl",M=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*Gt(t)-(parseFloat(i.paddingRight)||0):1/0;let S=t;for(let A=0;A<3&&S&&!(parseInt(ge(S).webkitLineClamp)>0);A++)S=S.parentElement;const y=S&&parseInt(ge(S).webkitLineClamp)>0&&S.scrollHeight>S.clientHeight+2?S.getBoundingClientRect():null,w=(A,P,T)=>{if(r.turn||A.length>24||A.length<2||!/\d/.test(A)||Rn(A,i.textTransform)!==A||Math.abs(ai(A,a,h)-T)<Math.max(.6,T*.01))return;const L=[];let D=0;for(const I of A){l.setStart(e,P),l.setEnd(e,P+=I.length);const O=l.getBoundingClientRect();L.length||(D=O.left),L.push(O.left-D+(/\d/.test(I)?(O.width-ai(I,a))/2:0))}return L},E=r.title||r.link<0||v<9?0:this.worded(t,r);let _=null;const x=(A,P,T)=>{const L=this.boxOf(P);let D=L;if(r.turn){const K=ai(Rn(A,i.textTransform),a,h),$=o.ascent+o.descent;D={x:L.x+(L.w-K)/2,y:L.y+(L.h-$)/2,w:K,h:$}}const I=D.y+(D.h-o.ascent-o.descent)/2+o.ascent;let O=h;if(m&&!T&&!r.turn&&A.length>1){const K=(D.w-ai(Rn(A,i.textTransform),a,h))/[...A].length;Math.abs(K)>.04&&Math.abs(K)<v*.12&&(O=`${(parseFloat(h)+K).toFixed(3)}px`)}if(D.x+D.w>M){const K=M-D.x;for(;A&&ai(`${A}\u2026`,a,h)>K;)A=A.slice(0,-1);A+="\u2026",T=void 0,D={...D,w:ai(A,a,h)}}const z={...this.common(D,r),kind:"text",text:Rn(A,i.textTransform),font:a,paint:u,over:c?.box??null,stroke:f,spacing:O,baseline:I,...T&&{places:T},lines:x1(r.deco??i,I,v),rtl:g};if(_?.lines.length&&z.lines.length&&Math.abs(_.baseline-I)<1&&D.x>_.x)for(const K of _.lines)K.w=D.x-_.x;_=z,r.layer.flow.push(z);const F=r.title||E;return F&&!r.turn&&!$e(u)&&r.alpha>.4&&this.cut(z,F,r),D.x+D.w<M};for(const A of s.matchAll(/\S+/gu)){l.setStart(e,A.index),l.setEnd(e,A.index+A[0].length);const P=l.getClientRects();if(!P.length)continue;if(y&&P[0].top>y.bottom-3){const I=_;if(!I)break;const O=this.boxOf(y).x+y.width-I.x;let{text:z}=I;for(;z&&ai(`${z}\u2026`,a,h)>O;)z=z.slice(0,-1);Object.assign(I,{text:`${z}\u2026`,w:ai(`${z}\u2026`,a,h),places:void 0});break}if(P.length===1){const[I]=P;if(I.width>0&&!x(A[0],I,w(A[0],A.index,I.width)))break;continue}let T="",L=null,D=A.index;for(const I of A[0]){l.setStart(e,D),l.setEnd(e,D+=I.length);const O=l.getClientRects()[0];if(!O)continue;L&&Math.abs(O.top-L.top)>2&&(x(T,L),T="",L=null),T+=I;const z=L??O;L=new DOMRect(Math.min(z.left,O.left),z.top,Math.max(z.right,O.right)-Math.min(z.left,O.left),z.height)}T&&L&&x(T,L)}}sections(e,t,i,r){const{settings:s}=this;let a=[];const o=N=>{const{y:q}=this.lies(N),X=ur.find(Y=>Y!==N&&Y.contains(N));return X?q-this.lies(X).y+this.lies(X.parentElement).y:q},l=N=>{if(!/\p{L}/u.test(N))return"";const q=N.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"").replace(/^[-–—•·*›»→|/\\]+\s+|\s+[-–—•·*›»→|/\\]+$/g,"").replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu,"$1").trim();if(q.length<=18)return q;const X=q.slice(0,18);return`${(X.lastIndexOf(" ")>7?X.slice(0,X.lastIndexOf(" ")):X).replace(/[\s.,;:…]+$/,"")}\u2026`};if(this.lane&&!s.sections){const N=X=>{const Y=[...X.children].find(U=>Pt(U).trim());return Y&&!Cn(Y)?N(Y):Pt(X)},q=X=>{const Y=X.querySelector("h1,h2,h3,h4"),U=[...X.children].find(J=>J.getBoundingClientRect().height<40&&Pt(J).trim());return l(X.getAttribute("aria-label")??(U&&Pt(U))??(Y&&si(Y))??N(X))};return this.lane.panels.map((X,Y)=>({name:q(X)||(Y?"":"Top"),y:o(X)-30,at:X})).filter(X=>X.name).map(({name:X,y:Y,at:U},J,W)=>{const R=this.lies(U),b={x:R.x-t/2,y:R.y+Math.min(R.h/2,150),h:this.solidOf.get(U)?.top??0,pale:Dt(this.background).reduce((G,B)=>G+B,0)>1.5},V=W[J+1]?.y??r;return{name:X,x:0,y:J?Y:i,w:t,h:V-(J?Y:i),targets:[b]}})}s.sections&&(a=s.sections.flatMap(({name:N,at:q})=>{const X=Le.doc.querySelector(q);return X||this.remarks.push(`section "${N}": nothing matches ${q}`),X?[{name:N,y:o(X),at:X}]:[]}));const h=N=>{const q=ge(N);return q.clip.startsWith("rect(")||/inset\((50|100)%/.test(q.clipPath)||N.getBoundingClientRect().height<N.offsetHeight*Gt(N)*.75?!1:N.getClientRects().length&&q.visibility==="visible"&&N.getBoundingClientRect().height>8&&N.getBoundingClientRect().width>4&&!N.closest("nav,footer,dialog,aside")},c=N=>{const q=N.closest('a,button,[role="button"]')??N.querySelector('a,button,[role="button"]');return!q||q.getBoundingClientRect().height>72||Pt(q).trim()!==Pt(N).trim()?!1:[q,...q.querySelectorAll("*")].some(X=>{const[Y,U]=[q.getBoundingClientRect(),X.getBoundingClientRect()];if(U.width<Y.width*.9||U.height<Y.height*.9)return!1;const J=ge(X);return!$e(J.backgroundColor)||J.backgroundImage!=="none"||J.boxShadow!=="none"||parseFloat(J.borderTopWidth)>0&&parseFloat(J.borderLeftWidth)>0})},u=N=>{const q=[...Le.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(q.some(N))return q;const X=[...Le.doc.querySelectorAll('a[href*="#"]')].filter(Y=>Y.getClientRects().length&&Y.getBoundingClientRect().height<72&&N(Y)&&Pt(Y).trim());for(const Y of X)for(let U=Y.parentElement;U&&U!==Le.doc.body;U=U.parentElement){const J=X.filter(W=>U.contains(W));if(!(new Set(J.map(N)).size<3)){if(J.reduce((W,R)=>W+Pt(R).trim().length,0)>Pt(U).trim().length*.7)return J;break}}return q},d=(N,q)=>{const[X,Y]=[N.getBoundingClientRect(),q.getBoundingClientRect()];return X.top>Y.top-8&&X.bottom<Y.bottom+8&&(X.right<=Y.left+4||X.left>=Y.right-4)},p=N=>{const q=parseFloat(ge(N).fontSize);return q<22&&N.getBoundingClientRect().height>q*2.2&&Pt(N).trim().length>60},f=N=>{const{span:q}=this;return q?N.filter(X=>{const{top:Y,bottom:U}=X.getBoundingClientRect();return U>q.from&&Y<q.to}):N};let v=f([...e.querySelectorAll("h1,h2")]).filter(N=>h(N)&&!c(N)&&!p(N));v=v.filter(N=>{const q=N.getBoundingClientRect();return!v.some(X=>{if(X===N||X.getBoundingClientRect().left>q.left-60||X.getBoundingClientRect().top>q.top+8)return!1;let Y=X;for(;Y.parentElement&&!Y.parentElement.contains(N);)Y=Y.parentElement;const U=Y.getBoundingClientRect();return Y!==X&&U.right<=q.left+4&&U.bottom>q.bottom+this.scroller.view*.6&&U.width>q.width*1.2})});const m=N=>{const q=N.closest("a");if(q&&!N.matches("h1")&&q.getBoundingClientRect().height>72&&(Pt(q).trim().length>Pt(N).trim().length+12||q.querySelector("img,video,canvas,svg")))return!0;for(let X=N.parentElement,Y=0;X&&X!==e&&Y<6;X=X.parentElement,Y++){const[U,J]=[X,X.getAttribute("class")];if(!(!X.matches("li,article")&&!N.closest("button,a"))&&[...X.parentElement?.children??[]].filter(W=>W.tagName===U.tagName&&W.getAttribute("class")===J&&W.querySelectorAll(N.tagName).length===1).length>2&&X.getBoundingClientRect().height<this.scroller.view*.7)return!0}return!1},g=N=>{if(m(N))return!0;for(let q=N.parentElement,X=0;q&&q!==e&&X<6;q=q.parentElement,X++){const Y=q.getAttribute("class"),U=[...q.parentElement?.children??[]].filter(b=>b.tagName===q.tagName&&b.getAttribute("class")===Y&&b.querySelector(N.tagName));if(U.length<2)continue;const J=q.getBoundingClientRect(),W=(b,V)=>b!==V&&Math.abs(b.getBoundingClientRect().top-V.getBoundingClientRect().top)<8&&b.getBoundingClientRect().width>0;if(N.closest("article,li,a,figure")&&U.some(b=>W(b,q))||U.length>2&&U.some(b=>U.some(V=>W(b,V)))&&U.every(b=>b.querySelectorAll(N.tagName).length===1)&&J.height<this.scroller.view&&(!$e(ge(q).backgroundColor)||ge(q).boxShadow!=="none"||q.querySelector("img,video,canvas")))return!0;const R=ge(q);return U.length>2&&[R.borderLeftWidth,R.borderTopWidth,R.borderBottomWidth].every(b=>parseFloat(b)>0)&&!$e(R.borderLeftColor)&&J.height<this.scroller.view*.6}return!1},M=N=>{if(N.matches("h1"))return!1;const q=[...N.parentElement?.children??[]].find(Y=>Y.matches("h1")&&Y.getClientRects().length),X=q?N.getBoundingClientRect().top-q.getBoundingClientRect().bottom:-1;return!!q&&X>-8&&X<60},S=v.filter(N=>!g(N)),y=N=>{const q=S.filter(Y=>Y.compareDocumentPosition(N)&4).pop();let X=N;for(;X&&!X.contains(q??null);)X=X.parentElement;return!q||!X||S.every(Y=>X.contains(Y))};S.length>1?v=v.filter(N=>S.includes(N)||y(N)):v.length>7&&v.filter(m).length>=v.length-1&&(v=v.filter(N=>!m(N))),v=v.filter(N=>!M(N));const w=f([...e.querySelectorAll("h3,h4,h5,h6")]).filter(N=>h(N)&&!c(N)),E=N=>{const q=N.length<3,X=W=>W.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim()||null,Y=W=>{let R=W.parentElement;for(;R?.parentElement&&R.childElementCount===1;)R=R.parentElement;return R},U=new Set(N.flatMap(({at:W})=>(W?.closest("section")?Y(W.closest("section")):null)??[]));let J=[...e.querySelectorAll("section,[id]")].flatMap(W=>{const R=W.getBoundingClientRect();if(R.height<100||R.width<200||v.some(fe=>W.contains(fe))||W.closest("nav,footer,aside,dialog,header")||!W.matches("section")&&R.height<240)return[];const b=[...W.querySelectorAll("*")].filter(fe=>[...fe.childNodes].some(ce=>ce.nodeType===3&&ce.data.trim())).map(fe=>({at:fe,box:fe.getBoundingClientRect()})).filter(({at:fe,box:ce})=>ce.height>6&&ce.width>6&&ce.left<this.scroller.width&&ge(fe).visibility==="visible"),V=Math.min(...b.map(fe=>fe.box.top)),G=b.filter(fe=>fe.box.top<V+40).sort((fe,ce)=>fe.box.left-ce.box.left)[0];if(!G||V>R.top+140)return[];const B=G.at.closest("a,button,li,label,[role=tab]");for(let fe=G.at;fe&&fe!==W&&fe.getBoundingClientRect().height<48;fe=fe.parentElement)X(fe)&&(G.at=fe);for(;G.at.parentElement!==W&&W.contains(G.at.parentElement)&&G.at.parentElement.getBoundingClientRect().height<48&&(X(G.at.parentElement)||Pt(G.at.parentElement).trim().length<=30);)G.at=G.at.parentElement;const te=X(G.at)??si(G.at),[Z,H]=[te.trim(),l(te)];if(!H||Z.length>30||G.box.height>48||G.box.left>Math.min(...b.map(fe=>fe.box.left))+60||B&&W.contains(B)&&!(B.matches("a")&&W.matches("section")))return[];const{fontWeight:ae,fontSize:pe}=ge(G.at);return[{name:H,y:o(W)-24,at:W,strong:parseInt(ae)>=600||parseFloat(pe)>=18}]});return J=J.filter((W,R)=>!J.some((b,V)=>V<R&&(Math.abs(b.y-W.y)<90||b.name===W.name&&b.at.contains(W.at)))&&!N.some(b=>Math.abs(b.y-W.y)<90)),new Set(J.map(W=>W.name)).size<J.length?[]:J.length>2&&(q||J.length>=N.length-1)?J:J.filter(W=>W.strong&&W.at.matches("section")&&U.has(Y(W.at)))},_=N=>{const q=new Map;for(const Y of f([...e.querySelectorAll("p,div,span,strong,b,dt,label")])){const U=Y.textContent.trim();if(U.length<3||U.length>30||/^[\d\W]/.test(U)||[...Y.children].some(Z=>!Z.matches("br,svg,b,strong,i,em,span")||Z.childElementCount>0)||Y.closest("nav,footer,header,aside,dialog,a,button,li,figure,pre,label[for],[aria-hidden=true]"))continue;const J=Y.getBoundingClientRect(),W=ge(Y);if(J.height<8||J.height>40||J.width<12||W.visibility!=="visible"||parseFloat(W.opacity)<.3||Y.childElementCount===1&&Y.firstElementChild.textContent.trim()===U)continue;let R;for(let Z=Y,H=0;Z&&Z!==e&&H<4;Z=Z.parentElement,H++){const ae=[...Z.parentElement?.children??[]],pe=ae.slice(ae.indexOf(Z)+1).filter(fe=>fe.getClientRects().length&&fe.getBoundingClientRect().height>1);if(R=pe.find(fe=>fe.getBoundingClientRect().top>J.bottom-6),R||pe.length&&Pt(pe[0]).trim().length>12||ae.indexOf(Z)>0)break}if(!R||R.textContent.trim()==="")continue;const b=R.getBoundingClientRect();if(b.height<48||b.top<J.bottom-6||b.top>J.bottom+80||b.left>J.left+60)continue;const V=[...R.querySelectorAll("*"),R].find(Z=>[...Z.childNodes].some(H=>H.nodeType===3&&H.data.trim())),G=V&&ge(V);if(!G||G.fontSize===W.fontSize&&G.fontWeight===W.fontWeight&&G.color===W.color&&G.textTransform===W.textTransform&&G.fontFamily===W.fontFamily)continue;const B=[W.fontSize,W.fontWeight,W.textTransform,W.color,W.fontFamily,U===U.toUpperCase()].join(),te=l(si(Y));te&&!/\b(19|20)\d\d\b/.test(U)&&q.set(B,[...q.get(B)??[],{name:te,y:o(Y)-24,at:Y,x:J.left}])}let X=[];for(const Y of q.values()){const U=Y.sort((W,R)=>W.y-R.y).filter((W,R)=>!R||W.y-Y[R-1].y>60);if(U.length<2||U.length>12||Y.length>U.length*1.3||new Set(U.map(W=>W.name)).size<U.length||Math.max(...U.map(W=>W.x))-Math.min(...U.map(W=>W.x))>40)continue;const J=U.slice(1).map((W,R)=>W.y-U[R].y).sort((W,R)=>W-R);J[Math.floor(J.length/2)]<110||U[U.length-1].y-U[0].y>(X.length?X[X.length-1].y-X[0].y:0)&&(X=U)}return X.filter(Y=>!N.some(U=>Math.abs(U.y-Y.y)<60)).map(({name:Y,y:U,at:J})=>({name:Y,y:U,at:J}))},x=new Map,A=N=>{const q=N.getBoundingClientRect();for(let X=N.parentElement,Y=0;X&&X!==e&&Y<5;X=X.parentElement,Y++){if(X.querySelectorAll("h1,h2").length>1)return null;const U=[...X.querySelectorAll("img,video,canvas")].map(J=>J.getBoundingClientRect()).find(J=>J.height>120&&J.width>160&&J.bottom<=q.top+8&&q.top-J.bottom<90&&J.left<q.right&&J.right>q.left);if(U&&X.getBoundingClientRect().height<this.scroller.view*1.6)return this.boxOf(U)}return null};if(!s.sections){const N=new Set,q=J=>J.pathname===Le.doc.location.pathname&&J.hash.length>1?Le.doc.getElementById(decodeURIComponent(J.hash.slice(1))):null;for(const J of u(q)){const W=q(J);if(!W||N.has(W)||!e.contains(W)||!W.getClientRects().length||W.getBoundingClientRect().height<4&&!W.textContent.trim()&&![...v,...e.querySelectorAll("h3,h4,section,article")].some(G=>G.getClientRects().length&&o(G)>o(W)-8&&o(G)<o(W)+240))continue;N.add(W);const R=W.contains(e)||W.getBoundingClientRect().height>this.scroller.height*.8,b=R&&e.querySelector("h1"),V=R?b&&Pt(b).trim().length<=18&&l(si(b))||"Top":l(si(J));V&&a.push({name:V,y:o(W),at:W})}if(a.length>=3){const J=new Set([...N].map(W=>(W.matches("h1,h2")?W:W.querySelector("h1,h2"))?.tagName));for(const W of v){const R=o(W)-24,b=l(si(W));b&&J.has(W.tagName)&&![...N].some(V=>V.contains(W)||W.contains(V)||d(W,V))&&!a.some(V=>Math.abs(V.y-R)<90)&&a.push({name:b,y:R,at:W})}}else{a=v.map((b,V)=>{const G=V||!b.matches("h1")?A(b):null;return G&&x.set(b,G),{name:l(si(b)),y:(G?.y??o(b))-24,at:b}}).filter(b=>b.name),a.length<3&&a.push(...E(a)),a.length<3&&a.push(..._(a));let J=[];const W=b=>b.length?b[b.length-1].y-b[0].y+1:0,R=[];for(const b of a.length>2?[]:["H3","H4","H5","H6"]){const V=w.filter(B=>B.tagName===b&&!(a.length?g(B):m(B))),G=[];for(const B of V.sort((te,Z)=>o(te)-o(Z))){const te=l(si(B));te&&(!G.length||o(B)-24-G[G.length-1].y>60)&&G.push({name:te,y:o(B)-24,at:B})}!G.length||V.length/G.length>2||new Set(G.map(B=>B.name)).size<G.length||(a.length+R.length<3&&R.push(...G.filter(B=>parseFloat(ge(B.at).fontSize)>=19&&!R.some(te=>Math.abs(te.y-B.y)<90))),W(G)>W(J)*1.3&&(J=G))}a.push(...(R.length?R:J).filter(b=>!a.some(V=>Math.abs(V.y-b.y)<90)))}const X=a.flatMap(({at:J})=>J?[J.matches("h1,h2,h3,h4,h5,h6")?J:J.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter(J=>J!==null&&!J.matches("h1"));if(X.length){const J=(B,te)=>{const[Z,H]=[B.getBoundingClientRect(),te.getBoundingClientRect()];return Math.abs(o(B)-o(te))<90&&(Z.right<=H.left+4||Z.left>=H.right-4)},W=B=>parseFloat(ge(B).fontSize)*Gt(B),R=X.map(W).sort((B,te)=>B-te)[Math.floor(X.length/2)],b=[...v,...w].filter(B=>!X.includes(B)&&!B.matches("h1")&&W(B)>=Math.max(20,R*.72)&&!B.closest("li,a,button,figure,table")&&!g(B)&&!v.some(te=>te.matches("h1")&&J(te,B))).sort((B,te)=>o(B)-o(te)),V=b.filter(B=>!b.some(te=>te!==B&&Math.abs(o(te)-o(B))<60)),G=[...a.map(B=>B.y+24),...V.map(o),r].sort((B,te)=>B-te);for(const B of V){const te=o(B),Z=l(si(B)),H=G.find(fe=>fe>te+1)??r;if(!Z||H-te<260||a.some(fe=>Math.abs(fe.y+24-te)<200))continue;const ae=X.filter(fe=>o(fe)<te).sort((fe,ce)=>o(ce)-o(fe))[0];let pe=ae??null;for(;pe?.parentElement&&!X.some(fe=>fe!==ae&&pe.parentElement.contains(fe));)pe=pe.parentElement;pe?.contains(B)&&W(B)<R*.95||a.push({name:Z,y:te-24,at:B})}}{const J=a.length<3,W=a.flatMap(({at:R})=>R?[R.closest("section")??R]:[]);for(const R of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const b=R.getBoundingClientRect(),V=R.getAttribute("aria-labelledby"),G=l(R.getAttribute("aria-label")??(V&&Le.doc.getElementById(V.split(" ")[0])?.textContent)??"");if(!G||b.height<60||b.width<200||ge(R).visibility!=="visible"||v.some(te=>R.contains(te))||!J&&(b.height<160||W.some(te=>te.contains(R)||R.contains(te))||R.closest("nav,footer,aside,dialog,[role=dialog]")||!W.some(te=>te.matches("section")&&(te.parentElement===R.parentElement||te.parentElement===R.parentElement?.parentElement)))||R.querySelector("section[aria-label],section[aria-labelledby]"))continue;const B=o(R)-24;a.some(te=>Math.abs(te.y-B)<90)||a.push({name:G,y:B,at:R})}}a.length>=3&&a.push(...E(a)),a.sort((J,W)=>J.y-W.y),a=a.filter((J,W)=>W===0||J.y-a[W-1].y>(a[W-1].at?.matches("h1")?90:60)),a=a.filter(J=>J.y>=i-40&&J.y<r),a=a.filter(J=>!(J.at&&!J.at.matches("h1")&&/^(last\s+)?(updated|modified|edited|published|posted)\b.*\d/i.test(si(J.at).trim())));const Y=J=>(a[J+1]?.y??r)-a[J].y,U=new Map;a.forEach((J,W)=>{const R=U.get(J.name);(R===void 0||a[R].y-i<this.scroller.view&&Y(W)>Y(R)*1.5)&&U.set(J.name,W)}),a=a.filter((J,W)=>U.get(J.name)===W);for(const{element:J}of this.holds){const W=a.filter(({at:R})=>R&&J.contains(R));W.length&&($l.has(J)||$l.set(J,W[0].name),W[0].name=$l.get(J),a=a.filter(R=>R===W[0]||!W.includes(R)))}if(this.staged?a=[{name:e.querySelector("h1")&&l(si(e.querySelector("h1")))||"Top",y:i}]:this.source.name&&!(this.source.first&&this.source.last)?a=[{name:this.source.name,y:i}]:(!a.length||a[0].y-i>500||a[0].y-i>100&&!a[0].at?.matches("h1")&&!a[0].at?.querySelector("h1"))&&a.unshift({name:this.source.name??"Top",y:i}),a.length>16){const J=(a.length-1)/15;a=Array.from({length:16},(W,R)=>a[Math.round(R*J)])}}const P=a[0]?.at;if(!s.sections&&P?.matches("h1")&&!a.some(N=>N.name==="Top")){const N=Le.doc.createRange();([...P.querySelectorAll("svg,img")].some(q=>{const X=q.getBoundingClientRect(),Y=Le.doc.createTreeWalker(P,4);for(;Y.nextNode();){const U=Y.currentNode;if(!/^\p{Ll}/u.test(U.data))continue;N.setStart(U,0),N.setEnd(U,1);const J=N.getBoundingClientRect();if(Math.abs(J.left-X.right)<4&&J.top<X.bottom&&J.bottom>X.top)return!0}return!1})||/^\p{Ll}\S*\s+\S+[\s…]/u.test(a[0].name))&&(a[0].name="Top")}a.sort((N,q)=>N.y-q.y);const T=N=>!this.outside.has(N)&&N.clips.every(q=>N.y+N.h/2>q.y&&N.y+N.h/2<q.y+q.h&&N.x+N.w>q.x&&N.x<q.x+q.w),L=[...this.raw,...this.cuts.map(N=>N.op)].filter(N=>N.kind==="text"&&N.alpha>.2&&T(N)),D=this.raw.filter(N=>N.kind==="text"&&N.alpha>.06&&N.alpha<=.2&&T(N)),I=new Map(this.cuts.map(N=>[N.op,N.lift])),O=(N,q)=>N.x+N.w>q.x-2&&N.x<q.x+q.w+2&&N.y+N.h/2>q.y&&N.y+N.h/2<q.y+q.h,z=N=>N.reduce((q,X)=>!q||X.y+X.h/2<q.y||X.x<q.x&&X.y<q.y+q.h/2?X:q,null),F=[...L.map(N=>({x:N.x,y:N.y,w:N.w,h:N.h,top:I.get(N)??0,solid:!1})),...this.raw.filter(N=>N.kind!=="text"&&N.kind!=="shadow"&&N.alpha>.2&&T(N)&&N.w>3&&N.h>3&&Math.max(N.w,N.h)<(N.kind==="image"?240:48)).map(N=>({x:N.x,y:N.y,w:N.w,h:N.h,top:0,solid:!1})),...this.cuts.filter(N=>N.op.kind==="image"&&!N.on&&!this.outside.has(N.op)&&(N.op.w>=48||N.op.h>=48)).map(({op:N,lift:q})=>({x:N.x,y:N.y,w:N.w,h:N.h,top:q,solid:!0})),...this.solids.filter(N=>!N.on&&!this.outside.has(N)).map(N=>({x:N.x,y:N.y,w:N.w,h:N.h,top:N.top,solid:!0})),...this.raw.filter(N=>N.kind==="fill"&&N.pane&&T(N)).map(N=>({x:N.x,y:N.y,w:N.w,h:N.h,top:0,solid:!0}))],K=new Map([...new Map(this.paged.map(N=>[Object.values(N.box).join(),N.box])).values()].map(N=>{const q=this.solids.find(Y=>!Y.on&&Y.x<N.x+8&&Y.y<N.y+8&&Y.x+Y.w>N.x+N.w-8&&Y.y+Y.h>N.y+N.h-8),X=q&&F.find(Y=>Y.solid&&Y.x===q.x&&Y.y===q.y&&Y.w===q.w)||{x:N.x,y:N.y,w:N.w,h:N.h,top:q?.top??0,solid:!0};return F.includes(X)||F.push(X),[X,N]})),$=(N,q)=>{const X=(W,R)=>Dt(W,R).reduce((b,V)=>b+V,0)>1.5;let Y=this.background,U=!1;for(const W of this.raw)W.kind!=="fill"&&W.kind!=="image"||W.alpha<.6||W.turn||W.w<60||W.h<30||W.x>N||W.x+W.w<N||W.y>q||W.y+W.h<q||W.clips.some(R=>N<R.x||N>R.x+R.w||q<R.y||q>R.y+R.h)||(W.kind==="image"?U=!0:W.paint.includes("gradient(")?[Y,U]=[Tn(ma.exec(W.paint)?.[0]??Y,Y),!1]:[Y,U]=[Tn(W.paint,Y),U&&Dt(W.paint,"#000").join()!==Dt(W.paint,"#fff").join()]);if(!U)return X(Y,"#fff");const J=L.reduce((W,R)=>Math.abs(R.y+R.h/2-q)<60&&R.x>N-20&&(!W||R.x<W.x)?R:W,null);return J?.kind==="text"&&!J.paint.includes("gradient(")?!X(J.paint,Y):X(Y,"#fff")},ee=N=>{const q=N.y+Math.min(N.h/2,150);let X=N;for(const Y of F)Y.x<X.x-1&&Y.y+2<q&&Y.y+Y.h-2>q&&(X=Y);return{x:X.x-(X.solid?0:10)-t/2,y:q,h:X.top/(X.solid?1:2),pale:$(X.x-14,q)}},le=N=>N.reduce((q,X)=>!q||X.x<q.x?X:q,null),ye=(N,q)=>N.x+N.w/2>q.x-4&&N.x+N.w/2<q.x+q.w+4&&N.y+N.h/2>q.y&&N.y+N.h/2<q.y+q.h,_e=(N,q=[])=>{const X=F.filter(W=>ye(W,N)&&!q.some(R=>ye(W,R))),Y=X.reduce((W,R)=>!W||R.y+R.h/2<W.y?R:W,null);if(!Y)return null;const U=le(X.filter(W=>W.y<Y.y+Y.h&&W.y+W.h>Y.y)),J=X.find(W=>K.has(W))??le(X.filter(W=>W.solid));return J&&K.has(J)?ee(J):ee(J&&J.x<U.x-6?J:U)},ze=new Map,De=N=>{let q=ze.get(N);return q||ze.set(N,q=this.lies(N)),q},Xe=new Map,oe=(N,q)=>{let X=Xe.get(N);return X===void 0&&Xe.set(N,X=F.some(Y=>ye(Y,q))),X},de=N=>!N.getClientRects().length&&ge(N).display==="contents",Se=N=>{const q=[...N.children];return q.filter(de).length>2?q.flatMap(X=>de(X)?[...X.children]:[X]):q},Pe=(N,q)=>{const[X,Y]=[N,q].map(W=>W.split(/\s+/).filter(Boolean)),[U,J]=X.length<Y.length?[X,Y]:[Y,X];return U.length>1&&U[0]===J[0]&&J.length-U.length<2&&U.every(W=>J.includes(W))},we=(N,q,X)=>{const Y=new Map,U=new Set,J=[],W=Se(N);for(const B of W){if(B.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span,dt+dd")||N.matches("pre,code")||!B.getClientRects().length)continue;const te=De(B);if(te.h<12||te.w<60||te.y<q||te.y+te.h>X+30)continue;const Z=`${B.tagName} ${N.matches("ul,ol,dl")?"":B.getAttribute("class")??""}`;if(!oe(B,te)){te.h>80&&B.textContent.trim()&&U.add(Z),J.push([Z,B,te]);continue}Y.set(Z,[...Y.get(Z)??[],te])}for(const[B,te,Z]of J){const H=Y.size?D.filter(ae=>ae.x>=Z.x-2&&ae.y>=Z.y-2&&ae.x+ae.w<=Z.x+Z.w+2&&ae.y+ae.h<=Z.y+Z.h+2):[];!H.length||![...Y].some(([ae,pe])=>Pe(B,ae)&&Math.abs(pe[0].x-Z.x)<6)||(F.push(...H.map(ae=>({x:ae.x,y:ae.y,w:ae.w,h:ae.h,top:0,solid:!1}))),Xe.set(te,!0),Y.set(B,[...Y.get(B)??[],Z]))}for(const[B,[te]]of[...Y].filter(([,Z])=>Z.length===1)){const Z=[...Y].find(([H,ae])=>H!==B&&ae.length>1&&Pe(B,H)&&Math.abs(ae[0].x-te.x)<6&&Math.abs(ae[0].w-te.w)<6);Z&&(Z[1].push(te),Y.delete(B))}const R=W.filter(B=>B.getClientRects().length),b=R[0]?.querySelector("h2,h3,h4,h5,h6")?.tagName;if(R.length>2&&Y.size>1&&b&&ge(N).display.includes("grid")&&R.filter(B=>B.tagName===R[0].tagName&&B.querySelectorAll(b).length===1).length>=Math.max(3,R.length-1)){const B=[...Y.values()].flat();Y.clear(),Y.set("",B)}const V=[...Y].filter(([,B])=>B.length===1);for(const[B,[te]]of V){const Z=V.find(([H,[ae]])=>H!==B&&Y.has(H)&&H.split(" ")[0]===B.split(" ")[0]&&Math.abs(ae.x-te.x)<6&&Math.abs(ae.w-te.w)<6&&Math.abs(ae.h-te.h)<te.h*.3);Z&&(Y.get(Z[0]).push(...Y.get(B)),Y.delete(B))}const G=[];for(const[B,te]of Y){const Z=[];for(const H of te.sort((ae,pe)=>ae.y-pe.y||ae.x-pe.x)){const ae=Z[Z.length-1];ae&&H.y<ae.y+ae.h-4?H.x<ae.x&&(Z[Z.length-1]=H):Z.push(H)}(Z.length>1||U.has(B)&&Z[0].h>80)&&Math.max(...Z.map(H=>H.x))-Math.min(...Z.map(H=>H.x))<40&&G.push(Z)}return G.length?G:W.flatMap(B=>{if(B.matches("nav,footer,dialog,aside,svg,pre")||!B.getClientRects().length&&!de(B))return[];if(de(B))return we(B,q,X);const te=De(B);return te.y+te.h<q||te.y>X?[]:we(B,q,X)})},Ne=N=>!v.some(q=>o(q)>o(N)-90&&o(q)<o(N)+200&&!d(q,N)),Je=(N,q,X)=>{const Y=De(N);let U=N;for(;U.parentElement&&U.parentElement!==e&&e.contains(U.parentElement)&&De(U.parentElement).x>Y.x-40;)U=U.parentElement;const J=De(U);if(U===N||J.x<t*.16||Math.min(X,J.y+J.h)-Y.y<(X-q)*.5)return null;const W=F.filter(Z=>Z.x+Z.w<J.x+4&&Z.y<X&&Z.y+Z.h>q),R=this.raw.some(Z=>Z.kind==="image"&&Z.alpha>.5&&Z.w>200&&Z.h>160&&Z.x+Z.w<J.x+40&&Z.y<X-60&&Z.y+Z.h>Y.y+60);if(!R&&!W.some(Z=>Z.w>60||Z.solid))return null;const b=Y.y+Y.h-2,V=Z=>Math.abs(Z[0].x-Y.x)<t*.2,G=[...new Set([...U.querySelectorAll("p")].map(Z=>Z.parentElement))].map(Z=>Se(Z).filter(H=>H.matches("p")).map(De).filter(H=>H.h>12&&H.h<90&&H.y>b&&H.y+H.h<X)).filter(Z=>R&&Z.length>2),B=[...we(U,b,X).filter(V),...G.filter(V)].sort((Z,H)=>H.length-Z.length)[0];if(!B){const Z=F.filter(ae=>ae.y>=b&&ae.y+ae.h<=X&&ye(ae,J)).sort((ae,pe)=>ae.y-pe.y||ae.x-pe.x)[0];if(!Z)return null;const H=Z.y+Math.min(Z.h/2,150);return{to:[{x:Z.x-(Z.solid?0:10)-t/2,y:H,h:Z.top/(Z.solid?1:2),pale:$(Z.x-14,H)}],x:J.x,points:!1}}const te=B.flatMap(Z=>{const H=F.filter(ce=>ye(ce,Z)),ae=le(H.filter(ce=>ce.solid&&ce.h>Z.h*.4))??le(H);if(!ae)return[];const pe=ae.y+Math.min(ae.h/2,150),fe=ce=>!W.some(Ue=>Ue.h<60&&Ue.y-5<ce&&Ue.y+Ue.h+5>ce);for(let ce=0;ce<Math.max(ae.h,Z.h);ce+=3)for(const Ue of[pe+ce,pe-ce]){const Ee=le(H.filter(Be=>Be.y<Ue&&Be.y+Be.h>Ue));if(Ue>Z.y&&Ue<Z.y+Z.h&&Ee&&fe(Ue))return[{x:Ee.x-(Ee.solid?0:10)-t/2,y:Ue,h:Ee.top/(Ee.solid?1:2),pale:$(Ee.x-14,Ue)}]}return[]});return te.length?{to:Sa(te),x:J.x,points:G.includes(B)}:null},Re=(N,q)=>{const X=this.solids.filter(b=>b.kind!=="image"&&b.element!==N&&b.element.contains(N)&&b.w<t*.6&&b.h>90&&b.y+b.h<=q+30).sort((b,V)=>b.w*b.h-V.w*V.h)[0];if(!X)return null;let Y=X.element;for(;Y&&Y!==e&&ge(Y).position!=="absolute";)Y=Y.parentElement;const U=F.filter(b=>b.x<X.x-8&&b.y+b.h>X.y&&b.y<X.y+X.h);if(!Y||Y===e||!U.length)return null;const J=X.y+Math.min(X.h/2,150),W=b=>Math.min(20,...U.map(V=>Math.max(V.y-b,b-V.y-V.h)));let R=J;for(let b=0;b<X.h/2-12;b+=3)for(const V of[J+b,J-b])V>X.y+12&&V<X.y+X.h-12&&W(V)>W(R)+2&&(R=V);return[{x:X.x-t/2,y:R,h:X.top,pale:$(X.x-14,R)}]},ke=[...new Set([...this.held,...Le.doc.querySelectorAll("nav,header,[role=navigation]")])].flatMap(N=>{if(!N.isConnected||N.ownerDocument!==Le.doc||!N.getClientRects().length||N.querySelector("h1"))return[];const q=De(N);return q.y<120&&q.h<160?[q]:[]}),ft=(N,q,X,Y,U)=>{const J=N&&!Y&&x.get(N);if(J){const G=J.y+Math.min(J.h/2,150);return[{x:Math.max(0,J.x)-4-t/2,y:G,h:0,pale:$(J.x-14,G)}]}const W=vt(N,q,X,Y,U),R=Y?null:N&&(N.matches("h1,h2,h3,h4,h5,h6")?N:N.querySelector("h1,h2,h3,h4,h5,h6")),b=R&&Re(R,X);if(b)return b;const V=R&&Je(R,q,X);return V&&(V.points||W.some(G=>G.x+t/2<V.x-20))?V.to:W},vt=(N,q,X,Y,U)=>{const J=N&&(N.matches("h1,h2,h3,h4,h5,h6")?N:N.querySelector("h1,h2,h3,h4,h5,h6")),W=v.filter(he=>o(he)>q-30&&o(he)<X).sort((he,k)=>o(he)-o(k)),R=J?[J]:N&&!N.contains(e)&&Ne(N)?[]:[W.find(he=>he.matches("h1")),...W].filter(he=>he!==void 0);let b=null,V=null;for(const he of R){const k=De(he);if(b=z(L.filter(re=>O(re,k))),b){V=he;break}}if(J&&J!==N&&V===J&&b&&!Y&&!si(J).toLowerCase().startsWith(U.toLowerCase().slice(0,12))){const he=b.y;this.raw.some(k=>k.kind==="image"&&k.h>100&&k.y>q-30&&k.y+k.h<he+10)&&(b=null)}if(Y&&b&&V?.matches("h1")&&(a.length>1||X-q<this.scroller.view*2))return[ee({...b,top:I.get(b)??0,solid:!1})];const G=b?b.y+b.h:q,B=we(e,G-2,X),te=Math.max(1,Math.max(...F.filter(he=>he.y>=G-2&&he.y+he.h<=X).map(he=>he.y+he.h),G)-G);for(const he of[...B]){const[k,re]=[he[0],he[he.length-1]];B.some(ue=>ue!==he&&ue.every(xe=>xe.w<t*.3&&xe.h<130)&&k.w>ue[0].w*1.5&&ue[0].x+Math.max(...ue.map(xe=>xe.w))<=k.x+8&&ue[0].y<re.y+re.h&&ue[ue.length-1].y+ue[ue.length-1].h>k.y)&&B.splice(B.indexOf(he),1)}for(const he of[...B]){const[k,re]=[he[0].y,he[he.length-1].y+he[he.length-1].h];B.some(ue=>ue!==he&&ue[0].x+ue[0].w<=he[0].x+8&&Math.abs(ue[0].w-he[0].w)<he[0].w*.15&&Math.min(re,ue[ue.length-1].y+ue[ue.length-1].h)-Math.max(k,ue[0].y)>(re-k)*.5)&&B.splice(B.indexOf(he),1)}const Z=he=>he[he.length-1].y+he[he.length-1].h-he[0].y,H=F.filter(he=>he.y>=G-2&&he.y+he.h<=X);let ae=Math.min(...H.map(he=>he.x));const pe=he=>he.x+t/2<ae+t*.2,fe=(he=[])=>B.filter(k=>Z(k)>te*.2).flatMap(k=>{const re=k.flatMap(ue=>_e(ue,he)??[]);return re.filter(pe).length>1?re.filter(ue=>pe(ue)||ue.x+t/2<ae+t*.35):re.filter(pe)});let ce=fe();if(ce.length<3){const he=[...e.querySelectorAll("nav,aside,[role=navigation]")].filter(re=>re.getClientRects().length&&/sticky|fixed|absolute/.test(ge(re).position)).map(De),k=H.filter(re=>!he.some(ue=>ye(re,ue)));if(k.length&&k.length<H.length){const re={left:ae,main:ce};ae=Math.min(...k.map(ue=>ue.x)),ce=fe(he),ce.length<3&&({left:ae,main:ce}=re)}}const Ue=J||!N||!Ne(N)?null:B.filter(he=>Z(he)>te*.2).map(he=>he.flatMap(k=>{const re=F.some(ue=>ue.solid&&ue.h>120&&ye(ue,k))?_e(k):null;return re&&re.x+t/2>k.x-20?[re]:[]})).find(he=>he.length>2&&he.length>ce.length);if(Ue)return Sa(Ue);if(!ce.length){const he=B.filter(k=>k.length>2&&Z(k)>te*.3&&(!b||Math.abs(k[0].x-b.x)<t*.06)).flat().flatMap(k=>{const re=_e(k);return re&&re.x+t/2>k.x-20?[re]:[]});if(he.length>2)return Sa(he)}if(!ce.length){const he=this.raw.find(k=>k.kind==="image"&&k.w>t*.4&&k.h>120&&k.x<t*.2&&!(k.live&&k.w>t*1.1)&&k.y>=G-2&&k.y+k.h<=X+30);if(he)return[{x:Math.max(0,he.x)-4-t/2,y:he.y+he.h/2,h:0,pale:$(he.x-14,he.y+he.h/2)}]}if(ce.length){const he=B.filter(k=>Z(k)>te*.2).flat();for(const k of this.raw){if(k.kind!=="image"||k.w<t*.35||k.w>t*.9||k.x<2||k.h<200||k.alpha<.5||k.x>ae+t*.2||k.y<G-2||k.y+k.h>X+30)continue;const re=F.some(xe=>xe.x<k.x-2&&xe.y<k.y+k.h&&xe.y+xe.h>k.y)||ce.some(xe=>xe.y>k.y-12&&xe.y<k.y+k.h+12),ue=k.y+Math.min(k.h/2,150);!re&&!he.some(xe=>ye(k,xe))&&ce.push({x:k.x-4-t/2,y:ue,h:0,pale:$(k.x-14,ue)})}}const Ee=ce.length?null:F.filter(he=>he.solid&&he.w>t*.15&&he.h>90&&he.y>=G-2&&he.y+he.h<=X+30).sort((he,k)=>he.y-k.y||he.x-k.x)[0],Be=ce.length?ce:[Ee?ee(Ee):_e({x:0,y:G-2,w:t,h:X-G},ke.filter(he=>he.y+he.h>G))??_e({x:0,y:G-2,w:t,h:X-G})].filter(he=>he!==null);if(Y&&b&&V?.matches("h1")&&Be.length>40)return[ee({...b,top:I.get(b)??0,solid:!1})];if(!Be.length){const he=this.raw.filter(k=>(k.kind==="image"||k.mover)&&k.alpha>.2&&k.y>=G-30&&k.y+k.h<=X+60&&k.x<t*.6&&k.w*k.h>6e3).sort((k,re)=>re.w*re.h-k.w*k.h)[0];if(he){const[k,re]=[Math.max(0,he.x,...he.clips.filter(ue=>!ue.turn).map(ue=>ue.x)),he.y+Math.min(he.h/2,150)];return[{x:k-4-t/2,y:re,h:0,pale:$(k-14,re)}]}if(b)return[ee({...b,top:I.get(b)??0,solid:!1})]}return Sa(Be)},ct=[...e.querySelectorAll("footer")].filter(N=>N.getClientRects().length&&!N.closest("article,li,blockquote")&&o(N)+N.getBoundingClientRect().height>r-300).map(o).sort((N,q)=>q-N)[0]??r;return a.map(({name:N,y:q,at:X},Y)=>{const U=Y===0?i:Math.max(i,q),J=a[Y+1]?.y??r,W=Y===a.length-1&&ct>U+120&&ct<J&&!(X&&X.closest("footer"))?ct-4:J;return{name:N,x:0,y:U,w:t,h:J-U,targets:ft(X,U,W,this.source.first&&Y===0,N)}})}notes(e,t){const{names:i}=this.settings,r=[],s=(l,h,c,u)=>{const d=(h??"").replace(/\s+/g," ").trim();if(!d||d.length>28||r.length>=40)return;const p=l.x+l.w/2<t/2-20?-1:1,f=p<0?l.x:l.x+l.w;(p<0?f>t*.2:f<t*.8)||r.some(v=>v.side===p&&Math.abs(v.y-l.y)<40)||r.push({text:d,x:f-t/2,y:l.y,h:u,side:p,link:c})};if(i){for(const l of e.querySelectorAll(i.at)){const h=this.solidOf.get(l),c=h&&this.solids.includes(h)?h:null,u=this.links.findIndex(d=>l.contains(d.element)||d.element.contains(l));s(c??this.boxOf(l.getBoundingClientRect()),(l.querySelector(i.name)??l).textContent,u,c?.top??0)}return r}let a=0;for(const l of this.solids){if(l.kind!=="image"||l.w<140||l.w>t*.62)continue;let h=l.element.parentElement;for(let d=0;d<5&&h&&!h.querySelector("h1,h2,h3,h4,h5,h6");d++)h=h.parentElement;const c=h?.querySelectorAll("h2,h3,h4,h5,h6");if(!h||c?.length!==1)continue;const u=c[0].textContent;this.solids.filter(d=>d!==l&&d.kind==="image"&&!d.on&&h.contains(d.element)&&d.w>l.w*.6).length>1||(a++,s(l,u,l.link>=0?l.link:this.links.findIndex(d=>h.contains(d.element)),l.top))}const o=r.filter(l=>r.every(h=>h===l||h.text!==l.text));return o.length<a*.4?[]:o}}function a1(n){const e=n.getBoundingClientRect();return[n.parentElement,...n.parentElement.children].some(t=>{if(t===n)return!1;const i=t.getBoundingClientRect();if(Math.abs(i.left-e.left)+Math.abs(i.top-e.top)+Math.abs(i.width-e.width)+Math.abs(i.height-e.height)>14)return!1;const{boxShadow:r,borderTopWidth:s,borderBottomWidth:a,borderTopColor:o}=ge(t);return r!=="none"||parseFloat(s)>0&&parseFloat(a)>0&&!$e(o)})}const Bd=({transform:n,scale:e,translate:t})=>[n,e,t].some(i=>i&&i!=="none"),zd=n=>!/gradient\(|url\(/.test(n)&&!$e(n)&&Dt(n,"#000").every((e,t)=>Math.abs(e-Dt(n,"#fff")[t])<.06),Tn=(n,e)=>`rgb(${Dt(n,e).map(t=>Math.round(t*255)).join(", ")})`;function o1(n,e){let t="";for(const[i,r]of[[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]])for(;n>=i;n-=i)t+=r;return e?t.toUpperCase():t}function Pt(n){const e=Le.doc.createTreeWalker(n,4),t=Le.doc.createRange();let i="",r=null;const s=l=>(l??"").replace(/\s+/g,""),a=[...n.querySelectorAll("[aria-hidden=true]")].filter(l=>!l.parentElement.closest("[aria-hidden=true]")).map(l=>s(l.textContent)).join(""),o=!!a&&a+a===s(n.textContent);for(;e.nextNode();){const l=e.currentNode;if(o&&l.parentElement.closest("[aria-hidden=true]"))continue;if(!l.data.trim()){i+=" ";continue}let h=!1;for(let d=l.parentElement;d&&d!==n&&!h;d=d.parentElement){const p=ge(d);h=d.matches("[role=tooltip]")||p.position==="absolute"&&(p.visibility==="hidden"||parseFloat(p.opacity)<.02)}if(h)continue;t.selectNodeContents(l);const c=t.getBoundingClientRect(),u=i.trim()&&l.parentElement.closest("a,button");u&&u!==n&&n.contains(u)&&l.parentElement.getBoundingClientRect().width<=1.5||(r&&(c.left-r.right>2||c.top>=r.bottom-2||c.left<r.right-4&&c.top>r.top+r.height*.4)&&(i+=" "),i+=l.data,r=c)}return i}function An(n){return n.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,r]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:r,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-r}},n)}function Yl(n,e,t){const i=e.filter(s=>{if(s.path)return!1;const[a,o,l,h]=[t.x-s.x,t.y-s.y,s.x+s.w-t.x-t.w,s.y+s.h-t.y-t.h];return[[a,o],[l,o],[l,h],[a,h]].some(([c,u],d)=>s.r[d]>4&&c<s.r[d]*.29&&u<s.r[d]*.29)});if(!i.length)return n;const r=i.map(({x:s,y:a,w:o,h:l,r:h})=>({x:s,y:a,w:o,h:l,r:h,turn:null,paint:"#fff",fit:{size:"auto",position:"0% 0%",repeat:"repeat"}}));return[...n??[],...r]}function l1(n){const e=n.matches("h1,h2,h3")&&n.getAttribute("aria-label")?.trim();if(!e||!n.textContent.trim())return"";const t=Le.doc.createTreeWalker(n,4);for(;t.nextNode();)if(t.currentNode.data.trim()&&!t.currentNode.parentElement.closest("[aria-hidden=true]"))return"";return e}const h1=n=>{const e=n.querySelector("[aria-label]")?.getAttribute("aria-label")?.trim()??"",[t,i]=[n.textContent,e].map(r=>r.replace(/\s+/g,""));return i.length>2&&t.length>=i.length*2&&t.length%i.length===0&&[...i].every(r=>t.includes(r))?e:""},si=n=>l1(n)||h1(n)||Rn(Pt(n),ge(n).textTransform==="capitalize"?"capitalize":"none");function c1(n){const[,,e=0,t=0]=n.replace(ma,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function Hd(n,e){const[t,i]=[Dt(n,e),Dt(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const u1=n=>n.position==="fixed"||n.position==="sticky"||/transform|opacity/.test(n.willChange)||n.perspective!=="none",d1=(n,e)=>({x:n.x-e,y:n.y-e,w:n.w+e*2,h:n.h+e*2}),ya=(n,e)=>[n[0]*e[0]+n[2]*e[1],n[1]*e[0]+n[3]*e[1],n[0]*e[2]+n[2]*e[3],n[1]*e[2]+n[3]*e[3]];function _a({x:n,y:e,w:t,h:i},[r,s,a,o]){const[l,h]=[Math.abs(r)*t+Math.abs(a)*i,Math.abs(s)*t+Math.abs(o)*i];return{x:n+(t-l)/2,y:e+(i-h)/2,w:l,h}}function p1(n,e){const t=/^(x|y|[-\d.]+ [-\d.]+ [-\d.]+) (-?[\d.]+)deg$/.exec(n.rotate),i=n.transform.startsWith("matrix3d");if(!e&&!i&&!t)return;let r=e??new DOMMatrix;if(t){const[s,a,o]=t[1]==="x"?[1,0,0]:t[1]==="y"?[0,1,0]:t[1].split(" ").map(Number);r=r.rotateAxisAngle(s,a,o,Number(t[2]))}return n.transform==="none"?r:r.multiply(new DOMMatrix(n.transform))}const f1=n=>(n.m11*n.m22-n.m12*n.m21)*(n.m11*(n.m22*n.m33-n.m23*n.m32)-n.m12*(n.m21*n.m33-n.m23*n.m31)+n.m13*(n.m21*n.m32-n.m22*n.m31))<0;function Vd(n){let e=[1,0,0,1];const t=/^(x|y) /.exec(n.rotate)?.[1];if(t)e=Math.cos(parseFloat(n.rotate.slice(2))*Math.PI/180)<0?t==="x"?[1,0,0,-1]:[-1,0,0,1]:e;else if(n.rotate&&n.rotate!=="none"){const r=parseFloat(n.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(r),Math.sin(r),-Math.sin(r),Math.cos(r)]}if(n.scale&&n.scale!=="none"){const[r,s=r]=n.scale.split(" ").map(Number);e=ya(e,[r,0,0,s])}const i=/matrix(3d)?\(([^)]+)\)/.exec(n.transform);if(i){const r=i[2].split(",").map(Number);e=ya(e,i[1]?[r[0],r[1],r[4],r[5]]:[r[0],r[1],r[2],r[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function m1(n,e){const t=$e(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:n.x+t,y:n.y+t,w:n.w-t*2,h:n.h-t*2}:n}function g1(n,e){const[t,i]=[n,e].map(l=>{const h=[];for(let c=l;c;c=c.parentElement)h.unshift(c);return h});let r=0;for(;t[r]&&t[r]===i[r];)r++;const s=l=>{let h=-.5;for(const c of l.slice(r)){const{position:u,zIndex:d}=ge(c);if(u!=="static"){if(d!=="auto")return parseInt(d,10);h=0}}return h},[a,o]=[s(t),s(i)];return a!==o?a<o:!!(n.compareDocumentPosition(e)&4)}function Gd(n,e,t,i=4){let r=null;for(const s of e)s.kind==="cell"||s.top<=(r?.top??0)||Math.min(s.x+s.w,n.x+n.w)-Math.max(s.x,n.x)<i||Math.min(s.y+s.h,n.y+n.h)-Math.max(s.y,n.y)<i||n.x>s.x-i&&n.y>s.y-i&&n.x+n.w<s.x+s.w+i&&n.y+n.h<s.y+s.h+i||t(s)&&(r=s);return r}function v1(n,e){const t=/^inset\(([^)]*)\)(?:\s+(?:border|padding|content|margin)-box)?$/.exec(n.trim());if(!t||t[1].includes("("))return null;const[i,r]=t[1].split(/\s*\bround\b\s*/),s=(M,S)=>(parseFloat(M)||0)*(M.endsWith("%")?S/100:1),a=M=>[M[0],M[1]??M[0],M[2]??M[0],M[3]??M[1]??M[0]],[o,l,h,c]=a(i.trim().split(/\s+/)),[u,d,p,f]=[s(o,e.h),s(l,e.w),s(h,e.h),s(c,e.w)],[v,m]=[Math.max(0,e.w-f-d),Math.max(0,e.h-u-p)],g=r?a(r.split("/")[0].trim().split(/\s+/)).map(M=>Math.min(s(M,e.w),v/2,m/2)):qt;return{x:e.x+f,y:e.y+u,w:v,h:m,r:g}}function wa(n,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const h=n[l],c=parseFloat(h)||0;return h.includes("%")?c/100*Math.min(e.w,e.h):c}),[i,r,s,a]=t,o=Math.min(1,e.w/(i+r||1),e.w/(s+a||1),e.h/(i+a||1),e.h/(r+s||1));return t.map(l=>l*o)}function Kl(n){for(let e=n;e;e=e.parentElement){const t=ge(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const Ma=n=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[n.fontStretch]??"",t=n.fontVariantCaps==="small-caps"?"small-caps ":"",i=/["']wght["']\s+([\d.]+)/.exec(n.fontVariationSettings)?.[1];return`${n.fontStyle} ${t}${i?Math.round(Math.min(1e3,Math.max(1,+i))):n.fontWeight} ${e} ${n.fontSize} ${n.fontFamily}`},Zl=n=>n.webkitTextFillColor||n.color,Rn=(n,e)=>e==="uppercase"?n.toUpperCase():e==="lowercase"?n.toLowerCase():e==="capitalize"?n.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,r)=>i+r.toUpperCase()):n;function x1(n,e,t){const i=n.textDecorationLine;if(i==="none"||!i)return[];const r=parseFloat(n.textDecorationThickness)||Math.max(1,t/16),s=parseFloat(n.textUnderlineOffset)||t*.12,a=[],o=n.textDecorationColor||n.color;return $e(o)?[]:(i.includes("underline")&&a.push({y:e+s,h:r,color:o}),i.includes("line-through")&&a.push({y:e-t*.28,h:r,color:o}),a)}const Jl=new WeakMap;let Le;function Zr(n){let e=Jl.get(n);if(!e){const t=n.createElement("canvas");t.width=t.height=1,e={doc:n,win:n.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Jl.set(n,e)}Le=e}const y1=n=>Jl.get(n)?.metrics.clear(),Wd="[role=menu],[role=listbox],[data-radix-popper-content-wrapper]",tt=(n,e)=>n.tagName===e,Cn=n=>n.tagName==="svg";function ba(n){let e=Le.metrics.get(n);if(!e){Le.g.font=n;const t=Le.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Le.metrics.set(n,e)}return e}function ai(n,e,t="0px"){const{g:i}=Le;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:r}=i.measureText(n);return"letterSpacing"in i&&(i.letterSpacing="0px"),r}const Xd=new Map;function Dt(n,e="#fff"){const t=`${n} ${e}`,i=Xd.get(t);if(i)return i;const{g:r}=Le;r.fillStyle=e,r.fillRect(0,0,1,1),r.fillStyle=n,r.fillRect(0,0,1,1);const{data:s}=r.getImageData(0,0,1,1),a=[s[0]/255,s[1]/255,s[2]/255];return Xd.set(t,a),a}const _1=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],w1={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function M1(n){const e=ge(n),t=o=>o.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=Ht(e.fontFamily).map(t),r=[...n.textContent??""].map(o=>o.codePointAt(0));if(!r.length)return[];const s=[],a=(o,l)=>{for(const h of o){if("cssRules"in h&&a(h.cssRules,l),h.constructor.name!=="CSSFontFaceRule"||s.length>3)continue;const c=h.style,u=g=>c.getPropertyValue(g);if(!i.includes(t(u("font-family")))||/italic|oblique/.test(u("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(u("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),p=Number(e.fontWeight);if(d.length>1?p<d[0]||p>d[1]:p!==d[0])continue;const f=u("unicode-range").split(",").flatMap(g=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(g)?.slice(1).map(M=>M&&parseInt(M,16))??[]);if(f.length&&!r.some(g=>f.some((M,S)=>S%2===0&&g>=M&&g<=(f[S+1]??M))))continue;const v=/url\((["']?)(.*?)\1\)/.exec(u("src"))?.[2],m=v&&(v.startsWith("data:")?v:Bl(new URL(v,l).href));m&&s.push(`@font-face{font-family:${u("font-family")};font-style:${u("font-style")||"normal"};font-weight:${u("font-weight")||"400"};src:url(${m})}`)}};for(const o of Le.doc.styleSheets)try{a(o.cssRules,o.href??Le.doc.baseURI)}catch{}return s}function b1(n){if(!Ql.has(n)){const e=Bl(n);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));Ql.set(n,new DOMParser().parseFromString(t,"image/svg+xml"))}return Ql.get(n)}const Ql=new Map;function qd(n,e){const t=n.cloneNode(!0),i=[n,...n.querySelectorAll("*")],r=[t,...t.querySelectorAll("*")];i.forEach((c,u)=>{const d=Le.win.getComputedStyle(c),p=c.closest("defs,symbol")&&c.parentElement?Le.win.getComputedStyle(c.parentElement):null,f=c.parentElement&&Le.win.getComputedStyle(c.parentElement),v=u>0&&d.display==="none",m=v?[]:_1;r[u].removeAttribute("class"),r[u].setAttribute("style",m.map(g=>[g,d.getPropertyValue(g)]).filter(([g,M])=>M&&!(p&&/^(fill|stroke)/.test(g)&&p.getPropertyValue(g)===M&&!c.hasAttribute(g))&&(w1[g]!==M||u>0&&/^(fill|stroke)/.test(g)&&f?.getPropertyValue(g)!==M)&&!(u===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(g))&&!(g.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(g)&&!/^t(ext|span)$/i.test(c.tagName))&&!(g.startsWith("stop")&&c.tagName!=="stop")).map(([g,M])=>`${g}:${M.replace(/url\("[^"#]*#/g,'url("#')}`).join(";")),v&&/^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(c.tagName)&&r[u].setAttribute("style","display:none")}),i.forEach((c,u)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(c.tagName))return;const d=c.parentElement,p=c.getAttribute("attributeName")??"",f=d?.[p]?.animVal,v=r[i.indexOf(d)];f&&typeof f.value=="number"&&v?.setAttribute(p,String(f.value)),r[u].remove()});const s=document.createElementNS("http://www.w3.org/2000/svg","defs"),a=new Set,o=c=>{for(const u of c.querySelectorAll("use")){const[d,p]=(u.getAttribute("href")??u.getAttribute("xlink:href")??"").split("#");if(!p)continue;const f=d?b1(new URL(d,Le.doc.baseURI).href):null;if(d&&u.setAttribute("href",`#${p}`),a.has(p)||t.querySelector(`[id="${CSS.escape(p)}"]`))continue;const v=(d&&new URL(d,Le.doc.baseURI).pathname!==Le.doc.location.pathname?f:Le.doc)?.getElementById(p);if(!v)continue;a.add(p);const m=v.cloneNode(!0);s.append(m),o(m)}};o(t);for(const c of t.querySelectorAll("image")){const u=c.getAttribute("href")??c.getAttribute("xlink:href")??"";if(!u||u.startsWith("data:"))continue;const d=Bl(new URL(u,Le.doc.baseURI).href);d&&c.setAttribute("href",d)}s.childNodes.length&&t.prepend(s);const l=[...n.querySelectorAll("text,tspan")].flatMap(c=>M1(c));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/Gt(n)} ${e.h/Gt(n)}`);const h=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*h)),t.setAttribute("height",String(e.h*h)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=ge(n).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function Sa(n){const e=(r,s)=>r.filter((a,o)=>o===0||a.y-r[o-1].y>s),t=e(n.sort((r,s)=>r.y-s.y),8),i=t.slice(1).map((r,s)=>r.y-t[s].y).sort((r,s)=>r-s);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}async function eh(n,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=n;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function S1(n){try{const e=await fetch(n,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await eh(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function E1(n){const e=Xa();if(!e)return null;try{const t=await fetch(n,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const r=i.tracks.selectedTrack?.frameCount??1,{image:s}=await i.decode({frameIndex:Math.floor((r-1)*.6)}),a=Object.assign(document.createElement("canvas"),{width:s.displayWidth,height:s.displayHeight});a.getContext("2d").drawImage(s,0,0),s.close(),i.close();const o=await new Promise(l=>a.toBlob(l));return o&&await eh(URL.createObjectURL(o),!1)}catch{return null}}const jd=new WeakMap,[T1,A1]=[6e6,3200];async function R1(n,e){const{naturalWidth:t,naturalHeight:i}=e;if(t*i<T1||!/^(https?|blob):/.test(n))return;const r=Math.min(1,A1/Math.max(t,i));try{const s=await fetch(n,{mode:"cors",credentials:"omit",cache:"force-cache"});s.ok&&jd.set(e,await createImageBitmap(await s.blob(),{resizeWidth:Math.round(t*r),resizeHeight:Math.round(i*r),resizeQuality:"high"}))}catch{}}const Jr=n=>jd.get(n)??n;class C1{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const r=vf(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const s=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&s.add(l.src);for(const h of(l.masks??[]).flatMap(c=>[c,...c.more??[]]))h.src&&!this.found.has(h.src)&&s.add(h.src)}if(!s.size)return void await r;let a=!0;const o=Promise.all([...s].map(l=>{let h=this.coming.get(l);return h||this.coming.set(l,h=this.fetch(l)),h.then(()=>{a||i(l)})}));await Promise.race([o,new Promise(l=>setTimeout(l,t))]),a=!1,await r}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await E1(e):null)??await eh(e,t)??(t?await S1(e):null);if(i&&await F1(e,i)&&ep.add(i),i&&await R1(i.src,i),this.found.set(e,i),i&&!t&&/^https?:/.test(e)&&this.weigh(e,i),this.found.get(e))return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const r=(this.tries.get(e)??0)+1;this.tries.set(e,r),r<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(r-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}weigh(e,t){const i=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0});try{return i.drawImage(t,0,0,1,1),i.getImageData(0,0,1,1),!1}catch{return this.found.set(e,null),this.blocked.add(e.slice(0,160)),!0}}weed(e){let t=!1;for(const i of e){for(const r of[i.kind==="image"?i.src:"",...(i.masks??[]).map(s=>s.src??"")]){const s=r&&this.found.get(r);s&&this.weigh(r,s)&&(t=!0)}i.kind==="image"&&i.live&&(Aa.delete(i.live),ln(i.live)||(t=!0))}return t}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmClear(e){return this.filmGround(e),this.cutOut.has(e)}cutOut=new WeakSet;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let r=null;try{i.drawImage(e,0,0,24,24);const[s,...a]=[[1,1],[22,1],[1,22],[22,22]].map(([o,l])=>[...i.getImageData(o,l,1,1).data]);[s,...a].filter(o=>o[3]<128).length>1?this.cutOut.add(e):a.every(o=>o.every((l,h)=>Math.abs(l-s[h])<8))&&(r=[s[0]/255,s[1]/255,s[2]/255])}catch{}return this.films.set(e,r),r}rounded(e){const t=this.corners.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return 0;const r=200,s=Object.assign(document.createElement("canvas"),{width:r,height:r}).getContext("2d",{willReadFrequently:!0});let a=0;try{s.drawImage(Jr(i),0,0,r,r);const o=(h,c)=>{let u=0;for(;u<r/2&&h[(c?r-1-u:u)*4+3]<128;)u++;return u},l=[0,r-1].map(h=>s.getImageData(0,h,r,1).data).flatMap(h=>[o(h,!1),o(h,!0)]);Math.min(...l)>0&&Math.max(...l)<r/2&&Math.max(...l)-Math.min(...l)<6&&(a=Math.max(...l)/r)}catch{}return this.corners.set(e,a),a}corners=new Map;fine(e){const t=this.thin.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return!1;const r=Math.min(1,240/Math.max(i.naturalWidth||240,i.naturalHeight||240)),[s,a]=[Math.max(8,Math.round((i.naturalWidth||240)*r)),Math.max(8,Math.round((i.naturalHeight||240)*r))],o=Object.assign(document.createElement("canvas"),{width:s,height:a}).getContext("2d",{willReadFrequently:!0});let l=!1;try{o.drawImage(Jr(i),0,0,s,a);const{data:h}=o.getImageData(0,0,s,a),c=(p,f)=>p>=0&&f>=0&&p<s&&f<a&&h[(f*s+p)*4+3]>60;let[u,d]=[0,0];for(let p=0;p<a;p++)for(let f=0;f<s;f++)c(f,p)&&(u++,c(f-3,p)&&c(f+3,p)&&c(f,p-3)&&c(f,p+3)&&d++);l=u>60&&d<u*.12}catch{}return this.thin.set(e,l),l}thin=new Map;guessed=new Map;mistaken(e){const t=this.guessed.get(e);return t===void 0||!this.found.get(e)?!1:(this.guessed.delete(e),this.seeThrough(e)!==t||this.grounds.has(e))}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i){const l=/\.svg([?#]|$)/.test(e);return this.guessed.set(e,l),l}const r=24,s=document.createElement("canvas");s.width=s.height=r;const a=s.getContext("2d",{willReadFrequently:!0});let o=!1;try{a.drawImage(Jr(i),0,0,r,r);const{data:l}=a.getImageData(0,0,r,r),h=(u,d)=>l[(d*r+u)*4+3]<128,c=[0,r-1].flatMap(u=>[0,r-1].map(d=>[...l.slice((u*r+d)*4,(u*r+d)*4+4)]));c.every(u=>u[3]>250&&u.every((d,p)=>Math.abs(d-c[0][p])<5))&&this.grounds.set(e,[c[0][0]/255,c[0][1]/255,c[0][2]/255]),o=[h(1,1),h(r-2,1),h(1,r-2),h(r-2,r-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const $d=/drop-shadow\((?:[^()]|\([^()]*\))*\)/g,Ea=n=>{const e=/blur\(([\d.]+)px\)/.exec(n.filter),t=e?Number(e[1])*3:0,i=n.turn?Math.max(n.w,n.h):0;return(n.filter.includes("drop-shadow")?[...n.filter.matchAll($d)].reduce((r,[s])=>Math.max(r,[...s.matchAll(/(-?[\d.]+)px/g)].reduce((a,[,o])=>a+Math.abs(Number(o))*1.5,0)),0):0)+t+i+(n.kind==="shadow"?n.blur*1.5+Math.abs(n.spread)+Math.max(Math.abs(n.dx),Math.abs(n.dy)):0)},sn=(n,e)=>{const t=Ea(n);return n.x-t>e.x+e.w||n.x+n.w+t<e.x||n.y-t>e.y+e.h||n.y+n.h+t<e.y?!1:!n.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||n.x-t>=i.x+i.w||n.x+n.w+t<=i.x||n.y-t>=i.y+i.h||n.y+n.h+t<=i.y))};function Qr(n,e,t,i,r,s){n.width=Math.round(e.w*t),n.height=Math.round(e.h*t);const a=n.getContext("2d",{alpha:!1});a.fillStyle=r,a.fillRect(0,0,n.width,n.height),a.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),a.translate(-e.x,-e.y),an(a),Ta(a,i.filter(o=>sn(o,e)),t,s)}function Ta(n,e,t,i){for(let r=0;r<e.length;r++){const{group:s}=e[r];if(!s){let o=1;for(;r+o<e.length&&L1(e[r],e[r+o]);)o++;const l=o>1||!("filter"in n)?0:P1(e,r);if(o>1)Yd(n,e.slice(r,r+o),t,i);else if(l>3){const h=Object.assign(document.createElement("canvas"),{width:n.canvas.width,height:n.canvas.height}).getContext("2d");an(h),h.setTransform(n.getTransform());for(const c of e.slice(r,r+l))on(h,{...c,filter:""},t,i);n.save(),n.setTransform(1,0,0,1,0,0),n.filter=e[r].filter,n.drawImage(h.canvas,0,0),n.restore(),o=l}else on(n,e[r],t,i);r+=o-1;continue}const a=Object.assign(document.createElement("canvas"),{width:n.canvas.width,height:n.canvas.height}).getContext("2d");for(an(a),a.setTransform(n.getTransform());e[r]?.group===s;r++)on(a,e[r],t,i);r--,n.save(),n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation=th(s.blend),n.drawImage(a.canvas,0,0),n.restore()}}const L1=(n,e)=>!!n.masks?.length&&n.masks.length===e.masks?.length&&!n.blend&&!e.blend&&!e.group&&n.masks.every((t,i)=>t===e.masks[i]),P1=(n,e)=>{const{filter:t}=n[e];if(!t||/blur|drop-shadow|opacity|url/.test(t))return 0;let i=0;for(;e+i<n.length&&n[e+i].filter===t&&!n[e+i].masks?.length&&!n[e+i].blend&&!n[e+i].group;)i++;return i},th=n=>n==="plus-lighter"?"lighter":n;function an(n){n.imageSmoothingQuality="high",n.textBaseline="alphabetic"}function Yd(n,e,t,i){const[r]=e,s=n.getTransform(),a=e.map(M=>({one:M,by:Ea(M)+1})),o=Math.min(...a.map(({one:M,by:S})=>M.x-S)),l=Math.min(...a.map(({one:M,by:S})=>M.y-S)),h=Math.max(...a.map(({one:M,by:S})=>M.x+M.w+S)),c=Math.max(...a.map(({one:M,by:S})=>M.y+M.h+S)),[u,d]=[Math.max(0,Math.floor(s.a*o+s.e)),Math.max(0,Math.floor(s.d*l+s.f))],p=Math.min(n.canvas.width,Math.ceil(s.a*h+s.e))-u,f=Math.min(n.canvas.height,Math.ceil(s.d*c+s.f))-d;if(p<=0||f<=0)return;const v=()=>{const M=Object.assign(document.createElement("canvas"),{width:p,height:f}).getContext("2d");return an(M),M.setTransform(s.a,0,0,s.d,s.e-u,s.f-d),M},m=v();for(const M of e)on(m,{...M,masks:void 0,blend:""},t,i);const g=M=>{const S=v();M.turn&&ih(S,M,M.turn),S.beginPath(),$t(S,M,M.r);const{hole:y}=M;if(y){const w={x:M.x+y.l,y:M.y+y.t,w:M.w-y.l-y.r,h:M.h-y.t-y.b};$t(S,w,M.r.map(E=>Math.max(0,E-y.t))),S.fill("evenodd")}else{S.clip();const w=M.src?i.get(M.src):null;if(M.src&&!w)return;try{nh(S,M,w?Qd(w,M):null,M.fit,t,(E,_)=>w?E.drawImage(Jr(w),_.x,_.y,_.w,_.h):Zd(E,M.paint,_,_))}catch{return null}}for(const w of M.more??[]){const E=g(w);if(!E)return E;S.save(),S.setTransform(1,0,0,1,0,0),S.drawImage(E.canvas,0,0),S.restore()}return S};for(const M of r.masks){const S=g(M);if(S===void 0)return;S&&(m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="destination-in",m.drawImage(S.canvas,0,0))}n.save(),n.setTransform(1,0,0,1,0,0),r.blend&&(n.globalCompositeOperation=th(r.blend)),n.drawImage(m.canvas,u,d),n.restore()}function D1(n,e,t,i){const r=n.getTransform(),s=Number(/blur\(([\d.]+)px\)/.exec(e.filter)?.[1]??0),a=s&&!e.filter.includes("drop-shadow")?1/Math.max(1,Math.min(8,s*t/6)):1,o=Ea(e)+2,l=[Math.max(-o*r.a,r.a*(e.x-o)+r.e),Math.max(-o*r.d,r.d*(e.y-o)+r.f)].map(Math.floor),h=[Math.min(n.canvas.width+o*r.a,r.a*(e.x+e.w+o)+r.e),Math.min(n.canvas.height+o*r.d,r.d*(e.y+e.h+o)+r.f)].map(Math.ceil),[c,u]=[h[0]-l[0],h[1]-l[1]];if(c<=0||u<=0)return;const d=()=>{const v=Object.assign(document.createElement("canvas"),{width:Math.ceil(c*a),height:Math.ceil(u*a)}).getContext("2d");return an(v),v},p=d();p.setTransform(r.a*a,0,0,r.d*a,(r.e-l[0])*a,(r.f-l[1])*a),e.turn&&ih(p,e,e.turn),Jd(p,e,t*a,i);const f=d();f.filter=e.filter.replace(/(-?[\d.]+)px/g,(v,m)=>`${Number(m)*t*a}px`),f.drawImage(p.canvas,0,0),n.setTransform(1,0,0,1,0,0),n.drawImage(f.canvas,l[0],l[1],f.canvas.width/a,f.canvas.height/a)}function on(n,e,t,i){if(e.masks?.length)return Yd(n,[e],t,i);n.save();try{for(const r of e.clips){const s=Ea(e);!r.path&&!r.turn&&r.r.every(a=>!a)&&e.x-s>=r.x-.5&&e.y-s>=r.y-.5&&e.x+e.w+s<=r.x+r.w+.5&&e.y+e.h+s<=r.y+r.h+.5||n.clip(I1(r))}n.globalAlpha=e.alpha,e.blend&&(n.globalCompositeOperation=th(e.blend)),e.filter&&"filter"in n?D1(n,e,t,i):(e.turn&&ih(n,e,e.turn),Jd(n,e,t,i))}catch{}n.restore()}function ih(n,e,[t,i,r,s]){const[a,o]=[e.x+e.w/2,e.y+e.h/2];n.transform(t,i,r,s,a-t*a-r*o,o-i*a-s*o)}function $t(n,{x:e,y:t,w:i,h:r},s){s.every(a=>a<=0)?n.rect(e,t,i,r):n.roundRect(e,t,Math.max(0,i),Math.max(0,r),s.map(a=>Math.max(0,a)))}function I1(n){const e=new Path2D;if(n.path?N1(e,n):$t(e,n,n.r),!n.turn)return e;const[t,i,r,s]=n.turn,[a,o]=[n.x+n.w/2,n.y+n.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,r,s,a-t*a-r*o,o-i*a-s*o])),l}const St=(n,e)=>{let t=0,i=!1;for(const[,r,s,a]of n.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=a==="%"?Number(s)/100*e:Number(s);t+=r.startsWith("-")?-o:o,i=!0}return i?t:e/2};function N1(n,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")Ht(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((r,s)=>{const[a,o]=Yt(r),l=[e.x+St(a,e.w),e.y+St(o,e.h)];s?n.lineTo(...l):n.moveTo(...l)}),n.closePath();else if(t==="circle"||t==="ellipse"){const[r,s="50% 50%"]=i.split(/\s*at\s*/),[a,o="50%"]=Yt(s),[l,h]=[e.x+St(a,e.w),e.y+St(o,e.h)],[c,u=c]=Yt(r),d=Math.min(l-e.x,e.x+e.w-l,h-e.y,e.y+e.h-h),p=(v,m)=>!v||/closest|farthest/.test(v)?d:St(v,m),f=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;n.ellipse(l,h,p(c,f||e.w),p(u,f||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[r,s]=i.split(/\s*round\s*/),[a,o=a,l=a,h=o]=Yt(r),c={x:e.x+St(h,e.w),y:e.y+St(a,e.h),w:0,h:0};c.w=e.x+e.w-St(o,e.w)-c.x,c.h=e.y+e.h-St(l,e.h)-c.y;const u=s?Math.min(St(Yt(s)[0],Math.min(e.w,e.h)),c.w/2,c.h/2):0;$t(n,c,[u,u,u,u])}else if(t==="shape"){let[r,s]=[e.x,e.y];Ht(i.replace(/^(nonzero|evenodd)\s*,?\s*/,"")).forEach((a,o)=>{const l=Yt(a),[h,c]=o?l:["move","to",l.shift()],u=c==="by",[d,p]=[M=>(u?r:e.x)+St(M,e.w),M=>(u?s:e.y)+St(M,e.h)],f=o?l.slice(2):l,[v,m=[]]=f.join(" ").split(/\s*\bwith\b\s*/).map(Yt),g=m.join(" ").split(/\s*\/\s*/).map(Yt).filter(M=>M.length>1).map(([M,S])=>[d(M),p(S)]);if(h==="close")return n.closePath();if(h==="hline")r=d(v[0]);else if(h==="vline")s=p(v[0]);else{const M=[d(v[0]),p(v[1]??"0")];h==="move"?n.moveTo(...M):h==="curve"&&g.length>1?n.bezierCurveTo(...g[0],...g[1],...M):(h==="curve"||h==="smooth")&&g.length?n.quadraticCurveTo(...g[0],...M):n.lineTo(...M),[r,s]=M;return}n.lineTo(r,s)}),n.closePath()}else t==="path"?n.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):n.rect(e.x,e.y,e.w,e.h)}function Yt(n){const e=[];let t=0,i="";for(const r of n.trim())r==="("&&t++,r===")"&&t--,/\s/.test(r)&&!t?(i&&e.push(i),i=""):i+=r;return i&&e.push(i),e}function U1(n,e,t){let[i,r]=[n.w,n.h];const s=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(s){const u=t.size==="cover"?Math.max(n.w/e.w,n.h/e.h):Math.min(n.w/e.w,n.h/e.h);[i,r]=[e.w*u,e.h*u]}}else{const[u,d="auto"]=Yt(t.size||"auto"),[p,f]=[u==="auto",d==="auto"];i=p?e?.w??n.w:St(u,n.w),r=f?e?.h??n.h:St(d,n.h),p&&!f&&s&&(i=r*s),f&&!p&&s&&(r=i/s)}const a=(u,d,p)=>{const f={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[u]??u;let v=0;for(const[,m,g,M]of f.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const S=M==="%"?Number(g)/100*(d-p):Number(g);v+=m.startsWith("-")?-S:S}return v},[o,l="center"]=Yt(t.position||"0% 0%"),[h,c=h]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:n.x+a(o,n.w,i),y:n.y+a(l,n.h,r),w:i,h:r,rx:h!=="no-repeat",ry:c!=="no-repeat"}}function nh(n,e,t,i,r,s){const a=U1(e,t,i);if(a.w<.5||a.h<.5)return;if(a.x<=e.x+.5&&a.y<=e.y+.5&&a.x+a.w>=e.x+e.w-.5&&a.y+a.h>=e.y+e.h-.5||!a.rx&&!a.ry)return s(n,a);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(a.w*r))),o.height=Math.max(1,Math.min(4096,Math.round(a.h*r)));const l=o.getContext("2d");an(l),l.scale(o.width/a.w,o.height/a.h),s(l,{x:0,y:0,w:a.w,h:a.h});const h=n.createPattern(o,a.rx&&a.ry?"repeat":a.rx?"repeat-x":"repeat-y");h.setTransform(new DOMMatrix([a.w/o.width,0,0,a.h/o.height,a.x,a.y])),n.fillStyle=h,n.fillRect(e.x,e.y,e.w,e.h)}function Kd(n,e,{x:t,y:i,w:r,h:s}){const[,a,o,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const h=Ht(l),c=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let u="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(h[0])||!c.test(h[0]))&&(u=h.shift()),u=u.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,p;if(o==="linear"){let S=Math.PI;const y=/(-?[\d.]+)(deg|turn|rad)/.exec(u);if(y)S=Number(y[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[y[2]];else if(u.startsWith("to ")){const[A,P,T,L]=["right","left","top","bottom"].map(z=>u.includes(z)),D=A||P,I=T||L,O=D&&I?Math.atan2(s,r):0;D&&I?S=T?A?O:-O:A?Math.PI-O:Math.PI+O:S=A?Math.PI/2:P?-Math.PI/2:T?0:Math.PI}const[w,E]=[Math.sin(S),-Math.cos(S)];p=Math.abs(r*w)+Math.abs(s*E)||1;const[_,x]=[t+r/2,i+s/2];d=A=>n.createLinearGradient(_-w*p/2,x-E*p/2,_+w*p*(A-.5),x+E*p*(A-.5))}else{const[S,y="50% 50%"]=u.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),w=P=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[P]??P,[E,_="50%"]=Yt(y).map(w),[x,A]=[t+St(E,r),i+St(_,s)];if(o==="conic"){const P=/from (-?[\d.]+)(deg|turn|rad)/.exec(u),T=P?Number(P[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[P[2]]:0;p=360,d=()=>n.createConicGradient(T-Math.PI/2,x,A)}else{const[P,T,L,D]=[x-t,t+r-x,A-i,i+s-A].map(Math.abs),I=/circle/.test(S)||/^[\d.]+px$/.test(S.trim())&&!/ellipse/.test(S);let[O,z]=[0,0];const F=S.includes("closest")?Math.min:Math.max;if(/side/.test(S))[O,z]=I?[F(P,T,L,D),F(P,T,L,D)]:[F(P,T),F(L,D)];else if(/\d/.test(S)){const[$,ee=$]=Yt(S.replace(/circle|ellipse/,""));[O,z]=[St($,r),St(ee,I?r:s)]}else{const[$,ee]=[F(P,T),F(L,D)];[O,z]=I?[Math.hypot($,ee),Math.hypot($,ee)]:[$*Math.SQRT2,ee*Math.SQRT2]}p=O||1;const K=z/(O||1);d=$=>Object.assign(n.createRadialGradient(x,A,0,x,A,Math.max(.01,p*$)),{squash:{cy:A,by:K}})}}const f=[];for(const S of h){const y=Yt(S),w=y.filter(_=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(_)).map(_=>{const x=/(-?[\d.]+)(turn|rad)/.exec(_);return x?Number(x[1])*(x[2]==="turn"?1:1/(Math.PI*2)):St(_.replace("deg","px"),p)/p}),E=y.find(_=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(_));if(E){w.length||f.push({color:E,at:null});for(const _ of w)f.push({color:E,at:_})}}if(!f.length)return"transparent";f[0].at??=0,f[f.length-1].at??=1;let v=-1/0;for(const S of f)S.at!==null&&(v=S.at=Math.max(S.at,v));for(let S=1;S<f.length;S++){if(f[S].at!==null)continue;let y=S;for(;f[y].at===null;)y++;const[w,E]=[f[S-1].at,f[y].at];for(let _=S;_<y;_++)f[_].at=w+(E-w)*(_-S+1)/(y-S+1)}let m=f;if(a){const S=m[m.length-1].at-m[0].at;if(S>5e-4){const y=m;m=[];for(let w=Math.floor(-y[0].at/S)-1;w*S<=1+S&&m.length<3e3;w++)for(const E of y)m.push({color:E.color,at:E.at+w*S});m=m.filter((w,E)=>(m[E+1]?.at??1)>=0&&(m[E-1]?.at??0)<=1)}}const g=o==="conic"?1:Math.max(1,m[m.length-1].at),M=d(g);return m.forEach((S,y)=>{let{color:w}=S;if($e(w)){const E=m[y-1]&&!$e(m[y-1].color)?m[y-1]:m.slice(y+1).find(_=>!$e(_.color));w=E?O1(E.color):"rgba(0,0,0,0)"}M.addColorStop(Math.min(1,Math.max(0,S.at/g)),w)}),M}const O1=n=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(n);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${n} r g b / 0)`};function Zd(n,e,t,i){const r=Kd(n,e,t),s=r.squash;if(n.fillStyle=r,!s||Math.abs(s.by-1)<.001)return n.fillRect(i.x,i.y,i.w,i.h);const{cy:a,by:o}=s;o<5e-4||(n.save(),n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip(),n.transform(1,0,0,o,0,a-o*a),n.fillRect(i.x,a+(i.y-a)/o,i.w,i.h/o),n.restore())}function k1(n,e){if(n.turn||n.kind!=="fill"&&n.kind!=="image"||n.w<24||n.h<24||n.r.some(s=>s>0))return n;const t=s=>Math.round(s*e)/e,[i,r]=[t(n.x),t(n.y)];return{...n,x:i,y:r,w:t(n.x+n.w)-i,h:t(n.y+n.h)-r}}function Jd(n,e,t,i){const r=k1(e,t),{x:s,y:a,w:o,h:l}=r;switch(r.kind){case"fill":return r.paint.includes("gradient(")?(n.beginPath(),$t(n,r,r.r),n.clip(),nh(n,r,null,r.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(h,c)=>Zd(h,r.paint,c,c))):(n.fillStyle=r.paint,n.beginPath(),$t(n,r,r.r),n.fill());case"shadow":{const{spread:h,inset:c}=r,u=r.blur*2+Math.abs(r.dx)+Math.abs(r.dy)+Math.abs(h)+40,d=Math.ceil(r.w+u*4);n.shadowColor=r.color,n.shadowBlur=r.blur*t;const p=n.getTransform();n.shadowOffsetX=p.a*(r.dx+d)+p.c*r.dy,n.shadowOffsetY=p.b*(r.dx+d)+p.d*r.dy,n.fillStyle="#000";const f=new Path2D,v=x=>r.blur?x:Math.round(x*t)/t,[m,g]=[v(r.x),v(r.y)],[M,S]=[v(r.x+r.w)-m,v(r.y+r.h)-g];$t(f,{x:m,y:g,w:M,h:S},r.r);const y=new Path2D,w=c?-h:h,E={x:m-w-d,y:g-w,w:M+w*2,h:S+w*2};if(E.w<=0||E.h<=0)return;const _=r.r.map(x=>x>0?Math.max(0,x+w):0);return c?(n.clip(f),y.rect(E.x-u,E.y-u,E.w+u*2,E.h+u*2),$t(y,E,_),n.fill(y,"evenodd")):(f.rect(m-u,g-u,M+u*2,S+u*2),n.clip(f,"evenodd"),$t(y,E,_),n.fill(y))}case"ring":{const h=new Path2D;$t(h,r,r.r);const c=r.width;return o>c*2&&l>c*2&&$t(h,{x:s+c,y:a+c,w:o-c*2,h:l-c*2},r.r.map(u=>Math.max(0,u-c))),n.fillStyle=r.color,n.fill(h,"evenodd")}case"sides":{const[h,c,u,d]=r.sides.map(m=>m.width),[p,f]=[s+o,a+l],v=[[[s,a],[p,a],[p-c,a+h],[s+d,a+h]],[[p,a],[p,f],[p-c,f-u],[p-c,a+h]],[[p,f],[s,f],[s+d,f-u],[p-c,f-u]],[[s,f],[s,a],[s+d,a+h],[s+d,f-u]]];r.sides.forEach((m,g)=>{if(m.width){if(m.style==="dashed"||m.style==="dotted"){const M=m.width/2,S=[[s,a+M,p,a+M],[p-M,a,p-M,f],[s,f-M,p,f-M],[s+M,a,s+M,f]][g];return n.strokeStyle=m.color,n.lineWidth=m.width,n.lineCap=m.style==="dotted"&&m.width>1.5?"round":"butt",n.setLineDash(m.style==="dotted"?m.width>1.5?[.01,m.width*2]:[m.width,m.width]:[Math.max(3,m.width*2),Math.max(3,m.width*2)]),n.beginPath(),n.moveTo(S[0],S[1]),n.lineTo(S[2],S[3]),n.stroke()}if(n.fillStyle=m.color,n.beginPath(),r.round){const[M,S,y,w]=r.round.by,E=Math.min(o,l)/2,_=(K,$)=>K||$?[E*K/Math.max(K,$),E*$/Math.max(K,$)]:[E,E],[x,A,P,T]=[_(w,M),_(S,M),_(S,y),_(w,y)],L=[[s,a,s+x[0],a+x[1]],[p,a,p-A[0],a+A[1]],[p,f,p-P[0],f-P[1]],[s,f,s+T[0],f-T[1]]],[D,I]=[L[g],L[(g+1)%4]],O=new Path2D;$t(O,r,r.round.r);const z=r.round.r.map((K,$)=>({x:Math.max(0,K-[w,S,S,w][$]),y:Math.max(0,K-[M,M,y,y][$])}));o>w+S&&l>M+y&&O.roundRect(s+w,a+M,o-w-S,l-M-y,z);const F=new Path2D;return F.moveTo(D[0],D[1]),F.lineTo(I[0],I[1]),F.lineTo(I[2],I[3]),F.lineTo(D[2],D[3]),F.closePath(),n.save(),n.clip(F),n.fill(O,"evenodd"),n.restore()}v[g].forEach(([M,S],y)=>y?n.lineTo(M,S):n.moveTo(M,S)),n.fill()}});return}case"image":{const h=r.live?cf(r.live):i.get(r.src);if(!h||r.live&&!ln(r.live))return;n.beginPath(),$t(n,r,r.r),n.clip();const c=r.live?{w:r.live.videoWidth||r.live.width,h:r.live.videoHeight||r.live.height}:Qd(h,r);return nh(n,r,c,r.fit,t,(u,d)=>u.drawImage(r.live?h:Jr(h),d.x,d.y,d.w,d.h))}case"text":{if(n.font=r.font,"letterSpacing"in n&&(n.letterSpacing=r.spacing),n.direction=r.rtl?"rtl":"ltr",n.textAlign="left",n.fillStyle=r.over?Kd(n,r.paint,r.over):r.paint,r.stroke&&(n.strokeStyle=r.stroke.color,n.lineWidth=r.stroke.width,n.lineJoin="miter",n.miterLimit=4,n.strokeText(r.text,s,r.baseline)),r.places)[...r.text].forEach((h,c)=>n.fillText(h,s+r.places[c],r.baseline));else if("letterSpacing"in n||r.spacing==="0px")n.fillText(r.text,s,r.baseline);else{let h=s;for(const c of r.text)n.fillText(c,h,r.baseline),h+=n.measureText(c).width+parseFloat(r.spacing)}for(const h of r.lines)n.fillStyle=h.color,n.fillRect(s,h.y,h.w??o,h.h)}}}const Qd=(n,e)=>{const{naturalWidth:t,naturalHeight:i}=n;if(!t)return{w:e.w,h:e.h};const r=ep.has(n)?Math.min(e.w/t,e.h/i):1;return{w:t*r,h:i*r}},ep=new WeakSet;async function F1(n,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(n))return!1;const[t,...i]=n.startsWith("data:")?n.split(","):[];let r=null;try{r=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(n).then(a=>a.ok?a.text():null)}catch{r=t?i.join(","):null}const s=r&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(r)?.[0];return!!s&&/\sviewBox\s*=/.test(s)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(s)}const tp=n=>Aa.get(n)===!1||B1(n);function B1(n){const{currentSrc:e,crossOrigin:t}=n;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const Aa=new WeakMap,ip=new WeakMap;function z1(n){try{return n.captureStream(0).getTracks().forEach(e=>e.stop()),!1}catch(e){return e.name==="SecurityError"}}function ln(n){const e=n.currentSrc??"";let t=ip.get(n)===e?Aa.get(n):void 0;if(t===void 0){const i=document.createElement("canvas");i.width=i.height=1;const r=i.getContext("2d",{willReadFrequently:!0});try{r.drawImage(n,0,0,1,1);const[,,,s]=r.getImageData(0,0,1,1).data;if("readyState"in n&&!s)return!1;t=!0}catch{t=!1}Aa.set(n,t),ip.set(n,e)}return t}function np(n,{items:e,w:t,h:i},r,s){n.width=Math.ceil(t*r),n.height=Math.ceil(i*r);const a=n.getContext("2d");an(a);for(const{cut:o,x:l,y:h,pad:c}of e){const{op:u}=o,d=o.box??u;a.setTransform(n.width/t,0,0,n.height/i,0,0),a.beginPath(),a.save(),a.rect(l,h,d.w+c*2,d.h+c*2),a.clip(),a.translate(l+c-d.x,h+c-d.y),on(a,{...u,filter:u.filter.replace($d,"").trim(),clips:u.clips.filter(p=>!!p.path)},r,s),a.restore()}}const H1=9,Gi=new Map,rh=new WeakMap;let sh=()=>{};const V1=n=>{sh=n},rp=n=>rh.get(n)??n;function G1(n){const e=Gi.get(n);if(e&&!e.refused&&e.own.src===n.currentSrc)return e.ready?e.own:n;if(e?.refused||n.readyState<2||!/^https?:/.test(n.currentSrc)||ln(n)||!tp(n))return n;if(e?.own.remove(),!e&&Gi.size>=H1){const r=[...Gi].find(([s])=>!s.isConnected);if(!r)return n;sp(r[0])}const t=document.createElement("video"),i={own:t,ready:!1,refused:!1,asked:performance.now()};return Object.assign(t,{crossOrigin:"anonymous",muted:!0,playsInline:!0,loop:n.loop,preload:"auto"}),t.addEventListener("loadeddata",()=>{t.currentTime=n.currentTime,n.paused||t.play().catch(()=>{})}),t.addEventListener("seeked",()=>{i.ready||(i.ready=!0,sh())}),t.addEventListener("error",()=>i.refused=!0),t.src=n.currentSrc,Gi.set(n,i),rh.set(t,n),n}function W1(n){const e=rh.get(n);if(!e)return;const t=Gi.get(e);t&&(t.asked=performance.now()),e.paused!==n.paused&&(e.paused?n.pause():n.play().catch(()=>{}));const i=Math.abs(n.currentTime-e.currentTime);i>.4&&i<(e.duration||0)-.4&&!n.seeking&&(n.currentTime=e.currentTime);for(const[,r]of Gi)r.ready&&!r.own.paused&&performance.now()-r.asked>3e3&&r.own.pause()}function sp(n){const e=Gi.get(n)?.own;Gi.delete(n),e&&(e.pause(),e.removeAttribute("src"),e.load())}function X1(){sh=()=>{};for(const n of[...Gi.keys()])sp(n)}const es=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),oi=(n,e,t)=>{const i=es((n-e)/(t-e));return i*i*(3-2*i)},q1=([n,e,t])=>n+e+t>1.5,ap=(n,e)=>{const t=n.x+(e.x-n.x)*.5;return{a:{x:t,y:n.y},b:{x:t,y:e.y}}},j1=(n,e,t)=>{const{a:i,b:r}=ap(n,e),s=(a,o,l,h)=>(1-t)**3*a+3*(1-t)**2*t*o+3*(1-t)*t*t*l+t**3*h;return{x:s(n.x,i.x,r.x,e.x),y:s(n.y,i.y,r.y,e.y)}};class $1{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];hush=0;leave(){this.hush=performance.now()+700,this.picked=-1}ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:r,open:s}=e,a=Math.min(2,window.devicePixelRatio||1),[o,l]=[Math.round(r.width*a),Math.round(r.height*a)];(t.width!==o||t.height!==l)&&(t.width=o,t.height=l),i.setTransform(a,0,0,a,0,0),i.clearRect(0,0,r.width,r.height);const h=oi(s,.55,1);h<=0||(this.measures(e,h),this.passed=[],this.wires(e,h),this.areas=[],r.width>=1024&&this.notes(e,h),this.parts.progress&&this.progress(e,h),this.parts.rulers&&this.rulers(e,h))}fade(e,t){return oi(e,-10,t*.08)*(1-oi(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:r,track:s},a){const{g:o}=this,l=e.width/2+e.gutter,h=t.project(l+25,s.y-i);this.head=h.y;const c=!this.areas.some(f=>f.note.side>0&&h.y>f.y-14&&h.y<f.y+f.h+14),u=h.x<r.width-44;this.readout+=((c&&u?1:0)-this.readout)*.16,this.inset+=((u?0:1)-this.inset)*.16,o.font=`500 ${es(12.5*h.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const d=.95*a*oi(h.y,-10,24)*(1-oi(h.y,r.height*.95,r.height)),p=`${Math.round(s.done*100)}%`;for(const[f,v,m]of[[this.readout,"left",h.x],[this.inset,"right",t.project(l-22,s.y-i).x]]){if(f<.01)continue;o.textAlign=v;const g=v==="right"&&q1(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${g},${d*f})`,o.fillText(p,m,h.y)}}rulers({scan:e,path:t,scroll:i,view:r},s){const{g:a}=this,o=e.width/2+e.gutter;a.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let h=l;h<=Math.min(e.height,i+t.bottom);h+=500)for(const c of[-1,1]){const u=t.project(c*(o+25),h-i);if(this.areas.some(v=>v.note.side===c&&u.y>v.y-12&&u.y<v.y+v.h+12)||c>0&&Math.abs(u.y-this.head)<20)continue;a.font=`${es(11.5*u.scale,8,15)}px ${this.mono}`;const d=a.measureText(String(h)).width+4;if(c<0?u.x<d:u.x>r.width-d)continue;const p=this.dots,f=c<0?this.free(`${h}`,u.x-d,u.y-7,d,14)*(p.length&&u.x-d<p[0].x+12&&u.y>p[0].y-16&&u.y<p[p.length-1].y+16?0:1):1;a.textAlign=c<0?"right":"left",a.fillStyle=`rgba(255,255,255,${.5*f*s*this.fade(u.y,r.height)})`,a.fillText(String(h),u.x,u.y)}}measures({labels:e,path:t,scroll:i,view:r,things:s},a){const{g:o}=this;o.textBaseline="middle";for(const l of e){const h=s.shown[l.thing]??1,c=l.y-i;if(c<t.top-100||c>t.bottom+100)continue;const u=t.project(l.x,c,l.h),d=this.fade(u.y,r.height)*(1-oi(c,t.bottom*.45,t.bottom*.8));d<=.01||u.x<56||u.x>r.width-56||(o.font=`${es(12*u.scale,8.5,14)}px ${this.mono}`,o.textAlign=l.align<0?"right":l.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*a*d*h*h})`,o.fillText(l.text,u.x,u.y))}}wires({scan:e,path:t,scroll:i,ahead:r,view:s,track:a,things:o,acting:l},h){const{g:c,dots:u}=this,d=e.sections[0]?.y??0,p=d+(i-r+t.current-d)*oi(a.done,0,.07),f=p+Math.max(0,e.height-p)*oi(a.done,.8,1);let v=0;if(e.sections.forEach((E,_)=>{E.y<=f&&(v=_)}),e.sections[this.picked]&&(v=this.picked),v!==this.active&&(this.active=v,this.onActive(v)),o.wire=[],!u.length)return;l&&this.hush&&(this.hush=Math.max(this.hush,performance.now()+60));const m=this.hush>performance.now();m||(this.hush=0),e.sections.forEach((E,_)=>{this.strength[_]=(this.strength[_]??0)+((_===v&&!m?1:0)-(this.strength[_]??0))*(m?.3:.12)});const g=-(e.width/2+e.gutter),M=performance.now(),S=1-Math.exp(-Math.min(50,M-this.last)/110);this.last=M;const y=e.sections.map(E=>({targets:this.settled(E,M,S)})).flatMap(({targets:E},_)=>E.map(x=>({target:x,i:_}))).flatMap(({target:E,i:_})=>{const x=u[_],A=this.strength[_];if(!x||A<.01)return[];const P=E.y-i;if(P<t.top||P>t.bottom)return[];const T=t.project(E.x,P,E.h),L=E.x-g>170?t.project(g,P,E.h):T,D=A*h*oi(T.y,-10,50)*(1-oi(T.y,s.height*.8,s.height*.95))*oi(L.x-x.x,16,60);return D<=.01?[]:[{dot:x,rim:L,p:T,alpha:D,lit:A,pale:E.pale}]});for(const{dot:E,rim:_,alpha:x,lit:A}of y){if(x<.05)continue;const P=Array.from({length:33},(T,L)=>j1(E,_,L/32));this.passed.push(...P),A>.4&&o.wire.push(...P)}const w=[{ink:"255,255,255"}];if(y.some(E=>E.pale)){const E=new Path2D,[_,x]=[t.top,t.bottom];for(let P=0;P<=40;P++){const T=t.project(g,_+(x-_)*P/40);E.lineTo(T.x,T.y)}E.lineTo(s.width,s.height*2),E.lineTo(s.width,-s.height);const A=new Path2D(E);A.rect(-s.width,-s.height*4,s.width*4,s.height*12),w[0].area=A,w.push({ink:"20,20,24",area:E,pale:!0},{ink:"255,255,255",area:E,pale:!1})}for(const{ink:E,area:_,pale:x}of w){c.save(),_&&c.clip(_,"evenodd"),c.lineWidth=1;for(const{dot:A,rim:P,p:T,alpha:L,lit:D,pale:I}of y){if(x!==void 0&&x!==I)continue;const{a:O,b:z}=ap(A,P);c.strokeStyle=`rgba(${E},${.55*L})`;const F=Math.hypot(T.x-A.x,T.y-A.y)*1.3;c.setLineDash(D>.985?[]:[F*D,F*2]),c.beginPath(),c.moveTo(A.x,A.y),c.bezierCurveTo(O.x,O.y,z.x,z.y,P.x,P.y),c.lineTo(T.x,T.y),c.stroke(),c.setLineDash([]),c.fillStyle=`rgba(${E},${L})`,c.beginPath(),c.arc(T.x,T.y,2.2*D,0,6.2832),c.fill()}c.restore()}}settled({name:e,targets:t},i,r){const s=this.ends.get(e);if(!t.length&&s&&i-s.since<900)return s.at;const a=s?.at.length===t.length,o=t.map((l,h)=>{const c=a?s.at[h]:void 0;if(!c||Math.abs(c.y-l.y)>700)return{...l};const u=(d,p)=>Math.abs(p-d)<.3?p:d+(p-d)*r;return{x:u(c.x,l.x),y:u(c.y,l.y),h:u(c.h,l.h),pale:l.pale}});return this.ends.set(e,{at:o,since:i}),o}free(e,t,i,r,s){const a=this.passed.some(h=>h.x>t-8&&h.x<t+r+8&&h.y>i-6&&h.y<i+s+6),o=this.room.get(e)??(a?0:1),l=o+((a?0:1)-o)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:r,hit:s},a){const{g:o}=this,l=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const h of e.notes){const c=h.y-i;if(c<t.top||c>t.bottom)continue;const u=t.project(h.x,c,h.h),{side:d}=h,p=es(17*u.scale,11,21),f=20*u.scale,v=u.y-f,m=t.project(d*l,c).x+d*22*u.scale;o.font=`500 ${p}px ${this.sans}`;const g=o.measureText(h.text).width,M=d<0?m-g-200:r.width-24-m-g,S=a*this.fade(u.y,r.height)*oi(M,-6,14)*(d<0?this.free(`${h.text} ${h.y}`,m-g,v-p*1.7,g,p*1.7+4):1);if(S<=.01)continue;const y=s.link===h.link?1:0,w=o.createLinearGradient(m,0,m+d*(g+40),0);w.addColorStop(0,`rgba(3,3,4,${.92*S})`),w.addColorStop(.75,`rgba(3,3,4,${.92*S})`),w.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=w,o.fillRect(d<0?m-g-40:m,v-p*1.7,g+40,p*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*y)*S})`,o.lineWidth=1,o.beginPath(),o.moveTo(u.x,u.y),o.lineTo(u.x+d*f,v),o.lineTo(m+d*(g+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${S})`,o.beginPath(),o.arc(u.x,u.y,2,0,6.2832),o.fill(),o.textAlign=d<0?"right":"left",o.fillText(h.text,m,v-p*.45),this.areas.push({note:h,x:d<0?m-g:m,y:v-p*1.7,w:g,h:p*2.1})}}}class ah{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement,this.look(t.scroller)}doc;root;inner;win;page;look(e){const{doc:t}=this,i=(e?t.querySelector(e):null)??this.find();this.inner=!!i&&i!==t.documentElement&&(i!==t.body||this.bodily()),this.root=this.inner?i:t.body}renew(e){const{root:t}=this;return!this.inner&&t!==this.doc.body?(this.look(e),!0):(this.inner?t.isConnected&&t.scrollHeight>t.clientHeight+4&&!this.buried(t):this.page.scrollHeight>this.page.clientHeight+40)?!1:(this.look(e),this.root!==t)}bodily(){const{page:e,doc:t,win:i}=this,{body:r}=t;return e.scrollHeight<=e.clientHeight+40&&r.scrollHeight>r.clientHeight+40&&/auto|scroll/.test(i.getComputedStyle(r).overflowY)&&i.getComputedStyle(e).overflowY!=="visible"}buried(e){const{left:t,right:i,top:r,bottom:s}=e.getBoundingClientRect(),[a,o]=[(Math.max(0,t)+Math.min(this.win.innerWidth,i))/2,(Math.max(0,r)+Math.min(this.win.innerHeight,s))/2],l=this.doc.elementsFromPoint(a,o).find(h=>!h.matches("curved-3d,[data-curved-3d-ignore]"));if(!l||e.contains(l)||l.contains(e))return null;for(let h=l;h&&h!==this.doc.body;h=h.parentElement)if(this.scrolls(h))return h;return null}scrolls(e){const{win:t}=this;if(e.scrollHeight<e.clientHeight+40||e.clientHeight<t.innerHeight*.6||e.clientWidth<t.innerWidth*.5||!/auto|scroll/.test(t.getComputedStyle(e).overflowY))return!1;const{left:i,right:r,top:s,bottom:a}=e.getBoundingClientRect();return s>t.innerHeight*.6||a<t.innerHeight*.4||i>t.innerWidth*.6||r<t.innerWidth*.4?!1:t.getComputedStyle(e).visibility!=="hidden"&&!e.closest("[inert],[aria-hidden=true]")}find(){const{page:e,doc:t}=this;if(e.scrollHeight>e.clientHeight+40)return null;let i=null;for(const r of t.body.querySelectorAll("*"))this.scrolls(r)&&(!i||r.scrollHeight>i.scrollHeight)&&(i=r);return i?this.buried(i)??i:this.bodily()?t.body:null}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function op(n,e){const t=[...n.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),fr(e)])}}const fr=n=>new Promise(e=>setTimeout(e,n));function Y1(n,e){const{innerWidth:t,innerHeight:i}=n.defaultView;let r=0;for(const s of(e&&n.querySelector(e)||n.body).querySelectorAll("*")){const a=s.scrollHeight-s.clientHeight;a<=r||s.clientWidth<t*.4||s.clientHeight<i*.3||/auto|scroll/.test(n.defaultView.getComputedStyle(s).overflowY)&&(r=a)}return r}class K1{constructor(e,t){this.settings=e,this.place=t}settings;place;missing=[];joined=[];ready=null;host=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:r}=this.settings;if(!e.length)return;const s=this.host=this.place(),a=await Promise.all(e.map(async o=>{const{at:l,name:h,open:c,settings:u={}}=typeof o=="string"?{at:o}:o,d=document.createElement("iframe");d.setAttribute("scrolling","no"),d.setAttribute("aria-hidden","true"),d.tabIndex=-1,d.dataset.curved3dPage="",d.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const p=new Promise(m=>d.addEventListener("load",m,{once:!0}));d.src=l,s.append(d),await Promise.race([p,fr(9e3)]);const f=d.contentDocument;if(!f?.body?.childElementCount)return this.missing.push(l),d.remove(),null;if(await Promise.race([f.fonts.ready,fr(1500)]),await Promise.all([fr(350),op(f,2500)]),c){const m=f.querySelector(c);m?m.click():this.missing.push(`${l} ${c}`),await fr(1400)}let v=0;for(let m=0;m<3;m++){const g=Y1(f,u.content);if(g<8||v>6e3)break;v+=g,d.style.height=`${window.innerHeight+v}px`,await fr(500)}return{frame:d,more:v,name:h??(f.querySelector("h1")?.textContent?.trim()||f.title),settings:{dark:t,width:i,picture:r,...u}}}));this.joined=a.filter(o=>o!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:r}=this,s=[{doc:document,scroller:e,settings:i,first:!0,last:!r.length,name:i.name}];return r.forEach(({frame:a,name:o,settings:l},h)=>{const c=a.contentDocument;s.push({doc:c,scroller:new ah(c,l),settings:l,first:!1,last:h===r.length-1,name:o})}),Y_(s,t)}close(){for(const{frame:e}of this.joined)e.remove();this.host?.remove(),this.host=null,this.joined=[],this.ready=null}}const lp=["top","right","bottom","left","width","height","margin-top","margin-right","margin-bottom","margin-left","padding-top","padding-right","padding-bottom","padding-left","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","overflow-x","overflow-y","color","background-color"],hp="[role=dialog],[role=alertdialog],[aria-modal=true]",Z1=[[.5,.5],[.12,.5],[.88,.5],[.5,.12],[.5,.88]];class J1{constructor(e){this.host=e}host;up=new Map;before=new Map;timers=[];beat=0;get open(){return this.up.size>0}own=e=>e.attributeName==="style"&&this.up.has(e.target);expect(){"showPopover"in this.host&&(this.open||(this.before=new Map,this.before=this.over(),this.before=new Map([...this.over(),...this.before]),this.from=location.pathname),this.timers.forEach(clearTimeout),this.timers=[20,90,200,400,800,1500].map(e=>window.setTimeout(this.look,e)))}over(){const e=new Set,t=[];for(const[r,s]of Z1){let a=-1;for(const o of document.elementsFromPoint(innerWidth*r,innerHeight*s).reverse()){if(o===this.host||o===document.body||o===document.documentElement)continue;let l=null,h=!1;for(let u=o;u&&u!==document.body;u=u.parentElement){if(!(u instanceof HTMLElement)||getComputedStyle(u).position!=="fixed")continue;l=u;const{width:d,height:p}=u.getBoundingClientRect();h||=d>innerWidth*.7&&p>innerHeight*.7}for(let u=l&&!this.before.has(l)?null:o;u&&u!==document.body;u=u.parentElement)u!==l&&this.pane(u)&&([l,h]=[u,!0]);if(!l||l.hasAttribute("data-curved-3d-ignore"))continue;(h||l.matches(hp)||l.querySelector(hp))&&e.add(l);const c=t.indexOf(l);c>=0?a=Math.max(a,c):t.splice(++a,0,l)}}const i=t.filter(r=>{const{opacity:s,visibility:a}=getComputedStyle(r);return a==="visible"&&parseFloat(s)>.004});return new Map(i.map(r=>[r,e.has(r)]))}pane(e){if(!(e instanceof HTMLElement))return!1;const{position:t,zIndex:i}=getComputedStyle(e);if(t!=="absolute"||!(parseInt(i,10)>0))return!1;const{width:r,height:s,left:a,top:o}=e.getBoundingClientRect();return!e.textContent.trim()&&!e.querySelector("iframe,img,video,canvas")||[...e.querySelectorAll("div,main,section")].slice(0,60).some(l=>l.scrollHeight>l.clientHeight+40&&l.clientHeight>innerHeight*.45&&/auto|scroll/.test(getComputedStyle(l).overflowY))?!1:r>innerWidth*.4&&r<innerWidth*.97&&s>innerHeight*.45&&s<innerHeight*.97&&a>-1&&o>-1&&a+r<innerWidth+1&&o+s<innerHeight+1}from="";page(e){if(location.pathname===this.from)return!1;const{width:t,height:i}=e.getBoundingClientRect();if(t<innerWidth*.98||i<innerHeight*.98)return!1;const r=s=>s.innerText?.trim().length??0;return r(document.body)-r(e)<40}look=()=>{const e=this.over();for(const i of[...this.up.keys()])(!i.isConnected||!e.has(i)||this.before.has(i)&&!e.get(i))&&this.lower(i);for(const i of[...this.up.keys()])this.page(i)&&this.lower(i);const t=[...e].filter(([i,r])=>!this.page(i)&&(!this.before.has(i)||r&&!this.before.get(i)));if(this.open||t.some(([,i])=>i))for(const[i]of t)this.up.has(i)||this.lift(i);this.open&&!this.beat&&(this.beat=window.setInterval(this.look,120)),this.open||this.rest()};rest(){clearInterval(this.beat),this.beat=0}lift(e){if(e.hasAttribute("popover")||e.matches(":modal"))return;const t=getComputedStyle(e),i=lp.map(l=>t.getPropertyValue(l)),r=e.getBoundingClientRect(),s=t.position==="absolute";e.setAttribute("popover","manual");try{e.showPopover()}catch{e.removeAttribute("popover");return}const a=[];for(const[l,h]of lp.entries())t.getPropertyValue(h)===i[l]||e.style.getPropertyValue(h)||(e.style.setProperty(h,l<6?"auto":i[l],"important"),a.push(h));const o=e.getBoundingClientRect();if(s&&Math.abs(o.left-r.left)+Math.abs(o.top-r.top)+Math.abs(o.width-r.width)+Math.abs(o.height-r.height)>2)for(const[l,h]of[["left",r.left],["top",r.top],["width",r.width],["height",r.height]])e.style.setProperty(l,`${h}px`,"important"),a.push(l);this.up.set(e,a)}lower(e){for(const t of this.up.get(e)??[])e.style.removeProperty(t);e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),this.up.delete(e)}dispose(){this.timers.forEach(clearTimeout),this.rest();for(const e of[...this.up.keys()])this.lower(e)}}const Q1=9,ew=60,oh=(n,e,t=0)=>n.x<e.x+e.w+t&&n.x+n.w+t>e.x&&n.y<e.y+e.h+t&&n.y+n.h+t>e.y,Ra=(n,e)=>{const[t,i]=[Math.max(n.x,e.x),Math.max(n.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(n.x+n.w,e.x+e.w)-t),h:Math.max(0,Math.min(n.y+n.h,e.y+e.h)-i)}},tw=(n,e)=>{const[t,i]=[Math.min(n.x,e.x),Math.min(n.y,e.y)];return{x:t,y:i,w:Math.max(n.x+n.w,e.x+e.w)-t,h:Math.max(n.y+n.h,e.y+e.h)-i}};function cp({x:n,y:e,w:t,h:i},r){const s=Math.min(t,i)/2,[a,o,l,h]=r.map(u=>Math.min(u,s)),c=u=>+u.toFixed(1);return`M${c(n+a)} ${c(e)}H${c(n+t-o)}A${c(o)} ${c(o)} 0 0 1 ${c(n+t)} ${c(e+o)}V${c(e+i-l)}A${c(l)} ${c(l)} 0 0 1 ${c(n+t-l)} ${c(e+i)}H${c(n+h)}A${c(h)} ${c(h)} 0 0 1 ${c(n)} ${c(e+i-h)}V${c(e+a)}A${c(a)} ${c(a)} 0 0 1 ${c(n+a)} ${c(e)}Z`}function iw(n,e){if(n.kind!=="image"||n.w<(n.live?24:12)||n.h<(n.live?24:12)||n.alpha<.5||n.turn||n.blend||n.group||n.masks)return!1;const{live:t}=n;if(!t)return/^https?:/.test(n.src)&&e.has(n.src)&&!e.get(n.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!ln(i)&&tp(i)}function nw({ops:n,solids:e,cuts:t,width:i},r){const s=[];return n.forEach((a,o)=>{if(s.length>=ew||!iw(a,r))return;const l=Ra(a.clips.reduce((S,y)=>y.turn?S:Ra(S,y),a),{x:0,y:-1e6,w:i,h:2e6});if(l.w<12||l.h<12)return;const h=e.filter(S=>l.x>=S.x-2&&l.y>=S.y-2&&l.x+l.w<=S.x+S.w+2&&l.y+l.h<=S.y+S.h+2),c=Math.max(0,...h.map(S=>S.top)),u=[a.r,...a.clips.filter(S=>Math.abs(S.x-l.x)+Math.abs(S.y-l.y)+Math.abs(S.w-l.w)+Math.abs(S.h-l.h)<8).map(S=>S.r),...h.filter(S=>Math.abs(S.w-l.w)+Math.abs(S.h-l.h)<12).map(S=>typeof S.r=="number"?[S.r,S.r,S.r,S.r]:S.r)],d=[0,1,2,3].map(S=>Math.max(...u.map(y=>y[S]))),p=S=>oh(S,l)&&S.w*S.h<l.w*l.h*.5,f=S=>S.kind==="fill"&&S.w>l.w*.9&&(S.paint.includes("gradient(")||!S.paint.startsWith("rgb(")),v=[...n.slice(o+1).filter(S=>S.kind!=="shadow"&&S.alpha>.1&&!S.mover&&p(S)&&!f(S)).map(S=>S.clips.reduce((y,w)=>w.turn?y:Ra(y,w),S)).filter(S=>S.w>1&&S.h>1),...e.filter(S=>S.top>c+.1&&p(S)),...t.filter(S=>p(S.op)).map(S=>S.op)],m=[];for(const S of v){let y=Ra({x:S.x-5,y:S.y-3,w:S.w+10,h:S.h+6},l);for(let w=0;w<m.length;w++)oh(m[w],y,2)&&(y=tw(y,m[w]),m.splice(w,1),w=-1);y.w>0&&y.h>0&&m.push(y)}if(m.reduce((S,y)=>S+y.w*y.h,0)>l.w*l.h*.6)return;const g=S=>({...S,x:S.x-a.x,y:S.y-a.y}),M=[cp(g(l),d),...m.map(S=>{const y=e.some(w=>Math.abs(w.w-w.h)<4&&(typeof w.r=="number"?w.r:w.r[0])>w.w*.4&&Math.abs(w.x+w.w/2-S.x-S.w/2)<4&&Math.abs(w.y+w.h/2-S.y-S.h/2)<6&&S.w<w.w+14)?S.w/2:6;return cp(g(S),[y,y,y,y])})].join("");s.push({op:a,box:l,h:c,outline:M,key:`${a.live?a.live.currentSrc:a.src} ${Math.round(a.x)} ${Math.round(a.w)} ${Math.round(a.h)}`})}),s}class rw{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=If}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,r=document.createElement(i?"video":"img"),s=document.createElement("div"),a={frame:s,own:r,twin:e,seen:0,ready:!1},{size:o,position:l}=t.fit;if(r.style.objectFit=/cover|contain/.exec(o)?.[0]??(o.startsWith("100%")?"fill":"none"),r.style.objectPosition=l,i){const h=r;Object.assign(h,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),h.addEventListener("loadeddata",()=>a.ready=!0)}else r.addEventListener("load",()=>a.ready=!0),r.src=t.src;return s.append(r),this.room.append(s),a}draw({scan:e,path:t,scroll:i,open:r}){const s=performance.now(),a=Math.min(50,s-this.last);if(this.last=s,e!==this.of||s-this.looked>700){this.of=e,this.looked=s,this.twins=r>.98?nw(e,this.pictures):this.twins;const l=new Set(this.twins.map(h=>h.key));for(const[h,c]of this.prints)l.has(h)||this.drop(h,c)}let o=0;for(const l of this.twins){const{op:h,box:c,h:u,key:d}=l,p=c.y+c.h>i+t.top&&c.y<i+t.bottom;let f=this.prints.get(d);const v=!!h.live;if(v&&p&&o++,!p||v&&o>Q1){f&&(f.frame.style.visibility="hidden",f.seen=0,v&&f.own.pause());continue}f||this.prints.set(d,f=this.make(l));const{style:m}=f.frame;(f.twin.outline!==l.outline||!m.clipPath)&&(m.width=`${h.w}px`,m.height=`${h.h}px`,m.clipPath=`path(evenodd, "${l.outline}")`),f.twin=l;const g=f.own;v&&!this.still&&g.paused&&g.play().catch(()=>{}),f.seen=f.ready&&r>.98?Math.min(1,f.seen+a/260):r<1?Math.max(0,f.seen-a/120):f.seen,m.opacity=(f.seen*h.alpha).toFixed(3),m.visibility=f.seen>0?"visible":"hidden";const[M,S]=[Math.max(h.y,i+t.top-60),Math.min(h.y+h.h,i+t.bottom+60)],y=(w,E)=>t.project(w-e.width/2,E-i,u);m.transform=rc(h.w,M-h.y,S-M,[y(h.x,M),y(h.x+h.w,M),y(h.x+h.w,S),y(h.x,S)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const lh=32,sw=n=>-10-n,up=8,aw=.15,ow=34,lw=.17,hw=220;function cw(...n){const e=[];for(const{position:t,seeds:i,spins:r}of n)for(let s=0;s*3<t.length;s++){const a=-10-i[s*3+2];if(a<0)continue;const o=e[a]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,h,c]=[t[s*3],t[s*3+1],t[s*3+2]],[u,d,p,f]=[r[s*4],r[s*4+1],r[s*4+2],r[s*4+3]],v=f>5e5,m=f!==0&&!v,g=m?Math.hypot(l-u,h-d):0,[M,S]=m?[u,d]:[l,h];o.x0=Math.min(o.x0,M-g),o.x1=Math.max(o.x1,M+g),o.y0=Math.min(o.y0,S-g),o.y1=Math.max(o.y1,S+g),o.h=Math.max(o.h,c+(v?Math.max(0,p):0))}return e}const uw=(n,e)=>Math.max(n.x0-e.x1,e.x0-n.x1,n.y0-e.y1,e.y0-n.y1),Ca=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},dw=240,La=10;class pw{shown=new Float32Array(lh).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,lh),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,r){const s=(e.y1-e.y0)/2,a={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const h of[e.x0,e.x1])for(const c of[t-s,t+s])for(const u of[0,e.h]){const d=i.project(h,c,u);a.x0=Math.min(a.x0,d.x),a.x1=Math.max(a.x1,d.x),a.y0=Math.min(a.y0,d.y),a.y1=Math.max(a.y1,d.y)}const o=Math.min(a.x0,r.width-a.x1);let l=Ca(0,r.height*lw,a.y1);for(const h of this.taken){const c=h.y1-h.y0>100?r.height*aw:ow;l=Math.min(l,Ca(up,up+c,uw(a,h)))}return l*=r.width>=1024?Ca(-30,4,o):Ca(-2,10,o),{box:a,free:l}}plan(e,t,i){const{yaw:r,pitch:s}=e;e.yaw=e.pitch=0,e.bend(1);const a=e.top-300;this.stays=this.bounds.map(o=>{const l=[];for(let c=a;c<=e.bottom+300;c+=La){const u=this.at(o,c,e,t);l.push(u.box.y1>0&&u.box.y0<t.height?u.free:0)}let h=[0,0];for(let c=0;c<l.length;c++){let u=c;for(;l[u]>.3;)u++;u-c>h[1]-h[0]&&(h=[c,u]),c=u}if((h[1]-h[0])*La<dw)return[0,0];for(;h[0]>0&&l[h[0]]>0&&l[h[0]-1]<=l[h[0]];)h[0]--;for(;h[1]<l.length-1&&l[h[1]]>0&&l[h[1]+1]<=l[h[1]];)h[1]++;return[a+h[0]*La,a+h[1]*La]}),Object.assign(e,{yaw:r,pitch:s}),e.bend(i)}update(e,t,i,r,s){this.stays.length!==this.bounds.length&&this.plan(e,i,r);const a=this.fresh?1:1-Math.exp(-s/hw);this.fresh=!1,this.bounds.forEach((o,l)=>{const h=(o.y0+o.y1)/2-t,[c,u]=this.stays[l];if(h<=c||h>=u){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:p}=this.at(o,h,e,i);this.boxes[l]=d;const f=this.wire.some(v=>v.x>d.x0-10&&v.x<d.x1+10&&v.y>d.y0-10&&v.y<d.y1+10);this.shown[l]=Math.min(p,this.shown[l]+((f?0:p)-this.shown[l])*a)})}}function hh(n,e){return n.setAttribute("act",new pt(new Float32Array(n.attributes.position.count).fill(-1),1)),n.userData.runs=e,n}function fw(n,e){const t=n.attributes.act;t.array.fill(-1);for(const{of:i,from:r,to:s}of n.userData.runs)t.array.fill(e(i),r,s);t.needsUpdate=!0}class dp{position=[];uv=[];shade=[];seed=[];runs=[];vertex(e,t,i,r,s,a,o,l){this.position.push(e,t,i),this.uv.push(r,s),this.shade.push(a,o),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new Ot;return e.setAttribute("position",new pt(new Float32Array(this.position),3)),e.setAttribute("uv",new pt(new Float32Array(this.uv),2)),e.setAttribute("shade",new pt(new Float32Array(this.shade),2)),e.setAttribute("seed",new pt(new Float32Array(this.seed),3)),hh(e,this.runs)}}class pp{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;runs=[];thing(e,t){this.seed=[e,t,sw(this.things++)]}segment(e,t,i=1){const r=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let s=0;s<r;s++)for(const a of[s/r,(s+1)/r])this.position.push(e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let r=0;r+1<e.length;r++)this.segment(e[r],e[r+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Ot;return e.setAttribute("position",new pt(new Float32Array(this.position),3)),e.setAttribute("alpha",new pt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new pt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new pt(new Float32Array(this.spins),4)),hh(e,this.runs)}}const mw=(n,e)=>.44+.2*e-.18*n;function gw(n,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let a=0;a<=i&&i;a++){const o=a/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const r=n.h-2*e,s=Math.max(1,Math.ceil(r/20));if(r>.01)for(let a=1;a<=s;a++)t.push({y:e+r*a/s,inset:0});for(let a=1;a<=i;a++){const o=a/i*(Math.PI/2);t.push({y:n.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function fp(n,e,t,i,r){const s=[t.cy,t.delay,r],a=[s[0],s[1],-1],o=gw(t,t.r),[l,h]=[n.position.length/3,e.position.length/3],c=t.x-i,u=c+t.w,{top:d,base:p}=t,f=t.x+t.w/2,v=t.y+t.h/2,m=[...o.map(({y:S,inset:y})=>[u-y,t.y+S]),...o.toReversed().map(({y:S,inset:y})=>[c+y,t.y+S])];for(let S=0;S+1<o.length;S++){const y=o[S],w=o[S+1],E=[[c+y.inset,t.y+y.y],[c+w.inset,t.y+w.y],[u-w.inset,t.y+w.y],[u-y.inset,t.y+y.y]];for(const _ of[0,1,2,0,2,3])n.vertex(E[_][0],E[_][1],d,E[_][0],E[_][1],1,1,s)}for(let S=0;S<m.length;S++){const[y,w]=m[S],[E,_]=m[(S+1)%m.length],x=Math.hypot(E-y,_-w);if(x<.01)continue;const A=mw((_-w)/x,-(E-y)/x),P=D=>D+Math.sign(f-i-D)*Math.min(3,Math.abs(f-i-D)),T=D=>D+Math.sign(v-D)*Math.min(3,Math.abs(v-D)),L=[[y,w,d],[y,w,p],[E,_,p],[E,_,d]];for(const D of[0,1,2,0,2,3]){const[I,O,z]=L[D];n.vertex(I,O,z,P(I),T(O),A*(z===p?.72:1),1,z===p?a:s)}}e.seed=s;const g=t.top-t.base>5,M=(S,y)=>e.path(m.map(([w,E])=>[w,E,S]),!0,y);if(M(d,g?.42:.3),g){e.seed=a,M(p,.2),e.seed=s;for(const S of[c+t.r*.3,u-t.r*.3])e.segment([S,t.y+t.h-t.r*.3,p],[S,t.y+t.h-t.r*.3,d],.3)}n.runs.push({of:t,from:l,to:n.position.length/3}),e.runs.push({of:t,from:h,to:e.position.length/3})}const ch=9,vw=.16,hn=n=>n.box??n.op;function mp(n,e){const t=n.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*vw)+2:2})).sort((o,l)=>hn(l.cut).h-hn(o.cut).h),i=Math.min(e,Math.max(256,...t.map(o=>hn(o.cut).w+o.pad*2+2),Math.sqrt(t.reduce((o,l)=>o+(hn(l.cut).w+l.pad*2)*(hn(l.cut).h+l.pad*2),0))*1.3));let[r,s,a]=[1,1,0];for(const o of t){const[l,h]=[hn(o.cut).w+o.pad*2,hn(o.cut).h+o.pad*2];r+l+1>i&&r>1&&([r,s,a]=[1,s+a+1,0]),[o.x,o.y]=[r,s],r+=l+1,a=Math.max(a,h)}return{items:t,w:Math.ceil(i),h:Math.ceil(s+a+1)}}function gp(n,e,t,i){const r=[],s=[],a=[],o=[],l=[],h=[];for(let u=-1;u<ch;u++){const d=u<0?-1:(u+1)/ch;for(const{cut:p,x:f,y:v,pad:m}of n.items){const g=hn(p),M=p.low;if(p.lift<2.6&&!M&&u>=0&&u%3!==2||M&&u>=0&&u<ch-1)continue;const[S,y]=[g.x-m-e,g.x+g.w+m-e],w=g.h+m*2,E=Math.max(1,Math.ceil(w/22)),_=p.on?.top??0,x=t(p),A=s.length/3;for(let P=0;P<E;P++){const[T,L]=[w*P/E,w*(P+1)/E];for(const[D,I]of[[0,T],[0,L],[1,L],[0,T],[1,L],[1,T]])s.push(D?y:S,g.y-m+I,p.lift),a.push((f+(D?g.w+m*2:0))/n.w,(v+I)/n.h),o.push(p.cy,p.delay,x),l.push(_,M?u<0?-2:2:d),i&&r.push(...i(p))}h.push({of:p.op,from:A,to:s.length/3})}}const c=new Ot;return c.setAttribute("position",new pt(new Float32Array(s),3)),c.setAttribute("uv",new pt(new Float32Array(a),2)),c.setAttribute("seed",new pt(new Float32Array(o),3)),c.setAttribute("slab",new pt(new Float32Array(l),2)),i&&c.setAttribute("span",new pt(new Float32Array(r),4)),hh(c,h)}const li=121,mr=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),uh=n=>n*n*(3-2*n);class xw{table=new Float32Array(li*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(li);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,r=i*(1-1/t.near),s=i*(1-1/t.far),a=y=>t.lean*(1-uh(mr(y)));let o=0;const l=400;for(let y=0;y<l;y++)o+=Math.sin(a((y+.5)/l))/l;const h=(r-s)/o;let c=-e.height/2*(1-r/i),u=r;const d=h/l,p=e.height*(.5-t.anchor);let f=-1,v=-1;for(let y=0;y<l*3&&v<0;y++){const w=a((y+.5)/l);c+=Math.cos(w)*d,u-=Math.sin(w)*d;const E=c*i/(i-u);f<0&&E>=p&&(f=(y+1)*d,this.rest={y:c,z:u}),E>=e.height/2&&(v=(y+1)*d)}v<0&&(v=l*3*d),this.bottom=f,this.top=f-v;const m=Math.min(this.top-160,-e.height*.7),g=Math.max(this.bottom+320,e.height*.7);this.start=m,this.step=(g-m)/(li-1);for(let y=0;y<li;y++)this.lean[y]=a((f-(m+y*this.step))/h);this.bend(1);const{yaw:M,pitch:S}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:M,pitch:S}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:r}=this,s=i*(li-1),a=u=>{const d=u*i/s;return this.lean[u]*uh(mr(e*1.35-d*.35))},o=uh(mr(e)),l=Math.round(-r/i),h=l*i+r,c=a(l);t[l*3]=this.rest.y*o-Math.cos(c)*h,t[l*3+1]=this.rest.z*o+Math.sin(c)*h,t[l*3+2]=c;for(const u of[1,-1])for(let d=l+u;d>=0&&d<li;d+=u){const p=a(d),f=(p+t[(d-u)*3+2])/2;t[d*3]=t[(d-u)*3]-Math.cos(f)*i*u,t[d*3+1]=t[(d-u)*3+1]+Math.sin(f)*i*u,t[d*3+2]=p}}project(e,t,i=0){const r=(t-this.start)/this.step,s=Math.min(li-2,Math.max(0,Math.floor(r))),a=r-s,o=this.table,l=o[s*3+2]+(o[s*3+5]-o[s*3+2])*mr(a),h=o[s*3]+(o[s*3+3]-o[s*3])*a+Math.sin(l)*i;let c=o[s*3+1]+(o[s*3+4]-o[s*3+1])*a+Math.cos(l)*i;const u=e*Math.cos(this.yaw)+c*Math.sin(this.yaw);c=-e*Math.sin(this.yaw)+c*Math.cos(this.yaw);const d=h*Math.cos(this.pitch)-c*Math.sin(this.pitch);c=h*Math.sin(this.pitch)+c*Math.cos(this.pitch);const p=this.distance,f=p/Math.max(1,p-c);return{x:this.view.width/2+u*f,y:this.view.height/2-d*f,scale:f}}unproject(e,t,i=0){let r=0,s=0;for(let a=0;a<3;a++){let o=this.start,l=this.start+this.step*(li-1);for(let u=0;u<24;u++)s=(o+l)/2,this.project(r,s,i).y<t?o=s:l=s;const h=this.project(0,s,i),c=(this.project(100,s,i).x-h.x)/100;r=(e-h.x)/(c||1)}return{x:r,s}}}function vp(n,e){const t=n.width>=768,i=t?Math.min(1.75,Math.max(.74,n.width*.86/e)):1.12;return{lean:(t?69+5*mr((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*mr((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const dh=6,cn=`
  #define HOVER 2.2
  #define HOVERS ${dh}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${li}];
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
    float at = clamp((s - uStart) / uStep, 0.0, ${(li-1).toFixed(1)});
    int i = min(int(at), ${li-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(li-2).toFixed(1)}));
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
`,ph=`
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
`,fh=`
  flat in float vAct;
  in vec2 vNow;
  in float vThere;
`,mh=`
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
`,gh=`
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
`,yw=`
  uniform float uTime;
  uniform float uThings[${lh}];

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
`,Pa=`${cn}${mh}${ph}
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
`,Ln=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,xp=`
  // Light from above and behind: it pools where the sheet turns up towards it.
  vec3 lit(vec3 page, float lean, float pale) {
    float light = exp(-pow((lean - 0.52) / 0.36, 2.0));
    vec3 there = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    return mix(page, mix(there, page * (0.9 + 0.09 * light), pale), uOpen);
  }
`,Da=`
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
  ${Ln}${xp}${gh}${gr}${fh}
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
`,vh=`${cn}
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
`,xh=`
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
  ${Ln}${xp}${gr}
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
`,yp=`${cn}${mh}${ph}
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
`,_p=`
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
  ${Ln}${gh}${gr}${fh}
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
`,wp=`${cn}${yw}${mh}${ph}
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
`,Mp=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Ln}${gh}${gr}${fh}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,Ia=12,_w=26,ww=`${cn}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,Mw=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${Ia}];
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
    for (int i = 0; i < ${Ia}; i++) {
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
`,bp=`${cn}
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
`,Sp=`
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
  ${Ln}${gr}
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
`,bw=`${cn}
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
`,Sw=`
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
  ${Ln}${gr}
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
`,Ew=`${cn}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,Tw=`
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
  ${Ln}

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
`,vr=Math.PI*2,Pn=(n,e)=>Array.from({length:n},(t,i)=>e(i));class Aw{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,r=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,r),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const r=this.size;return[this.at[0]+e*r*this.mirror,this.at[1]+t*r,i*r]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(r=>this.to(r)),t,i)}box(e,t,i,r,s,a,o=.5){const l=u=>[[e-r/2,t-s/2,u],[e+r/2,t-s/2,u],[e+r/2,t+s/2,u],[e-r/2,t+s/2,u]],[h,c]=[l(i),l(i+a)];this.poly(h,!0,o*.7),this.poly(c,!0,o),h.forEach((u,d)=>this.line(u,c[d],o))}circle(e,t,i,r,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*r,t+Math.sin(l/s*6.28318)*r,i]),!0,a)}disc(e,t,i,r,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*r,t,i+Math.sin(l/s*6.28318)*r]),!0,a)}label(e,t,i,r,s=0){const[a,o,l]=this.to([t,i,r]);this.labels.push({text:e,x:a,y:o,h:l,align:s*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,r,s){this.still(),this.line([t,i,r],[t,i,s],.35);for(const a of[r,s])this.line([t-4,i,a],[t+4,i,a],.35);this.label(e,t+8,i,(r+s)/2,1)}}function Rw(n,e,t=5){return n.flatMap(([i,r],s)=>{const[a,o]=n[(s+n.length-1)%n.length],[l,h]=n[(s+1)%n.length],c=Math.hypot(a-i,o-r),u=Math.hypot(l-i,h-r),d=Math.min(e,c/2)/c,p=Math.min(e,u/2)/u;return Pn(t+1,f=>{const v=f/t,m=1-v;return[i+(a-i)*d*m*m+(l-i)*p*v*v,r+(o-r)*d*m*m+(h-r)*p*v*v]})})}const Cw=(n,e)=>Pn(n,t=>[Math.cos((t+.5)/n*vr)*e,Math.sin((t+.5)/n*vr)*e]);function Ep(n){const e=(i,r,s)=>{for(let a=0;a<r;a++){const o=a/r*6.28318+.3;n.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,s,18,.55)}};n.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),n.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(r,s)=>{const a=-.9+s/15*1.8;return[Math.cos(a)*i,0,74+Math.sin(a)*i]});n.poly([...t(76),...t(84).reverse()],!0,.55),n.line([0,0,0],[0,0,10],.5),n.circle(0,0,0,26,24,.4)}function Tp(n){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?n.box(i,0,22+t*15,12,12,12,.6):n.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}n.box(0,0,0,200,40,6,.45),n.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])n.line([e,6,78],[e,6,86],.4)}function Ap(n){n.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,r]=[Math.cos(t),Math.sin(t)],s=76-e*5;for(let a=0;a<6;a++){const o=Rw(Cw(4,s*(1-a*.15)),24*(1-a*.12),7);n.poly(o.map(([l,h])=>[l*i-h*r,l*r+h*i,10+e*27]),!0,a?.34-a*.035:.9)}}}function Rp(n,e,t){for(let i=0;i<4;i++)n.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const r=i/12*6.28318;n.line([e+Math.cos(r)*30,t+Math.sin(r)*30,0],[e+Math.cos(r)*30,t+Math.sin(r)*30,72],.22)}}function Cp(n){n.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,r=Math.sqrt(1-i*i),s=t*2.39996,a=[Math.cos(s)*r,Math.sin(s)*r,i],o=h=>[a[0]*h,a[1]*h,98+a[2]*h],l=62+7*Math.sin(t*1.7);n.line(o(30),o(l),.2),n.line(o(l),o(l+3.5),1)}n.poly(Pn(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function Lw(n,e,t,i){n.seed=[-9999,0,-1];const r=-1400,s=e.height+1400;for(const a of[-1,1]){for(let o=0;o<=e.height;o+=50){const l=o%500===0?13:o%100===0?7:4;n.segment([a*(t+5),o,0],[a*(t+5+l),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,l)=>{let h=r+l*170;for(;h<s;){const c=520+(h*7+l*131)%460;n.segment([a*(t+o),h,0],[a*(t+o),Math.min(s,h+c),0],.15-l*.025),h+=c+180+h*3%160}});for(let o=r;o<s;o+=100)n.segment([a*(t+34),o,0],[a*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function Lp(n){n.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;n.poly(Pn(56,i=>{const r=i/56*vr;return[Math.cos(r)*70,Math.sin(r)*70*Math.cos(t),82+Math.sin(r)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function Pp(n){n.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;n.poly(Pn(46,i=>{const r=(i/45-.5)*150,s=Math.exp(-((r/40)**2))*(46+30*Math.sin(r/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(r/7+e);return[r,t,12+Math.max(0,s)]}),!1,e===15?.95:.3+.02*e)}}function Pw(n,e,t){const i="http://www.w3.org/2000/svg";let r=[];const s=document.createElementNS(i,"svg");if(s.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const f=document.createElementNS(i,"path");f.setAttribute("d",e),s.append(f),document.body.append(s),r=[f]}else{const f=t.querySelector(e);r=[...(f?.closest("svg")??f?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const a=[];for(const f of r.slice(0,24)){const v=f.getTotalLength();if(!v)continue;const m=Math.min(260,Math.max(24,Math.round(v/2))),g=v/m;let M=[];for(let S=0;S<=m;S++){const y=f.getPointAtLength(S*g),w=M[M.length-1];w&&Math.hypot(y.x-w[0],y.y-w[1])>g*1.6&&(a.push(M),M=[]),M.push([y.x,y.y])}a.push(M)}s.remove();const o=a.flat();if(!o.length)return;const[l,h]=[Math.min(...o.map(f=>f[0])),Math.max(...o.map(f=>f[0]))],[c,u]=[Math.min(...o.map(f=>f[1])),Math.max(...o.map(f=>f[1]))],d=112/Math.max(h-l,u-c,.001);n.swaying(.5,66);const p=11;for(let f=0;f<p;f++){const v=(f/(p-1)-.5)*40,m=f===0||f===p-1?.85:.26;for(const g of a)g.length>2&&n.poly(g.map(([M,S])=>[(M-(l+h)/2)*d,v,(u-S)*d+14]),!0,m)}}function Dp(n){n.turning(.3,40);const e=72,t=(i,r)=>{const s=i/e*vr*1.6+r*Math.PI;return[Math.cos(s)*34,Math.sin(s)*34,8+i/e*158]};for(const i of[0,1])n.poly(Pn(e+1,r=>t(r,i)),!1,.9);for(let i=2;i<e;i+=4)n.line(t(i,0),t(i,1),.3)}function Ip(n){n.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*vr;n.poly(Pn(150,i=>{const r=i/150*vr,s=46+18*Math.cos(3*r)+7*Math.cos(t);return[Math.cos(2*r)*s,Math.sin(2*r)*s,62+30*Math.sin(3*r)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Np=n=>{Rp(n,-30,0),Rp(n,44,-26)},Dw={layers:Ap,burst:Cp,blossom:Ep,pixels:Tp,rings:Lp,wave:Pp,drums:Np,helix:Dp,knot:Ip};function Iw(n,e,t,i){const r=e.width/2+e.gutter,s=r+(t?74:190);n.spin=[0,0,0,0],Lw(n,e,r,t);const a=new Aw(n,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:c,at:u,side:d,from:p},f)=>{const v=e.find(u);if(!v)return void e.remarks.push(`shape "${c}": nothing matches ${u}`);const m=d==="left"||!d&&f%2===0?-1:1;a.place(m*s,v.y+Math.min(v.h/2,260),m,m>0?.3:0),c==="logo"?Pw(a,p??"header svg",document):Dw[c]?.(a)}),a.labels;const o=[Ap,Ep,Lp,Np,Ip],l=[Cp,Pp,Dp,Tp],h=(c,u,d,p)=>{const f=e.height-160-d,v=Math.min(c.length,Math.floor(f/p)+1),m=Math.max(p,f/Math.max(1,c.length-.5));for(let g=0;g<v;g++){let M=d+g*m;for(;e.notes.some(S=>S.side===u&&M>S.y-90&&M<S.y+210)&&M<e.height;)M+=30;if(g&&M>e.height-100)break;a.place(u*s,M,u,u>0?.3:0),c[g](a)}};return h(o,1,460,t?900:720),h(l,-1,900,t?1100:860),a.labels}const Up=1500,Nw=800,Wi=6,Dn=2,Op=2,Uw=4,Ow=60,kw=40,Fw=22e5,Bw=2.5,zw=9e6;let kp=0;const Fp=new WeakMap,ts=n=>Fp.get(n)??(Fp.set(n,++kp),kp),Hw=n=>!!n.blend||!!n.group,yh=n=>Xr(n)?{...n,blend:"",group:void 0}:n;class Vw{constructor(e,t,i,r){this.renderer=e,this.pictures=t,this.view=i,this.quiet=r,this.films=new bf(t)}renderer;pictures;view;quiet;all=[];films;density=Dn;gutter=0;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:r}=this.view();for(const s of vi(e.ops.filter(a=>!a.mover?.again)))t.size>=kw||s.w*s.h>i*r*1.5||!this.films.moves(s)||s.live&&!ln(s.live)||t.set(s,{bare:!this.films.solid(s)});return t}build(e,t,i,r,s){const a=new Map(this.all.map(d=>[d.key,d]));this.all=[];const o=e.width/2;this.gutter=e.scene?0:e.gutter;const l=new Set(e.solids),h=new Set(e.cuts.map(d=>d.op)),c=new Map;e.ops.forEach((d,p)=>d.element&&!c.has(d.element)&&c.set(d.element,p));const u=d=>c.get(d)??1/0;e.ops.forEach((d,p)=>{const{mover:f}=d,v=(x,A,P=T=>!Hw(T))=>e.ops.slice(p+1).filter(T=>!T.mover&&!r.has(T)&&P(T)&&T.alpha>.02&&!h.has(T)&&sn(T,x)&&!e.solids.some(L=>L!==A&&L.top>(A?.top??0)&&T.x>=L.x-1&&T.y>=L.y-1&&T.x+T.w<=L.x+L.w+1&&T.y+T.h<=L.y+L.h+1));if(!f){if(!r.has(d))return;const x=An(d),A=s.get(d)??e.solids.reduce((D,I)=>I.top>(D?.top??0)&&_h(I,x)?I:D,null),P=this.film(a,d,null,A,t,o,e.width),T=P?v(P,A):[];T.length&&this.add(a,null,A,P,T,void 0,t,o,i);const L=P?v(P,A,Xr).map(yh):[];L.length&&this.add(a,null,A,P,L,void 0,t,o,i,null,null,!0);return}let m=f.on;for(;m&&!l.has(m);)m=m.on;if(!f.ride&&!m&&f.box.w*f.box.h<e.width*1600){const x=Gd(f.at??f.box,e.solids,A=>u(A.element)<p,1);x&&(m={...x,top:x.top+.6,link:-1})}const g=Math.max(0,f.box.x),M={...f.box,x:g,w:Math.min(e.width,f.box.x+f.box.w)-g};if(M.w<Op||M.h<Op)return;const{ride:S}=f;S&&(S.cuts=S.cuts.filter(x=>!r.has(x.op)));const y=new Set(S?.cuts.filter(x=>x.op.kind==="text").map(x=>x.op)),w=!!f.again&&Xr(d);if(this.add(a,f,m,M,(w?f.ops.map(yh):f.ops).filter(x=>!r.get(x)?.bare&&!y.has(x)),f.masks,t,o,i,f,null,w),f.ops.forEach((x,A)=>{if(!r.has(x))return;const P=S?.solids.reduce((L,D)=>D.top>(L?.top??0)&&_h(D,An(x))?D:L,null)??null,T=this.film(a,x,f,P??m,t,o,e.width,P)?f.ops.slice(A+1).filter(L=>!r.has(L)&&!y.has(L)&&L.alpha>.02&&sn(L,x)):[];T.length&&this.add(a,null,P??m,M,T,f.masks,t,o,i,f,P)}),S&&e.ops.slice(p+1).some(x=>x.mover?.ride?.window===S.window))return;const E=v(M,m),_=S?e.ops.reduce((x,{mover:A})=>(A?.ride?.window===S.window?A.ride.solids:[]).reduce((P,T)=>T.top>(P?.top??0)?T:P,x),null):null;E.length&&this.add(a,null,_?{..._,link:-1}:m,M,E,void 0,t,o,i)});for(const d of a.values())this.drop(d);return this.all.flatMap(d=>d.chunks.flatMap(p=>[p.mesh,...p.up]))}add(e,t,i,r,s,a,o,l,h,c=t,u=null,d=!1){if(!s.length)return;const p=t?.again,f=c&&!p?{x:Math.min(...s.map(A=>A.x)),y:Math.min(...s.map(A=>A.y)),r:Math.max(...s.map(A=>A.x+A.w)),b:Math.max(...s.map(A=>A.y+A.h))}:{x:r.x,y:r.y,r:r.x+r.w,b:r.y+r.h};c&&!p&&([f.r,f.b]=[Math.min(f.r,f.x+14e3),Math.min(f.b,f.y+6e3)]);const v=t?.ride,m=`${v?`rides ${ts(c.element)} ${v.solids.length} ${v.cuts.length}`:t?"on":c?`along ${ts(c.element)}`:d?"turned":"over"} ${Object.values(r)} ${JSON.stringify(a??0)} ${p?`part ${ts(t.element)}`:h(s)}`,g=e.get(m);e.delete(m);const M={key:m,mover:t,rides:c,film:null,foot:u,box:r,ops:s,inverted:d,chunks:[],fade:g?.fade??null,stale:g?.stale??!1,next:g?.next??0,news:g?.news??0,live:g?.live};g&&(g.live=null),g&&(g.fade=null),!M.fade&&a?.length&&(M.fade=this.fade(r,a));const S={...o,uBox:{value:new rt(r.x-l,r.y,r.w,r.h)},uStand:{value:new rt(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...Bp(c,l),uFade:{value:M.fade},uFaded:{value:M.fade?1:0},uActOf:{value:-1},uNear:{value:t?p?12e-5:3e-5:4e-5}},[y,w]=p?[1,1]:[Math.max(1,Math.ceil((f.r-f.x)/Up)),Math.max(1,Math.ceil((f.b-f.y)/Up))],[E,_]=[(f.r-f.x)/y,(f.b-f.y)/w],x=v?Gw(v.slides,f):Array.from({length:w*y},(A,P)=>({x:f.x+P%y*E,y:f.y+Math.floor(P/y)*_,w:E,h:_}));for(const[A,P]of x.entries()){const T=v?`${Object.values(P)} ${this.density} ${h(s.filter(K=>sn(K,Na(P))))} ${h(v.cuts.map(K=>K.op).filter(K=>sn(K,P)))}`:"",L=g?.chunks[A]??(v?[...e.values()].flatMap(K=>K.rides?.ride?.window===v.window?K.chunks:[]).find(K=>K.key===T&&K.map):void 0),D=L?.map??null,I=L?.cuts??null;L&&(L.map=L.cuts=null);const O=new Qn({glslVersion:xn,vertexShader:bp,fragmentShader:Sp,side:Ft,transparent:!0,depthWrite:!1,blending:kn,blendEquation:ci,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt,...d?{blendSrc:dc,blendDst:cc,blendSrcAlpha:hc,blendDstAlpha:Zt}:{},uniforms:{...S,uMap:{value:D},uArea:{value:new rt(P.x-l,P.y,P.w,P.h)},uPad:{value:Wi}}}),z=new zt(Hp(r,l),O);z.frustumCulled=!1,z.renderOrder=3.5+Math.min(.4,this.all.length*.002);const F={key:T,area:P,map:D,mesh:z,up:[],packed:null,cuts:I};v&&this.raise(F,t,l,x),M.chunks.push(F)}this.all.push(M)}film(e,t,i,r,s,a,o,l=null){const h=(E,_)=>{const[x,A]=[Math.max(E.x,_.x),Math.max(E.y,_.y)];return{x,y:A,w:Math.min(E.x+E.w,_.x+_.w)-x,h:Math.min(E.y+E.h,_.y+_.h)-A}},c=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(E=>!E.turn).reduce(h,{x:t.x,y:t.y,w:t.w,h:t.h}),u=h(i?i.box:c,i?{x:0,y:-1e6,w:o,h:2e6}:{x:-this.gutter,y:-1e6,w:o+this.gutter*2,h:2e6});if(c.w<8||c.h<8||u.w<8||u.h<8)return null;const d=`plays ${t.live?`film ${ts(t.live)}`:t.src} ${i?ts(i.element):""} ${Object.values(c)} ${Object.values(u)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${r?r.top:0}`,p=e.get(d);e.delete(d);const f=p?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};f.op=t;const v=i?.masks,m={key:d,mover:null,rides:i,film:f,foot:l,box:u,ops:[t],inverted:!1,chunks:[],fade:p?.fade??null,stale:!1,next:0,news:0};p&&(p.fade=null),!m.fade&&v?.length&&(m.fade=this.fade(u,v));const g=p?.chunks[0].map??null;p&&(p.chunks[0].map=null);const M=new Qn({glslVersion:xn,vertexShader:bp,fragmentShader:Sp,side:Ft,transparent:!0,depthWrite:!1,blending:kn,blendEquation:ci,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt,uniforms:{...s,uBox:{value:new rt(u.x-a,u.y,u.w,u.h)},uStand:{value:new rt(r?.top??0,r?.cy??0,r?.delay??0,r?r.link:-1)},...Bp(i,a),uFade:{value:m.fade},uFaded:{value:m.fade?1:0},uActOf:{value:-1},uNear:{value:4e-5},uMap:{value:g},uArea:{value:new rt(c.x-a,c.y,c.w,c.h)},uPad:{value:0}}}),S=new zt(Hp(u,a),M);S.frustumCulled=!1,S.renderOrder=3.5+Math.min(.4,this.all.length*.002);const y={key:"",area:c,map:g,mesh:S,up:[],packed:null,cuts:null};m.chunks.push(y);const w=Math.min(Dn,Math.max(1,this.films.fine(t)),Math.sqrt(Fw/(c.w*c.h)));return f.paint=E=>{const _=performance.now(),x=y.map?.image??is(c,w),A=xr(x,c);A.clearRect(c.x,c.y,c.w,c.h),on(A,E,w,this.pictures),y.map?y.map.needsUpdate=!0:M.uniforms.uMap.value=y.map=this.texture(x,!0),f.ready=!0;const P=performance.now()-_;f.cost=f.cost?f.cost*.7+P*.3:Math.min(P,6)},g||(f.paint(t),t.live?.tagName==="CANVAS"&&(f.ready=!1)),this.all.push(m),u}update(e,t,i){const r=[];let s=!i,a=!1;for(const h of this.all){const{box:c,mover:u,rides:d}=h,p=Math.max(0,e-c.y-c.h,c.y-t);if(p>500){if(p>4e3&&!h.film)for(const m of h.chunks)this.empty(m);for(const m of h.chunks)zp(m,!1);continue}if(u?.again){if(this.lives(h))continue;i&&h.chunks[0].map?h.chunks[0].mesh.visible=!0:this.renew(h);continue}const f=d?.element.isConnected?ha(d):null,v=d?.ride?.slides[0]??{x:0,y:0};for(const m of h.chunks){const{area:g,mesh:M}=m,{uniforms:S}=M.material,y=S.uPlace.value;f&&(y.set(f.x,f.y,f.sx,f.sy),S.uAlpha.value=f.alpha,h.foot&&(S.uStand.value.x=_d(h.foot,d)));const w={x:v.x+(g.x-v.x)*y.z+y.x,y:v.y+(g.y-v.y)*y.w+y.y,w:g.w*y.z,h:g.h*y.w},E=S.uAlpha.value<.004,_=A=>!(E&&!A)&&w.x<c.x+c.w+A&&w.x+w.w>c.x-A&&w.y<c.y+c.h+A&&w.y+w.h>c.y-A;if(h.film){h.stale&&h.film.time<0&&h.film.paint(h.film.op),M.visible=!!m.map&&_(0),_(0)&&!p&&r.push(h.film);continue}const x=!m.map||h.stale;x&&_(400)&&(_(0)||!a)?(a=!0,this.paint(h,m)):x&&s&&d?.slides&&(s=!1,this.paint(h,m)),zp(m,!!m.map&&_(0))}h.stale=!1}const o=performance.now(),l=i?r.filter(h=>h.ready&&h.cost<Bw):r;l.length&&this.films.update(l,o)}lives(e){const t=e.mover,[i]=e.chunks,{element:r}=t;if(!i.map||!r.isConnected||this.passing())return!!e.live&&!e.live.dead&&!!i.map;if(e.live&&(e.live.unsafe||e.live.burst)&&(e.live.dispose(),e.live=null),!e.live||e.live.dead){if(e.live?.dead||!ia(r)||!(r instanceof HTMLElement))return Ju(r)&&n_(r),!1;if(Ky(r))return!1;const{ops:c,dx:u,dy:d}=t.again();if(Math.hypot(u,d)>.5||(e.live=Rh.of(r,c,this.pictures,Math.min(Dn,Math.sqrt(zw/Math.max(1,r.offsetWidth*r.offsetHeight)))),!e.live))return!1;e.drawn=0;const p=c.filter(f=>f.element===r&&f.kind!=="text");if(e.under=void 0,p.length){const{box:f,at:v}={box:e.box,at:t.at},m=Na(f),g=e.under=is(m,Math.min(Dn,4096/m.w,4096/m.h)),M=xr(g,m),S=t.again();M.translate(v.x-S.x,v.y-S.y),Ta(M,p,Dn,this.pictures)}}const{live:s}=e;if(s.playing&&s.again(),i.mesh.visible=!0,!s.version||s.version===e.drawn)return!!s.version;e.drawn=s.version;const a=Na(e.box),o=i.map.image,l=xr(o,a);l.clearRect(a.x,a.y,a.w,a.h),e.under&&l.drawImage(e.under,a.x,a.y,a.w,a.h);const h=r;return l.drawImage(s.canvas,t.at.x+h.clientLeft-s.room.x,t.at.y+h.clientTop-s.room.y,s.w,s.h),i.map.needsUpdate=!0,!0}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const r=performance.now();if(r<e.next||!t.element.isConnected||i.map&&this.passing()||i.map&&(e.news>Ow||!s_(t.element)))return;if(!this.flips.has(t.element)){this.flips.add(t.element);const S=[...t.element.querySelectorAll("img")].filter(y=>y.complete&&y.currentSrc).slice(0,80);S.length>1&&this.pictures.load(S.map(y=>({kind:"image",src:y.currentSrc})),0,()=>{})}const s=t.again(),{x:a,y:o,dx:l,dy:h}=s,c=e.inverted?s.ops.map(yh):s.ops;if(c.some(S=>S.kind==="image"&&S.src&&!this.pictures.known(S.src))&&(e.news++,this.pictures.load(c,400,()=>{}).then(()=>hd(t.element)),e.next=r+30,i.map))return hd(t.element);const{at:u}=t,d=i.mesh.material.uniforms.uPlace.value;Math.hypot(l-d.x,h-d.y)>.3&&(d.set(l,h,1,1),e.away=Math.hypot(d.x,d.y)>6?r:0);const{box:p}=e,f={x:p.x-Wi,y:p.y-Wi,w:p.w+Wi*2,h:p.h+Wi*2},v=Math.min(Dn,4096/f.w,4096/f.h),m=i.map?.image??is(f,v),g=xr(m,f);g.clearRect(f.x,f.y,f.w,f.h),g.translate(u.x-a,u.y-o),Ta(g,c,v,this.pictures),i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(m,!0),i.mesh.visible=!0;const M=performance.now();e.next=Math.max(e.next,M+(M-r)*Uw-14)}livesIn(e){return this.all.some(({live:t,mover:i})=>!!t&&!t.dead&&e.contains(i.element))}passing=()=>!1;flips=new WeakSet;astray(e){const t=this.all.filter(({away:i})=>i&&e-i>450);for(const i of t)i.away=0;return t.length>0}assign(e){for(const{mover:t,rides:i,ops:r,chunks:s}of this.all){const a=e((t??i)?.element??r[0]?.element);for(const{mesh:o}of s)o.material.uniforms.uActOf.value=a}}late(e){for(const t of this.all)vi(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=Na(t.area),r=Math.min(e.rides?.slides?this.density:Dn,4096/i.w,4096/i.h),s=is(i,r),a=xr(s,i);if(Ta(a,e.ops.filter(l=>sn(l,i)),r,this.pictures),t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const o=document.createElement("canvas");np(o,t.packed,this.density,this.pictures),t.cuts=this.texture(o);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,r){const s=t.ride,{area:a,mesh:o,cuts:l}=e,h=g=>r.findIndex(M=>g.x+g.w/2<M.x+M.w&&g.y+g.h/2<M.y+M.h)===r.indexOf(a),c=s.solids.filter(h),u=s.cuts.filter(g=>h(g.op)),d=Ww(s.ground),p={...o.material.uniforms,uSolid:o.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new rt(1,0,1,0)},uCuts:{value:l}},f=g=>[g.x-i,g.y,g.x+g.w-i,g.y+g.h],v=g=>f(yd(g)),m=(g,M,S,y,w,E={},_={},x=!1)=>{M&&g.setAttribute("span",new pt(new Float32Array(M.flat()),4));const A=new Qn({glslVersion:xn,vertexShader:S,fragmentShader:y,uniforms:{...p,..._},defines:{RIDE:""},side:Ft,...E}),P=x?new lu(g,A):new zt(g,A);P.frustumCulled=!1,P.renderOrder=w,P.visible=!1,e.up.push(P)};if(c.length){const[g,M]=[new dp,new pp],[S,y]=[[],[]];for(const w of c){fp(g,M,w,i,w.link);const E=v(w);for(;S.length<g.position.length/3;)S.push(E);for(;y.length<M.position.length/3;)y.push(E)}m(g.geometry(),S,Pa,Da,3.45),m(g.geometry(),S,Pa,Da,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Pc,stencilRef:0,stencilZPass:Lc},{uShadow:{value:1}}),m(M.geometry(),y,wp,Mp,5,{transparent:!0,depthWrite:!1},{},!0)}if(u.length){e.packed=mp(u,Math.min(2e3,3600/this.density));const g=gp(e.packed,i,M=>M.on&&M.on.link>=0?M.on.link:M.link,M=>M.on?.ride?v(M.on):f(M.op));m(g,null,yp,_p,4,{transparent:!0,depthWrite:!1,blending:kn,blendEquation:ci,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),r=is(e,i),s={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return on(xr(r,e),s,i,this.pictures),this.texture(r)}texture(e,t=!1){const i=new cu(e);return i.generateMipmaps=!0,i.minFilter=Ii,i.magFilter=Tt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.live?.dispose(),e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:r}of[t.mesh,...t.up])i.dispose(),r.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function Bp(n,e){const t=n?.ride?.slides[0];return{uPlace:{value:new rt(0,0,1,1)},uOrigin:{value:new Ze(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const Na=({x:n,y:e,w:t,h:i})=>({x:n-Wi,y:e-Wi,w:t+Wi*2,h:i+Wi*2});function zp({mesh:n,up:e},t){n.visible=t;for(const i of e)i.visible=t}const _h=(n,e)=>e.x>n.x-2&&e.y>n.y-2&&e.x+e.w<n.x+n.w+2&&e.y+e.h<n.y+n.h+2;function Gw(n,e){const t=e.b-e.y>e.r-e.x&&n.length>1&&Math.abs(n[1].x-n[0].x)<24,[i,r]=t?[e.y,e.b]:[e.x,e.r],s=n.map(o=>t?[o.y,o.y+o.h]:[o.x,o.x+o.w]).sort((o,l)=>o[0]-l[0]),a=[i];return s.forEach(([,o],l)=>{const h=s[l+1],c=a[a.length-1];h&&h[0]>=o-1&&h[1]-c>Nw&&o<r&&a.push((o+h[0])/2)}),a.push(r),a.slice(1).map((o,l)=>t?{x:e.x,y:a[l],w:e.r-e.x,h:o-a[l]}:{x:a[l],y:e.y,w:o-a[l],h:e.b-e.y})}function Ww(n){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=n,e.fillRect(0,0,1,1);const[t,i,r]=[...e.getImageData(0,0,1,1).data].map(s=>s/255);return{color:new et().setRGB(t,i,r),light:t*.3+i*.59+r*.11}}function is(n,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(n.w*e)),height:Math.max(1,Math.round(n.h*e))})}function xr(n,e){const t=n.getContext("2d");return an(t),t.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Hp(n,e){const t=Math.max(1,Math.ceil(n.h/16)),[i,r]=[n.x-e,n.x+n.w-e],s=new Float32Array(t*18);for(let o=0;o<t;o++){const[l,h]=[n.y+n.h*o/t,n.y+n.h*(o+1)/t];s.set([i,l,0,i,h,0,r,h,0,i,l,0,r,h,0,r,l,0],o*18)}const a=new Ot;return a.setAttribute("position",new pt(s,3)),a}const wh=4,Xw=1450,qw=1e3,jw=85,$w=170,Yw=7,Mh=1600,bh=15,Kw=520,Zw=260,Sh={link:-1,solid:null},Jw=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Qw=n=>1-Math.pow(1-Math.pow(n,1.35),2.6);class eM{constructor(e,t,i,r,s,a,o){this.canvas=e,this.settings=t,this.scroller=i,this.pages=r,this.pictures=s,this.reduced=a,this.acts=o,this.renderer=new Xy({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ar,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new Vw(this.renderer,s,()=>this.view,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Ze},uHover:{value:Array.from({length:dh},()=>new Ze(-7,0))},uScreen:{value:new Ze(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new ne},uWide:{value:0},uClean:{value:null},uCleaned:{value:0},...o.uniforms}}canvas;settings;scroller;pages;pictures;reduced;acts;scan;path;open=0;hit=Sh;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new Rm;root=new Pr;camera=new ni;view={width:1,height:1};shared;labels=[];things=new pw;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";standing=[];prints=[];widened={from:0,at:-1e4};onAct=()=>{};dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),op(document,1500)]),y1(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(vi(t.ops),Mh,this.late);const i=await wd(Mh);return this.dead||((i||vi(t.ops).some(r=>r.kind==="image"&&r.src&&!r.src.startsWith("data:image/svg")&&(e.seeThrough(r.src)||e.ground(r.src))))&&(t=this.pages.read(this.scroller,e)??t),await e.load(vi(t.ops),Mh,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){const i=this.acts.all.length?90:700;let r=this.read();if(await wd(i)){if(t())return null;r=this.read()}if(!r||this.dead)return!1;if(!e&&Vp(r)===this.signature){this.scan.links=r.links,this.follow(r),this.frames=tc(r);const s=r;return this.scan.ops.forEach((a,o)=>a.element=s.ops[o]?.element),this.scan.solids.forEach((a,o)=>a.element=s.solids[o]?.element??a.element),this.enter(),!1}return await this.pictures.load(vi(r.ops),i,this.late),this.dead?!1:(vi(r.ops).filter(s=>s.kind==="image"&&!!s.src&&this.pictures.mistaken(s.src)).length&&!t()&&(r=this.read()??r),t()?null:(this.build(r),this.enter(),!0))}hard=0;read(){const e=performance.now(),t=this.acts.rested(()=>this.pages.read(this.scroller,this.pictures));return this.hard=performance.now()-e,t}shows(e){return this.scan.ops.some(t=>t.alpha>.02&&t.element&&e.contains(t.element))}hold(){const{left:e,width:t}=this.scan;Lt.at={left:e,width:t,view:this.scroller.width}}loosen(){return!Lt.at||Lt.at.loose?!1:(Lt.at.loose=!0,ri.at=null,!0)}enter(){const{acts:e}=this;e.all.length&&(e.clear(e.all.filter(t=>t.leaving||t.fresh&&(!t.rest||!this.shows(t.element)))),e.play(e.all.filter(t=>t.fresh),!0),this.act())}set(e){this.acts.rested(()=>{},e),this.acts.play(e.filter(t=>t.rest),!1),this.act()}act(){const{acts:e,scan:t}=this;for(const c of this.prints)this.root.remove(c),c.geometry.dispose(),c.material.dispose();this.prints=[];const i=t.width/2,{shift:r}=t.parts[0],s=(c,u)=>!!u&&c.element.contains(u),a=({rest:c})=>({x:c.l-t.left,y:c.top+r,w:c.r-c.l,h:c.b-c.top}),o=e.playing.filter(c=>e.playing.some(u=>{if(u===c||!u.element.contains(c.element))return!1;const d=a(c);return t.ops.some(p=>(p.kind==="fill"||p.kind==="image")&&!p.mover&&s(u,p.element)&&!s(c,p.element)&&p.x<=d.x+1&&p.y<=d.y+1&&p.x+p.w>=d.x+d.w-1&&p.y+p.h>=d.y+d.h-1)}));o.length&&e.clear(o);const{playing:l}=e,h=c=>{for(let u=l.length-1;u>=0;u--)if(s(l[u],c))return u;return-1};for(const c of this.standing)fw(c,u=>l.length?h(u.element):-1);this.strips.assign(h);for(const[c,u]of l.entries()){const d=a(u);let[p,f,v,m]=[d.x,d.y,d.x+d.w,d.y+d.h];for(const g of t.ops)g.mover||g.kind==="shadow"||h(g.element)!==c||([p,f]=[Math.min(p,Math.max(g.x-2,d.x-Ua)),Math.min(f,Math.max(g.y-2,d.y-Ua))],[v,m]=[Math.max(v,Math.min(g.x+g.w+2,d.x+d.w+Ua)),Math.max(m,Math.min(g.y+g.h+2,d.y+d.h+Ua))]);u.room={x:p-i,y:f,w:v-p,h:m-f}}for(const c of this.tiles){const u=l.filter(({room:v})=>v.y<c.to&&v.y+v.h>c.from);if(c.clean?.dispose(),c.clean=null,c.uniforms.uCleaned.value=u.length?1:0,c.uniforms.uClean.value=null,!u.length)continue;const d=c.doc.createElement("canvas"),p=c.ops.filter(v=>h(v.element)<0),f=!p.some(v=>!(v.kind==="fill"&&v.w>t.width*.9)&&u.some(({room:m})=>sn(v,{...m,x:m.x+i})));Qr(d,c,f?.5:this.fine(c),p,c.background,this.pictures),c.uniforms.uClean.value=c.clean=this.texture(d,!1);for(const v of u){const{x:m,y:g,w:M,h:S}=v.room,[y,w]=[Math.max(g,c.from),Math.min(g+S,c.to)],E=t.solids.reduce((A,P)=>P.top>(A?.top??0)&&!s(v,P.element)&&h(P.element)<0&&m+i>=P.x-2&&g>=P.y-2&&m+i+M<=P.x+P.w+2&&g+S<=P.y+P.h+2?P:A,null),_=new Qn({glslVersion:xn,vertexShader:bw,fragmentShader:Sw,side:Ft,transparent:!0,depthWrite:!1,blending:kn,blendEquation:ci,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt,uniforms:{...c.uniforms,uActOf:{value:l.indexOf(v)},uStand:{value:new rt(E?.top??0,E?.cy??0,E?.delay??0,E?E.link:-1)}}}),x=new zt(Wp(m,m+M,y,w),_);x.frustumCulled=!1,x.renderOrder=(E?3.2:.6)+l.indexOf(v)*.002,this.prints.push(x)}}this.prints.length&&this.root.add(...this.prints)}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},r)=>{const s=t[r]?.mover;if(!s)return;const{window:a,ref:o,rest:l,size:h,alone:c}=s.ride;i.element=s.element,Object.assign(i.ride,{window:a,ref:o,rest:l,size:h,alone:c})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=kl(t,e),{box:r}=e,[s,a]=[Math.max(i.x,r.x),Math.max(i.y,r.y)],[o,l]=[Math.min(i.x+i.w,r.x+r.w)-s,Math.min(i.y+i.h,r.y+r.h)-a];return o>4&&l>4?[{...t,x:s,y:a,w:o,h:l,top:Math.round(_d(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}onShape=()=>{};carryOn=()=>{};late=e=>{this.strips.late(e),typeof e=="string"&&this.pictures.mistaken(e)&&this.onShape(),this.scan?.ops.some(t=>t.kind==="image"&&(t.src===e||t.live===e)&&t.w>this.scan.width*.9)&&this.carryOn();for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)};build(e){const t=this.scan?.width,i={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.standing=[],this.trash=[],this.tiles=[],this.scan=e,this.signature=Vp(e),this.frames=tc(e),this.resize();const{shared:r,pictures:s}=this,a=e.width/2,o=e.width+e.gutter*2;t&&t!==e.width&&this.open>.9&&!this.reduced&&(this.widened={from:t,at:performance.now()});const l={...r,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},h=[],c=this.path.near,u=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*c),u/o),this.strips.density=this.density;const d=rM(e),p=({from:O,to:z},F,K)=>F+K/2>=O&&F+K/2<z,f=d.map(O=>{const z=[...e.solids,...e.cuts.map(F=>F.op)].filter(F=>p(O,F.y,F.h)&&F.h<Th);return{top:Math.min(O.from,...z.map(F=>F.y-3)),end:Math.max(O.to,...z.map(F=>F.y+F.h+3))}}),v=(O,z)=>d.some((F,K)=>p(F,O,z)&&O>=f[K].top&&O+z<=f[K].end);e.solids=e.solids.filter(O=>v(O.y,O.h));const m=new Set(e.solids);e.cuts=e.cuts.filter(O=>v(O.op.y,O.op.h)&&(!O.on||m.has(O.on)));const g=new pp,M=new Map(i.tiles.map(O=>[O.key,O])),S=new Set(e.cuts.filter(O=>O.op.kind==="text"||O.over).map(O=>O.op)),y=this.strips.pick(e),w=new Map;for(const{op:O,on:z,lift:F,cy:K,delay:$,link:ee}of e.cuts)y.has(O)&&w.set(O,{...O,r:0,lift:F,base:z?.top??0,top:(z?.top??0)+F,cy:K,delay:$,link:ee,kind:"image",on:z,element:document.body});e.cuts=e.cuts.filter(O=>!w.has(O.op));const E=e.ops.flatMap((O,z)=>y.has(O)&&!w.has(O)&&O.w*O.h>2e3?[{i:z,seen:An(O)}]:[]);if(E.length){const O=new Map(e.ops.map((z,F)=>[z,F]));for(const{i:z,seen:F}of E){const K=e.solids.reduce((le,ye)=>ye.top>le&&_h(ye,F)?ye.top:le,0),$=e.cuts.filter(le=>le.op.kind==="text"&&(O.get(le.op)??-1)>z&&oh(le.op,F)&&(le.on?.top??0)+le.lift<K+.5);if(!$.length)continue;const ee=new Set($);e.cuts=e.cuts.filter(le=>!ee.has(le));for(const{op:le}of $)S.delete(le)}}for(const[O,{bare:z}]of y)(z||w.has(O))&&S.add(O);for(const[O,{from:z,to:F,background:K,doc:$}]of d.entries()){const{top:ee,end:le}=f[O],ye={x:0,y:ee-Gp,w:e.width,h:le-ee+Gp*2},_e=e.ops.filter(Re=>sn(Re,ye)&&!S.has(Re)),ze=e.cuts.filter(Re=>Re.op.y+Re.op.h/2>=z&&Re.op.y+Re.op.h/2<F),De=nM(K,e),Xe=De[0]*.3+De[1]*.59+De[2]*.11>.5,oe={...l,uMap:{value:null},uCuts:{value:null},uGround:{value:new et().setRGB(...De)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uClean:{value:null},uCleaned:{value:0},uDark:{value:Xe?.26:.5},uTile:{value:new ne(ye.w,ye.y,ye.h)}},de=ze.length?mp(ze,Math.min(2e3,u/this.density)):null,Se=`${z} ${F} ${ye.y} ${ye.h} ${e.width} ${this.density} ${K} ${Eh(_e)} ${ze.length}`,Pe={...ye,from:z,to:F,background:K,doc:$,ops:_e,key:Se,packed:de,uniforms:oe,meshes:[],map:null,cuts:null,was:null,stale:!1,clean:null},we=M.get(Se);if(we&&!we.stale)[Pe.map,Pe.cuts]=[we.map,we.cuts],[we.map,we.cuts]=[null,null],this.dress(Pe);else if(!this.reduced&&this.open>.9&&!this.acts.all.length&&!_e.some(Re=>Re.mover)){const Re=i.tiles.find(ke=>ke.map&&!ke.was&&ke.from===z&&ke.to===F&&ke.w===ye.w&&ke.y===ye.y&&ke.h===ye.h&&!ke.ops.some(ft=>ft.mover));Re&&([Pe.was,Re.map]=[Re.map,null],oe.uWas.value=Pe.was,oe.uMix.value=0)}const Ne=(Re,ke,ft,vt,ct,N={})=>{const q=this.mesh(Re,ke,ft,vt,ct,N);return h.push(q),q};Ne(ns(a+e.gutter,z,F),vh,xh,oe,0);const Je=new dp;for(const Re of e.solids)Re.y+Re.h/2>=z&&Re.y+Re.h/2<F&&fp(Je,g,Re,a,Re.link);if(Je.position.length){const Re=Je.geometry();this.standing.push(Re),Pe.meshes.push(Ne(Re,Pa,Da,oe,3)),Pe.meshes.push(Ne(Re,Pa,Da,{...oe,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Pc,stencilRef:0,stencilZPass:Lc}))}if(de){const Re=gp(de,a,ke=>ke.on&&ke.on.link>=0?ke.on.link:ke.link);this.standing.push(Re),Pe.meshes.push(Ne(Re,yp,_p,oe,4,{transparent:!0,depthWrite:!1,blending:kn,blendEquation:ci,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt}))}for(const Re of Pe.meshes)Re.visible=!!Pe.map;this.tiles.push(Pe)}const[_,x]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],A=O=>({...l,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new ne(1,0,1)},uGround:{value:new et().setRGB(...O)}}),P=[A(_),A(x)];h.push(this.mesh(ns(a+e.gutter,-3200,0),vh,xh,P[0],0)),h.push(this.mesh(ns(a+e.gutter,e.height,e.height+3200),vh,xh,P[1],0));const T=O=>new ne(...O[0]*.3+O[1]*.59+O[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const O=e.sections.map(z=>z.y).slice(0,Ia);for(;O.length<Ia;)O.push(-9999);h.push(this.mesh(ns(_w,-40,e.height+40),ww,Mw,{...l,uDot:{value:T(e.ground)},uTrack:{value:this.track},uStops:{value:O},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const L=[];this.carryOn=()=>[this.edgeColor(e,0),this.edgeColor(e,e.height-1)].forEach((O,z)=>{P[z].uGround.value.setRGB(...O),L[z]&&(L[z].value=T(O))});const D=this.view.width<768;if(this.settings.stars!==!1){const O=(K,$,ee,le,ye,_e={value:T(le)})=>{L.push(_e);const ze={value:e.width/Math.round(e.width/ee)};h.push(this.mesh(ns(a,K,$),Ew,Tw,{...l,uPitch:ze,uDot:_e,...ye},.5,{transparent:!0,depthWrite:!1}))},z=Math.max(1,1.2/c);O(-3200,-4,(D?6.5:9)*z,_,{uTop:this.above,uEnd:{value:-4}});const F=e.height+6;O(F,e.height+3200,(D?5:6.5)*z,x,{uTop:this.below,uEnd:{value:F},uSince:this.arrived}),this.horizon()}h.push(...this.strips.build(e,l,Eh,y,w)),this.labels=Iw(g,e,D,this.settings.shapes),this.things.set(cw(g));const I=g.geometry();this.standing.push(I),h.push(this.mesh(I,wp,Mp,l,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...h),this.renderer.compile(this.scene,this.camera),this.root.remove(...i.objects),this.prints=this.prints.filter(O=>(O.geometry.dispose(),O.material.dispose(),!1));for(const O of i.trash)O.dispose();for(const O of i.tiles)this.strip(O),this.fade(O);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,r,s,a={},o=!1){const l=new Qn({glslVersion:xn,vertexShader:t,fragmentShader:i,uniforms:r,side:Ft,...a});this.trash.push(l,e);const h=o?new lu(e,l):new zt(e,l);return h.frustumCulled=!1,h.renderOrder=s,h}edgeColor(e,t){const i=document.createElement("canvas"),r=t>0?e.width/24:Math.min(24,e.width/24),s=t>0?Math.max(0,t+1-r*1.5):0;if(Qr(i,{x:0,y:s,w:e.width,h:r},1/r,e.ops.filter(u=>(u.kind==="fill"||u.kind==="image"&&u.alpha>.5)&&!u.mover&&(u.w>e.width*.9||u.kind==="fill"&&u.w>e.width*.1&&u.paint===(t?e.parts.at(-1):e.parts[0]).background)&&u.y<=s+1&&u.y+u.h>=s+r-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:a}=i.getContext("2d").getImageData(0,0,i.width,1),o=u=>a.reduce((d,p,f)=>f%4===u?d+p:d,0)/i.width/255,l=[o(0),o(1),o(2)],h=Math.max(...l),c=h>.12&&h<.62&&e.ops.some(u=>u.kind==="image"&&u.w>e.width*.9&&u.y<=s+1&&u.y+u.h>=s+r-1)?.2:1;return l.map(u=>u*c)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.clean?.dispose(),e.clean=e.uniforms.uClean.value=null,e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}turned=-1e4;develop(e,t,i=!1,r=0){const{path:s,middle:a,tiles:o}=this,[l,h]=[a+s.top,a+s.bottom],c=m=>Math.max(0,l-m.to,m.from-h),u=performance.now(),d=o.filter(m=>(!m.map||m.stale)&&c(m)<=t).sort((m,g)=>c(m)-c(g));for(const m of d)if(this.paint(m),this.painted=performance.now(),this.painted-u>(r>0&&c(m)===0?r:e))break;const p=o.filter(m=>m.map),f=(this.view.width<768?26e6:72e6)/(this.density*this.density);let v=p.reduce((m,g)=>m+g.w*g.h,0);if(i&&!d.length){const m=o.filter(g=>!g.map||g.stale).sort((g,M)=>c(g)-c(M))[0];m&&v+m.w*m.h<f*.9&&(this.paint(m),this.painted=performance.now())}if(!(v<=f))for(const m of p.sort((g,M)=>c(M)-c(g))){if(v<=f||c(m)<300)break;v-=m.w*m.h,this.strip(m),this.dress(m)}}fine=e=>Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h);paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=this.fine(e);let r=e.doc.createElement("canvas");if(Qr(r,e,i,e.ops,e.background,t),e.ops.some(s=>s.kind==="image")&&z1(r)&&t.weed(e.ops)&&(r=e.doc.createElement("canvas"),Qr(r,e,i,e.ops,e.background,t)),e.map=this.texture(r,!1),e.packed){const s=e.doc.createElement("canvas");np(s,e.packed,i,t),e.cuts=this.texture(s,!0)}this.dress(e)}texture(e,t){const i=new cu(e);return i.generateMipmaps=!0,i.minFilter=Ii,i.magFilter=Tt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=vp(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new xw(e,t);const{path:i,camera:r,shared:s}=this;this.widen(performance.now()),r.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,r.aspect=e.width/e.height,r.near=i.distance*.08,r.far=i.distance*6,r.position.set(0,0,i.distance),r.updateProjectionMatrix(),s.uClear.value=e.width>=1024?212/e.width*s.uScreen.value.x:0,s.uPath.value=i.table,s.uStart.value=i.start,s.uStep.value=i.step,s.uRange.value.set(i.top,i.bottom)}widen(e){const{path:t,view:i,scan:r,shared:s,widened:a}=this,o=Math.min(1,(e-a.at)/Kw),l=1-(1-o)**3,h=a.from+(r.width-a.from)*l,c=o<1?h:r.width;s.uWide.value!==c/2&&(s.uWide.value=c/2,t.fit(i,vp(i,c+r.gutter*2)),s.uPath.value=t.table,s.uStart.value=t.start,s.uStep.value=t.step,s.uRange.value.set(t.top,t.bottom),this.horizon())}frames=[];painted=0;moved=-1e4;drawn=0;out=()=>{};start(){const e=new Promise(t=>this.out=t);return this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick)),e}keepClear(e){this.things.keepClear(e)}close(){this.out(),this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:r}=this.path,s=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,s-r-12)-this.view.height/2-i)/(1-this.given/this.most)}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[r,s]=[t+this.scan.width/2,i+this.middle],a=this.scan.ops.find(({mover:o})=>o?.ride&&r>=o.box.x&&r<=o.box.x+o.box.w&&s>=o.box.y&&s<=o.box.y+o.box.h)?.mover.ride.window;return a&&a.scrollWidth>a.clientWidth+8&&/auto|scroll/.test(getComputedStyle(a).overflowX)?a:null}inWindow(e){return sf(this.scan.holds,e-this.scan.parts[0].shift,this.scroller.top)}beneath(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0);return{x:t+this.scan.width/2+this.scan.left,y:this.inWindow(i+this.middle)}}under(e){if(this.open<.9)return null;const{scan:t,path:i}=this,r=v=>{const{x:m,s:g}=i.unproject(e.x,e.y,v);return{x:m+t.width/2,y:g+this.middle}},{solid:s}=this.pick(e),a=r(s?.top??0),o=({x:v,y:m,w:g,h:M},S=a)=>S.x>=v&&S.x<=v+g&&S.y>=m&&S.y<=m+M,l=(v,m=a)=>v.alpha>.02&&!!v.element&&o(v,m)&&v.clips.every(g=>g.turn||o(g,m))&&getComputedStyle(v.element).pointerEvents!=="none";let h=null;for(let v=t.ops.length-1;v>=0&&!h;v--){const m=t.ops[v],{mover:g}=m;if(!g){l(m)&&(h=m);continue}if(!o(g.box))continue;const M=ha(g),S=g.ride?.slides[0]??{x:0,y:0},y={x:(a.x-M.x-S.x)/(M.sx||1)+S.x,y:(a.y-M.y-S.y)/(M.sy||1)+S.y};h=g.ops.toReversed().find(w=>l(w,y))??null,h&&Object.assign(a,y)}const c=h?.element;if(!h||!c?.isConnected||c.ownerDocument!==document)return null;const u=h.kind==="text"?null:c.getBoundingClientRect(),d={x:a.x+t.left,y:this.inWindow(a.y)},p=u&&Math.abs(u.width-h.w)<4&&Math.abs(u.height-h.h)<4?{x:u.left+a.x-h.x,y:u.top+a.y-h.y}:d,f=document.elementsFromPoint(p.x,p.y).find(v=>!v.closest("curved-3d,[data-curved-3d-ignore]"));return{element:f&&(c.contains(f)||f.contains(c)||f.parentElement?.contains(c))?f.contains(c)&&f!==c&&!f.matches("a,button")?c:f:c,...p}}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e,t=e,i=!0){const{left:r,top:s,right:a,bottom:o}=e.getBoundingClientRect();if(this.scan.ops.some(p=>p.mover?.slides&&e.contains(p.mover.element)))return!1;const l=os(this.scan.holds,this.scroller.top)+this.scan.parts[0].shift,h=({x:p,y:f,w:v,h:m})=>p+v>r-this.scan.left&&p<a-this.scan.left&&f+m>s+l&&f<o+l,c=i&&ia(e),u=t.closest("svg")??t,d=p=>c&&!!p&&e.contains(p)&&(p.contains(u)||u.contains(p));return!this.scan.cuts.some(p=>h(p.op)&&!d(p.op.element))&&![...this.scan.solids,...this.riders()].some(p=>h(p)&&!d(p.element)&&!(p.element&&(p.element===e?Yr.has(e):p.element.contains(e)))&&!(p.w>a-r&&p.h>o-s))}pick(e){if(this.open<.9)return Sh;const{scan:t,path:i}=this,r=t.width/2,s=h=>{const{x:c,s:u}=i.unproject(e.x,e.y,h);return{x:c+r,y:u+this.middle}},a=s(0),o=[...t.solids,...this.riders()].filter(h=>Math.abs(h.y+h.h/2-a.y)<h.h/2+60),l=[...new Set(o.map(h=>h.top))].sort((h,c)=>c-h);for(const h of l){const c=s(h),u=o.find(p=>p.top===h&&c.x>=p.x&&c.x<=p.x+p.w&&c.y>=p.y&&c.y<=p.y+p.h);if(!u)continue;const d=this.linkAt(c);return{link:d>=0?d:u.link,solid:u.link>=0?u:null}}return{link:this.linkAt(a),solid:null}}linkAt(e){let t=-1,i=1/0;if(this.scan.links.forEach((s,a)=>{const o=Ul(s);o.w*o.h<i&&o.w>0&&e.x>=o.x&&e.x<=o.x+o.w&&e.y>=o.y&&e.y<=o.y+o.h&&([t,i]=[a,o.w*o.h])}),t>=0)return t;let r=Yw;return this.scan.links.forEach((s,a)=>{const o=Ul(s);if(o.w<=0||o.h>32||o.w>200)return;const l=Math.hypot(Math.max(o.x-e.x,0,e.x-o.x-o.w),Math.max(o.y-e.y,0,e.y-o.y-o.h));l<r&&([t,r]=[a,l])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+(this.path.lead-this.given*e)*this.open,e}get given(){return Math.min(this.path.lead,this.most*.5)}above={value:-1};below={value:1};horizon(){const{path:e,view:t,scan:i,given:r}=this;this.above.value=Math.min(-44,e.top+t.height/2+e.lead),this.below.value=Math.max(i.height+46,this.most+t.height/2+e.lead-r+e.bottom)}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now();this.acts.follow(e),this.acts.found.length&&this.onAct("new"),this.widen(t);const i=Math.min(50,e-this.last);this.last=e;const r=this.reduced?1:this.wanted?i/Xw:-i/qw;this.drawn<wh&&++this.drawn===wh?this.out():this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+(this.drawn<wh?0:r))),this.open=this.wanted?Qw(this.progress):Jw(this.progress);const s=this.position(),a=this.reduced?1:1-Math.exp(-i/jw);this.scroll+=(s-this.scroll)*a,Math.abs(s-this.scroll)<.05&&(this.scroll=s);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/$w));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},h=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*h,this.lean.y+=(l.y-this.lean.y)*h,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const c=e-this.moved<140,u=tM(this.scan),d=this.progress===1&&!u&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:e-this.turned<3e3?24:5,this.progress<1||u?0:this.view.height*(c?.6:1.4),d,e-this.turned<3e3&&!c&&!u?140:0),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.strips.astray(e)&&this.onShape(),this.pointer&&this.wanted&&(this.hit=c?Sh:this.pick(this.pointer)),this.hover(i);for(const g of this.tiles)g.was&&(g.uniforms.uMix.value=Math.min(1,g.uniforms.uMix.value+i/Zw),g.uniforms.uMix.value===1&&this.fade(g));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:p}=this;p.uOpen.value=this.open,this.reduced||(p.uTime.value=(e-this.started)/1e3),this.open>.45&&(p.uSince.value=this.reduced?99:p.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const f=p.uTouch.value,v=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;v&&f.set(v.x,v.s+this.middle,f.z),f.z+=((v?1:0)-f.z)*h,p.uDone.value=this.done*this.scan.height,p.uScroll.value=this.middle,this.acts.playing.length&&this.acts.show(e,this.scan.left+this.scan.width/2,this.scan.parts[0].shift)&&this.onAct("done"),this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,acting:this.acts.playing.length>0&&this.acts.large,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const m=performance.now()-t;this.cost.frames++,this.cost.total+=m,this.cost.worst=Math.max(this.cost.worst,m),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<dh;t>=0&&i&&!this.hovers.some(r=>r.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const r of this.hovers){const s=r.id===t?1:0;if(this.reduced)r.amount=s;else for(let a=e/1e3;a>0;a-=.008){const o=Math.min(.008,a);r.speed+=((s-r.amount)*bh*bh-2*bh*r.speed)*o,r.amount+=r.speed*o}}this.hovers=this.hovers.filter(r=>r.id===t||r.amount>.004),this.shared.uHover.value.forEach((r,s)=>r.set(this.hovers[s]?.id??-7,this.hovers[s]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,r=document.createElement("canvas");return Qr(r,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,vi(t.ops).filter(s=>!s.mover),t.background,i),r.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const tM=n=>n.ops.some(e=>e.mover&&gd(e.mover)),iM=(n,e)=>n==="mover"&&e?.again?e.at:n==="ride"||n==="live"||n==="pane"||n==="slides"||n==="element"||n==="on"?void 0:n==="turn"&&e?e.map(t=>Math.round(t*100)):e,Eh=n=>JSON.stringify(n.filter(e=>!e.idle),iM),Vp=n=>`${n.width} ${n.height} ${n.links.length} ${Eh(n.ops)}`;function nM(n,e){if(n===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=n,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const Ua=40,Gp=24,Th=1100;function rM(n){const[e,t]=[260,620],i=[...n.solids.map(a=>[a.y-3,a.y+a.h+3]),...n.cuts.map(a=>[a.op.y-3,a.op.y+a.op.h+3])].sort((a,o)=>a[0]-o[0]),r=[];for(const[a,o]of i){const l=r[r.length-1];l&&a<=l[1]?l[1]=Math.max(l[1],o):r.push([a,o])}const s=[];for(const a of n.parts){let o=a.from;for(;o<a.to;){let l=Math.min(a.to,o+t);a.to-l<120&&(l=Math.min(a.to,o+Th));const h=l<a.to&&r.find(([c,u])=>l>c&&l<u);h&&(h[0]>=o+e?l=h[0]:h[1]<=o+Th&&(l=h[1])),l=Math.min(a.to,l),s.push({from:o,to:l,background:a.background,doc:a.doc}),o=l}}return s}const ns=(n,e,t)=>Wp(-n,n,e,t);function Wp(n,e,t,i){const r=Math.max(1,Math.ceil((i-t)/16)),s=new Float32Array(r*18);for(let o=0;o<r;o++){const l=t+(i-t)*o/r,h=t+(i-t)*(o+1)/r;s.set([n,l,0,n,h,0,e,h,0,n,l,0,e,h,0,e,l,0],o*18)}const a=new Ot;return a.setAttribute("position",new pt(s,3)),a}const sM=`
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
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${Df}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,Xp=n=>n.kind==="text"?n.text:n.kind==="image"?n.src:n.kind,qp=["d","points","transform","cx","cy","r","rx","ry","x","y","x1","x2","y1","y2","offset","fill","stroke-dashoffset","stroke-dasharray","values","baseFrequency"],aM=420,oM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,jp=n=>{const{x:e,y:t,width:i,height:r}=n.getBoundingClientRect();return{x:e+i/2,y:t+r/2}},$p=new WeakMap,lM=n=>{const{transform:e,translate:t,scale:i,rotate:r,opacity:s,filter:a,clipPath:o,width:l,height:h}=getComputedStyle(n),c=[e,t,i,r,s,a,o,l,h].join(),u=$p.get(n);return $p.set(n,c),u!==void 0?u!==c:!!n.style?.cssText},yr=new C1;let Oa=null;const Ah=()=>{const{style:n}=document.documentElement,e=["scrollbar-width","scrollbar-gutter"].map(r=>[r,n.getPropertyValue(r),n.getPropertyPriority(r)]),{overflowY:t}=getComputedStyle(document.documentElement),i=window.innerWidth===document.documentElement.clientWidth&&document.documentElement.getBoundingClientRect().width>=window.innerWidth-.5;return t!=="hidden"&&n.setProperty("scrollbar-width","none","important"),i||n.setProperty("scrollbar-gutter","auto","important"),()=>{for(const[r,s,a]of e)s?n.setProperty(r,s,a):n.removeProperty(r);document.documentElement.getAttribute("style")||document.documentElement.removeAttribute("style")}},hM=()=>{const n=new CSSStyleSheet;return n.replaceSync("body,body *{view-transition-name:none!important}"),document.adoptedStyleSheets=[...document.adoptedStyleSheets,n],()=>{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==n)}},cM=()=>{const n=document.createElement("div");return n.dataset.curved3dPages="",n.setAttribute("data-curved-3d-ignore",""),n.inert=!0,document.body.append(n),n},ka=n=>(Oa?.of!==n&&(Oa={of:n,is:new K1(n,cM)}),Oa.is);async function uM(n){const e=ka(n);await e.open();const t=e.read(new ah(document,n),yr);t&&await yr.load(vi(t.ops),8e3,()=>{})}class dM{constructor(e){this.settings=e,this.unbar=Ah();const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new ah(document,e);const i=this.host.attachShadow({mode:"open"}),r=new CSSStyleSheet;r.replaceSync(sM),i.adoptedStyleSheets=[r],this.host.setAttribute("data-curved-3d-ignore",""),Object.assign(this.host,{report:()=>this.report(),proof:()=>this.proof(),words:()=>this.words()}),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="3"/><path d="M8.5 8h7M8.5 12.5h7M8.5 17h4"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const s=o=>i.querySelector(o);this.root=s(".root"),this.track=s(".track"),this.length=s(".length"),this.list=s("ul"),this.back=s(".back"),this.back.querySelector("span").textContent=t.back,s("nav").setAttribute("aria-label",t.sections),s(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this,__refused:Ju}),this.acts=new d_(this.host,()=>os(this.stage?.scan?.holds??[],this.scroller.top),this.reduced),this.stage=new eM(this.canvas,e,this.scroller,ka(e),yr,this.reduced,this.acts),this.overlay=new $1(s(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new rw(s(".twins"),yr,this.reduced),this.fronts=new J1(this.host),this.hovers=new F_(()=>this.again(!1,!0),this.answers),this.panes=new Nf(i,this.back.parentElement,this.reduced),document.body.append(this.host);const a=Gt(document.body);a!==1&&this.host.style.setProperty("zoom",String(1/a))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;acts;overlay;panes;fronts;hovers;twins;scroller;abort=new AbortController;observers=[];reduced=oM();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};unbar;rename=hM();closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:r}=this;return e.position=()=>os(e.scan.holds,i.scrollTop),e.strips.passing=()=>this.sweeping||this.waking||performance.now()-this.walked<600,await e.load()?this.abort.signal.aborted||(this.ready=!0,this.arrange(),i.scrollTop=r.top,e.onFrame=s=>{this.pace(performance.now()),t.draw(s),this.twins.draw(s),this.panes.draw(s,e.frames),this.mouse(),this.root.toggleAttribute("data-hot",s.hit.link>=0||this.hand&&!!this.over||!!this.over&&!!this.panes.at(this.over))},t.onActive=s=>{this.list.querySelectorAll("button").forEach((a,o)=>o===s?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))},e.onAct=s=>s==="done"?this.finish():this.begin(),e.onShape=()=>this.again(!1,!0),e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),await e.start(),this.abort.signal.aborted||this.root.dataset.phase!=="loading")?!1:(this.root.dataset.phase="open",this.missed&&this.again(!0),this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.sweeps=1,this.sweep(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}hand=!1;told=null;aimed(e){const{stage:t}=this,i=t.under(e),r=t.scan.links[t.pick(e).link]?.element;return!r||r.ownerDocument!==document||i&&r.contains(i.element)?i:{element:r,...jp(r)}}mouse(){const{hovers:e,stage:t,over:i}=this;if(this.root.dataset.phase!=="open"||this.waking||this.sweeping||this.fronts.open)return;if(e.watch(),!i||this.panes.at(i)){this.told&&e.over(null),this.told=null;return}if(performance.now()-this.moved<130||this.syncing||this.told&&this.told.x===i.x&&this.told.y===i.y&&this.told.scan===t.scan)return;this.told={...i,scan:t.scan};const r=this.aimed(i);e.over(r),this.hand=!!r&&getComputedStyle(r.element).cursor==="pointer"}answers=(e,t)=>{if(!(this.host.contains(e)||e===document.body||Gr(e)||this.stage.carries(e))){if(or(e))return void od(e,i=>this.stage.flat(i,e));Qy(e,i=>this.stage.flat(i,e,!1),this.hovers.whole,t)&&this.again(!1,!0)}};sweeping=!1;sweeps=0;sweep=async()=>{const{scroller:e,track:t}=this;if(this.sweeping||this.waking||this.sweeps<1||this.late()||this.inScene())return;const i=window.innerHeight*.85;if(e.most<40)return;this.sweeps--,this.sweeping=!0,na(1500);let r=e.top,s=!1;const a=performance.now(),o=()=>new Promise(l=>requestAnimationFrame(l));await o(),await o(),e.top<r-i/3&&(r=e.top);for(let l=r>i/2?0:i,h=0;h<15;l+=i,h++){const c=e.most;if(e.to(Math.min(l,c)),this.put=e.top,this.walked=performance.now(),await o(),await o(),Ld(e),this.abort.signal.aborted||this.halted>a)return;if(Math.abs(e.top-this.put)>i/3&&([r,s]=[e.top,!0]),l>=c||performance.now()-a>1200||this.went>a)break}!s&&this.root.dataset.phase==="open"&&(r=Math.min(t.scrollTop,e.most)),e.to(r),this.put=e.top,this.walked=performance.now(),await o(),this.sweeping=!1,s&&(this.jump=r,this.land())};halt(){!this.sweeping&&!this.strolling||(this.halted=performance.now(),this.sweeping=this.waking=this.strolling=!1,this.scroller.to(Math.min(this.track.scrollTop,this.scroller.most)),this.put=this.scroller.top,this.rewake())}halted=-1e4;settledIn=-1e4;async arrived(){if(this.late())return;const e=this.went;if(await this.sweep(),!(e!==this.went||this.abort.signal.aborted||this.settledIn===e)){if(this.acts.leaves||this.sweeping||this.waking)return void this.waits.push(window.setTimeout(()=>e===this.went&&void this.arrived(),900));this.settledIn=e,this.unbar(),this.unbar=Ah(),this.stage.loosen()&&this.again(!1,!0)}}woken=0;walked=-1e4;strolling=!1;wake=async()=>{const{scroller:e}=this,t=performance.now();if(this.sweeping||this.late()||this.inScene()||t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,r=e.top,s=Math.min(e.most,i*14);if(s<40)return;na(2e3);const a=h=>{e.to(h),this.put=e.top,this.walked=performance.now()};if(this.waking=this.strolling=!0,r>i/2&&!this.gone&&(a(0),await new Promise(h=>setTimeout(h,400)),this.halted>t))return;const o=h=>h.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(h=>{const{top:c,bottom:u,width:d,height:p}=h.getBoundingClientRect();return u>0&&c<window.innerHeight&&d>80&&p>60&&o(h)>3&&o(h)<200});for(const h of[!1,!0]){if(h&&l.filter(u=>!u.isConnected||o(u)<2).length<2)break;this.waking=!h;let c=h?i:Math.max(i,this.gone);for(;c<s+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.moved>t||this.pressed>t||performance.now()-t>(h?9e3:1500));c+=i){if(a(Math.min(c,s)),await new Promise(u=>requestAnimationFrame(()=>requestAnimationFrame(u))),this.halted>t)return;if(Ld(e),!!h){if(await new Promise(u=>setTimeout(u,320)),this.halted>t)return;if(this.moved>t||this.pressed>t)break;this.stage.glance(),this.again(!1,!0)}}h||(this.gone=c<s+i?c:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),(this.pressed<t||Math.abs(e.top-this.put)<1)&&a(this.moved>t||this.pressed>t?Math.min(this.track.scrollTop,e.most):r);for(const h of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0),!(h<1e3||this.sweeping||!this.strolling)&&(this.strolling=!1,performance.now()-this.moved>300&&this.sync())},h))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),clearTimeout(this.naming),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),X1(),this.panes.dispose(),this.fronts.dispose(),this.hovers.dispose(),this.stage.dispose(),this.acts.dispose(),Lt.at=ri.at=null,this.host.remove(),this.unbar(),this.rename(),Oa?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+e.scan.holds.reduce((s,{by:a})=>s+a,0)+this.root.clientHeight}px`;const i=e.scan.sections.map(s=>s.name);[...t.querySelectorAll(".name")].map(s=>s.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((s,a)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=s,o.querySelector("button").addEventListener("click",()=>this.goTo(a)),a===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const r=[t,this.back].map(s=>s.getBoundingClientRect()).filter(s=>s.width);e.keepClear(r.map(s=>({x0:s.left,y0:s.top,x1:s.right,y1:s.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(s=>s.getBoundingClientRect()).filter(s=>s.width).map(s=>({x:s.x+s.width/2,y:s.y+s.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:Vh(this.stage.scan.holds,this.stage.scrollFor(e));this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};led=-1e4;trailed=-1;leads=()=>Math.abs(this.track.scrollTop-this.trailed)<2&&performance.now()-this.led<2e3;gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;missed=!1;plays=!1;along=ta();steps={n:0,sum:0};pace(e){const t=e-this.paced;this.paced=e,!(!this.along||this.settings.debug||t>200||e-this.moved>100)&&(this.steps.n++,this.steps.sum+=t,!(this.steps.n<90)&&(this.steps.sum/this.steps.n>26&&(this.along=!1),this.steps={n:0,sum:0}))}paced=0;inScene=()=>!!Gh(this.stage.scan?.holds??[],this.track.scrollTop);again=(e=!1,t=!1,i=0)=>{if(this.ready&&this.root.dataset.phase==="loading"&&(this.missed=!0),!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const r=performance.now(),s=r+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-r):e?140:350*2**this.busy));this.timer&&this.due<=s&&!e||(clearTimeout(this.timer),this.due=s,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&(this.coming||this.acts.busy)&&this.kept<50)return this.kept++,this.again(e,t,90);if(this.kept=0,this.sweeping||this.waking&&this.stage.scan?.scene)return this.again(e,t,40);if(!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const a=performance.now()-this.moved,o=aM+(this.stage.hard>200?Math.min(1500,this.stage.hard*1.5):0),l=()=>!this.plays&&performance.now()-this.pressed>1500&&performance.now()-this.moved<o;if(l()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,o-a),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1,this.renew();const h=performance.now(),c=this.stage.refresh(e,l);this.watch?.takeRecords();const u=await c;if(u===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-h,this.busy=u&&!e&&!t?Math.min(5,this.busy+1):0,u&&this.arrange(),this.land(),u&&performance.now()-this.went<(this.settledIn===this.went?5e3:2e4)&&this.arrived()},s-r))};begin(){const{acts:e,stage:t}=this;if(this.sweeping)return;if(this.waking||this.root.dataset.phase!=="open")return e.clear(e.found);const i=e.found.filter(r=>t.shows(r.element));i.length&&t.set(i),e.found.length&&!e.leaves&&this.arrive()}renew(){const e=this.scroller.root;this.scroller.renew(this.settings.scroller)&&(this.grown?.unobserve(e),this.grown?.observe(this.scroller.root))}coming=!1;async arrive(){if(this.coming)return;this.coming=!0,clearTimeout(this.timer),this.timer=0,this.changed=!1,this.renew();const e=this.stage.refresh();this.watch?.takeRecords();const t=await e;this.lastRead=performance.now(),this.coming=!1,t&&this.arrange(),this.land(),performance.now()-this.went<(this.settledIn===this.went?5e3:2e4)&&this.arrived()}finish(){if(this.acts.all.some(e=>e.leaving))return void this.arrive();this.acts.clear(),this.stage.act(),this.again(!1,!0)}jump=-1;land(){this.jump<0||(this.track.scrollTo({top:this.jump,behavior:"instant"}),this.jump=-1)}went=-1e4;moveOn(){if(this.address===location.href)return;const[e,t]=[new URL(this.address),location];if(this.address=location.href,e.pathname===t.pathname&&e.search===t.search)return;this.went=this.stage.turned=performance.now(),this.busy=this.named=0,this.stage.hold(),this.hovers.renew(),this.acts.wake(3e3),this.overlay.leave(),this.sweeps=3;const i=this.stage.scan.ops.flatMap(r=>r.kind==="text"&&r.element&&r.text.trim().length>2&&!r.element.closest("nav,header,footer")?[[r.element,r.text.trim()]]:[]);this.old=i.length>5?i.slice(0,60):null,this.rewake()}old=null;late(){const{old:e}=this;if(!e)return!1;const t=performance.now();return t-this.went<3e4&&e.filter(([i,r])=>i.isConnected&&i.textContent.includes(r)).length>e.length*.7?!0:(this.old=null,t-this.went>300&&(this.went=this.stage.turned=t,this.sweeps=3,this.rewake()),!1)}settle(e,t=!1){if(Gr(e)||this.stage.carries(e))return!1;const i=Hl(e),r=od(e,s=>this.stage.flat(s,e,!i),t,i);return r==="found"&&this.again(!1,!0),r==="known"&&this.named<3&&e.closest("h1,h2")&&(clearTimeout(this.naming),this.naming=window.setTimeout(()=>{this.named++,this.again(!0,!0)},900)),r==="known"}naming=0;named=0;answer(e=!1){na(1500),this.acts.wake(),this.pressed=performance.now(),ri.touched=0,this.waking=this.strolling=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),e||this.again(!1,!0);const{scan:t}=this.stage,i=new Set(t.ops.map(Xp));this.waits.push(window.setTimeout(()=>{const r=os(this.stage.scan.holds,this.scroller.top)+this.stage.scan.parts[0].shift;(this.stage.scan===t?[]:this.stage.scan.ops.filter(s=>!s.mover&&!i.has(Xp(s))&&(s.y>r+window.innerHeight||s.y+s.h<r))).length>3&&this.rewake()},1100));for(const r of e?[900,1600]:[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),r))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&gd(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&xd(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}kept=0;held=0;watch;grown;listen(){const{root:e,stage:t,overlay:i,track:r,scroller:s}=this,{signal:a}=this.abort;r.addEventListener("scroll",()=>{if(this.stirred=this.moved=performance.now(),t.moved=this.moved,na(700),this.plays=this.inScene(),this.plays){this.halt(),performance.now()>Math.max(this.gliding,this.led+450)&&!this.leads()&&this.sync();const T=Gh(t.scan.holds,r.scrollTop);(!T||!t.strips.livesIn(T.element))&&this.again(!1,!0)}else this.along&&!this.sweeping&&!this.waking&&!this.strolling&&performance.now()>Math.max(this.gliding,this.led+450)&&!this.leads()&&this.sync();clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.leads()||this.sync();const T=t.scan?.known;if(T&&(T.from>0&&r.scrollTop<T.from+innerHeight*6||r.scrollTop>T.to-innerHeight*8))return this.again(!1,!0);(this.changed||document.getAnimations().some(L=>L.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now(),this.led+450-performance.now()))},{signal:a,passive:!0}),window.addEventListener("scroll",T=>{if(T.target!==(s.inner?s.root:document))return;const L=performance.now()-this.pressed,D=!this.sweeping&&(s.top<1&&this.put>40?L<4e3:L<700&&Math.abs(s.top-this.put)>40);if(this.fronts.open||Math.abs(s.top-this.put)<1||!D&&(this.sweeping||this.strolling||performance.now()-this.walked<500))return;this.put=-1;const I=performance.now(),O=Math.abs(s.top-Math.min(r.scrollTop,s.most));if(!(O<=1||I-this.hands<300)){if(this.led=I,this.moveOn(),I-this.went<1200){if(this.acts.leaves)return r.scrollTo({top:s.top,behavior:"instant"});this.jump=s.top,this.waits.push(window.setTimeout(()=>this.land(),1500));return}O>140&&(this.gliding=I+900),r.scrollTo({top:s.top,behavior:I<this.gliding&&!this.reduced?"smooth":"instant"}),this.trailed=r.scrollTop}},{signal:a,capture:!0,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const T of["wheel","touchmove"])e.addEventListener(T,o,{signal:a,passive:!0});const l=T=>({x:T.clientX,y:T.clientY});let h=null,c=0;const u=(T,L)=>{const D=h??t.scrolls(L);D&&(h||D.style.setProperty("scroll-snap-type","none"),h=D,D.scrollBy({left:T,behavior:"instant"}),clearTimeout(c),c=window.setTimeout(()=>{h=null,D.style.removeProperty("scroll-snap-type")},180))},d=(T,L,D)=>{if(this.scroller.most>=4||this.fronts.open)return;const{x:I,y:O}=t.beneath(l(T)),z=document.elementsFromPoint(I,O).find(K=>!this.host.contains(K))??document.body;let F=z;for(;F&&!(F.scrollHeight>F.clientHeight+4&&/auto|scroll/.test(getComputedStyle(F).overflowY));)F=F.parentElement;z.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,composed:!0,deltaX:L,deltaY:D,clientX:I,clientY:O,view:window}))&&F&&F!==document.documentElement&&F!==document.body&&F.scrollBy({top:D,behavior:"instant"})};e.addEventListener("wheel",T=>{Math.abs(T.deltaX)>Math.abs(T.deltaY)*1.2&&u(T.deltaX,l(T)),d(T,T.deltaX,T.deltaY)},{signal:a,passive:!0});let p=null;e.addEventListener("touchstart",({touches:[T]})=>p={x:T.clientX,y:T.clientY,sideways:!1},{signal:a,passive:!0}),e.addEventListener("touchmove",({touches:[T]})=>{if(!p)return;const[L,D]=[T.clientX-p.x,T.clientY-p.y];!p.sideways&&Math.abs(L)<Math.max(8,Math.abs(D)*1.5)||(u(-L,{x:p.x,y:p.y}),p={x:T.clientX,y:T.clientY,sideways:!0})},{signal:a,passive:!0}),r.addEventListener("pointerdown",o,{signal:a});let f=0,v=0;window.addEventListener("keydown",()=>this.fronts.expect(),{signal:a,capture:!0}),window.addEventListener("keydown",T=>{const L=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(T.key)&&(T.key!==" "||L)||(o(),T.ctrlKey||T.metaKey||T.altKey||T.defaultPrevented))return;T.preventDefault();const D=r.scrollHeight-r.clientHeight,I=r.clientHeight*.875,O=T.timeStamp-v<400?f:r.scrollTop,z={ArrowUp:-40,ArrowDown:40,PageUp:-I,PageDown:I," ":T.shiftKey?-I:I,Home:-D,End:D}[T.key];f=Math.max(0,Math.min(D,O+(T.key==="Home"||T.key==="End"?z*2:z))),v=T.timeStamp,r.scrollTo({top:f,behavior:this.reduced?"instant":"smooth"})},{signal:a,capture:!0});const m=T=>T.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",T=>{if(T.pointerType!=="mouse")return;this.stirred=performance.now();const L=l(T),D=i.noteAt(L);this.over=m(T)?null:L,t.setPointer(m(T)||D?null:L),D?t.point(D.link):m(T)&&t.point(-1)},{signal:a}),e.addEventListener("pointerdown",T=>{if(this.holding=null,T.pointerType!=="mouse"||T.button!==0||m(T)||this.root.dataset.phase!=="open"||this.fronts.open)return;const L=l(T);if(this.panes.at(L)||i.noteAt(L))return;const D=t.pick(L).link,I=t.scan.links[D];if(I&&(I.field||I.element.ownerDocument!==document))return;const O=this.aimed(L);O&&(this.halt(),this.holding={index:D,on:O,x:L.x,y:L.y},this.fronts.expect(),this.hovers.press(O,T))},{signal:a}),window.addEventListener("pointerup",T=>{this.hovers.pressing&&this.hovers.release(t.under(l(T)),T)},{signal:a,capture:!0}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:a});for(const T of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(T,L=>L.stopPropagation(),{signal:a,passive:!0});for(const T of["click","auxclick"])e.addEventListener(T,L=>{if(m(L)||T==="auxclick"&&L.button!==1)return;const D=l(L),I=T==="click"&&this.panes.at(D);if(I)return this.panes.bring(I);const{holding:O}=this;if(this.holding=null,O&&T==="click"&&Math.hypot(O.x-D.x,O.y-D.y)>6)return this.answer();this.heard=!!O,this.press(O?.index??i.noteAt(D)?.link??t.pick(D).link,L,O?.on??t.under(D)),this.heard=!1},{signal:a});document.addEventListener("click",()=>this.acts.wake(),{signal:a,capture:!0}),document.addEventListener("focusin",T=>{if(this.host.contains(T.target))return;t.setPointer(null);const L=t.scan.links.findIndex(I=>I.element===T.target);t.point(L);const D=t.scan.links[L]&&Ul(t.scan.links[L]);D?.w&&r.scrollTo({top:Vh(t.scan.holds,D.y-e.clientHeight*.45),behavior:this.reduced?"instant":"smooth"})},{signal:a}),this.back.addEventListener("click",this.close,{signal:a});const g=T=>{T.key!=="Escape"||T.defaultPrevented||this.fronts.open||(this.panes.inFront?this.panes.release():this.close())};this.host.addEventListener("keydown",g,{signal:a}),window.addEventListener("keydown",T=>T.target!==this.host&&g(T),{signal:a});const M=new ResizeObserver(()=>{const T=`${e.clientWidth} ${e.clientHeight} ${s.height}`;if(T===S)return;const L=!S;S=T;const D=`${e.clientWidth} ${e.clientHeight}`;!L&&D!==y&&this.panes.dispose(),y=D,ka(this.settings).resize(),L||this.again(!0)});let S="",y="";M.observe(e),M.observe(document.body),s.inner?M.observe(s.root):M.observe(document.documentElement),this.grown=M;const w=new MutationObserver(T=>{if(this.moveOn(),this.late(),this.root.dataset.phase==="open"&&!this.waking){const D=performance.now()-this.moved<500;for(const I of T)this.host.contains(I.target)||this.fronts.own(I)||(D&&this.along&&I.type==="attributes"&&I.target!==document.documentElement&&I.target!==document.body&&!this.follows.has(I.target)&&!Gr(I.target)&&i_(I.target)&&this.again(!1,!0),this.hovers.answering&&I.type==="attributes"&&I.target.nodeType===1&&/^(style|class|data-state)$/.test(I.attributeName)&&!this.follows.has(I.target)&&lM(I.target)&&this.answers(I.target,!1),I.addedNodes.length?this.acts.enter(I.addedNodes):I.attributeName==="style"&&!this.follows.has(I.target)&&this.acts.note(I.target))}const L=T.filter(D=>this.panes.own(D)||this.fronts.own(D)?!1:D.attributeName!=="style"||D.target===document.documentElement?!0:this.host.contains(D.target)||hf(D.target)||Vi.has(D.target)?!1:or(D.target)?!0:this.follows.has(D.target)?!1:(g_(D.target)&&this.again(!1,!0),!v_(D.target))).filter(D=>{const I=D.target.nodeType===1?D.target:D.target.parentElement;if(!I||this.host.contains(I)||I===document.documentElement||I===document.body)return!0;const O=D.type==="attributes"&&qp.includes(D.attributeName);return!this.settle(D.type==="childList"?I.firstElementChild??I:I,O)&&!O});L.some(D=>!this.host.contains(D.target)&&!D.target.closest?.("[data-curved-3d-ignore]"))&&this.again(!1,performance.now()-this.went<1200&&L.some(D=>D.type==="childList"))});this.watch=w;const E=()=>{w.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state",...ta()?qp:[]]}),w.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})};E();let{body:_}=document;const x=new MutationObserver(()=>{if(document.body===_||!document.body)return;M.unobserve(_),{body:_}=document;const{scrollTop:T}=r;_.append(this.host),w.disconnect(),E(),M.observe(_),this.unbar=Ah(),s.renew(this.settings.scroller),this.moveOn(),this.acts.enter(_.childNodes),r.scrollTo({top:this.went>performance.now()-200?s.top:T,behavior:"instant"}),r.focus({preventScroll:!0}),this.again(!1,!0)});x.observe(document.documentElement,{childList:!0}),this.observers.push(x);const A=new WeakMap,P=window.setInterval(()=>{for(const T of this.stage.scan?.ops??[]){if(T.kind!=="image"||T.live?.tagName!=="CANVAS"||T.turn||!T.live.isConnected)continue;const L=T.live.getBoundingClientRect().width,D=A.get(T.live)??{was:L,times:0};A.set(T.live,D),!(Math.abs(D.was-L)<4||D.times>3)&&(Object.assign(D,{was:L,times:D.times+1}),this.again(!1,!0))}x_()&&this.again(!1,!0);for(const T of document.getAnimations()){const{effect:L}=T,{target:D,pseudoElement:I}=L??{};tn(T)&&D&&!I&&!this.host.contains(D)&&L.getComputedTiming().iterations!==1/0&&this.settle(D)}},300);for(const T of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])document.addEventListener(T,L=>{this.host.contains(L.target)||or(L.target)||(this.acts.wake(200),!(L instanceof TransitionEvent&&this.follows.has(L.target)&&/transform|translate|scale|opacity/.test(L.propertyName))&&(L instanceof TransitionEvent&&!/transform|translate|height|opacity|display|filter/.test(L.propertyName)||this.again(!1,!0)))},{signal:a,passive:!0});document.addEventListener("scroll",T=>{const L=T.target;L.nodeType===1&&L!==s.root&&!this.host.contains(L)&&E_(L)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.addEventListener("transitionrun",T=>{const L=T.target;T.propertyName==="opacity"&&!this.host.contains(L)&&T_(L)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.addEventListener("load",T=>{const{currentSrc:L}=T.target;L&&yr.retry(L)},{signal:a,capture:!0}),V1(()=>this.again(!1,!0)),document.addEventListener("playing",T=>{const L=T.target.parentElement?.querySelector(":scope>img,:scope>picture");if(L&&t.scan.ops.some(D=>D.element&&L.contains(D.element)))for(const D of[250,900])this.waits.push(window.setTimeout(()=>this.again(!1,!0),D));!this.host.contains(T.target)&&!vi(t.scan.ops).some(D=>D.kind==="image"&&!!D.live&&rp(D.live)===T.target)&&this.again(!1,!0)},{signal:a,capture:!0}),this.observers.push(M,w,{disconnect:()=>clearInterval(P)})}press(e,t,i=null){this.halt(),this.hands=0;const r=this.stage.scan.links[e];if(!r)return t.type==="click"&&this.tap(i?.element??document.body,t,i),this.answer();const{element:s,field:a}=r;if(a&&s.ownerDocument===document){this.close(),this.closed.then(()=>s.focus());return}const{ctrlKey:o,metaKey:l,shiftKey:h,altKey:c,button:u}=t;if(s.ownerDocument!==document){const p=s.closest("a[href]");if(!p)return s.click(),this.answer();const f=document.createElement("a");return f.href=p.href,f.target=p.target,f.rel=p.rel,document.body.append(f),f.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:o,metaKey:l,shiftKey:h,altKey:c,button:u})),f.remove()}this.tap(i&&s.contains(i.element)?i.element:s,t,i&&s.contains(i.element)?i:null);const d=s.closest("a[href]");this.answer(!!d&&d.origin===location.origin&&d.pathname!==location.pathname)}tap(e,{ctrlKey:t,metaKey:i,shiftKey:r,altKey:s,button:a},o=null){this.fronts.expect(),this.hovers.expect();const{x:l,y:h}=o??jp(e),c={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:r,altKey:s,button:a,clientX:l,clientY:h};if(this.heard)return void e.dispatchEvent(new MouseEvent("click",c));const u={...c,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...u,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...c,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",u)),e.dispatchEvent(new MouseEvent("mouseup",c)),e.dispatchEvent(new MouseEvent("click",c))}holding=null;heard=!1;report(){const{stage:e}=this,{scan:t,cost:i}=e,r={};for(const a of t.solids)r[a.kind]=(r[a.kind]??0)+1;const s=ka(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},pages:t.parts.length,sections:t.sections.map(a=>({name:a.name,at:Math.round(a.y),lines:a.targets.map(o=>[Math.round(o.x),Math.round(o.y)])})),raised:{...r,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...yr.blocked]},notes:[...new Set(t.remarks),...s.map(a=>`page not opened: ${a}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}words(){const e=t=>{if(t.kind==="text")return t.text;const i=t.kind==="image"?t.live?.getRootNode():null;return i instanceof ShadowRoot?i.host.textContent??"":""};return vi(this.stage.scan.ops).map(e).join(" ")}}export{dM as View,uM as warm};
