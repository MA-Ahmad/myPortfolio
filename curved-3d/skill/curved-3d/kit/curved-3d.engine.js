/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const An=new WeakMap,rn=new WeakSet,ma=new WeakMap,Kd=9e3,Zd=r=>performance.now()-(ma.get(r)??-1e6)<Kd,Jd=r=>[r,...r.children].some(e=>rn.has(e)),Qd=r=>{const e=ga.get(r);return An.get(r)??(e&&hr(r)?e:r)},ep=420,tp=6e3,ip=[90,700,1600,3200];let Ai=null;function sh(r,e){if(e.every((i,n)=>n%4!==3||i===0))return!0;if(r.tagName!=="CANVAS"||!e.every((i,n)=>i===(n%4===3?255:0)))return!1;const t=r;try{return t.getContext("2d")?!1:!(t.getContext("webgl2")??t.getContext("webgl"))?.getContextAttributes()?.preserveDrawingBuffer}catch{return!1}}function hr(r){Ai??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Ai.clearRect(0,0,24,24);try{return Ai.drawImage(r,0,0,24,24),sh(r,Ai.getImageData(0,0,24,24).data)}catch{return!1}}const ga=new WeakMap;function np(r,e){const t=r.width*r.height;if(!t||An.has(r)||rn.has(r))return r;const i=ga.get(r);if(!e)return i&&hr(r)?i:r;if(t>4e6||hr(r))return r;const n=i&&i.width===r.width&&i.height===r.height?i:Object.assign(document.createElement("canvas"),{width:r.width,height:r.height}),s=n.getContext("2d");return s.clearRect(0,0,n.width,n.height),s.drawImage(r,0,0),ga.set(r,n),r}const ah=new WeakMap;function rp(r,e){if(!r.width||!r.height||!r.isConnected)return!1;Ai??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Ai.clearRect(0,0,24,24);let t;try{Ai.drawImage(r,0,0,24,24),{data:t}=Ai.getImageData(0,0,24,24)}catch{return Ai=null,!1}if(sh(r,t))return!1;const i=String.fromCharCode(...t);if(ah.get(r)===i&&!e)return!1;ah.set(r,i);const n=An.get(r)??(rn.has(r)||ma.has(r)?document.createElement("canvas"):null);if(n){(n.width!==r.width||n.height!==r.height)&&([n.width,n.height]=[r.width,r.height]);const s=n.getContext("2d");s.clearRect(0,0,n.width,n.height),s.drawImage(r,0,0),An.set(r,n)}return!0}function sp(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||An.has(t)||rn.has(t)||Zd(t))return;rn.add(t);const i=t;return!i.width||!i.height||!hr(i)?void rn.delete(t):new Promise(n=>{const s=i.ownerDocument.defaultView;let a=!1;const o=[i,i.parentElement].filter(g=>g!==null),l=o.map(g=>g.getAttribute("style")),h=()=>o.forEach((g,f)=>l[f]===null?g.removeAttribute("style"):g.setAttribute("style",l[f])),u=()=>{a||(a=!0,rn.delete(i),p.disconnect(),h(),n())};let c=!0;const d=()=>{if(a||hr(i))return;const g=document.createElement("canvas");[g.width,g.height]=[i.width,i.height],g.getContext("2d").drawImage(i,0,0),An.set(i,g),c||e(i),u()},p=new s.ResizeObserver(()=>{d(),s.requestAnimationFrame(d)});o.forEach(g=>p.observe(g));const m=()=>{a||s.requestAnimationFrame(()=>{d(),setTimeout(m)})};m();const x=()=>{if(!a){s.dispatchEvent(new s.Event("resize"));for(const g of o)g!==i&&(g.style.width=`${g.getBoundingClientRect().width-1}px`);setTimeout(()=>!a&&h(),90)}};for(const g of ip)setTimeout(x,g);setTimeout(()=>{c=!1,n()},ep),setTimeout(()=>{a||ma.set(i,performance.now()),u()},tp)})}))}const oh=33,ap=300,lh=4,va=8,op=24e6,xa=()=>window.ImageDecoder;class lp{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>op)throw new Error;const n=this.decoder=new(xa())({data:i,type:"image/gif"});if(await Promise.all([n.tracks.ready,n.completed]),this.count=n.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:n}=this;n.width!==i.displayWidth&&([n.width,n.height]=[i.displayWidth,i.displayHeight]);const s=n.getContext("2d");s.clearRect(0,0,n.width,n.height),s.drawImage(i,0,0);const a=(i.duration??0)/1e3;this.due=performance.now()+(a>10?a:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class hp{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.group||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||ir(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!xa()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),n=[];for(const s of e.filter(a=>a.next<=t).sort((a,o)=>a.next-o.next)){if(performance.now()-i>lh)break;const{op:a}=s;if(!a.live){let l=this.reels.get(a.src);l||this.reels.set(a.src,l=new lp(a.src)),l.dead?s.next=1/0:l.turn(t)&&(s.time=t,s.paint({...a,src:"",live:l.canvas}),s.next=t+s.cost*va);continue}if(a.live.tagName==="CANVAS"){n.push(s);continue}const o=a.live;c_(o),s.next=t+Math.max(oh,s.cost*va),!(o.readyState<2||s.ready&&o.currentTime===s.time)&&(s.time=o.currentTime,s.paint(a))}!n.length||this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const s=performance.now();for(const a of n){if(performance.now()-s>lh)break;const o=performance.now(),l=rp(a.op.live,!a.ready);a.rest=l?0:a.rest+1,a.next=o+(a.rest>6?ap:Math.max(oh,a.cost*va)),l&&a.paint(a.op)}})))}}const Gr=new WeakMap,hh=(r,e)=>{const[t,i]=[r.x+r.w/2,r.y+r.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},Wr=(r,e)=>Math.abs(r.w-e.w)<8&&Math.abs(r.h-e.h)<8,cp=(r,e)=>{const[t,i]=[Math.max(r.y,...r.clips.map(a=>a.y)),Math.max(r.x,...r.clips.map(a=>a.x))],[n,s]=[Math.min(r.y+r.h,...r.clips.map(a=>a.y+a.h)),Math.min(r.x+r.w,...r.clips.map(a=>a.x+a.w))];return n-t>e.h*1.6||s-i>e.w*1.6},up=(r,e)=>{const t=r.mover?.element??r.element;return!t||e.contains(t)||t.contains(e)},dp=(r,e)=>hh(r,e)&&!cp(r,e)&&!Wr(r,e)&&r.clips.every(t=>t.x<r.x+r.w&&t.x+t.w>r.x&&t.y<Math.min(r.y+r.h,e.y+e.h)&&t.y+t.h>Math.max(r.y,e.y));function ch(r,e,t){if(!e&&!t)return r;const i=s=>({...s,x:s.x+e,y:s.y+t}),n={...i(r),clips:r.clips.map(i),masks:r.masks?.map(i)};return n.kind==="text"&&(n.over&&=i(n.over),n.baseline+=t,n.lines=n.lines.map(s=>({...s,y:s.y+t}))),n}function pp(r){const e=r.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=f=>{for(;f;f=f.on)if(f===t)return!0;return!1},n=r.ops.filter(f=>dp(f,t)&&up(f,t.element)),s=r.solids.filter(f=>f!==t&&i(f)),a=r.cuts.filter(f=>i(f.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:n.flatMap(f=>f.mover?.again?f.mover.ops:f.mover?[]:[f]),solids:s,cuts:a,bare:0}),l=Gr.get(t.element),h=performance.now(),u=n.reduce((f,v)=>f+(v.mover?v.mover.ops.length:1),0)+s.length+a.length;if(u&&(!l||!Wr(l,t)||u>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){Gr.set(t.element,o());continue}if(!l||!Wr(l,t))continue;const c=t.element.getBoundingClientRect();if(!(c.bottom>0&&c.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(h-(l.bare||=h)>1200){u?Gr.set(t.element,o()):Gr.delete(t.element);continue}if(u){const[f,v,b]=[new Set(n),new Set(s),new Set(a)];r.ops=r.ops.filter(y=>!f.has(y)),r.solids=r.solids.filter(y=>!v.has(y)),r.cuts=r.cuts.filter(y=>!b.has(y))}const[d,p]=[t.x-l.x,t.y-l.y],m=new Map;for(const f of l.solids)m.set(f,{...f,x:f.x+d,y:f.y+p,cy:f.cy+p,link:t.link});for(const f of m.values())f&&(f.on=m.get(f.on)??t);let x=-1;r.ops.forEach((f,v)=>{hh(f,t)&&Wr(f,t)&&(x=v)});const g=new Map(l.ops.map(f=>[f,ch(f,d,p)]));r.ops.splice(x+1||r.ops.length,0,...g.values()),r.solids.push(...m.values()),r.cuts.push(...l.cuts.map(f=>({...f,op:g.get(f.op)??ch(f.op,d,p),cy:f.cy+p,link:t.link,on:m.get(f.on)??t})))}}const Ht=r=>r?.currentCSSZoom||1;function be(r,e){const t=r.ownerDocument.defaultView.getComputedStyle(r,e),i=Ht(r);if(i===1||r.ownerSVGElement)return t;const n=s=>s.includes("px")?s.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(a,o)=>`${parseFloat(o)*i}px`):s;return new Proxy(t,{get:(s,a)=>{const o=Reflect.get(s,a,s);return typeof o=="string"?n(o):a==="getPropertyValue"?l=>n(s.getPropertyValue(l)):typeof o=="function"?o.bind(s):o}})}const uh=({ops:r,solids:e})=>r.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(n=>t.x>=n.x-1&&t.y>=n.y-1&&t.x+t.w<=n.x+n.w+1&&t.y+t.h<=n.y+n.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(n=>n.top))}]}),Vr=new WeakMap,Xr=new WeakSet,fp=r=>Vr.get(r),mp=r=>Xr.has(r),gp=(r,{w:e,h:t})=>r.ownerDocument===document&&"showPopover"in r&&!r.hasAttribute("popover")&&e>=160&&t>=90,vp=r=>1-(1-r)**3,dh=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},ph=r=>1-dh(-.05,.17,r)*(1+(.78-1)*dh(.72,1.05,r)),xp=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${ph(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,yp=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${(1-ph(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function fh(r,e,t,[i,n,s,a]){const[o,l,h,u]=[n.x-s.x,a.x-s.x,n.y-s.y,a.y-s.y],[c,d]=[i.x-n.x+s.x-a.x,i.y-n.y+s.y-a.y],p=o*u-l*h||1e-9,m=(c*u-l*d)/p,x=(o*d-c*h)/p,[g,f,v]=[(n.x-i.x+m*n.x)/r,(n.y-i.y+m*n.y)/r,m/r],[b,y,w]=[(a.x-i.x+x*a.x)/t,(a.y-i.y+x*a.y)/t,x/t];return`matrix3d(${[g,f,0,v,b,y,0,w,0,0,1,0,i.x-b*e,i.y-y*e,0,1-w*e].map(S=>S.toFixed(9)).join(",")})`}class _p{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(Xr.has(e.target)||Vr.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>Vr.has(i))}set(e,t,i){const{style:n}=e.frame,s=e.ours.get(t);s?s.mine=i:e.ours.set(t,{value:n.getPropertyValue(t),priority:n.getPropertyPriority(t),mine:i}),n.setProperty(t,i,"important"),e.ours.get(t).mine=n.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[n,s]=[e.offsetWidth,e.offsetHeight],a=document.createElement("div");for(const u of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])a.style.setProperty(u,i.getPropertyValue(u));Object.assign(a.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${n}px`,height:`${s}px`,maxWidth:"100%",pointerEvents:"none"}),a.setAttribute("aria-hidden","true");const o=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(u=>[u,i.getPropertyValue(u)]),l={frame:e,place:a,box:t,w:n,h:s,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};Vr.set(a,e),Xr.add(e);for(const[u,c]of o)c&&this.set(l,u,c);const h={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${n}px`,height:`${s}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[u,c]of Object.entries(h))this.set(l,u,c);e.after(a),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:n,ours:s,watch:a}=e;a.disconnect(),n.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[o,{value:l,priority:h,mine:u}]of s)t.style.getPropertyValue(o)!==u||!t.style.getPropertyPriority(o)||(l?t.style.setProperty(o,l,h):t.style.removeProperty(o));i.remove(),Xr.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:n,seen:s}]of this.panes)if(!(s<.5||n.length<4)&&n.every((a,o)=>(n[(o+1)%4].x-a.x)*(t-a.y)-(n[(o+1)%4].y-a.y)*(e-a.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const n=this.fit(i,t);i.h*n>t.height-88&&this.set(i,"height",`${(t.height-88)/n}px`)}fit({w:e,h:t},i){const n=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(n,(i.height-150)/t),i.width<768?n:Math.min(n,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:n,view:s},a){const o=performance.now(),l=Math.min(50,o-this.last);if(this.last=o,!a.length&&!this.panes.size)return;const h=new Map(a.map(u=>[u.frame,u]));for(const u of[...this.panes.values()])(!u.frame.isConnected||!u.place.isConnected||!h.has(u.frame))&&(this.front===u&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(u));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[u,{box:c,h:d}]of h){n===1&&!this.panes.has(u)&&u.isConnected&&this.lift(u,c);const p=this.panes.get(u);if(!p)continue;p.box=c;const m=this.front===p,x=Math.max(c.y,i+t.top-60),g=Math.min(c.y+c.h,i+t.bottom+60),f=g-x>8,v=m||f&&n>.98?1:0;if(p.seen=this.reduced?v:v>p.seen?Math.min(1,p.seen+l/260):n<1?Math.max(0,p.seen-l/120):v,this.set(p,"opacity",p.seen.toFixed(3)),this.set(p,"visibility",p.seen>0?"visible":"hidden"),p.veil.style.visibility=p.seen>0&&!m?"visible":"hidden",!f&&!m)continue;const[b,y]=f?[x,g]:[c.y,c.y+c.h],w=(T,I)=>t.project(T-e.width/2,I-i,d);let S=[w(c.x,b),w(c.x+c.w,b),w(c.x+c.w,y),w(c.x,y)];const[E,_]=[(b-c.y)/c.h*p.h,(y-b)/c.h*p.h];if(m){const T=this.fit(p,s),[I,A]=[(s.width-p.w*T)/2,Math.max(72,(s.height-p.h*T)/2+22)],N=[[0,E],[p.w,E],[p.w,E+_],[0,E+_]],U=vp(this.near);S=S.map((L,k)=>({x:L.x+(I+N[k][0]*T-L.x)*U,y:L.y+(A+N[k][1]*T-L.y)*U}))}p.quad=S,this.set(p,"transform",fh(p.w,E,_,S)),p.veil.style.clipPath=`polygon(${S.map(T=>`${T.x.toFixed(1)}px ${T.y.toFixed(1)}px`).join(",")})`,p.veil.style.opacity=p.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const ya="186",wp=0,mh=1,Mp=2,qr=1,bp=2,cr=3,sn=0,Ot=1,kt=2,Ci=0,ur=1,gh=2,vh=3,xh=4,Cn=5,ri=100,Sp=101,Ep=102,Tp=103,Rp=104,Ap=200,si=201,Cp=202,Lp=203,yh=204,jt=205,Pp=206,Ip=207,Np=208,Up=209,Dp=210,Op=211,kp=212,Fp=213,Bp=214,_a=0,wa=1,Ma=2,dr=3,ba=4,Sa=5,Ea=6,Ta=7,_h=0,zp=1,Hp=2,vi=0,wh=1,Mh=2,bh=3,Sh=4,Eh=5,Th=6,Rh=7,Ah=300,an=301,Ln=302,Ra=303,Aa=304,$r=306,Ca=1e3,Li=1001,La=1002,bt=1003,Gp=1004,jr=1005,St=1006,Pa=1007,Pi=1008,Yt=1009,Ch=1010,Lh=1011,pr=1012,Ia=1013,xi=1014,ai=1015,yi=1016,Na=1017,Ua=1018,fr=1020,Ph=35902,Ih=35899,Nh=1021,Uh=1022,Kt=1023,Ii=1026,on=1027,Dh=1028,Da=1029,ln=1030,Oa=1031,ka=1033,Yr=33776,Kr=33777,Zr=33778,Jr=33779,Fa=35840,Ba=35841,za=35842,Ha=35843,Ga=36196,Wa=37492,Va=37496,Xa=37488,qa=37489,Qr=37490,$a=37491,ja=37808,Ya=37809,Ka=37810,Za=37811,Ja=37812,Qa=37813,eo=37814,to=37815,io=37816,no=37817,ro=37818,so=37819,ao=37820,oo=37821,lo=36492,ho=36494,co=36495,uo=36283,po=36284,es=36285,fo=36286,Wp=3200,Oh=0,Vp=1,Xi="",Zt="srgb",mr="srgb-linear",ts="linear",at="srgb",mo=7680,kh=7682,Fh=514,Xp=519,qp=512,$p=513,jp=514,go=515,Yp=516,Kp=517,vo=518,Zp=519,Jp=35044,hn="300 es",_i=2e3,is=2001;function Qp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ns(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ef(){const r=ns("canvas");return r.style.display="block",r}const Bh={};function zh(...r){const e="THREE."+r.shift();console.log(e,...r)}function Hh(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Xe(...r){r=Hh(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function nt(...r){r=Hh(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Pn(...r){const e=r.join(" ");e in Bh||(Bh[e]=!0,Xe(...r))}function tf(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const nf={[_a]:wa,[Ma]:Ea,[ba]:Ta,[dr]:Sa,[wa]:_a,[Ea]:Ma,[Ta]:ba,[Sa]:dr};class cn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xo=Math.PI/180,yo=180/Math.PI;function gr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[r&255]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function rf(r,e){return(r%e+e)%e}function _o(r,e,t){return(1-t)*r+t*e}function vr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ft(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class et{static{et.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class In{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],h=i[n+1],u=i[n+2],c=i[n+3],d=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(c!==x||l!==d||h!==p||u!==m){let g=l*d+h*p+u*m+c*x;g<0&&(d=-d,p=-p,m=-m,x=-x,g=-g);let f=1-o;if(g<.9995){const v=Math.acos(g),b=Math.sin(v);f=Math.sin(f*v)/b,o=Math.sin(o*v)/b,l=l*f+d*o,h=h*f+p*o,u=u*f+m*o,c=c*f+x*o}else{l=l*f+d*o,h=h*f+p*o,u=u*f+m*o,c=c*f+x*o;const v=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=v,h*=v,u*=v,c*=v}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,n,s,a){const o=i[n],l=i[n+1],h=i[n+2],u=i[n+3],c=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+u*c+l*p-h*d,e[t+1]=l*m+u*d+h*c-o*p,e[t+2]=h*m+u*p+o*d-l*c,e[t+3]=u*m-o*c-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(n/2),c=o(s/2),d=l(i/2),p=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=d*u*c+h*p*m,this._y=h*p*c-d*u*m,this._z=h*u*m+d*p*c,this._w=h*u*c-d*p*m;break;case"YXZ":this._x=d*u*c+h*p*m,this._y=h*p*c-d*u*m,this._z=h*u*m-d*p*c,this._w=h*u*c+d*p*m;break;case"ZXY":this._x=d*u*c-h*p*m,this._y=h*p*c+d*u*m,this._z=h*u*m+d*p*c,this._w=h*u*c-d*p*m;break;case"ZYX":this._x=d*u*c-h*p*m,this._y=h*p*c+d*u*m,this._z=h*u*m-d*p*c,this._w=h*u*c+d*p*m;break;case"YZX":this._x=d*u*c+h*p*m,this._y=h*p*c+d*u*m,this._z=h*u*m-d*p*c,this._w=h*u*c-d*p*m;break;case"XZY":this._x=d*u*c-h*p*m,this._y=h*p*c-d*u*m,this._z=h*u*m+d*p*c,this._w=h*u*c+d*p*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],c=t[10],d=i+o+c;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-h)*p,this._z=(a-n)*p}else if(i>o&&i>c){const p=2*Math.sqrt(1+i-o-c);this._w=(u-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+h)/p}else if(o>c){const p=2*Math.sqrt(1+o-i-c);this._w=(s-h)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+c-i-o);this._w=(a-n)/p,this._x=(s+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=i*u+a*o+n*h-s*l,this._y=n*u+a*l+s*o-i*h,this._z=s*u+a*h+i*l-n*o,this._w=a*u-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{static{ee.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*n-o*i),u=2*(o*t-s*n),c=2*(s*i-a*t);return this.x=t+l*h+a*c-o*u,this.y=i+l*u+o*h-s*c,this.z=n+l*c+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wo=new ee,Gh=new In;class je{static{je.prototype.isMatrix3=!0}constructor(e,t,i,n,s,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,h)}set(e,t,i,n,s,a,o,l,h){const u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],p=i[5],m=i[8],x=n[0],g=n[3],f=n[6],v=n[1],b=n[4],y=n[7],w=n[2],S=n[5],E=n[8];return s[0]=a*x+o*v+l*w,s[3]=a*g+o*b+l*S,s[6]=a*f+o*y+l*E,s[1]=h*x+u*v+c*w,s[4]=h*g+u*b+c*S,s[7]=h*f+u*y+c*E,s[2]=d*x+p*v+m*w,s[5]=d*g+p*b+m*S,s[8]=d*f+p*y+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-i*s*u+i*o*l+n*s*h-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=u*a-o*h,d=o*l-u*s,p=h*s-a*l,m=t*c+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=c*x,e[1]=(n*h-u*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(u*t-n*l)*x,e[5]=(n*s-o*t)*x,e[6]=p*x,e[7]=(i*l-h*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-n*h,n*l,-n*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Mo=new je,Wh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){const r={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(n.r=Ni(n.r),n.g=Ni(n.g),n.b=Ni(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(n.r=Nn(n.r),n.g=Nn(n.g),n.b=Nn(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?ts:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Pn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Pn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[mr]:{primaries:e,whitePoint:i,transfer:ts,toXYZ:Wh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Wh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),r}const Qe=sf();function Ni(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Nn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Un;class af{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Un===void 0&&(Un=ns("canvas")),Un.width=e.width,Un.height=e.height;const n=Un.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Un}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ns("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ni(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let of=0;class bo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(So(n[a].image)):s.push(So(n[a]))}else s=So(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function So(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?af.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let lf=0;const Eo=new ee;class Pt extends cn{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=Li,n=Li,s=St,a=Pi,o=Kt,l=Yt,h=Pt.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=gr(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ca:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ca:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null,Pt.DEFAULT_MAPPING=Ah,Pt.DEFAULT_ANISOTROPY=1;class rt{static{rt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const a=e.elements,o=a[0],l=a[4],h=a[8],u=a[1],c=a[5],d=a[9],p=a[2],m=a[6],x=a[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(d+m)<.1&&Math.abs(o+c+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const f=(o+1)/2,v=(c+1)/2,b=(x+1)/2,y=(l+u)/4,w=(h+p)/4,S=(d+m)/4;return f>v&&f>b?f<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(f),n=y/i,s=w/i):v>b?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=y/n,s=S/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=w/s,n=S/s),this.set(i,n,s,t),this}let g=Math.sqrt((m-d)*(m-d)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(g)<.001&&(g=1),this.x=(m-d)/g,this.y=(h-p)/g,this.z=(u-l)/g,this.w=Math.acos((o+c+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hf extends cn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},s=new Pt(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends hf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xh extends Pt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cf extends Pt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class gt{static{gt.prototype.isMatrix4=!0}constructor(e,t,i,n,s,a,o,l,h,u,c,d,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,h,u,c,d,p,m,x,g)}set(e,t,i,n,s,a,o,l,h,u,c,d,p,m,x,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=u,f[10]=c,f[14]=d,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/Dn.setFromMatrixColumn(e,0).length(),s=1/Dn.setFromMatrixColumn(e,1).length(),a=1/Dn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),u=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){const d=a*u,p=a*c,m=o*u,x=o*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=p+m*h,t[5]=d-x*h,t[9]=-o*l,t[2]=x-d*h,t[6]=m+p*h,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*c,m=h*u,x=h*c;t[0]=d+x*o,t[4]=m*o-p,t[8]=a*h,t[1]=a*c,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*c,m=h*u,x=h*c;t[0]=d-x*o,t[4]=-a*c,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*c,m=o*u,x=o*c;t[0]=l*u,t[4]=m*h-p,t[8]=d*h+x,t[1]=l*c,t[5]=x*h+d,t[9]=p*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*h,m=o*l,x=o*h;t[0]=l*u,t[4]=x-d*c,t[8]=m*c+p,t[1]=c,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=p*c+m,t[10]=d-x*c}else if(e.order==="XZY"){const d=a*l,p=a*h,m=o*l,x=o*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=d*c+x,t[5]=a*u,t[9]=p*c-m,t[2]=m*c-p,t[6]=o*u,t[10]=x*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uf,e,df)}lookAt(e,t,i){const n=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),qi.crossVectors(i,Gt),qi.lengthSq()===0&&(Math.abs(i.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),qi.crossVectors(i,Gt)),qi.normalize(),rs.crossVectors(Gt,qi),n[0]=qi.x,n[4]=rs.x,n[8]=Gt.x,n[1]=qi.y,n[5]=rs.y,n[9]=Gt.y,n[2]=qi.z,n[6]=rs.z,n[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],p=i[13],m=i[2],x=i[6],g=i[10],f=i[14],v=i[3],b=i[7],y=i[11],w=i[15],S=n[0],E=n[4],_=n[8],T=n[12],I=n[1],A=n[5],N=n[9],U=n[13],L=n[2],k=n[6],B=n[10],F=n[14],Q=n[3],X=n[7],Z=n[11],ae=n[15];return s[0]=a*S+o*I+l*L+h*Q,s[4]=a*E+o*A+l*k+h*X,s[8]=a*_+o*N+l*B+h*Z,s[12]=a*T+o*U+l*F+h*ae,s[1]=u*S+c*I+d*L+p*Q,s[5]=u*E+c*A+d*k+p*X,s[9]=u*_+c*N+d*B+p*Z,s[13]=u*T+c*U+d*F+p*ae,s[2]=m*S+x*I+g*L+f*Q,s[6]=m*E+x*A+g*k+f*X,s[10]=m*_+x*N+g*B+f*Z,s[14]=m*T+x*U+g*F+f*ae,s[3]=v*S+b*I+y*L+w*Q,s[7]=v*E+b*A+y*k+w*X,s[11]=v*_+b*N+y*B+w*Z,s[15]=v*T+b*U+y*F+w*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],c=e[6],d=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15],v=l*p-h*d,b=o*p-h*c,y=o*d-l*c,w=a*p-h*u,S=a*d-l*u,E=a*c-o*u;return t*(x*v-g*b+f*y)-i*(m*v-g*w+f*S)+n*(m*b-x*w+f*E)-s*(m*y-x*S+g*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return t*(a*u-o*h)-i*(s*u-o*l)+n*(s*h-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=e[9],d=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],v=t*o-i*a,b=t*l-n*a,y=t*h-s*a,w=i*l-n*o,S=i*h-s*o,E=n*h-s*l,_=u*x-c*m,T=u*g-d*m,I=u*f-p*m,A=c*g-d*x,N=c*f-p*x,U=d*f-p*g,L=v*U-b*N+y*A+w*I-S*T+E*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return e[0]=(o*U-l*N+h*A)*k,e[1]=(n*N-i*U-s*A)*k,e[2]=(x*E-g*S+f*w)*k,e[3]=(d*S-c*E-p*w)*k,e[4]=(l*I-a*U-h*T)*k,e[5]=(t*U-n*I+s*T)*k,e[6]=(g*y-m*E-f*b)*k,e[7]=(u*E-d*y+p*b)*k,e[8]=(a*N-o*I+h*_)*k,e[9]=(i*I-t*N-s*_)*k,e[10]=(m*S-x*y+f*v)*k,e[11]=(c*y-u*S-p*v)*k,e[12]=(o*T-a*A-l*_)*k,e[13]=(t*A-i*T+n*_)*k,e[14]=(x*b-m*w-g*v)*k,e[15]=(u*w-c*b+d*v)*k,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,u=s*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,u*o+i,u*l-n*a,0,h*l-n*o,u*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,u=a+a,c=o+o,d=s*h,p=s*u,m=s*c,x=a*u,g=a*c,f=o*c,v=l*h,b=l*u,y=l*c,w=i.x,S=i.y,E=i.z;return n[0]=(1-(x+f))*w,n[1]=(p+y)*w,n[2]=(m-b)*w,n[3]=0,n[4]=(p-y)*S,n[5]=(1-(d+f))*S,n[6]=(g+v)*S,n[7]=0,n[8]=(m+b)*E,n[9]=(g-v)*E,n[10]=(1-(d+x))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Dn.set(n[0],n[1],n[2]).length();const o=Dn.set(n[4],n[5],n[6]).length(),l=Dn.set(n[8],n[9],n[10]).length();s<0&&(a=-a),li.copy(this);const h=1/a,u=1/o,c=1/l;return li.elements[0]*=h,li.elements[1]*=h,li.elements[2]*=h,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=c,li.elements[9]*=c,li.elements[10]*=c,t.setFromRotationMatrix(li),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=_i,l=!1){const h=this.elements,u=2*s/(t-e),c=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n);let m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===_i)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===is)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=_i,l=!1){const h=this.elements,u=2/(t-e),c=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n);let m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===_i)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===is)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Dn=new ee,li=new gt,uf=new ee(0,0,0),df=new ee(1,1,1),qi=new ee,rs=new ee,Gt=new ee,qh=new gt,$h=new In;class En{constructor(e=0,t=0,i=0,n=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],h=n[5],u=n[9],c=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pf=0;const Yh=new ee,On=new In,Ui=new gt,ss=new ee,xr=new ee,ff=new ee,mf=new In,Kh=new ee(1,0,0),Zh=new ee(0,1,0),Jh=new ee(0,0,1),Qh={type:"added"},gf={type:"removed"},kn={type:"childadded",child:null},To={type:"childremoved",child:null};class zt extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new ee,t=new En,i=new In,n=new ee(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new gt},normalMatrix:{value:new je}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.multiply(On),this}rotateOnWorldAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.premultiply(On),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ss.copy(e):ss.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(xr,ss,this.up):Ui.lookAt(ss,xr,this.up),this.quaternion.setFromRotationMatrix(Ui),n&&(Ui.extractRotation(n.matrixWorld),On.setFromRotationMatrix(Ui),this.quaternion.premultiply(On.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qh),kn.child=e,this.dispatchEvent(kn),kn.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gf),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qh),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const c=l[h];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),c=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const h in o){const u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zt.DEFAULT_UP=new ee(0,1,0),zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class yr extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vf={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),f=this._getHandJoint(h,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),p=.02,m=.005;h.inputState.pinching&&d>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new yr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},as={h:0,s:0,l:0};function Ao(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Qe.workingColorSpace){if(e=rf(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ao(a,s,e+1/3),this.g=Ao(a,s,e),this.b=Ao(a,s,e-1/3)}return Qe.colorSpaceToWorking(this,n),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=ec[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Qe.workingToColorSpace(At.copy(this),e),Math.round(Je(At.r*255,0,255))*65536+Math.round(Je(At.g*255,0,255))*256+Math.round(Je(At.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(At.copy(this),t);const i=At.r,n=At.g,s=At.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,h;const u=(o+a)/2;if(o===a)l=0,h=0;else{const c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case i:l=(n-s)/c+(n<s?6:0);break;case n:l=(s-i)/c+2;break;case s:l=(i-n)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Zt){Qe.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,n=At.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(as);const i=_o($i.h,as.h,t),n=_o($i.s,as.s,t),s=_o($i.l,as.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new it;it.NAMES=ec;class xf extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const hi=new ee,Di=new ee,Co=new ee,Oi=new ee,Fn=new ee,Bn=new ee,tc=new ee,Lo=new ee,Po=new ee,Io=new ee,No=new rt,Uo=new rt,Do=new rt;class fi{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),hi.subVectors(e,t),n.cross(hi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){hi.subVectors(n,t),Di.subVectors(i,t),Co.subVectors(e,t);const a=hi.dot(hi),o=hi.dot(Di),l=hi.dot(Co),h=Di.dot(Di),u=Di.dot(Co),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;const d=1/c,p=(h*l-o*u)*d,m=(a*u-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return No.setScalar(0),Uo.setScalar(0),Do.setScalar(0),No.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,i),Do.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(No,s.x),a.addScaledVector(Uo,s.y),a.addScaledVector(Do,s.z),a}static isFrontFacing(e,t,i,n){return hi.subVectors(i,t),Di.subVectors(e,t),hi.cross(Di).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),hi.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return fi.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let a,o;Fn.subVectors(n,i),Bn.subVectors(s,i),Lo.subVectors(e,i);const l=Fn.dot(Lo),h=Bn.dot(Lo);if(l<=0&&h<=0)return t.copy(i);Po.subVectors(e,n);const u=Fn.dot(Po),c=Bn.dot(Po);if(u>=0&&c<=u)return t.copy(n);const d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Fn,a);Io.subVectors(e,s);const p=Fn.dot(Io),m=Bn.dot(Io);if(m>=0&&p<=m)return t.copy(s);const x=p*h-l*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(i).addScaledVector(Bn,o);const g=u*m-p*c;if(g<=0&&c-u>=0&&p-m>=0)return tc.subVectors(s,n),o=(c-u)/(c-u+(p-m)),t.copy(n).addScaledVector(tc,o);const f=1/(g+x+d);return a=x*f,o=d*f,t.copy(i).addScaledVector(Fn,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _r{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(s,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),os.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),os.copy(i.boundingBox)),os.applyMatrix4(e.matrixWorld),this.union(os)}const n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),ls.subVectors(this.max,wr),zn.subVectors(e.a,wr),Hn.subVectors(e.b,wr),Gn.subVectors(e.c,wr),ji.subVectors(Hn,zn),Yi.subVectors(Gn,Hn),un.subVectors(zn,Gn);let t=[0,-ji.z,ji.y,0,-Yi.z,Yi.y,0,-un.z,un.y,ji.z,0,-ji.x,Yi.z,0,-Yi.x,un.z,0,-un.x,-ji.y,ji.x,0,-Yi.y,Yi.x,0,-un.y,un.x,0];return!Oo(t,zn,Hn,Gn,ls)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,zn,Hn,Gn,ls))?!1:(hs.crossVectors(ji,Yi),t=[hs.x,hs.y,hs.z],Oo(t,zn,Hn,Gn,ls))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],ci=new ee,os=new _r,zn=new ee,Hn=new ee,Gn=new ee,ji=new ee,Yi=new ee,un=new ee,wr=new ee,ls=new ee,hs=new ee,dn=new ee;function Oo(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){dn.fromArray(r,s);const o=n.x*Math.abs(dn.x)+n.y*Math.abs(dn.y)+n.z*Math.abs(dn.z),l=e.dot(dn),h=t.dot(dn),u=i.dot(dn);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}const yt=new ee,cs=new et;let yf=0;class ft extends cn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jp,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix3(e),this.setXY(t,cs.x,cs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class ic extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class nc extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ui extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}const _f=new _r,Mr=new ee,ko=new ee;class us{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_f.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Mr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(ko)),this.expandByPoint(Mr.copy(e.center).sub(ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wf=0;const Jt=new gt,Fo=new zt,Wn=new ee,Wt=new _r,br=new _r,Et=new ee;class Dt extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?nc:ic)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,i){return Jt.makeTranslation(e,t,i),this.applyMatrix4(Jt),this}scale(e,t,i){return Jt.makeScale(e,t,i),this.applyMatrix4(Jt),this}lookAt(e){return Fo.lookAt(e),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ui(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const i=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];br.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Wt.min,br.min),Wt.expandByPoint(Et),Et.addVectors(Wt.max,br.max),Wt.expandByPoint(Et)):(Wt.expandByPoint(br.min),Wt.expandByPoint(br.max))}Wt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Et.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Et));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Et.fromBufferAttribute(o,h),l&&(Wn.fromBufferAttribute(e,h),Et.add(Wn)),n=Math.max(n,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ft(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new ee,l[_]=new ee;const h=new ee,u=new ee,c=new ee,d=new et,p=new et,m=new et,x=new ee,g=new ee;function f(_,T,I){h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,T),c.fromBufferAttribute(i,I),d.fromBufferAttribute(s,_),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,I),u.sub(h),c.sub(h),p.sub(d),m.sub(d);const A=1/(p.x*m.y-m.x*p.y);isFinite(A)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(c,-p.y).multiplyScalar(A),g.copy(c).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(A),o[_].add(x),o[T].add(x),o[I].add(x),l[_].add(g),l[T].add(g),l[I].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,T=v.length;_<T;++_){const I=v[_],A=I.start,N=I.count;for(let U=A,L=A+N;U<L;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const b=new ee,y=new ee,w=new ee,S=new ee;function E(_){w.fromBufferAttribute(n,_),S.copy(w);const T=o[_];b.copy(T),b.sub(w.multiplyScalar(w.dot(T))).normalize(),y.crossVectors(S,T);const I=y.dot(l[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,I)}for(let _=0,T=v.length;_<T;++_){const I=v[_],A=I.start,N=I.count;for(let U=A,L=A+N;U<L;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const n=new ee,s=new ee,a=new ee,o=new ee,l=new ee,h=new ee,u=new ee,c=new ee;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,s),c.subVectors(n,s),u.cross(c),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),o.add(u),l.add(u),h.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),c.subVectors(n,s),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){const h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u);let p=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let f=0;f<u;f++)d[m++]=h[p++]}return new ft(d,u,c)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=e(l,i);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let u=0,c=h.length;u<c;u++){const d=h[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){const p=h[c];u.push(p.toJSON(e.data))}u.length>0&&(n[l]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const h in n){const u=n[h];this.setAttribute(h,u.clone(t))}const s=e.morphAttributes;for(const h in s){const u=[],c=s[h];for(let d=0,p=c.length;d<p;d++)u.push(c[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,u=a.length;h<u;h++){const c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bo=new ee,Mf=new ee,bf=new je;class Ki{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Bo.subVectors(i,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bf.getNormalMatrix(e),n=this.coplanarPoint(Bo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sf=0;class Sr extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=ur,this.side=sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=jt,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Fi=new ee,zo=new ee,ds=new ee,ps=new ee;class rc{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){zo.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(zo);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ds),o=ps.dot(this.direction),l=-ps.dot(ds),h=ps.lengthSq(),u=Math.abs(1-a*a);let c,d,p,m;if(u>0)if(c=a*l-o,d=a*o-l,m=s*u,c>=0)if(d>=-m)if(d<=m){const x=1/u;c*=x,d*=x,p=c*(c+a*d+2*o)+d*(a*c+d+2*l)+h}else d=s,c=Math.max(0,-(a*d+o)),p=-c*c+d*(d+2*l)+h;else d=-s,c=Math.max(0,-(a*d+o)),p=-c*c+d*(d+2*l)+h;else d<=-m?(c=Math.max(0,-(-a*s+o)),d=c>0?-s:Math.min(Math.max(-s,-l),s),p=-c*c+d*(d+2*l)+h):d<=m?(c=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(c=Math.max(0,-(a*s+o)),d=c>0?s:Math.min(Math.max(-s,-l),s),p=-c*c+d*(d+2*l)+h);else d=a>0?-s:s,c=Math.max(0,-(a*d+o)),p=-c*c+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(zo).addScaledVector(ds,d),p}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);const i=Fi.dot(this.direction),n=Fi.dot(Fi)-i*i,s=e.radius*e.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l;const h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,n=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,n=(e.min.x-d.x)*h),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),c>=0?(o=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(o=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,n,s){const a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,f=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(l),w=Math.abs(h),S=Math.abs(u);let E,_,T,I,A,N,U,L,k,B,F,Q;if(y>=w&&y>=S?(T=l,N=c,k=m,Q=f,l>=0?(E=h,_=u,I=d,A=p,U=x,L=g,B=v,F=b):(E=u,_=h,I=p,A=d,U=g,L=x,B=b,F=v)):w>=S?(T=h,N=d,k=x,Q=v,h>=0?(E=u,_=l,I=p,A=c,U=g,L=m,B=b,F=f):(E=l,_=u,I=c,A=p,U=m,L=g,B=f,F=b)):(T=u,N=p,k=g,Q=b,u>=0?(E=l,_=h,I=c,A=d,U=m,L=x,B=f,F=v):(E=h,_=l,I=d,A=c,U=x,L=m,B=v,F=f)),T===0)return null;const X=E/T,Z=_/T,ae=1/T,Ie=I-X*N,Me=A-Z*N,Ge=U-X*k,ze=L-Z*k,Ve=B-X*Q,re=F-Z*Q,oe=Ve*ze-re*Ge,we=Ie*re-Me*Ve,ke=Ge*Me-ze*Ie;if(n){if(oe<0||we<0||ke<0)return null}else if((oe<0||we<0||ke<0)&&(oe>0||we>0||ke>0))return null;const Te=oe+we+ke;if(Te===0)return null;const De=ae*(oe*N+we*k+ke*Q);return(Te>0?De<0:De>0)?null:this.at(De/Te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sc extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ac=new gt,pn=new rc,fs=new us,oc=new ee,ms=new ee,gs=new ee,vs=new ee,Ho=new ee,xs=new ee,lc=new ee,ys=new ee;class Bt extends zt{constructor(e=new Dt,t=new sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){const a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(s&&o){xs.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const u=o[l],c=s[l];u!==0&&(Ho.fromBufferAttribute(c,e),a?xs.addScaledVector(Ho,u):xs.addScaledVector(Ho.sub(t),u))}t.add(xs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fs.copy(i.boundingSphere),fs.applyMatrix4(s),pn.copy(e.ray).recast(e.near),!(fs.containsPoint(pn.origin)===!1&&(pn.intersectSphere(fs,oc)===null||pn.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(s).invert(),pn.copy(e.ray).applyMatrix4(ac),!(i.boundingBox!==null&&pn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pn)))}_computeIntersections(e,t,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,c=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],f=a[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,w=b;y<w;y+=3){const S=o.getX(y),E=o.getX(y+1),_=o.getX(y+2);n=_s(this,f,e,i,h,u,c,S,E,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){const v=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);n=_s(this,a,e,i,h,u,c,v,b,y),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],f=a[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,w=b;y<w;y+=3){const S=y,E=y+1,_=y+2;n=_s(this,f,e,i,h,u,c,S,E,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){const v=g,b=g+1,y=g+2;n=_s(this,a,e,i,h,u,c,v,b,y),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}}function Ef(r,e,t,i,n,s,a,o){let l;if(e.side===Ot?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===sn,o),l===null)return null;ys.copy(o),ys.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(ys);return h<t.near||h>t.far?null:{distance:h,point:ys.clone(),object:r}}function _s(r,e,t,i,n,s,a,o,l,h){r.getVertexPosition(o,ms),r.getVertexPosition(l,gs),r.getVertexPosition(h,vs);const u=Ef(r,e,t,i,ms,gs,vs,lc);if(u){const c=new ee;fi.getBarycoord(lc,ms,gs,vs,c),n&&(u.uv=fi.getInterpolatedAttribute(n,o,l,h,c,new et)),s&&(u.uv1=fi.getInterpolatedAttribute(s,o,l,h,c,new et)),a&&(u.normal=fi.getInterpolatedAttribute(a,o,l,h,c,new ee),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new ee,materialIndex:0};fi.getNormal(ms,gs,vs,d.normal),u.face=d,u.barycoord=c}return u}class hc extends Pt{constructor(e=null,t=1,i=1,n,s,a,o,l,h=bt,u=bt,c,d){super(null,a,o,l,h,u,n,s,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fn=new us,Tf=new et(.5,.5),ws=new ee;class cc{constructor(e=new Ki,t=new Ki,i=new Ki,n=new Ki,s=new Ki,a=new Ki){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){const n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],h=s[3],u=s[4],c=s[5],d=s[6],p=s[7],m=s[8],x=s[9],g=s[10],f=s[11],v=s[12],b=s[13],y=s[14],w=s[15];if(n[0].setComponents(h-a,p-u,f-m,w-v).normalize(),n[1].setComponents(h+a,p+u,f+m,w+v).normalize(),n[2].setComponents(h+o,p+c,f+x,w+b).normalize(),n[3].setComponents(h-o,p-c,f-x,w-b).normalize(),i)n[4].setComponents(l,d,g,y).normalize(),n[5].setComponents(h-l,p-d,f-g,w-y).normalize();else if(n[4].setComponents(h-l,p-d,f-g,w-y).normalize(),t===_i)n[5].setComponents(h+l,p+d,f+g,w+y).normalize();else if(t===is)n[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fn)}intersectsSprite(e){fn.center.set(0,0,0);const t=Tf.distanceTo(e.center);return fn.radius=.7071067811865476+t,fn.applyMatrix4(e.matrixWorld),this.intersectsSphere(fn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(ws.x=n.normal.x>0?e.max.x:e.min.x,ws.y=n.normal.y>0?e.max.y:e.min.y,ws.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ws)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rf extends Sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ms=new ee,bs=new ee,uc=new gt,Er=new rc,Ss=new us,Go=new ee,dc=new ee;class Af extends zt{constructor(e=new Dt,t=new Rf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Ms.fromBufferAttribute(t,n-1),bs.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ms.distanceTo(bs);e.setAttribute("lineDistance",new ui(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere),Ss.applyMatrix4(n),Ss.radius+=s,e.ray.intersectsSphere(Ss)===!1)return;uc.copy(n).invert(),Er.copy(e.ray).applyMatrix4(uc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=i.index,c=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,x=p-1;m<x;m+=h){const g=u.getX(m),f=u.getX(m+1),v=Es(this,e,Er,l,g,f,m);v&&t.push(v)}if(this.isLineLoop){const m=u.getX(p-1),x=u.getX(d),g=Es(this,e,Er,l,m,x,p-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,x=p-1;m<x;m+=h){const g=Es(this,e,Er,l,m,m+1,m);g&&t.push(g)}if(this.isLineLoop){const m=Es(this,e,Er,l,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){const a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}}function Es(r,e,t,i,n,s,a){const o=r.geometry.attributes.position;if(Ms.fromBufferAttribute(o,n),bs.fromBufferAttribute(o,s),t.distanceSqToSegment(Ms,bs,Go,dc)>i)return;Go.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Go);if(!(l<e.near||l>e.far))return{distance:l,point:dc.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const pc=new ee,fc=new ee;class mc extends Af{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)pc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+pc.distanceTo(fc);e.setAttribute("lineDistance",new ui(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gc extends Pt{constructor(e=[],t=an,i,n,s,a,o,l,h,u){super(e,t,i,n,s,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vc extends Pt{constructor(e,t,i,n,s,a,o,l,h){super(e,t,i,n,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tr extends Pt{constructor(e,t,i=xi,n,s,a,o=bt,l=bt,h,u=Ii,c=1){if(u!==Ii&&u!==on)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,n,s,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Cf extends Tr{constructor(e,t=xi,i=an,n,s,a=bt,o=bt,l,h=Ii){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,n,s,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xc extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Br extends Dt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],u=[],c=[];let d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ui(h,3)),this.setAttribute("normal",new ui(u,3)),this.setAttribute("uv",new ui(c,2));function m(x,g,f,v,b,y,w,S,E,_,T){const I=y/E,A=w/_,N=y/2,U=w/2,L=S/2,k=E+1,B=_+1;let F=0,Q=0;const X=new ee;for(let Z=0;Z<B;Z++){const ae=Z*A-U;for(let Ie=0;Ie<k;Ie++){const Me=Ie*I-N;X[x]=Me*v,X[g]=ae*b,X[f]=L,h.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[f]=S>0?1:-1,u.push(X.x,X.y,X.z),c.push(Ie/E),c.push(1-Z/_),F+=1}}for(let Z=0;Z<_;Z++)for(let ae=0;ae<E;ae++){const Ie=d+ae+k*Z,Me=d+ae+k*(Z+1),Ge=d+(ae+1)+k*(Z+1),ze=d+(ae+1)+k*Z;l.push(Ie,Me,ze),l.push(Me,Ge,ze),Q+=6}o.addGroup(p,Q,T),p+=Q,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class da extends Dt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),h=o+1,u=l+1,c=e/o,d=t/l,p=[],m=[],x=[],g=[];for(let f=0;f<u;f++){const v=f*d-a;for(let b=0;b<h;b++){const y=b*c-s;m.push(y,-v,0),x.push(0,0,1),g.push(b/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){const b=v+h*f,y=v+h*(f+1),w=v+1+h*(f+1),S=v+1+h*f;p.push(b,y,S),p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new ui(m,3)),this.setAttribute("normal",new ui(x,3)),this.setAttribute("uv",new ui(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.widthSegments,e.heightSegments)}}function Vn(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(yc(n))n.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(yc(n[0])){const s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Nt(r){const e={};for(let t=0;t<r.length;t++){const i=Vn(r[t]);for(const n in i)e[n]=i[n]}return e}function yc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Lf(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function _c(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Pf={clone:Vn,merge:Nt};var If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vn(e.uniforms),this.uniformsGroups=Lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(n.value);break;case"v2":this.uniforms[i].value=new et().fromArray(n.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(n.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new je().fromArray(n.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Xn extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Uf extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Df extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ts=new ee,Rs=new In,Mi=new ee;class wc extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ts,Rs,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ts,Rs,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ts,Rs,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ts,Rs,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new ee,Mc=new et,bc=new et;class Qt extends wc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Mc,bc),t.subVectors(bc,Mc)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sc extends wc{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qn=-90,$n=1;class Of extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Qt(qn,$n,e,t);n.layers=this.layers,this.add(n);const s=new Qt(qn,$n,e,t);s.layers=this.layers,this.add(s);const a=new Qt(qn,$n,e,t);a.layers=this.layers,this.add(a);const o=new Qt(qn,$n,e,t);o.layers=this.layers,this.add(o);const l=new Qt(qn,$n,e,t);l.layers=this.layers,this.add(l);const h=new Qt(qn,$n,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(const h of t)this.remove(h);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===is)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class kf extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Gd{static{Gd.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}}function Ec(r,e,t,i){const n=Ff(i);switch(t){case Nh:return r*e;case Dh:return r*e/n.components*n.byteLength;case Da:return r*e/n.components*n.byteLength;case ln:return r*e*2/n.components*n.byteLength;case Oa:return r*e*2/n.components*n.byteLength;case Uh:return r*e*3/n.components*n.byteLength;case Kt:return r*e*4/n.components*n.byteLength;case ka:return r*e*4/n.components*n.byteLength;case Yr:case Kr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ba:case Ha:return Math.max(r,16)*Math.max(e,8)/4;case Fa:case za:return Math.max(r,8)*Math.max(e,8)/2;case Ga:case Wa:case Xa:case qa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Va:case Qr:case $a:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case eo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case to:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case no:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case so:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case oo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case lo:case ho:case co:return Math.ceil(r/4)*Math.ceil(e/4)*16;case uo:case po:return Math.ceil(r/4)*Math.ceil(e/4)*8;case es:case fo:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ff(r){switch(r){case Yt:case Ch:return{byteLength:1,components:1};case pr:case Lh:case yi:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case xi:case Ia:case ai:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ya}})),typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ya);function Tc(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Bf(r){const e=new WeakMap;function t(o,l){const h=o.array,u=o.usage,c=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function i(o,l,h){const u=l.array,c=l.updateRanges;if(r.bindBuffer(h,o),c.length===0)r.bufferSubData(h,0,u);else{c.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<c.length;p++){const m=c[d],x=c[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,c[d]=x)}c.length=d+1;for(let p=0,m=c.length;p<m;p++){const x=c[p];r.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:s,update:a}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ENVMAP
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Fm=`uniform sampler2D dfgLUT;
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
}`,Bm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,p0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:zf,alphahash_pars_fragment:Hf,alphamap_fragment:Gf,alphamap_pars_fragment:Wf,alphatest_fragment:Vf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:$f,batching_pars_vertex:jf,batching_vertex:Yf,begin_vertex:Kf,beginnormal_vertex:Zf,bsdfs:Jf,iridescence_fragment:Qf,bumpmap_pars_fragment:em,clipping_planes_fragment:tm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:nm,clipping_planes_vertex:rm,color_fragment:sm,color_pars_fragment:am,color_pars_vertex:om,color_vertex:lm,common:hm,cube_uv_reflection_fragment:cm,defaultnormal_vertex:um,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:fm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:vm,envmap_fragment:xm,envmap_common_pars_fragment:ym,envmap_pars_fragment:_m,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Im,envmap_vertex:Mm,fog_vertex:bm,fog_pars_vertex:Sm,fog_fragment:Em,fog_pars_fragment:Tm,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Am,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Pm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Dm,lights_phong_pars_fragment:Om,lights_physical_fragment:km,lights_physical_pars_fragment:Fm,lights_fragment_begin:Bm,lights_fragment_maps:zm,lights_fragment_end:Hm,lightprobes_pars_fragment:Gm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:$m,map_pars_fragment:jm,map_particle_fragment:Ym,map_particle_pars_fragment:Km,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Qm,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ig,morphtarget_vertex:ng,normal_fragment_begin:rg,normal_fragment_maps:sg,normal_pars_fragment:ag,normal_pars_vertex:og,normal_vertex:lg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:fg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:vg,dithering_fragment:xg,dithering_pars_fragment:yg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:bg,shadowmap_vertex:Sg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:Rg,skinning_vertex:Ag,skinnormal_vertex:Cg,specularmap_fragment:Lg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Dg,uv_pars_fragment:Og,uv_pars_vertex:kg,uv_vertex:Fg,worldpos_vertex:Bg,background_vert:zg,background_frag:Hg,backgroundCube_vert:Gg,backgroundCube_frag:Wg,cube_vert:Vg,cube_frag:Xg,depth_vert:qg,depth_frag:$g,distance_vert:jg,distance_frag:Yg,equirect_vert:Kg,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:Qg,meshbasic_vert:e0,meshbasic_frag:t0,meshlambert_vert:i0,meshlambert_frag:n0,meshmatcap_vert:r0,meshmatcap_frag:s0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:h0,meshphysical_vert:c0,meshphysical_frag:u0,meshtoon_vert:d0,meshtoon_frag:p0,points_vert:f0,points_frag:m0,shadow_vert:g0,shadow_frag:v0,sprite_vert:x0,sprite_frag:y0},Ee={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},bi={basic:{uniforms:Nt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Nt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Nt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Nt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Nt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Nt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Nt([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Nt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Nt([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Nt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Nt([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Nt([Ee.common,Ee.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Nt([Ee.lights,Ee.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};bi.physical={uniforms:Nt([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const As={r:0,b:0,g:0},_0=new gt,Rc=new je;Rc.set(-1,0,0,0,1,0,0,0,1);function w0(r,e,t,i,n,s){const a=new it(0);let o=n===!0?0:1,l,h,u=null,c=0,d=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(v){let b=!1;const y=p(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),b=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,b){const y=p(b);y&&(y.isCubeTexture||y.mapping===$r)?(h===void 0&&(h=new Bt(new Br(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Vn(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Rc),h.material.toneMapped=Qe.getTransfer(y.colorSpace)!==at,(u!==y||c!==y.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,c=y.version,d=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Bt(new da(2,2),new wi({name:"BackgroundMaterial",uniforms:Vn(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(y.colorSpace)!==at,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||c!==y.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,c=y.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,b){v.getRGB(As,_c(r)),t.buffers.color.setClear(As.r,As.g,As.b,b,s)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:f}}function M0(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,a=!1;function o(A,N,U,L,k){let B=!1;const F=c(A,L,U,N);s!==F&&(s=F,h(s.object)),B=p(A,L,U,k),B&&m(A,L,U,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(A,N,U,L),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function h(A){return r.bindVertexArray(A)}function u(A){return r.deleteVertexArray(A)}function c(A,N,U,L){const k=L.wireframe===!0;let B=i[N.id];B===void 0&&(B={},i[N.id]=B);const F=A.isInstancedMesh===!0?A.id:0;let Q=B[F];Q===void 0&&(Q={},B[F]=Q);let X=Q[U.id];X===void 0&&(X={},Q[U.id]=X);let Z=X[k];return Z===void 0&&(Z=d(l()),X[k]=Z),Z}function d(A){const N=[],U=[],L=[];for(let k=0;k<t;k++)N[k]=0,U[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:L,object:A,attributes:{},index:null}}function p(A,N,U,L){const k=s.attributes,B=N.attributes;let F=0;const Q=U.getAttributes();for(const X in Q)if(Q[X].location>=0){const Z=k[X];let ae=B[X];if(ae===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor)),Z===void 0||Z.attribute!==ae||ae&&Z.data!==ae.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function m(A,N,U,L){const k={},B=N.attributes;let F=0;const Q=U.getAttributes();for(const X in Q)if(Q[X].location>=0){let Z=B[X];Z===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));const ae={};ae.attribute=Z,Z&&Z.data&&(ae.data=Z.data),k[X]=ae,F++}s.attributes=k,s.attributesNum=F,s.index=L}function x(){const A=s.newAttributes;for(let N=0,U=A.length;N<U;N++)A[N]=0}function g(A){f(A,0)}function f(A,N){const U=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;U[A]=1,L[A]===0&&(r.enableVertexAttribArray(A),L[A]=1),k[A]!==N&&(r.vertexAttribDivisor(A,N),k[A]=N)}function v(){const A=s.newAttributes,N=s.enabledAttributes;for(let U=0,L=N.length;U<L;U++)N[U]!==A[U]&&(r.disableVertexAttribArray(U),N[U]=0)}function b(A,N,U,L,k,B,F){F===!0?r.vertexAttribIPointer(A,N,U,k,B):r.vertexAttribPointer(A,N,U,L,k,B)}function y(A,N,U,L){x();const k=L.attributes,B=U.getAttributes(),F=N.defaultAttributeValues;for(const Q in B){const X=B[Q];if(X.location>=0){let Z=k[Q];if(Z===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),Z!==void 0){const ae=Z.normalized,Ie=Z.itemSize,Me=e.get(Z);if(Me===void 0)continue;const Ge=Me.buffer,ze=Me.type,Ve=Me.bytesPerElement,re=ze===r.INT||ze===r.UNSIGNED_INT||Z.gpuType===Ia;if(Z.isInterleavedBufferAttribute){const oe=Z.data,we=oe.stride,ke=Z.offset;if(oe.isInstancedInterleavedBuffer){for(let Te=0;Te<X.locationSize;Te++)f(X.location+Te,oe.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Te=0;Te<X.locationSize;Te++)g(X.location+Te);r.bindBuffer(r.ARRAY_BUFFER,Ge);for(let Te=0;Te<X.locationSize;Te++)b(X.location+Te,Ie/X.locationSize,ze,ae,we*Ve,(ke+Ie/X.locationSize*Te)*Ve,re)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)f(X.location+oe,Z.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<X.locationSize;oe++)g(X.location+oe);r.bindBuffer(r.ARRAY_BUFFER,Ge);for(let oe=0;oe<X.locationSize;oe++)b(X.location+oe,Ie/X.locationSize,ze,ae,Ie*Ve,Ie/X.locationSize*oe*Ve,re)}}else if(F!==void 0){const ae=F[Q];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(X.location,ae);break;case 3:r.vertexAttrib3fv(X.location,ae);break;case 4:r.vertexAttrib4fv(X.location,ae);break;default:r.vertexAttrib1fv(X.location,ae)}}}}v()}function w(){T();for(const A in i){const N=i[A];for(const U in N){const L=N[U];for(const k in L){const B=L[k];for(const F in B)u(B[F].object),delete B[F];delete L[k]}}delete i[A]}}function S(A){if(i[A.id]===void 0)return;const N=i[A.id];for(const U in N){const L=N[U];for(const k in L){const B=L[k];for(const F in B)u(B[F].object),delete B[F];delete L[k]}}delete i[A.id]}function E(A){for(const N in i){const U=i[N];for(const L in U){const k=U[L];if(k[A.id]===void 0)continue;const B=k[A.id];for(const F in B)u(B[F].object),delete B[F];delete k[A.id]}}}function _(A){for(const N in i){const U=i[N],L=A.isInstancedMesh===!0?A.id:0,k=U[L];if(k!==void 0){for(const B in k){const F=k[B];for(const Q in F)u(F[Q].object),delete F[Q];delete k[B]}delete U[L],Object.keys(U).length===0&&delete i[N]}}}function T(){I(),a=!0,s!==n&&(s=n,h(s.object))}function I(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:T,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function b0(r,e,t){let i;function n(l){i=l}function s(l,h){r.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];t.update(c,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function S0(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==Kt&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const _=E===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Yt&&E!==ai&&!_&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=l(h);u!==h&&(Xe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:S}}function E0(r){const e=this;let t=null,i=0,n=!1,s=!1;const a=new Ki,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const p=c.length!==0||d||i!==0||n;return n=d,i=c.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,d){t=u(c,d,0)},this.setState=function(c,d,p){const m=c.clippingPlanes,x=c.clipIntersection,g=c.clipShadows,f=r.get(c);if(!n||m===null||m.length===0||s&&!g)s?u(null):h();else{const v=s?0:i,b=v*4;let y=f.clippingState||null;l.value=y,y=u(m,d,b,p);for(let w=0;w!==b;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,d,p,m){const x=c!==null?c.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const f=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,y=p;b!==x;++b,y+=4)a.copy(c[b]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const jn=4,T0=6,R0=20,A0=256,Rr=new Sc,Ac=new it;let Wo=null,Vo=0,Xo=0,qo=!1;const C0=new ee,mn=new ee;class Cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){const{size:a=256,position:o=C0}=s;Wo=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Vo,Xo),this._renderer.xr.enabled=qo,e.scissorTest=!1,Yn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===an||e.mapping===Ln?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:yi,format:Kt,colorSpace:mr,depthBuffer:!1},n=Lc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lc(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=L0(s)),this._blurMaterial=I0(s,e,t),this._ggxMaterial=P0(s,e,t)}return n}_compileMaterial(e){const t=new Bt(new Dt,e);this._renderer.compile(t,Rr)}_sceneToCubeUV(e,t,i,n,s){const a=new Qt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,c=h.toneMapping;h.getClearColor(Ac),h.toneMapping=vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Bt(new Br,new sc({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,p=d.material;let m=!1;const x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,m=!0):(p.color.copy(Ac),m=!0);for(let g=0;g<6;g++){const f=g%3;f===0?(a.up.set(0,o[g],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[g],s.y,s.z)):f===1?(a.up.set(0,0,o[g]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[g],s.z)):(a.up.set(0,o[g],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[g]));const v=this._cubeSize;Yn(n,f*v,g>2?v:0,v,v),h.setRenderTarget(n),m&&h.render(d,a),h.render(e,a)}h.toneMapping=c,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===an||e.mapping===Ln;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const s=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Yn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Rr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let s=1;s<n;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,h=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),c=Math.sqrt(h*h-u*u),d=h*1.25,p=c*d,{_lodMax:m}=this,x=this._sizeLods[i],g=3*x*(i>m-jn?i-m+jn:0),f=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=m-t,Yn(s,g,f,3*x,2*x),n.setRenderTarget(s),n.render(o,Rr),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=m-i,Yn(e,g,f,3*x,2*x),n.setRenderTarget(e),n.render(o,Rr)}_blur(e,t,i,n){const s=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,a),this._blurPass(s,e,i,i,a)}_blurPass(e,t,i,n,s){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;const h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=s,h.mipInt.value=this._lodMax-i;const u=this._sizeLods[n],c=3*u*(n>this._lodMax-jn?n-this._lodMax+jn:0),d=4*(this._cubeSize-u);Yn(t,c,d,3*u,2*u),a.setRenderTarget(t),a.render(l,Rr)}}function L0(r){const e=[],t=[];let i=r;const n=r-jn+1+T0;for(let s=0;s<n;s++){const a=Math.pow(2,i);e.push(a);const o=1/(a-2),l=-o,h=1+o,u=[l,l,h,l,h,h,l,l,h,h,l,h],c=6,d=6,p=3,m=new Float32Array(p*d*c),x=new Float32Array(p*d*c);for(let f=0;f<c;f++){const v=f%3*2/3-1,b=f>2?0:-1,y=[v,b,0,v+2/3,b,0,v+2/3,b+1,0,v,b,0,v+2/3,b+1,0,v,b+1,0];m.set(y,p*d*f);for(let w=0;w<d;w++){const S=u[w*2]*2-1,E=u[w*2+1]*2-1;f===0?mn.set(1,E,S):f===1?mn.set(-S,1,-E):f===2?mn.set(-S,E,1):f===3?mn.set(-1,E,-S):f===4?mn.set(-S,-1,E):mn.set(S,E,-1),mn.toArray(x,(f*d+w)*p)}}const g=new Dt;g.setAttribute("position",new ft(m,p)),g.setAttribute("outputDirection",new ft(x,p)),t.push(new Bt(g,null)),i>jn&&i--}return{lodMeshes:t,sizeLods:e}}function Lc(r,e,t){const i=new oi(r,e,t);return i.texture.mapping=$r,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yn(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function P0(r,e,t){return new wi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:A0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cs(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function I0(r,e,t){return new wi({name:"SphericalGaussianBlur",defines:{SAMPLES:R0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Cs(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Pc(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cs(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ic(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Cs(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Nc extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new gc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Br(5,5,5),s=new wi({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:Ci});s.uniforms.tEquirect.value=t;const a=new Bt(n,s),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=St),new Of(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}}function N0(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===Ra||p===Aa)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new Nc(m.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",h),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const p=d.mapping,m=p===Ra||p===Aa,x=p===an||p===Ln;if(m||x){let g=t.get(d);const f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Cc(r)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Cc(r)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===Ra?d.mapping=an:p===Aa&&(d.mapping=Ln),d}function l(d){let p=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&p++;return p===m}function h(d){const p=d.target;p.removeEventListener("dispose",h);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function c(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:c}}function U0(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Pn("WebGLRenderer: "+i+" extension not supported."),n}}}function D0(r,e,t,i){const n={},s=new WeakMap;function a(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete n[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(c,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(c){const d=c.attributes;for(const p in d)e.update(d[p],r.ARRAY_BUFFER)}function h(c){const d=[],p=c.index,m=c.attributes.position;let x=0;if(m===void 0)return;if(p!==null){const v=p.array;x=p.version;for(let b=0,y=v.length;b<y;b+=3){const w=v[b+0],S=v[b+1],E=v[b+2];d.push(w,S,S,E,E,w)}}else{const v=m.array;x=m.version;for(let b=0,y=v.length/3-1;b<y;b+=3){const w=b+0,S=b+1,E=b+2;d.push(w,S,S,E,E,w)}}const g=new(m.count>=65535?nc:ic)(d,1);g.version=x;const f=s.get(c);f&&e.remove(f),s.set(c,g)}function u(c){const d=s.get(c);if(d){const p=c.index;p!==null&&d.version<p.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function O0(r,e,t){let i;function n(c){i=c}let s,a;function o(c){s=c.type,a=c.bytesPerElement}function l(c,d){r.drawElements(i,d,s,c*a),t.update(d,i,1)}function h(c,d,p){p!==0&&(r.drawElementsInstanced(i,d,s,c*a,p),t.update(d,i,p))}function u(c,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,c,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x];t.update(m,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function k0(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function F0(r,e,t){const i=new WeakMap,n=new rt;function s(a,o,l){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==c){let p=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let w=o.attributes.position.count*y,S=1;w>e.maxTextureSize&&(S=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const E=new Float32Array(w*S*4*c),_=new Xh(E,w,S,c);_.type=ai,_.needsUpdate=!0;const T=y*4;for(let I=0;I<c;I++){const A=f[I],N=v[I],U=b[I],L=w*S*4*I;for(let k=0;k<A.count;k++){const B=k*T;m===!0&&(n.fromBufferAttribute(A,k),E[L+B+0]=n.x,E[L+B+1]=n.y,E[L+B+2]=n.z,E[L+B+3]=0),x===!0&&(n.fromBufferAttribute(N,k),E[L+B+4]=n.x,E[L+B+5]=n.y,E[L+B+6]=n.z,E[L+B+7]=0),g===!0&&(n.fromBufferAttribute(U,k),E[L+B+8]=n.x,E[L+B+9]=n.y,E[L+B+10]=n.z,E[L+B+11]=U.itemSize===4?n.w:1)}}d={count:c,texture:_,size:new et(w,S)},i.set(o,d),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<h.length;x++)p+=h[x];const m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function B0(r,e,t,i,n){let s=new WeakMap;function a(h){const u=n.render.frame,c=h.geometry,d=e.get(h,c);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==u&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const p=h.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function o(){s=new WeakMap}function l(h){const u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const z0={[wh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function H0(r,e,t,i,n,s){const a=new oi(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const h=new Dt;h.setAttribute("position",new ui([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ui([0,2,0,0,2,0],2));const u=new Xn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Bt(h,u),d=new Sc(-1,1,1,-1,0,1);let p=null,m=null,x=!1,g,f=null,v=[],b=!1;this.setSize=function(y,w){a.setSize(y,w),o!==null&&o.setSize(y,w),l!==null&&l.setSize(y,w);for(let S=0;S<v.length;S++){const E=v[S];E.setSize&&E.setSize(y,w)}},this.setEffects=function(y){v=y,b=v.length>0&&v[0].isRenderPass===!0;const w=a.width,S=a.height;v.length>0&&o===null&&(o=new oi(w,S,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new oi(w,S,{type:yi,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<v.length;E++){const _=v[E];_.setSize&&_.setSize(w,S)}},this.begin=function(y,w){if(x||y.toneMapping===vi&&v.length===0)return!1;if(f=w,w!==null){const S=w.width,E=w.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return b===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(y,w){y.toneMapping=g,x=!0;let S=a,E=o;for(let _=0;_<v.length;_++){const T=v[_];T.enabled!==!1&&(T.render(y,E,S,w),T.needsSwap!==!1&&(S=E,E=E===o?l:o))}if(p!==y.outputColorSpace||m!==y.toneMapping){p=y.outputColorSpace,m=y.toneMapping,u.defines={},Qe.getTransfer(p)===at&&(u.defines.SRGB_TRANSFER="");const _=z0[m];_&&(u.defines[_]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(f),y.render(c,d),f=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Uc=new Pt,$o=new Tr(1,1),Dc=new Xh,Oc=new cf,kc=new gc,Fc=[],Bc=[],zc=new Float32Array(16),Hc=new Float32Array(9),Gc=new Float32Array(4);function Kn(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let s=Fc[n];if(s===void 0&&(s=new Float32Array(n),Fc[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function wt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Mt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ls(r,e){let t=Bc[e];t===void 0&&(t=new Int32Array(e),Bc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function G0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function W0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2fv(this.addr,e),Mt(t,e)}}function V0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;r.uniform3fv(this.addr,e),Mt(t,e)}}function X0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4fv(this.addr,e),Mt(t,e)}}function q0(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;Gc.set(i),r.uniformMatrix2fv(this.addr,!1,Gc),Mt(t,i)}}function $0(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;Hc.set(i),r.uniformMatrix3fv(this.addr,!1,Hc),Mt(t,i)}}function j0(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;zc.set(i),r.uniformMatrix4fv(this.addr,!1,zc),Mt(t,i)}}function Y0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function K0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2iv(this.addr,e),Mt(t,e)}}function Z0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;r.uniform3iv(this.addr,e),Mt(t,e)}}function J0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4iv(this.addr,e),Mt(t,e)}}function Q0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ev(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2uiv(this.addr,e),Mt(t,e)}}function tv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;r.uniform3uiv(this.addr,e),Mt(t,e)}}function iv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4uiv(this.addr,e),Mt(t,e)}}function nv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?($o.compareFunction=t.isReversedDepthBuffer()?vo:go,s=$o):s=Uc,t.setTexture2D(e||s,n)}function rv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Oc,n)}function sv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||kc,n)}function av(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Dc,n)}function ov(r){switch(r){case 5126:return G0;case 35664:return W0;case 35665:return V0;case 35666:return X0;case 35674:return q0;case 35675:return $0;case 35676:return j0;case 5124:case 35670:return Y0;case 35667:case 35671:return K0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return Q0;case 36294:return ev;case 36295:return tv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return av}}function lv(r,e){r.uniform1fv(this.addr,e)}function hv(r,e){const t=Kn(e,this.size,2);r.uniform2fv(this.addr,t)}function cv(r,e){const t=Kn(e,this.size,3);r.uniform3fv(this.addr,t)}function uv(r,e){const t=Kn(e,this.size,4);r.uniform4fv(this.addr,t)}function dv(r,e){const t=Kn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function pv(r,e){const t=Kn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function fv(r,e){const t=Kn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function mv(r,e){r.uniform1iv(this.addr,e)}function gv(r,e){r.uniform2iv(this.addr,e)}function vv(r,e){r.uniform3iv(this.addr,e)}function xv(r,e){r.uniform4iv(this.addr,e)}function yv(r,e){r.uniform1uiv(this.addr,e)}function _v(r,e){r.uniform2uiv(this.addr,e)}function wv(r,e){r.uniform3uiv(this.addr,e)}function Mv(r,e){r.uniform4uiv(this.addr,e)}function bv(r,e,t){const i=this.cache,n=e.length,s=Ls(t,n);wt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=$o:a=Uc;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function Sv(r,e,t){const i=this.cache,n=e.length,s=Ls(t,n);wt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Oc,s[a])}function Ev(r,e,t){const i=this.cache,n=e.length,s=Ls(t,n);wt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||kc,s[a])}function Tv(r,e,t){const i=this.cache,n=e.length,s=Ls(t,n);wt(i,s)||(r.uniform1iv(this.addr,s),Mt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Dc,s[a])}function Rv(r){switch(r){case 5126:return lv;case 35664:return hv;case 35665:return cv;case 35666:return uv;case 35674:return dv;case 35675:return pv;case 35676:return fv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return vv;case 35669:case 35673:return xv;case 5125:return yv;case 36294:return _v;case 36295:return wv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}class Av{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ov(t.type)}}class Cv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rv(t.type)}}class Lv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(e,t[o.id],i)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function Wc(r,e){r.seq.push(e),r.map[e.id]=e}function Pv(r,e,t){const i=r.name,n=i.length;for(jo.lastIndex=0;;){const s=jo.exec(i),a=jo.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){Wc(t,h===void 0?new Av(o,r,e):new Cv(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Lv(o),Wc(t,u)),t=u}}}class Ps{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Pv(o,l,this)}const n=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Vc(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const Iv=37297;let Nv=0;function Uv(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Xc=new je;function Dv(r){Qe._getMatrix(Xc,Qe.workingColorSpace,r);const e=`mat3( ${Xc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(r)){case ts:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function qc(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+Uv(r.getShaderSource(e),a)}else return n}function Ov(r,e){const t=Dv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const kv={[wh]:"Linear",[Mh]:"Reinhard",[bh]:"Cineon",[Sh]:"ACESFilmic",[Th]:"AgX",[Rh]:"Neutral",[Eh]:"Custom"};function Fv(r,e){const t=kv[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Is=new ee;function Bv(){Qe.getLuminanceCoefficients(Is);const r=Is.x.toFixed(4),e=Is.y.toFixed(4),t=Is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Hv(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gv(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(e,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Ar(r){return r!==""}function $c(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(r){return r.replace(Wv,Xv)}const Vv=new Map;function Xv(r,e){let t=Ke[e];if(t===void 0){const i=Vv.get(e);if(i!==void 0)t=Ke[i],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Yo(t)}const qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(r){return r.replace(qv,$v)}function $v(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Kc(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const jv={[qr]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Yv(r){return jv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kv={[an]:"ENVMAP_TYPE_CUBE",[Ln]:"ENVMAP_TYPE_CUBE",[$r]:"ENVMAP_TYPE_CUBE_UV"};function Zv(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Kv[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const Jv={[Ln]:"ENVMAP_MODE_REFRACTION"};function Qv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Jv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ex={[_h]:"ENVMAP_BLENDING_MULTIPLY",[zp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function tx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":ex[r.combine]||"ENVMAP_BLENDING_NONE"}function ix(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nx(r,e,t,i){const n=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Yv(t),h=Zv(t),u=Qv(t),c=tx(t),d=ix(t),p=zv(t),m=Hv(s),x=n.createProgram();let g,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ar).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ar).join(`
`),f.length>0&&(f+=`
`)):(g=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),f=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==vi?Fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Ov("linearToOutputTexel",t.outputColorSpace),Bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ar).join(`
`)),a=Yo(a),a=$c(a,t),a=jc(a,t),o=Yo(o),o=$c(o,t),o=jc(o,t),a=Yc(a),o=Yc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===hn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=v+g+a,y=v+f+o,w=Vc(n,n.VERTEX_SHADER,b),S=Vc(n,n.FRAGMENT_SHADER,y);n.attachShader(x,w),n.attachShader(x,S),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function E(A){if(r.debug.checkShaderErrors){const N=n.getProgramInfoLog(x)||"",U=n.getShaderInfoLog(w)||"",L=n.getShaderInfoLog(S)||"",k=N.trim(),B=U.trim(),F=L.trim();let Q=!0,X=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,w,S);else{const Z=qc(n,w,"vertex"),ae=qc(n,S,"fragment");nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+Z+`
`+ae)}else k!==""?Xe("WebGLProgram: Program Info Log:",k):(B===""||F==="")&&(X=!1);X&&(A.diagnostics={runnable:Q,programLog:k,vertexShader:{log:B,prefix:g},fragmentShader:{log:F,prefix:f}})}n.deleteShader(w),n.deleteShader(S),_=new Ps(n,x),T=Gv(n,x)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(x,Iv)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}let rx=0;class sx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ax(e),t.set(e,i)),i}}class ax{constructor(e){this.id=rx++,this.code=e,this.usedTimes=0}}function ox(r){return r===ln||r===Qr||r===es}function lx(r,e,t,i,n,s){const a=new jh,o=new sx,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,T,I,A,N,U){const L=A.fog,k=N.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=e.get(_.envMap||B,F),X=Q&&Q.mapping===$r?Q.image.height:null,Z=p[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const ae=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ie=ae!==void 0?ae.length:0;let Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let Ge,ze,Ve,re;if(Z){const _t=bi[Z];Ge=_t.vertexShader,ze=_t.fragmentShader}else{Ge=_.vertexShader,ze=_.fragmentShader;const _t=o.getVertexShaderStage(_),st=o.getFragmentShaderStage(_);o.update(_,_t,st),Ve=_t.id,re=st.id}const oe=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,De=!!_.map,P=!!_.matcap,z=!!Q,H=!!_.aoMap,te=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,ie=!!_.normalMap,$=!!_.displacementMap,se=!!_.emissiveMap,ce=!!_.metalnessMap,ye=!!_.roughnessMap,D=_.anisotropy>0,ge=_.clearcoat>0,me=_.dispersion>0,C=_.retroreflectivity>0,M=_.iridescence>0,G=_.sheen>0,Y=_.transmission>0,q=D&&!!_.anisotropyMap,ue=ge&&!!_.clearcoatMap,j=ge&&!!_.clearcoatNormalMap,O=ge&&!!_.clearcoatRoughnessMap,he=M&&!!_.iridescenceMap,de=M&&!!_.iridescenceThicknessMap,Se=G&&!!_.sheenColorMap,ve=G&&!!_.sheenRoughnessMap,qe=!!_.specularMap,Be=!!_.specularColorMap,$e=!!_.specularIntensityMap,Ye=Y&&!!_.transmissionMap,V=Y&&!!_.thicknessMap,le=!!_.gradientMap,xe=!!_.alphaMap,Ae=_.alphaTest>0,Pe=!!_.alphaHash,fe=!!_.extensions;let He=vi;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(He=r.toneMapping);const Ce={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:Ge,fragmentShader:ze,defines:_.defines,customVertexShaderID:Ve,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,outputColorSpace:oe===null?r.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:P,envMap:z,envMapMode:z&&Q.mapping,envMapCubeUVHeight:X,aoMap:H,lightMap:te,bumpMap:pe,normalMap:ie,displacementMap:$,emissiveMap:se,normalMapObjectSpace:ie&&_.normalMapType===Vp,normalMapTangentSpace:ie&&_.normalMapType===Oh,packedNormalMap:ie&&_.normalMapType===Oh&&ox(_.normalMap.format),metalnessMap:ce,roughnessMap:ye,anisotropy:D,anisotropyMap:q,clearcoat:ge,clearcoatMap:ue,clearcoatNormalMap:j,clearcoatRoughnessMap:O,dispersion:me,retroreflection:C,iridescence:M,iridescenceMap:he,iridescenceThicknessMap:de,sheen:G,sheenColorMap:Se,sheenRoughnessMap:ve,specularMap:qe,specularColorMap:Be,specularIntensityMap:$e,transmission:Y,transmissionMap:Ye,thicknessMap:V,gradientMap:le,opaque:_.transparent===!1&&_.blending===ur&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ae,alphaHash:Pe,combine:_.combine,mapUv:De&&m(_.map.channel),aoMapUv:H&&m(_.aoMap.channel),lightMapUv:te&&m(_.lightMap.channel),bumpMapUv:pe&&m(_.bumpMap.channel),normalMapUv:ie&&m(_.normalMap.channel),displacementMapUv:$&&m(_.displacementMap.channel),emissiveMapUv:se&&m(_.emissiveMap.channel),metalnessMapUv:ce&&m(_.metalnessMap.channel),roughnessMapUv:ye&&m(_.roughnessMap.channel),anisotropyMapUv:q&&m(_.anisotropyMap.channel),clearcoatMapUv:ue&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:j&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ve&&m(_.sheenRoughnessMap.channel),specularMapUv:qe&&m(_.specularMap.channel),specularColorMapUv:Be&&m(_.specularColorMap.channel),specularIntensityMapUv:$e&&m(_.specularIntensityMap.channel),transmissionMapUv:Ye&&m(_.transmissionMap.channel),thicknessMapUv:V&&m(_.thicknessMap.channel),alphaMapUv:xe&&m(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ie||D),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(De||xe),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&ie===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:we,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:He,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:se&&_.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kt,flipSided:_.side===Ot,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:fe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&_.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function g(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)T.push(I),T.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(f(T,_),v(T,_),T.push(r.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function f(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function v(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){const T=p[_.type];let I;if(T){const A=bi[T];I=Pf.clone(A.uniforms)}else I=_.uniforms;return I}function y(_,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new nx(r,T,_,n),h.push(I),u.set(T,I)),I}function w(_){if(--_.usedTimes===0){const T=h.indexOf(_);h[T]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:b,acquireProgram:y,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:E}}function hx(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function cx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Zc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Jc(){const r=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,x,g,f){let v=r[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:f},r[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=f),e++,v}function l(d,p,m,x,g,f,v){v.reversedDepth===!0&&(g=-g);const b=o(d,p,m,x,g,f);m.transmission>0?i.push(b):m.transparent===!0?n.push(b):t.push(b)}function h(d,p,m,x,g,f){const v=o(d,p,m,x,g,f);m.transmission>0?i.unshift(v):m.transparent===!0?n.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||cx),i.length>1&&i.sort(p||Zc),n.length>1&&n.sort(p||Zc)}function c(){for(let d=e,p=r.length;d<p;d++){const m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:h,finish:c,sort:u}}function ux(){let r=new WeakMap;function e(i,n){const s=r.get(i);let a;return s===void 0?(a=new Jc,r.set(i,[a])):n>=s.length?(a=new Jc,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function dx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new it};break;case"SpotLight":t={position:new ee,direction:new ee,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return r[e.id]=t,t}}}function px(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let fx=0;function mx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function gx(r){const e=new dx,t=px(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ee);const n=new ee,s=new gt,a=new gt;function o(h){let u=0,c=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,v=0,b=0,y=0,w=0,S=0,E=0,_=0,T=0,I=0;h.sort(mx);for(let N=0,U=h.length;N<U;N++){const L=h[N],k=L.color,B=L.intensity,F=L.distance;let Q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ln?Q=L.shadow.map.texture:Q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=k.r*B,c+=k.g*B,d+=k.b*B;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],B);I++}else if(L.isSunLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,ae=t.get(L);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[m]=ae,i.sunShadowMap[m]=Q;const Ie=Z.getViewportCount();for(let Me=0;Me<Ie;Me++)i.sunShadowMatrix[x+Me]=Z.getMatrix(Me),i.sunShadowCascade[x+Me]=Z._cascadeData[Me];x+=Ie,m++}i.sun[p]=X,p++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,ae=t.get(L);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,i.directionalShadow[g]=ae,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=L.shadow.matrix,w++}i.directional[g]=X,g++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(k).multiplyScalar(B),X.distance=F,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[v]=X;const Z=L.shadow;if(L.map&&(i.spotLightMap[_]=L.map,_++,Z.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[v]=Z.matrix,L.castShadow){const ae=t.get(L);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,i.spotShadow[v]=ae,i.spotShadowMap[v]=Q,E++}v++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(k).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=X,b++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const Z=L.shadow,ae=t.get(L);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,ae.shadowCameraNear=Z.camera.near,ae.shadowCameraFar=Z.camera.far,i.pointShadow[f]=ae,i.pointShadowMap[f]=Q,i.pointShadowMatrix[f]=L.shadow.matrix,S++}i.point[f]=X,f++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[y]=X,y++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;const A=i.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==f||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==S||A.numSpotShadows!==E||A.numSpotMaps!==_||A.numLightProbes!==I)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=b,i.point.length=f,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=E,i.spotShadowMap.length=E,i.spotLightMatrix.length=E+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,A.sunLength=p,A.directionalLength=g,A.pointLength=f,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=S,A.numSpotShadows=E,A.numSpotMaps=_,A.numLightProbes=I,i.version=fx++)}function l(h,u){let c=0,d=0,p=0,m=0,x=0,g=0;const f=u.matrixWorldInverse;for(let v=0,b=h.length;v<b;v++){const y=h[v];if(y.isSunLight){const w=i.sun[c];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),c++}else if(y.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(f),d++}else if(y.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(f),m++}else if(y.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),a.identity(),s.copy(y.matrixWorld),s.premultiply(f),a.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function Qc(r){const e=new gx(r),t=[],i=[],n=[];function s(d){c.camera=d,t.length=0,i.length=0,n.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){n.push(d)}function h(){e.setup(t)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function vx(r){let e=new WeakMap;function t(n,s=0){const a=e.get(n);let o;return a===void 0?(o=new Qc(r),e.set(n,[o])):s>=a.length?(o=new Qc(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`,_x=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],wx=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],eu=new gt,Cr=new ee,Ko=new ee;function Mx(r,e,t){let i=new cc;const n=new et,s=new et,a=new rt,o=new Uf,l=new Df,h={},u=t.maxTextureSize,c={[sn]:Ot,[Ot]:sn,[kt]:kt},d=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:xx,fragmentShader:yx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new Dt;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Bt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let f=this.type;this.render=function(S,E,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===bp&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);const T=r.getRenderTarget(),I=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Ci),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=f!==this.type;U&&E.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=S.length;L<k;L++){const B=S[L],F=B.shadow;if(F===void 0){Xe("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);const Q=F.getFrameExtents();n.multiply(Q),s.copy(F.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/Q.x),n.x=s.x*Q.x,F.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/Q.y),n.y=s.y*Q.y,F.mapSize.y=s.y));const X=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||U===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===cr){if(B.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new oi(n.x,n.y,{format:ln,type:yi,minFilter:St,magFilter:St,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new Tr(n.x,n.y,ai),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=Ii,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt}else B.isPointLight?(F.map=new Nc(n.x),F.map.depthTexture=new Cf(n.x,xi)):(F.map=new oi(n.x,n.y),F.map.depthTexture=new Tr(n.x,n.y,xi)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=Ii,this.type===qr?(F.map.depthTexture.compareFunction=X?vo:go,F.map.depthTexture.minFilter=St,F.map.depthTexture.magFilter=St):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==n.x||F.map.height!==n.y)&&F.map.setSize(n.x,n.y);const Z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,_);for(let ae=0;ae<Z;ae++){const Ie=F.getCamera(ae);if(B.isPointLight){const Me=F.camera,Ge=F.matrix,ze=B.distance||Me.far;ze!==Me.far&&(Me.far=ze,Me.updateProjectionMatrix()),Cr.setFromMatrixPosition(B.matrixWorld),Me.position.copy(Cr),Ko.copy(Me.position),Ko.add(_x[ae]),Me.up.copy(wx[ae]),Me.lookAt(Ko),Me.updateMatrixWorld(),Ge.makeTranslation(-Cr.x,-Cr.y,-Cr.z),eu.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),F._frustum.setFromProjectionMatrix(eu,Me.coordinateSystem,Me.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,ae),r.clear();else{ae===0&&(r.setRenderTarget(F.map),r.clear());const Me=F.getViewport(ae);a.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),N.viewport(a)}i=F.getFrustum(ae),y(E,_,Ie,B,this.type)}F.isPointLightShadow!==!0&&this.type===cr&&v(F,_),F.needsUpdate=!1}f=this.type,g.needsUpdate=!1,r.setRenderTarget(T,I,A)};function v(S,E){const _=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new oi(n.x,n.y,{format:ln,type:yi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(E,null,_,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(E,null,_,p,x,null)}function b(S,E,_,T){let I=null;const A=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)I=A;else if(I=_.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const N=I.uuid,U=E.uuid;let L=h[N];L===void 0&&(L={},h[N]=L);let k=L[U];k===void 0&&(k=I.clone(),L[U]=k,E.addEventListener("dispose",w)),I=k}if(I.visible=E.visible,I.wireframe=E.wireframe,T===cr?I.side=E.shadowSide!==null?E.shadowSide:E.side:I.side=E.shadowSide!==null?E.shadowSide:c[E.side],I.alphaMap=E.alphaMap,I.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,I.map=E.map,I.clipShadows=E.clipShadows,I.clippingPlanes=E.clippingPlanes,I.clipIntersection=E.clipIntersection,I.displacementMap=E.displacementMap,I.displacementScale=E.displacementScale,I.displacementBias=E.displacementBias,I.wireframeLinewidth=E.wireframeLinewidth,I.linewidth=E.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const N=r.properties.get(I);N.light=_}return I}function y(S,E,_,T,I){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===cr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);const N=e.update(S),U=S.material;if(Array.isArray(U)){const L=N.groups;for(let k=0,B=L.length;k<B;k++){const F=L[k],Q=U[F.materialIndex];if(Q&&Q.visible){const X=b(S,Q,T,I);S.onBeforeShadow(r,S,E,_,N,X,F),r.renderBufferDirect(_,null,N,X,S,F),S.onAfterShadow(r,S,E,_,N,X,F)}}}else if(U.visible){const L=b(S,U,T,I);S.onBeforeShadow(r,S,E,_,N,L,null),r.renderBufferDirect(_,null,N,L,S,null),S.onAfterShadow(r,S,E,_,N,L,null)}}const A=S.children;for(let N=0,U=A.length;N<U;N++)y(A[N],E,_,T,I)}function w(S){S.target.removeEventListener("dispose",w);for(const E in h){const _=h[E],T=S.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}function bx(r,e){function t(){let V=!1;const le=new rt;let xe=null;const Ae=new rt(0,0,0,0);return{setMask:function(Pe){xe!==Pe&&!V&&(r.colorMask(Pe,Pe,Pe,Pe),xe=Pe)},setLocked:function(Pe){V=Pe},setClear:function(Pe,fe,He,Ce,_t){_t===!0&&(Pe*=Ce,fe*=Ce,He*=Ce),le.set(Pe,fe,He,Ce),Ae.equals(le)===!1&&(r.clearColor(Pe,fe,He,Ce),Ae.copy(le))},reset:function(){V=!1,xe=null,Ae.set(-1,0,0,0)}}}function i(){let V=!1,le=!1,xe=null,Ae=null,Pe=null;return{setReversed:function(fe){if(le!==fe){const He=e.get("EXT_clip_control");fe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),le=fe;const Ce=Pe;Pe=null,this.setClear(Ce)}},getReversed:function(){return le},setTest:function(fe){fe?oe(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(fe){xe!==fe&&!V&&(r.depthMask(fe),xe=fe)},setFunc:function(fe){if(le&&(fe=nf[fe]),Ae!==fe){switch(fe){case _a:r.depthFunc(r.NEVER);break;case wa:r.depthFunc(r.ALWAYS);break;case Ma:r.depthFunc(r.LESS);break;case dr:r.depthFunc(r.LEQUAL);break;case ba:r.depthFunc(r.EQUAL);break;case Sa:r.depthFunc(r.GEQUAL);break;case Ea:r.depthFunc(r.GREATER);break;case Ta:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ae=fe}},setLocked:function(fe){V=fe},setClear:function(fe){Pe!==fe&&(Pe=fe,le&&(fe=1-fe),r.clearDepth(fe))},reset:function(){V=!1,xe=null,Ae=null,Pe=null,le=!1}}}function n(){let V=!1,le=null,xe=null,Ae=null,Pe=null,fe=null,He=null,Ce=null,_t=null;return{setTest:function(st){V||(st?oe(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(st){le!==st&&!V&&(r.stencilMask(st),le=st)},setFunc:function(st,ni,mi){(xe!==st||Ae!==ni||Pe!==mi)&&(r.stencilFunc(st,ni,mi),xe=st,Ae=ni,Pe=mi)},setOp:function(st,ni,mi){(fe!==st||He!==ni||Ce!==mi)&&(r.stencilOp(st,ni,mi),fe=st,He=ni,Ce=mi)},setLocked:function(st){V=st},setClear:function(st){_t!==st&&(r.clearStencil(st),_t=st)},reset:function(){V=!1,le=null,xe=null,Ae=null,Pe=null,fe=null,He=null,Ce=null,_t=null}}}const s=new t,a=new i,o=new n,l=new WeakMap,h=new WeakMap;let u={},c={},d={},p=new WeakMap,m=[],x=null,g=!1,f=null,v=null,b=null,y=null,w=null,S=null,E=null,_=new it(0,0,0),T=0,I=!1,A=null,N=null,U=null,L=null,k=null;const B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Q=0;const X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=Q>=2);let Z=null,ae={};const Ie=r.getParameter(r.SCISSOR_BOX),Me=r.getParameter(r.VIEWPORT),Ge=new rt().fromArray(Ie),ze=new rt().fromArray(Me);function Ve(V,le,xe,Ae){const Pe=new Uint8Array(4),fe=r.createTexture();r.bindTexture(V,fe),r.texParameteri(V,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(V,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<xe;He++)V===r.TEXTURE_3D||V===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,Ae,0,r.RGBA,r.UNSIGNED_BYTE,Pe):r.texImage2D(le+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Pe);return fe}const re={};re[r.TEXTURE_2D]=Ve(r.TEXTURE_2D,r.TEXTURE_2D,1),re[r.TEXTURE_CUBE_MAP]=Ve(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[r.TEXTURE_2D_ARRAY]=Ve(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),re[r.TEXTURE_3D]=Ve(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(r.DEPTH_TEST),a.setFunc(dr),pe(!1),ie(mh),oe(r.CULL_FACE),H(Ci);function oe(V){u[V]!==!0&&(r.enable(V),u[V]=!0)}function we(V){u[V]!==!1&&(r.disable(V),u[V]=!1)}function ke(V,le){return d[V]!==le?(r.bindFramebuffer(V,le),d[V]=le,V===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=le),V===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=le),!0):!1}function Te(V,le){let xe=m,Ae=!1;if(V){xe=p.get(le),xe===void 0&&(xe=[],p.set(le,xe));const Pe=V.textures;if(xe.length!==Pe.length||xe[0]!==r.COLOR_ATTACHMENT0){for(let fe=0,He=Pe.length;fe<He;fe++)xe[fe]=r.COLOR_ATTACHMENT0+fe;xe.length=Pe.length,Ae=!0}}else xe[0]!==r.BACK&&(xe[0]=r.BACK,Ae=!0);Ae&&r.drawBuffers(xe)}function De(V){return x!==V?(r.useProgram(V),x=V,!0):!1}const P={[ri]:r.FUNC_ADD,[Sp]:r.FUNC_SUBTRACT,[Ep]:r.FUNC_REVERSE_SUBTRACT};P[Tp]=r.MIN,P[Rp]=r.MAX;const z={[Ap]:r.ZERO,[si]:r.ONE,[Cp]:r.SRC_COLOR,[yh]:r.SRC_ALPHA,[Dp]:r.SRC_ALPHA_SATURATE,[Np]:r.DST_COLOR,[Pp]:r.DST_ALPHA,[Lp]:r.ONE_MINUS_SRC_COLOR,[jt]:r.ONE_MINUS_SRC_ALPHA,[Up]:r.ONE_MINUS_DST_COLOR,[Ip]:r.ONE_MINUS_DST_ALPHA,[Op]:r.CONSTANT_COLOR,[kp]:r.ONE_MINUS_CONSTANT_COLOR,[Fp]:r.CONSTANT_ALPHA,[Bp]:r.ONE_MINUS_CONSTANT_ALPHA};function H(V,le,xe,Ae,Pe,fe,He,Ce,_t,st){if(V===Ci){g===!0&&(we(r.BLEND),g=!1);return}if(g===!1&&(oe(r.BLEND),g=!0),V!==Cn){if(V!==f||st!==I){if((v!==ri||w!==ri)&&(r.blendEquation(r.FUNC_ADD),v=ri,w=ri),st)switch(V){case ur:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gh:r.blendFunc(r.ONE,r.ONE);break;case vh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:nt("WebGLState: Invalid blending: ",V);break}else switch(V){case ur:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case vh:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",V);break}b=null,y=null,S=null,E=null,_.set(0,0,0),T=0,f=V,I=st}return}Pe=Pe||le,fe=fe||xe,He=He||Ae,(le!==v||Pe!==w)&&(r.blendEquationSeparate(P[le],P[Pe]),v=le,w=Pe),(xe!==b||Ae!==y||fe!==S||He!==E)&&(r.blendFuncSeparate(z[xe],z[Ae],z[fe],z[He]),b=xe,y=Ae,S=fe,E=He),(Ce.equals(_)===!1||_t!==T)&&(r.blendColor(Ce.r,Ce.g,Ce.b,_t),_.copy(Ce),T=_t),f=V,I=!1}function te(V,le){V.side===kt?we(r.CULL_FACE):oe(r.CULL_FACE);let xe=V.side===Ot;le&&(xe=!xe),pe(xe),V.blending===ur&&V.transparent===!1?H(Ci):H(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);const Ae=V.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),se(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function pe(V){A!==V&&(V?r.frontFace(r.CW):r.frontFace(r.CCW),A=V)}function ie(V){V!==wp?(oe(r.CULL_FACE),V!==N&&(V===mh?r.cullFace(r.BACK):V===Mp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),N=V}function $(V){V!==U&&(F&&r.lineWidth(V),U=V)}function se(V,le,xe){V?(oe(r.POLYGON_OFFSET_FILL),(L!==le||k!==xe)&&(L=le,k=xe,a.getReversed()&&(le=-le),r.polygonOffset(le,xe))):we(r.POLYGON_OFFSET_FILL)}function ce(V){V?oe(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function ye(V){V===void 0&&(V=r.TEXTURE0+B-1),Z!==V&&(r.activeTexture(V),Z=V)}function D(V,le,xe){xe===void 0&&(Z===null?xe=r.TEXTURE0+B-1:xe=Z);let Ae=ae[xe];Ae===void 0&&(Ae={type:void 0,texture:void 0},ae[xe]=Ae),(Ae.type!==V||Ae.texture!==le)&&(Z!==xe&&(r.activeTexture(xe),Z=xe),r.bindTexture(V,le||re[V]),Ae.type=V,Ae.texture=le)}function ge(){const V=ae[Z];V!==void 0&&V.type!==void 0&&(r.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function me(){try{r.compressedTexImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function C(){try{r.compressedTexImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function M(){try{r.texSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function G(){try{r.texSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function q(){try{r.compressedTexSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function ue(){try{r.texStorage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function j(){try{r.texStorage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function O(){try{r.texImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function he(){try{r.texImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function de(V){return c[V]!==void 0?c[V]:r.getParameter(V)}function Se(V,le){c[V]!==le&&(r.pixelStorei(V,le),c[V]=le)}function ve(V){Ge.equals(V)===!1&&(r.scissor(V.x,V.y,V.z,V.w),Ge.copy(V))}function qe(V){ze.equals(V)===!1&&(r.viewport(V.x,V.y,V.z,V.w),ze.copy(V))}function Be(V,le){let xe=h.get(le);xe===void 0&&(xe=new WeakMap,h.set(le,xe));let Ae=xe.get(V);Ae===void 0&&(Ae=r.getUniformBlockIndex(le,V.name),xe.set(V,Ae))}function $e(V,le){const xe=h.get(le).get(V);l.get(le)!==xe&&(r.uniformBlockBinding(le,xe,V.__bindingPointIndex),l.set(le,xe))}function Ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},c={},Z=null,ae={},d={},p=new WeakMap,m=[],x=null,g=!1,f=null,v=null,b=null,y=null,w=null,S=null,E=null,_=new it(0,0,0),T=0,I=!1,A=null,N=null,U=null,L=null,k=null,Ge.set(0,0,r.canvas.width,r.canvas.height),ze.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:we,bindFramebuffer:ke,drawBuffers:Te,useProgram:De,setBlending:H,setMaterial:te,setFlipSided:pe,setCullFace:ie,setLineWidth:$,setPolygonOffset:se,setScissorTest:ce,activeTexture:ye,bindTexture:D,unbindTexture:ge,compressedTexImage2D:me,compressedTexImage3D:C,texImage2D:O,texImage3D:he,pixelStorei:Se,getParameter:de,updateUBOMapping:Be,uniformBlockBinding:$e,texStorage2D:ue,texStorage3D:j,texSubImage2D:M,texSubImage3D:G,compressedTexSubImage2D:Y,compressedTexSubImage3D:q,scissor:ve,viewport:qe,reset:Ye}}function Sx(r,e,t,i,n,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,u=new WeakMap,c=new Set;let d;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return m?new OffscreenCanvas(C,M):ns("canvas")}function g(C,M,G){let Y=1;const q=me(C);if((q.width>G||q.height>G)&&(Y=G/Math.max(q.width,q.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ue=Math.floor(Y*q.width),j=Math.floor(Y*q.height);d===void 0&&(d=x(ue,j));const O=M?x(ue,j):d;return O.width=ue,O.height=j,O.getContext("2d").drawImage(C,0,0,ue,j),Xe("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ue+"x"+j+")."),O}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),C;return C}function f(C){return C.generateMipmaps}function v(C){r.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,M,G,Y,q,ue=!1){if(C!==null){if(r[C]!==void 0)return r[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j;Y&&(j=e.get("EXT_texture_norm16"),j||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=M;if(M===r.RED&&(G===r.FLOAT&&(O=r.R32F),G===r.HALF_FLOAT&&(O=r.R16F),G===r.UNSIGNED_BYTE&&(O=r.R8),G===r.UNSIGNED_SHORT&&j&&(O=j.R16_EXT),G===r.SHORT&&j&&(O=j.R16_SNORM_EXT)),M===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(O=r.R8UI),G===r.UNSIGNED_SHORT&&(O=r.R16UI),G===r.UNSIGNED_INT&&(O=r.R32UI),G===r.BYTE&&(O=r.R8I),G===r.SHORT&&(O=r.R16I),G===r.INT&&(O=r.R32I)),M===r.RG&&(G===r.FLOAT&&(O=r.RG32F),G===r.HALF_FLOAT&&(O=r.RG16F),G===r.UNSIGNED_BYTE&&(O=r.RG8),G===r.UNSIGNED_SHORT&&j&&(O=j.RG16_EXT),G===r.SHORT&&j&&(O=j.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(O=r.RG8UI),G===r.UNSIGNED_SHORT&&(O=r.RG16UI),G===r.UNSIGNED_INT&&(O=r.RG32UI),G===r.BYTE&&(O=r.RG8I),G===r.SHORT&&(O=r.RG16I),G===r.INT&&(O=r.RG32I)),M===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(O=r.RGB8UI),G===r.UNSIGNED_SHORT&&(O=r.RGB16UI),G===r.UNSIGNED_INT&&(O=r.RGB32UI),G===r.BYTE&&(O=r.RGB8I),G===r.SHORT&&(O=r.RGB16I),G===r.INT&&(O=r.RGB32I)),M===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(O=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(O=r.RGBA16UI),G===r.UNSIGNED_INT&&(O=r.RGBA32UI),G===r.BYTE&&(O=r.RGBA8I),G===r.SHORT&&(O=r.RGBA16I),G===r.INT&&(O=r.RGBA32I)),M===r.RGB&&(G===r.UNSIGNED_SHORT&&j&&(O=j.RGB16_EXT),G===r.SHORT&&j&&(O=j.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(O=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(O=r.R11F_G11F_B10F)),M===r.RGBA){const he=ue?ts:Qe.getTransfer(q);G===r.FLOAT&&(O=r.RGBA32F),G===r.HALF_FLOAT&&(O=r.RGBA16F),G===r.UNSIGNED_BYTE&&(O=he===at?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&j&&(O=j.RGBA16_EXT),G===r.SHORT&&j&&(O=j.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(O=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(O=r.RGB5_A1)}return(O===r.R16F||O===r.R32F||O===r.RG16F||O===r.RG32F||O===r.RGBA16F||O===r.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function w(C,M){let G;return C?M===null||M===xi||M===fr?G=r.DEPTH24_STENCIL8:M===ai?G=r.DEPTH32F_STENCIL8:M===pr&&(G=r.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xi||M===fr?G=r.DEPTH_COMPONENT24:M===ai?G=r.DEPTH_COMPONENT32F:M===pr&&(G=r.DEPTH_COMPONENT16),G}function S(C,M){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==bt&&C.minFilter!==St?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){const M=C.target;M.removeEventListener("dispose",E),T(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&c.delete(M)}function _(C){const M=C.target;M.removeEventListener("dispose",_),A(M)}function T(C){const M=i.get(C);if(M.__webglInit===void 0)return;const G=C.source,Y=p.get(G);if(Y){const q=Y[M.__cacheKey];q.usedTimes--,q.usedTimes===0&&I(C),Object.keys(Y).length===0&&p.delete(G)}i.remove(C)}function I(C){const M=i.get(C);r.deleteTexture(M.__webglTexture);const G=C.source,Y=p.get(G);delete Y[M.__cacheKey],a.memory.textures--}function A(C){const M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let q=0;q<M.__webglFramebuffer[Y].length;q++)r.deleteFramebuffer(M.__webglFramebuffer[Y][q]);else r.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)r.deleteFramebuffer(M.__webglFramebuffer[Y]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=C.textures;for(let Y=0,q=G.length;Y<q;Y++){const ue=i.get(G[Y]);ue.__webglTexture&&(r.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(G[Y])}i.remove(C)}let N=0;function U(){N=0}function L(){return N}function k(C){N=C}function B(){const C=N;return C>=n.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),N+=1,C}function F(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Q(C,M){const G=i.get(C);if(C.isVideoTexture&&D(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const Y=C.image;if(Y===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{we(G,C,M);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+M)}function X(C,M){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){we(G,C,M);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+M)}function Z(C,M){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){we(G,C,M);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+M)}function ae(C,M){const G=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&G.__version!==C.version){ke(G,C,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+M)}const Ie={[Ca]:r.REPEAT,[Li]:r.CLAMP_TO_EDGE,[La]:r.MIRRORED_REPEAT},Me={[bt]:r.NEAREST,[Gp]:r.NEAREST_MIPMAP_NEAREST,[jr]:r.NEAREST_MIPMAP_LINEAR,[St]:r.LINEAR,[Pa]:r.LINEAR_MIPMAP_NEAREST,[Pi]:r.LINEAR_MIPMAP_LINEAR},Ge={[qp]:r.NEVER,[Zp]:r.ALWAYS,[$p]:r.LESS,[go]:r.LEQUAL,[jp]:r.EQUAL,[vo]:r.GEQUAL,[Yp]:r.GREATER,[Kp]:r.NOTEQUAL};function ze(C,M){if(M.type===ai&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===St||M.magFilter===Pa||M.magFilter===jr||M.magFilter===Pi||M.minFilter===St||M.minFilter===Pa||M.minFilter===jr||M.minFilter===Pi)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Ie[M.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Ie[M.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Ie[M.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,Me[M.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Ge[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bt||M.minFilter!==jr&&M.minFilter!==Pi||M.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ve(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",E));const Y=M.source;let q=p.get(Y);q===void 0&&(q={},p.set(Y,q));const ue=F(M);if(ue!==C.__cacheKey){q[ue]===void 0&&(q[ue]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),q[ue].usedTimes++;const j=q[C.__cacheKey];j!==void 0&&(q[C.__cacheKey].usedTimes--,j.usedTimes===0&&I(M)),C.__cacheKey=ue,C.__webglTexture=q[ue].texture}return G}function re(C,M,G){return Math.floor(Math.floor(C/G)/M)}function oe(C,M,G,Y){const q=C.updateRanges;if(q.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,G,Y,M.data);else{q.sort((de,Se)=>de.start-Se.start);let ue=0;for(let de=1;de<q.length;de++){const Se=q[ue],ve=q[de],qe=Se.start+Se.count,Be=re(ve.start,M.width,4),$e=re(Se.start,M.width,4);ve.start<=qe+1&&Be===$e&&re(ve.start+ve.count-1,M.width,4)===Be?Se.count=Math.max(Se.count,ve.start+ve.count-Se.start):(++ue,q[ue]=ve)}q.length=ue+1;const j=t.getParameter(r.UNPACK_ROW_LENGTH),O=t.getParameter(r.UNPACK_SKIP_PIXELS),he=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let de=0,Se=q.length;de<Se;de++){const ve=q[de],qe=Math.floor(ve.start/4),Be=Math.ceil(ve.count/4),$e=qe%M.width,Ye=Math.floor(qe/M.width),V=Be;t.pixelStorei(r.UNPACK_SKIP_PIXELS,$e),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(r.TEXTURE_2D,0,$e,Ye,V,1,G,Y,M.data)}C.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,j),t.pixelStorei(r.UNPACK_SKIP_PIXELS,O),t.pixelStorei(r.UNPACK_SKIP_ROWS,he)}}function we(C,M,G){let Y=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=r.TEXTURE_3D);const q=Ve(C,M),ue=M.source;t.bindTexture(Y,C.__webglTexture,r.TEXTURE0+G);const j=i.get(ue);if(ue.version!==j.__version||q===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){const le=Qe.getPrimaries(Qe.workingColorSpace),xe=M.colorSpace===Xi?null:Qe.getPrimaries(M.colorSpace),Ae=M.colorSpace===Xi||le===xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let O=g(M.image,!1,n.maxTextureSize);O=ge(M,O);const he=s.convert(M.format,M.colorSpace),de=s.convert(M.type);let Se=y(M.internalFormat,he,de,M.normalized,M.colorSpace,M.isVideoTexture);ze(Y,M);let ve;const qe=M.mipmaps,Be=M.isVideoTexture!==!0,$e=j.__version===void 0||q===!0,Ye=ue.dataReady,V=S(M,O);if(M.isDepthTexture)Se=w(M.format===on,M.type),$e&&(Be?t.texStorage2D(r.TEXTURE_2D,1,Se,O.width,O.height):t.texImage2D(r.TEXTURE_2D,0,Se,O.width,O.height,0,he,de,null));else if(M.isDataTexture)if(qe.length>0){Be&&$e&&t.texStorage2D(r.TEXTURE_2D,V,Se,qe[0].width,qe[0].height);for(let le=0,xe=qe.length;le<xe;le++)ve=qe[le],Be?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,ve.width,ve.height,he,de,ve.data):t.texImage2D(r.TEXTURE_2D,le,Se,ve.width,ve.height,0,he,de,ve.data);M.generateMipmaps=!1}else Be?($e&&t.texStorage2D(r.TEXTURE_2D,V,Se,O.width,O.height),Ye&&oe(M,O,he,de)):t.texImage2D(r.TEXTURE_2D,0,Se,O.width,O.height,0,he,de,O.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Be&&$e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,V,Se,qe[0].width,qe[0].height,O.depth);for(let le=0,xe=qe.length;le<xe;le++)if(ve=qe[le],M.format!==Kt)if(he!==null)if(Be){if(Ye)if(M.layerUpdates.size>0){const Ae=Ec(ve.width,ve.height,M.format,M.type);for(const Pe of M.layerUpdates){const fe=ve.data.subarray(Pe*Ae/ve.data.BYTES_PER_ELEMENT,(Pe+1)*Ae/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,Pe,ve.width,ve.height,1,he,fe)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,O.depth,he,ve.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,le,Se,ve.width,ve.height,O.depth,0,ve.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?Ye&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,O.depth,he,de,ve.data):t.texImage3D(r.TEXTURE_2D_ARRAY,le,Se,ve.width,ve.height,O.depth,0,he,de,ve.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Be&&$e&&t.texStorage2D(r.TEXTURE_2D,V,Se,qe[0].width,qe[0].height);for(let le=0,xe=qe.length;le<xe;le++)ve=qe[le],M.format!==Kt?he!==null?Be?Ye&&t.compressedTexSubImage2D(r.TEXTURE_2D,le,0,0,ve.width,ve.height,he,ve.data):t.compressedTexImage2D(r.TEXTURE_2D,le,Se,ve.width,ve.height,0,ve.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,ve.width,ve.height,he,de,ve.data):t.texImage2D(r.TEXTURE_2D,le,Se,ve.width,ve.height,0,he,de,ve.data)}else if(M.isDataArrayTexture)if(Be){if($e&&t.texStorage3D(r.TEXTURE_2D_ARRAY,V,Se,O.width,O.height,O.depth),Ye)if(M.layerUpdates.size>0){const le=Ec(O.width,O.height,M.format,M.type);for(const xe of M.layerUpdates){const Ae=O.data.subarray(xe*le/O.data.BYTES_PER_ELEMENT,(xe+1)*le/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,xe,O.width,O.height,1,he,de,Ae)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,he,de,O.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Se,O.width,O.height,O.depth,0,he,de,O.data);else if(M.isData3DTexture)Be?($e&&t.texStorage3D(r.TEXTURE_3D,V,Se,O.width,O.height,O.depth),Ye&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,he,de,O.data)):t.texImage3D(r.TEXTURE_3D,0,Se,O.width,O.height,O.depth,0,he,de,O.data);else if(M.isFramebufferTexture){if($e)if(Be)t.texStorage2D(r.TEXTURE_2D,V,Se,O.width,O.height);else{let le=O.width,xe=O.height;for(let Ae=0;Ae<V;Ae++)t.texImage2D(r.TEXTURE_2D,Ae,Se,le,xe,0,he,de,null),le>>=1,xe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in r){const le=r.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),O.parentNode!==le){le.appendChild(O),c.add(M),le.onpaint=xe=>{const Ae=xe.changedElements;for(const Pe of c)Ae.includes(Pe.image)&&(Pe.needsUpdate=!0)},le.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,O);else{const xe=r.RGBA,Ae=r.RGBA,Pe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,xe,Ae,Pe,O)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Be&&$e){const le=me(qe[0]);t.texStorage2D(r.TEXTURE_2D,V,Se,le.width,le.height)}for(let le=0,xe=qe.length;le<xe;le++)ve=qe[le],Be?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,he,de,ve):t.texImage2D(r.TEXTURE_2D,le,Se,he,de,ve);M.generateMipmaps=!1}else if(Be){if($e){const le=me(O);t.texStorage2D(r.TEXTURE_2D,V,Se,le.width,le.height)}Ye&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,de,O)}else t.texImage2D(r.TEXTURE_2D,0,Se,he,de,O);f(M)&&v(Y),j.__version=ue.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ke(C,M,G){if(M.image.length!==6)return;const Y=Ve(C,M),q=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+G);const ue=i.get(q);if(q.version!==ue.__version||Y===!0){t.activeTexture(r.TEXTURE0+G);const j=Qe.getPrimaries(Qe.workingColorSpace),O=M.colorSpace===Xi?null:Qe.getPrimaries(M.colorSpace),he=M.colorSpace===Xi||j===O?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const de=M.isCompressedTexture||M.image[0].isCompressedTexture,Se=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let fe=0;fe<6;fe++)!de&&!Se?ve[fe]=g(M.image[fe],!0,n.maxCubemapSize):ve[fe]=Se?M.image[fe].image:M.image[fe],ve[fe]=ge(M,ve[fe]);const qe=ve[0],Be=s.convert(M.format,M.colorSpace),$e=s.convert(M.type),Ye=y(M.internalFormat,Be,$e,M.normalized,M.colorSpace),V=M.isVideoTexture!==!0,le=ue.__version===void 0||Y===!0,xe=q.dataReady;let Ae=S(M,qe);ze(r.TEXTURE_CUBE_MAP,M);let Pe;if(de){V&&le&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ae,Ye,qe.width,qe.height);for(let fe=0;fe<6;fe++){Pe=ve[fe].mipmaps;for(let He=0;He<Pe.length;He++){const Ce=Pe[He];M.format!==Kt?Be!==null?V?xe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,Ce.width,Ce.height,Be,Ce.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,Ye,Ce.width,Ce.height,0,Ce.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,Ce.width,Ce.height,Be,$e,Ce.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,Ye,Ce.width,Ce.height,0,Be,$e,Ce.data)}}}else{if(Pe=M.mipmaps,V&&le){Pe.length>0&&Ae++;const fe=me(ve[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ae,Ye,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Se){V?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ve[fe].width,ve[fe].height,Be,$e,ve[fe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ye,ve[fe].width,ve[fe].height,0,Be,$e,ve[fe].data);for(let He=0;He<Pe.length;He++){const Ce=Pe[He].image[fe].image;V?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,Ce.width,Ce.height,Be,$e,Ce.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,Ye,Ce.width,Ce.height,0,Be,$e,Ce.data)}}else{V?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Be,$e,ve[fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ye,Be,$e,ve[fe]);for(let He=0;He<Pe.length;He++){const Ce=Pe[He];V?xe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,Be,$e,Ce.image[fe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,Ye,Be,$e,Ce.image[fe])}}}f(M)&&v(r.TEXTURE_CUBE_MAP),ue.__version=q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Te(C,M,G,Y,q,ue){const j=s.convert(G.format,G.colorSpace),O=s.convert(G.type),he=y(G.internalFormat,j,O,G.normalized,G.colorSpace),de=i.get(M),Se=i.get(G);if(Se.__renderTarget=M,!de.__hasExternalTextures){const ve=Math.max(1,M.width>>ue),qe=Math.max(1,M.height>>ue);q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?t.texImage3D(q,ue,he,ve,qe,M.depth,0,j,O,null):t.texImage2D(q,ue,he,ve,qe,0,j,O,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),ye(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,q,Se.__webglTexture,0,ce(M)):(q===r.TEXTURE_2D||q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,q,Se.__webglTexture,ue),t.bindFramebuffer(r.FRAMEBUFFER,null)}function De(C,M,G){if(r.bindRenderbuffer(r.RENDERBUFFER,C),M.depthBuffer){const Y=M.depthTexture,q=Y&&Y.isDepthTexture?Y.type:null,ue=w(M.stencilBuffer,q),j=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ye(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce(M),ue,M.width,M.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce(M),ue,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ue,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,C)}else{const Y=M.textures;for(let q=0;q<Y.length;q++){const ue=Y[q],j=s.convert(ue.format,ue.colorSpace),O=s.convert(ue.type),he=y(ue.internalFormat,j,O,ue.normalized,ue.colorSpace);ye(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce(M),he,M.width,M.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce(M),he,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,he,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function P(C,M,G){const Y=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const q=i.get(M.depthTexture);if(q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y){if(q.__webglInit===void 0&&(q.__webglInit=!0,M.depthTexture.addEventListener("dispose",E)),q.__webglTexture===void 0){q.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),ze(r.TEXTURE_CUBE_MAP,M.depthTexture);const de=s.convert(M.depthTexture.format),Se=s.convert(M.depthTexture.type);let ve;M.depthTexture.format===Ii?ve=r.DEPTH_COMPONENT24:M.depthTexture.format===on&&(ve=r.DEPTH24_STENCIL8);for(let qe=0;qe<6;qe++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,ve,M.width,M.height,0,de,Se,null)}}else Q(M.depthTexture,0);const ue=q.__webglTexture,j=ce(M),O=Y?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,he=M.depthTexture.format===on?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ii)ye(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,O,ue,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,he,O,ue,0);else if(M.depthTexture.format===on)ye(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,O,ue,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,he,O,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function z(C){const M=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",q)};Y.addEventListener("dispose",q),M.__depthDisposeCallback=q}M.__boundDepthTexture=Y}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let Y=0;Y<6;Y++)P(M.__webglFramebuffer[Y],C,Y);else{const Y=C.texture.mipmaps;Y&&Y.length>0?P(M.__webglFramebuffer[0],C,0):P(M.__webglFramebuffer,C,0)}else if(G){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=r.createRenderbuffer(),De(M.__webglDepthbuffer[Y],C,!1);else{const q=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,q,r.RENDERBUFFER,ue)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),De(M.__webglDepthbuffer,C,!1);else{const q=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,q,r.RENDERBUFFER,ue)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function H(C,M,G){const Y=i.get(C);M!==void 0&&Te(Y.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&z(C)}function te(C){const M=C.texture,G=i.get(C),Y=i.get(M);C.addEventListener("dispose",_);const q=C.textures,ue=C.isWebGLCubeRenderTarget===!0,j=q.length>1;if(j||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=M.version,a.memory.textures++),ue){G.__webglFramebuffer=[];for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[O]=[];for(let he=0;he<M.mipmaps.length;he++)G.__webglFramebuffer[O][he]=r.createFramebuffer()}else G.__webglFramebuffer[O]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let O=0;O<M.mipmaps.length;O++)G.__webglFramebuffer[O]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(j)for(let O=0,he=q.length;O<he;O++){const de=i.get(q[O]);de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&ye(C)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let O=0;O<q.length;O++){const he=q[O];G.__webglColorRenderbuffer[O]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[O]);const de=s.convert(he.format,he.colorSpace),Se=s.convert(he.type),ve=y(he.internalFormat,de,Se,he.normalized,he.colorSpace,C.isXRRenderTarget===!0),qe=ce(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,ve,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.RENDERBUFFER,G.__webglColorRenderbuffer[O])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),De(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ue){t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),ze(r.TEXTURE_CUBE_MAP,M);for(let O=0;O<6;O++)if(M.mipmaps&&M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)Te(G.__webglFramebuffer[O][he],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,he);else Te(G.__webglFramebuffer[O],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);f(M)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){for(let O=0,he=q.length;O<he;O++){const de=q[O],Se=i.get(de);let ve=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ve,Se.__webglTexture),ze(ve,de),Te(G.__webglFramebuffer,C,de,r.COLOR_ATTACHMENT0+O,ve,0),f(de)&&v(ve)}t.unbindTexture()}else{let O=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(O=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(O,Y.__webglTexture),ze(O,M),M.mipmaps&&M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)Te(G.__webglFramebuffer[he],C,M,r.COLOR_ATTACHMENT0,O,he);else Te(G.__webglFramebuffer,C,M,r.COLOR_ATTACHMENT0,O,0);f(M)&&v(O),t.unbindTexture()}C.depthBuffer&&z(C)}function pe(C){const M=C.textures;for(let G=0,Y=M.length;G<Y;G++){const q=M[G];if(f(q)){const ue=b(C),j=i.get(q).__webglTexture;t.bindTexture(ue,j),v(ue),t.unbindTexture()}}}const ie=[],$=[];function se(C){if(C.samples>0){if(ye(C)===!1){const M=C.textures,G=C.width,Y=C.height;let q=r.COLOR_BUFFER_BIT;const ue=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=i.get(C),O=M.length>1;if(O)for(let de=0;de<M.length;de++)t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,j.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer);const he=C.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let de=0;de<M.length;de++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(q|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(q|=r.STENCIL_BUFFER_BIT)),O){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,j.__webglColorRenderbuffer[de]);const Se=i.get(M[de]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,G,Y,0,0,G,Y,q,r.NEAREST),l===!0&&(ie.length=0,$.length=0,ie.push(r.COLOR_ATTACHMENT0+de),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ie.push(ue),$.push(ue),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,$)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),O)for(let de=0;de<M.length;de++){t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,j.__webglColorRenderbuffer[de]);const Se=i.get(M[de]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,j.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const M=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function ce(C){return Math.min(n.maxSamples,C.samples)}function ye(C){const M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function D(C){const M=a.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function ge(C,M){const G=C.colorSpace,Y=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==mr&&G!==Xi&&(Qe.getTransfer(G)===at?(Y!==Kt||q!==Yt)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),M}function me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.getTextureUnits=L,this.setTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=ae,this.rebindTextures=H,this.setupRenderTarget=te,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ye,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ex(r,e){function t(i,n=Xi){let s;const a=Qe.getTransfer(n);if(i===Yt)return r.UNSIGNED_BYTE;if(i===Na)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return r.BYTE;if(i===Lh)return r.SHORT;if(i===pr)return r.UNSIGNED_SHORT;if(i===Ia)return r.INT;if(i===xi)return r.UNSIGNED_INT;if(i===ai)return r.FLOAT;if(i===yi)return r.HALF_FLOAT;if(i===Nh)return r.ALPHA;if(i===Uh)return r.RGB;if(i===Kt)return r.RGBA;if(i===Ii)return r.DEPTH_COMPONENT;if(i===on)return r.DEPTH_STENCIL;if(i===Dh)return r.RED;if(i===Da)return r.RED_INTEGER;if(i===ln)return r.RG;if(i===Oa)return r.RG_INTEGER;if(i===ka)return r.RGBA_INTEGER;if(i===Yr||i===Kr||i===Zr||i===Jr)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fa||i===Ba||i===za||i===Ha)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ha)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Wa||i===Va||i===Xa||i===qa||i===Qr||i===$a)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ga||i===Wa)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Va)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xa)return s.COMPRESSED_R11_EAC;if(i===qa)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return s.COMPRESSED_RG11_EAC;if(i===$a)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ja||i===Ya||i===Ka||i===Za||i===Ja||i===Qa||i===eo||i===to||i===io||i===no||i===ro||i===so||i===ao||i===oo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ja)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ya)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ja)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===to)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===io)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===no)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ro)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===so)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ao)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oo)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lo||i===ho||i===co)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===lo)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ho)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===co)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uo||i===po||i===es||i===fo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===uo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===po)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===es)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`;class Ax{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wi({vertexShader:Tx,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new da(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cx extends cn{constructor(e,t){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,d=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Ax,f={},v=t.getContextAttributes();let b=null,y=null;const w=[],S=[],E=new et;let _=null,T=null;const I=new Qt;I.viewport=new rt;const A=new Qt;A.viewport=new rt;const N=[I,A],U=new kf;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let oe=w[re];return oe===void 0&&(oe=new Ro,w[re]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(re){let oe=w[re];return oe===void 0&&(oe=new Ro,w[re]=oe),oe.getGripSpace()},this.getHand=function(re){let oe=w[re];return oe===void 0&&(oe=new Ro,w[re]=oe),oe.getHandSpace()};function B(re){const oe=S.indexOf(re.inputSource);if(oe===-1)return;const we=w[oe];we!==void 0&&(we.update(re.inputSource,re.frame,h||a),we.dispatchEvent({type:re.type,data:re.inputSource}))}function F(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",Q);for(let re=0;re<w.length;re++){const oe=S[re];oe!==null&&(S[re]=null,w[re].disconnect(oe))}L=null,k=null,g.reset();for(const re in f)delete f[re];if(e.setRenderTarget(b),p=null,d=null,c=null,n=null,y=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(E.width,E.height,!1),T!==null){const re=T.camera;re.fov=T.fov,re.zoom=T.zoom,re.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(n,t)),c},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(re){if(n=re,n!==null){if(b=e.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",F),n.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,we=null,ke=null;v.depth&&(ke=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?on:Ii,we=v.stencil?fr:xi);const Te={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(Te),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new oi(d.textureWidth,d.textureHeight,{format:Kt,type:Yt,depthTexture:new Tr(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new oi(p.framebufferWidth,p.framebufferHeight,{format:Kt,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Ve.setContext(n),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(re){for(let oe=0;oe<re.removed.length;oe++){const we=re.removed[oe],ke=S.indexOf(we);ke>=0&&(S[ke]=null,w[ke].disconnect(we))}for(let oe=0;oe<re.added.length;oe++){const we=re.added[oe];let ke=S.indexOf(we);if(ke===-1){for(let De=0;De<w.length;De++)if(De>=S.length){S.push(we),ke=De;break}else if(S[De]===null){S[De]=we,ke=De;break}if(ke===-1)break}const Te=w[ke];Te&&Te.connect(we)}}const X=new ee,Z=new ee;function ae(re,oe,we){X.setFromMatrixPosition(oe.matrixWorld),Z.setFromMatrixPosition(we.matrixWorld);const ke=X.distanceTo(Z),Te=oe.projectionMatrix.elements,De=we.projectionMatrix.elements,P=Te[14]/(Te[10]-1),z=Te[14]/(Te[10]+1),H=(Te[9]+1)/Te[5],te=(Te[9]-1)/Te[5],pe=(Te[8]-1)/Te[0],ie=(De[8]+1)/De[0],$=P*pe,se=P*ie,ce=ke/(-pe+ie),ye=ce*-pe;if(oe.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(ye),re.translateZ(ce),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Te[10]===-1)re.projectionMatrix.copy(oe.projectionMatrix),re.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const D=P+ce,ge=z+ce,me=$-ye,C=se+(ke-ye),M=H*z/ge*D,G=te*z/ge*D;re.projectionMatrix.makePerspective(me,C,M,G,D,ge),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Ie(re,oe){oe===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(oe.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(n===null)return;let oe=re.near,we=re.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),U.near=A.near=I.near=oe,U.far=A.far=I.far=we,(L!==U.near||k!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,k=U.far),U.layers.mask=re.layers.mask|6,I.layers.mask=U.layers.mask&-5,A.layers.mask=U.layers.mask&-3;const ke=re.parent,Te=U.cameras;Ie(U,ke);for(let De=0;De<Te.length;De++)Ie(Te[De],ke);Te.length===2?ae(U,I,A):U.projectionMatrix.copy(I.projectionMatrix),T===null&&re.isPerspectiveCamera&&(T={camera:re,fov:re.fov,zoom:re.zoom}),Me(re,U,ke)};function Me(re,oe,we){we===null?re.matrix.copy(oe.matrixWorld):(re.matrix.copy(we.matrixWorld),re.matrix.invert(),re.matrix.multiply(oe.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(oe.projectionMatrix),re.projectionMatrixInverse.copy(oe.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=yo*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(re){return f[re]};let Ge=null;function ze(re,oe){if(u=oe.getViewerPose(h||a),m=oe,u!==null){const we=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ke=!1;we.length!==U.cameras.length&&(U.cameras.length=0,ke=!0);for(let De=0;De<we.length;De++){const P=we[De];let z=null;if(p!==null)z=p.getViewport(P);else{const te=c.getViewSubImage(d,P);z=te.viewport,De===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let H=N[De];H===void 0&&(H=new Qt,H.layers.enable(De),H.viewport=new rt,N[De]=H),H.matrix.fromArray(P.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(P.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(z.x,z.y,z.width,z.height),De===0&&(U.matrix.copy(H.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ke===!0&&U.cameras.push(H)}const Te=n.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){c=i.getBinding();const De=c.getDepthInformation(we[0]);De&&De.isValid&&De.texture&&g.init(De,n.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),c=i.getBinding();for(let De=0;De<we.length;De++){const P=we[De].camera;if(P){let z=f[P];z||(z=new xc,f[P]=z);const H=c.getCameraImage(P);z.sourceTexture=H}}}}for(let we=0;we<w.length;we++){const ke=S[we],Te=w[we];ke!==null&&Te!==void 0&&Te.update(ke,oe,h||a)}Ge&&Ge(re,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}const Ve=new Tc;Ve.setAnimationLoop(ze),this.setAnimationLoop=function(re){Ge=re},this.dispose=function(){}}}const Lx=new gt,tu=new je;tu.set(-1,0,0,0,1,0,0,0,1);function Px(r,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,_c(r)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function n(g,f,v,b,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),c(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),x(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,v,b):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ot&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ot&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const v=e.get(f),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tu),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=b*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function c(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){const v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ix(r,e,t,i){let n={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const S=w.program;i.uniformBlockBinding(y,S)}function h(y,w){let S=n[y.id];S===void 0&&(g(y),S=u(y),n[y.id]=S,y.addEventListener("dispose",v));const E=w.program;i.updateUBOMapping(y,E);const _=e.render.frame;s[y.id]!==_&&(d(y),s[y.id]=_)}function u(y){const w=c();y.__bindingPointIndex=w;const S=r.createBuffer(),E=y.__size,_=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,E,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,S),S}function c(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const w=n[y.id],S=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let _=0,T=S.length;_<T;_++){const I=S[_];if(Array.isArray(I))for(let A=0,N=I.length;A<N;A++)p(I[A],_,A,E);else p(I,_,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(y,w,S,E){if(x(y,w,S,E)===!0){const _=y.__offset,T=y.value;if(Array.isArray(T)){let I=0;for(let A=0;A<T.length;A++){const N=T[A],U=f(N);m(N,y.__data,I),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(I+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,y.__data)}}function m(y,w,S){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,S)}function x(y,w,S,E){const _=y.value,T=w+"_"+S;if(E[T]===void 0)return typeof _=="number"||typeof _=="boolean"?E[T]=_:ArrayBuffer.isView(_)?E[T]=_.slice():E[T]=_.clone(),!0;{const I=E[T];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return E[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function g(y){const w=y.uniforms;let S=0;const E=16;for(let T=0,I=w.length;T<I;T++){const A=Array.isArray(w[T])?w[T]:[w[T]];for(let N=0,U=A.length;N<U;N++){const L=A[N],k=Array.isArray(L.value)?L.value:[L.value];for(let B=0,F=k.length;B<F;B++){const Q=k[B],X=f(Q),Z=S%E,ae=Z%X.boundary,Ie=Z+ae;S+=ae,Ie!==0&&E-Ie<X.storage&&(S+=E-Ie),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=X.storage}}}const _=S%E;return _>0&&(S+=E-_),y.__size=S,y.__cache={},this}function f(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",y),w}function v(y){const w=y.target;w.removeEventListener("dispose",v);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),r.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function b(){for(const y in n)r.deleteBuffer(n[y]);a=[],n={},s={}}return{bind:l,update:h,dispose:b}}const Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function Ux(){return Si===null&&(Si=new hc(Nx,16,16,ln,yi),Si.name="DFG_LUT",Si.minFilter=St,Si.magFilter=St,Si.wrapS=Li,Si.wrapT=Li,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class Dx{constructor(e={}){const{canvas:t=ef(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Yt}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=p,g=new Set([ka,Oa,Da]),f=new Set([Yt,xi,pr,fr,Na,Ua]),v=new Uint32Array(4),b=new Int32Array(4),y=new ee;let w=null,S=null;const E=[],_=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let A=!1,N=null,U=null,L=null,k=null;this._outputColorSpace=Zt;let B=0,F=0,Q=null,X=-1,Z=null;const ae=new rt,Ie=new rt;let Me=null;const Ge=new it(0);let ze=0,Ve=t.width,re=t.height,oe=1,we=null,ke=null;const Te=new rt(0,0,Ve,re),De=new rt(0,0,Ve,re);let P=!1;const z=new cc;let H=!1,te=!1;const pe=new gt,ie=new ee,$=new rt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function ye(){return Q===null?oe:1}let D=i;function ge(R,W){return t.getContext(R,W)}let me,C,M,G,Y,q,ue,j,O,he,de,Se,ve,qe,Be,$e,Ye,V,le,xe,Ae,Pe,fe;try{const R={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ya}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",ni,!1),D===null){const W="webgl2";if(D=ge(W,R),D===null)throw ge(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(R){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",ni,!1),nt("WebGLRenderer: "+R.message),R}function He(){me=new U0(D),me.init(),Ae=new Ex(D,me),C=new S0(D,me,e,Ae),M=new bx(D,me),C.reversedDepthBuffer&&d&&M.buffers.depth.setReversed(!0),U=D.createFramebuffer(),L=D.createFramebuffer(),k=D.createFramebuffer(),G=new k0(D),Y=new hx,q=new Sx(D,me,M,Y,C,Ae,G),ue=new N0(I),j=new Bf(D),Pe=new M0(D,j),O=new D0(D,j,G,Pe),he=new B0(D,O,j,Pe,G),V=new F0(D,C,q),Be=new E0(Y),de=new lx(I,ue,me,C,Pe,Be),Se=new Px(I,Y),ve=new ux,qe=new vx(me),Ye=new w0(I,ue,M,he,m,l),$e=new Mx(I,he,C),fe=new Ix(D,G,C,M),le=new b0(D,me,G),xe=new O0(D,me,G),G.programs=de.programs,I.capabilities=C,I.extensions=me,I.properties=Y,I.renderLists=ve,I.shadowMap=$e,I.state=M,I.info=G}x!==Yt&&(T=new H0(x,t.width,t.height,o,n,s));const Ce=new Cx(I,D);this.xr=Ce,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(R){R!==void 0&&(oe=R,this.setSize(Ve,re,!1))},this.getSize=function(R){return R.set(Ve,re)},this.setSize=function(R,W,ne=!0){if(Ce.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=R,re=W,t.width=Math.floor(R*oe),t.height=Math.floor(W*oe),ne===!0&&(t.style.width=R+"px",t.style.height=W+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Ve*oe,re*oe).floor()},this.setDrawingBufferSize=function(R,W,ne){Ve=R,re=W,oe=ne,t.width=Math.floor(R*ne),t.height=Math.floor(W*ne),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(x===Yt){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ae)},this.getViewport=function(R){return R.copy(Te)},this.setViewport=function(R,W,ne,J){R.isVector4?Te.set(R.x,R.y,R.z,R.w):Te.set(R,W,ne,J),M.viewport(ae.copy(Te).multiplyScalar(oe).round())},this.getScissor=function(R){return R.copy(De)},this.setScissor=function(R,W,ne,J){R.isVector4?De.set(R.x,R.y,R.z,R.w):De.set(R,W,ne,J),M.scissor(Ie.copy(De).multiplyScalar(oe).round())},this.getScissorTest=function(){return P},this.setScissorTest=function(R){M.setScissorTest(P=R)},this.setOpaqueSort=function(R){we=R},this.setTransparentSort=function(R){ke=R},this.getClearColor=function(R){return R.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,ne=!0){let J=0;if(R){let K=!1;if(Q!==null){const _e=Q.texture.format;K=g.has(_e)}if(K){const _e=Q.texture.type,Re=f.has(_e),Le=Ye.getClearColor(),Ne=Ye.getClearAlpha(),We=Le.r,Ze=Le.g,tt=Le.b;Re?(v[0]=We,v[1]=Ze,v[2]=tt,v[3]=Ne,D.clearBufferuiv(D.COLOR,0,v)):(b[0]=We,b[1]=Ze,b[2]=tt,b[3]=Ne,D.clearBufferiv(D.COLOR,0,b))}else J|=D.COLOR_BUFFER_BIT}W&&(J|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",ni,!1),Ye.dispose(),ve.dispose(),qe.dispose(),Y.dispose(),ue.dispose(),he.dispose(),Pe.dispose(),fe.dispose(),de.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Kl),Ce.removeEventListener("sessionend",Zl),tn.stop()};function _t(R){R.preventDefault(),zh("WebGLRenderer: Context Lost."),A=!0}function st(){zh("WebGLRenderer: Context Restored."),A=!1;const R=G.autoReset,W=$e.enabled,ne=$e.autoUpdate,J=$e.needsUpdate,K=$e.type;He(),G.autoReset=R,$e.enabled=W,$e.autoUpdate=ne,$e.needsUpdate=J,$e.type=K}function ni(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function mi(R){const W=R.target;W.removeEventListener("dispose",mi),Wd(W)}function Wd(R){Vd(R),Y.remove(R)}function Vd(R){const W=Y.get(R).programs;W!==void 0&&(W.forEach(function(ne){de.releaseProgram(ne)}),R.isShaderMaterial&&de.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ne,J,K,_e){W===null&&(W=se);const Re=K.isMesh&&K.matrixWorld.determinantAffine()<0,Le=$d(R,W,ne,J,K);M.setMaterial(J,Re);let Ne=ne.index,We=1;if(J.wireframe===!0){if(Ne=O.getWireframeAttribute(ne),Ne===void 0)return;We=2}const Ze=ne.drawRange,tt=ne.attributes.position;let Fe=Ze.start*We,ot=(Ze.start+Ze.count)*We;_e!==null&&(Fe=Math.max(Fe,_e.start*We),ot=Math.min(ot,(_e.start+_e.count)*We)),Ne!==null?(Fe=Math.max(Fe,0),ot=Math.min(ot,Ne.count)):tt!=null&&(Fe=Math.max(Fe,0),ot=Math.min(ot,tt.count));const xt=ot-Fe;if(xt<0||xt===1/0)return;Pe.setup(K,J,Le,ne,Ne);let dt,pt=le;if(Ne!==null&&(dt=j.get(Ne),pt=xe,pt.setIndex(dt)),K.isMesh)J.wireframe===!0?(M.setLineWidth(J.wireframeLinewidth*ye()),pt.setMode(D.LINES)):pt.setMode(D.TRIANGLES);else if(K.isLine){let mt=J.linewidth;mt===void 0&&(mt=1),M.setLineWidth(mt*ye()),K.isLineSegments?pt.setMode(D.LINES):K.isLineLoop?pt.setMode(D.LINE_LOOP):pt.setMode(D.LINE_STRIP)}else K.isPoints?pt.setMode(D.POINTS):K.isSprite&&pt.setMode(D.TRIANGLES);if(K.isBatchedMesh)if(me.get("WEBGL_multi_draw"))pt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const mt=K._multiDrawStarts,Oe=K._multiDrawCounts,It=K._multiDrawCount,nn=Ne?j.get(Ne).bytesPerElement:1,$t=Y.get(J).currentProgram.getUniforms();for(let gi=0;gi<It;gi++)$t.setValue(D,"_gl_DrawID",gi),pt.render(mt[gi]/nn,Oe[gi])}else if(K.isInstancedMesh)pt.renderInstances(Fe,xt,K.count);else if(ne.isInstancedBufferGeometry){const mt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Oe=Math.min(ne.instanceCount,mt);pt.renderInstances(Fe,xt,Oe)}else pt.render(Fe,xt)};function Yl(R,W,ne,J){N!==null&&R.isNodeMaterial&&N.setObject(J,R),H===!0&&Be.setState(R,ne,!1),R.transparent===!0&&R.side===kt&&R.forceSinglePass===!1?(R.side=Ot,R.needsUpdate=!0,Hr(R,W,J),R.side=sn,R.needsUpdate=!0,Hr(R,W,J),R.side=kt):Hr(R,W,J)}this.compile=function(R,W,ne=null){ne===null&&(ne=R),N!==null&&N.renderStart(R,W,ne),S=qe.get(ne),S.init(W),_.push(S),ne.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),R!==ne&&R.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),te=this.localClippingEnabled,H=Be.init(this.clippingPlanes,te),H===!0&&Be.setGlobalState(this.clippingPlanes,W),N!==null&&$e.render(S.state.shadowsArray,ne,W);const J=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const _e=K.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){const Le=_e[Re];Yl(Le,ne,W,K),J.add(Le)}else Yl(_e,ne,W,K),J.add(_e)}),S=_.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(R,W,ne=null){const J=this.compile(R,W,ne);return new Promise(K=>{function _e(){if(J.forEach(function(Re){const Le=Y.get(Re).currentProgram;(Le===void 0||Le.isReady())&&J.delete(Re)}),J.size===0){K(R);return}setTimeout(_e,10)}me.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let pa=null;function Xd(R){pa&&pa(R)}function Kl(){tn.stop()}function Zl(){tn.start()}const tn=new Tc;tn.setAnimationLoop(Xd),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(R){pa=R,Ce.setAnimationLoop(R),R===null?tn.stop():tn.start()},Ce.addEventListener("sessionstart",Kl),Ce.addEventListener("sessionend",Zl),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;N!==null&&N.renderStart(R,W);const ne=Ce.enabled===!0&&Ce.isPresenting===!0,J=T!==null&&(Q===null||ne)&&T.begin(I,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(W),W=Ce.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,W,Q),S=qe.get(R,_.length),S.init(W),S.state.textureUnits=q.getTextureUnits(),_.push(S),pe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z.setFromProjectionMatrix(pe,_i,W.reversedDepth),te=this.localClippingEnabled,H=Be.init(this.clippingPlanes,te),w=ve.get(R,E.length),w.init(),E.push(w),Ce.enabled===!0&&Ce.isPresenting===!0){const _e=I.xr.getDepthSensingMesh();_e!==null&&fa(_e,W,-1/0,I.sortObjects)}fa(R,W,0,I.sortObjects),w.finish(),N!==null&&N.updateLights(S.state.lightsArray),I.sortObjects===!0&&w.sort(we,ke),ce=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,ce&&Ye.addToRenderList(w,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),H===!0&&Be.beginShadows();const K=S.state.shadowsArray;if($e.render(K,R,W),H===!0&&Be.endShadows(),(J&&T.hasRenderPass())===!1){const _e=w.opaque,Re=w.transmissive;if(S.setupLights(),W.isArrayCamera){const Le=W.cameras;if(Re.length>0)for(let Ne=0,We=Le.length;Ne<We;Ne++){const Ze=Le[Ne];Ql(_e,Re,R,Ze)}ce&&Ye.render(R);for(let Ne=0,We=Le.length;Ne<We;Ne++){const Ze=Le[Ne];Jl(w,R,Ze,Ze.viewport)}}else Re.length>0&&Ql(_e,Re,R,W),ce&&Ye.render(R),Jl(w,R,W)}Q!==null&&F===0&&(q.updateMultisampleRenderTarget(Q),q.updateRenderTargetMipmap(Q)),J&&T.end(I),R.isScene===!0&&R.onAfterRender(I,R,W),Pe.resetDefaultState(),X=-1,Z=null,_.pop(),_.length>0?(S=_[_.length-1],q.setTextureUnits(S.state.textureUnits),H===!0&&Be.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?w=E[E.length-1]:w=null,N!==null&&N.renderEnd()};function fa(R,W,ne,J){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLightProbeGrid)S.pushLightProbeGrid(R);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(z)){J&&$.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);const _e=he.update(R),Re=R.material;Re.visible&&w.push(R,_e,Re,ne,$.z,null,W)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(z))){const _e=he.update(R),Re=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),$.copy(_e.boundingSphere.center)),$.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(Re)){const Le=_e.groups;for(let Ne=0,We=Le.length;Ne<We;Ne++){const Ze=Le[Ne],tt=Re[Ze.materialIndex];tt&&tt.visible&&w.push(R,_e,tt,ne,$.z,Ze,W)}}else Re.visible&&w.push(R,_e,Re,ne,$.z,null,W)}}const K=R.children;for(let _e=0,Re=K.length;_e<Re;_e++)fa(K[_e],W,ne,J)}function Jl(R,W,ne,J){const{opaque:K,transmissive:_e,transparent:Re}=R;S.setupLightsView(ne),H===!0&&Be.setGlobalState(I.clippingPlanes,ne),J&&M.viewport(ae.copy(J)),K.length>0&&zr(K,W,ne),_e.length>0&&zr(_e,W,ne),Re.length>0&&zr(Re,W,ne),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Ql(R,W,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){const tt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new oi(1,1,{generateMipmaps:!0,type:tt?yi:Yt,minFilter:Pi,samples:Math.max(4,C.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const K=S.state.transmissionRenderTarget[J.id],_e=J.viewport||ae;K.setSize(_e.z*I.transmissionResolutionScale,_e.w*I.transmissionResolutionScale);const Re=I.getRenderTarget(),Le=I.getActiveCubeFace(),Ne=I.getActiveMipmapLevel();I.setRenderTarget(K),I.getClearColor(Ge),ze=I.getClearAlpha(),ze<1&&I.setClearColor(16777215,.5),I.clear(),ce&&Ye.render(ne);const We=I.toneMapping;I.toneMapping=vi;const Ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),H===!0&&Be.setGlobalState(I.clippingPlanes,J),zr(R,ne,J),q.updateMultisampleRenderTarget(K),q.updateRenderTargetMipmap(K),me.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Fe=0,ot=W.length;Fe<ot;Fe++){const xt=W[Fe],{object:dt,geometry:pt,material:mt,group:Oe}=xt;if(mt.side===kt&&dt.layers.test(J.layers)){const It=mt.side;mt.side=Ot,mt.needsUpdate=!0,eh(dt,ne,J,pt,mt,Oe),mt.side=It,mt.needsUpdate=!0,tt=!0}}tt===!0&&(q.updateMultisampleRenderTarget(K),q.updateRenderTargetMipmap(K))}I.setRenderTarget(Re,Le,Ne),I.setClearColor(Ge,ze),Ze!==void 0&&(J.viewport=Ze),I.toneMapping=We}function zr(R,W,ne){const J=W.isScene===!0?W.overrideMaterial:null;for(let K=0,_e=R.length;K<_e;K++){const Re=R[K],{object:Le,geometry:Ne,group:We}=Re;let Ze=Re.material;Ze.allowOverride===!0&&J!==null&&(Ze=J),Le.layers.test(ne.layers)&&eh(Le,W,ne,Ne,Ze,We)}}function eh(R,W,ne,J,K,_e){N!==null&&K.isNodeMaterial&&N.setObject(R,K),R.onBeforeRender(I,W,ne,J,K,_e),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(I,W,ne,J,R,_e),K.transparent===!0&&K.side===kt&&K.forceSinglePass===!1?(K.side=Ot,K.needsUpdate=!0,I.renderBufferDirect(ne,W,J,K,R,_e),K.side=sn,K.needsUpdate=!0,I.renderBufferDirect(ne,W,J,K,R,_e),K.side=kt):I.renderBufferDirect(ne,W,J,K,R,_e),R.onAfterRender(I,W,ne,J,K,_e)}function Hr(R,W,ne){W.isScene!==!0&&(W=se);const J=Y.get(R),K=S.state.lights,_e=S.state.shadowsArray,Re=K.state.version,Le=de.getParameters(R,K.state,_e,W,ne,S.state.lightProbeGridArray),Ne=de.getProgramCacheKey(Le);let We=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;const Ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=ue.get(R.envMap||J.environment,Ze),J.envMapRotation=J.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",mi),We=new Map,J.programs=We);let tt=We.get(Ne);if(tt!==void 0){if(J.currentProgram===tt&&J.lightsStateVersion===Re)return ih(R,Le),tt}else Le.uniforms=de.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,ne,Le),R.onBeforeCompile(Le,I),tt=de.acquireProgram(Le,Ne),We.set(Ne,tt),J.uniforms=Le.uniforms;const Fe=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=Be.uniform),ih(R,Le),J.needsLights=Yd(R),J.lightsStateVersion=Re,J.needsLights&&(Fe.ambientLightColor.value=K.state.ambient,Fe.lightProbe.value=K.state.probe,Fe.sunLights.value=K.state.sun,Fe.sunLightShadows.value=K.state.sunShadow,Fe.directionalLights.value=K.state.directional,Fe.directionalLightShadows.value=K.state.directionalShadow,Fe.spotLights.value=K.state.spot,Fe.spotLightShadows.value=K.state.spotShadow,Fe.rectAreaLights.value=K.state.rectArea,Fe.ltc_1.value=K.state.rectAreaLTC1,Fe.ltc_2.value=K.state.rectAreaLTC2,Fe.pointLights.value=K.state.point,Fe.pointLightShadows.value=K.state.pointShadow,Fe.hemisphereLights.value=K.state.hemi,Fe.sunShadowMatrix.value=K.state.sunShadowMatrix,Fe.sunShadowCascade.value=K.state.sunShadowCascade,Fe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Fe.spotLightMatrix.value=K.state.spotLightMatrix,Fe.spotLightMap.value=K.state.spotLightMap,Fe.pointShadowMatrix.value=K.state.pointShadowMatrix),J.lightProbeGrid=S.state.lightProbeGridArray.length>0,J.currentProgram=tt,J.uniformsList=null,tt}function th(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=Ps.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function ih(R,W){const ne=Y.get(R);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function qd(R,W){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;y.setFromMatrixPosition(W.matrixWorld);for(let ne=0,J=R.length;ne<J;ne++){const K=R[ne];if(K.texture!==null&&K.boundingBox.containsPoint(y))return K}return null}function $d(R,W,ne,J,K){W.isScene!==!0&&(W=se),q.resetTextureUnits();const _e=W.fog,Re=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Le=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qe.workingColorSpace,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,We=ue.get(J.envMap||Re,Ne),Ze=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,tt=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Fe=!!ne.morphAttributes.position,ot=!!ne.morphAttributes.normal,xt=!!ne.morphAttributes.color;let dt=vi;J.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(dt=I.toneMapping);const pt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,mt=pt!==void 0?pt.length:0,Oe=Y.get(J),It=S.state.lights;if(H===!0&&(te===!0||R!==Z)){const ht=R===Z&&J.id===X;Be.setState(J,R,ht)}let nn=!1;J.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==It.state.version||Oe.outputColorSpace!==Le||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==We||J.fog===!0&&Oe.fog!==_e||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Be.numPlanes||Oe.numIntersection!==Be.numIntersection)||Oe.vertexAlphas!==Ze||Oe.vertexTangents!==tt||Oe.morphTargets!==Fe||Oe.morphNormals!==ot||Oe.morphColors!==xt||Oe.toneMapping!==dt||Oe.morphTargetsCount!==mt||!!Oe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(nn=!0):(nn=!0,Oe.__version=J.version);let $t=Oe.currentProgram;nn===!0&&($t=Hr(J,W,K),N&&J.isNodeMaterial&&N.onUpdateProgram(J,$t,Oe));let gi=!1,Wi=!1,Tn=!1;const lt=$t.getUniforms(),vt=Oe.uniforms;if(M.useProgram($t.program)&&(gi=!0,Wi=!0,Tn=!0),J.id!==X&&(X=J.id,Wi=!0),Oe.needsLights){const ht=qd(S.state.lightProbeGridArray,K);Oe.lightProbeGrid!==ht&&(Oe.lightProbeGrid=ht,Wi=!0)}if(gi||Z!==R){M.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),lt.setValue(D,"projectionMatrix",R.projectionMatrix),lt.setValue(D,"viewMatrix",R.matrixWorldInverse);const ht=lt.map.cameraPosition;ht!==void 0&&ht.setValue(D,ie.setFromMatrixPosition(R.matrixWorld)),C.logarithmicDepthBuffer&&lt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&lt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,Wi=!0,Tn=!0)}if(Oe.needsLights&&(It.state.sunShadowMap.length>0&&lt.setValue(D,"sunShadowMap",It.state.sunShadowMap,q),It.state.directionalShadowMap.length>0&&lt.setValue(D,"directionalShadowMap",It.state.directionalShadowMap,q),It.state.spotShadowMap.length>0&&lt.setValue(D,"spotShadowMap",It.state.spotShadowMap,q),It.state.pointShadowMap.length>0&&lt.setValue(D,"pointShadowMap",It.state.pointShadowMap,q)),K.isSkinnedMesh){lt.setOptional(D,K,"bindMatrix"),lt.setOptional(D,K,"bindMatrixInverse");const ht=K.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),lt.setValue(D,"boneTexture",ht.boneTexture,q))}K.isBatchedMesh&&(lt.setOptional(D,K,"batchingTexture"),lt.setValue(D,"batchingTexture",K._matricesTexture,q),lt.setOptional(D,K,"batchingIdTexture"),lt.setValue(D,"batchingIdTexture",K._indirectTexture,q),lt.setOptional(D,K,"batchingColorTexture"),K._colorsTexture!==null&&lt.setValue(D,"batchingColorTexture",K._colorsTexture,q));const Vi=ne.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&V.update(K,ne,$t),(Wi||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,lt.setValue(D,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(vt.envMapIntensity.value=W.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=Ux()),Wi){if(lt.setValue(D,"toneMappingExposure",I.toneMappingExposure),Oe.needsLights&&jd(vt,Tn),_e&&J.fog===!0&&Se.refreshFogUniforms(vt,_e),Se.refreshMaterialUniforms(vt,J,oe,re,S.state.transmissionRenderTarget[R.id]),Oe.needsLights&&Oe.lightProbeGrid){const ht=Oe.lightProbeGrid;vt.probesSH.value=ht.texture,vt.probesMin.value.copy(ht.boundingBox.min),vt.probesMax.value.copy(ht.boundingBox.max),vt.probesResolution.value.copy(ht.resolution)}Ps.upload(D,th(Oe),vt,q)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ps.upload(D,th(Oe),vt,q),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&lt.setValue(D,"center",K.center),lt.setValue(D,"modelViewMatrix",K.modelViewMatrix),lt.setValue(D,"normalMatrix",K.normalMatrix),lt.setValue(D,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){const ht=J.uniformsGroups;for(let lr=0,Rn=ht.length;lr<Rn;lr++){const rh=ht[lr];fe.update(rh,$t),fe.bind(rh,$t)}}return $t}function jd(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Yd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,W,ne){const J=Y.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Y.get(R.texture).__webglTexture=W,Y.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const ne=Y.get(R);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,ne=0){Q=R,B=W,F=ne;let J=null,K=!1,_e=!1;if(R){const Re=Y.get(R);if(Re.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(D.FRAMEBUFFER,Re.__webglFramebuffer),ae.copy(R.viewport),Ie.copy(R.scissor),Me=R.scissorTest,M.viewport(ae),M.scissor(Ie),M.setScissorTest(Me),X=-1;return}else if(Re.__webglFramebuffer===void 0)q.setupRenderTarget(R);else if(Re.__hasExternalTextures)q.rebindTextures(R,Y.get(R.texture).__webglTexture,Y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const We=R.depthTexture;if(Re.__boundDepthTexture!==We){if(We!==null&&Y.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(R)}}const Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(_e=!0);const Ne=Y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ne[W])?J=Ne[W][ne]:J=Ne[W],K=!0):R.samples>0&&q.useMultisampledRTT(R)===!1?J=Y.get(R).__webglMultisampledFramebuffer:Array.isArray(Ne)?J=Ne[ne]:J=Ne,ae.copy(R.viewport),Ie.copy(R.scissor),Me=R.scissorTest}else ae.copy(Te).multiplyScalar(oe).floor(),Ie.copy(De).multiplyScalar(oe).floor(),Me=P;if(ne!==0&&(J=U),M.bindFramebuffer(D.FRAMEBUFFER,J)&&M.drawBuffers(R,J),M.viewport(ae),M.scissor(Ie),M.setScissorTest(Me),K){const Re=Y.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,ne)}else if(_e){const Re=W;for(let Le=0;Le<R.textures.length;Le++){const Ne=Y.get(R.textures[Le]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Le,Ne.__webglTexture,ne,Re)}}else if(R!==null&&ne!==0){const Re=Y.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,ne)}X=-1};function nh(R){const W=Y.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=C.textureFormatReadable(R.format),W.__typeReadable=C.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,ne,J,K,_e,Re,Le=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){M.bindFramebuffer(D.FRAMEBUFFER,Ne);try{const We=R.textures[Le],Ze=We.format,tt=We.type;R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Le);const Fe=nh(We);if(Fe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-J&&ne>=0&&ne<=R.height-K&&D.readPixels(W,ne,J,K,Ae.convert(Ze),Ae.convert(tt),_e)}finally{const We=Q!==null?Y.get(Q).__webglFramebuffer:null;M.bindFramebuffer(D.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,W,ne,J,K,_e,Re,Le=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne)if(W>=0&&W<=R.width-J&&ne>=0&&ne<=R.height-K){M.bindFramebuffer(D.FRAMEBUFFER,Ne);const We=R.textures[Le],Ze=We.format,tt=We.type;R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Le);const Fe=nh(We);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(W,ne,J,K,Ae.convert(Ze),Ae.convert(tt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const xt=Q!==null?Y.get(Q).__webglFramebuffer:null;M.bindFramebuffer(D.FRAMEBUFFER,xt);const dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await tf(D,dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ot),D.deleteSync(dt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,ne=0){const J=Math.pow(2,-ne),K=Math.floor(R.image.width*J),_e=Math.floor(R.image.height*J),Re=W!==null?W.x:0,Le=W!==null?W.y:0;q.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,ne,0,0,Re,Le,K,_e),M.unbindTexture()},this.copyTextureToTexture=function(R,W,ne=null,J=null,K=0,_e=0){let Re,Le,Ne,We,Ze,tt,Fe,ot,xt;const dt=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(ne!==null)Re=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,Ne=ne.isBox3?ne.max.z-ne.min.z:1,We=ne.min.x,Ze=ne.min.y,tt=ne.isBox3?ne.min.z:0;else{const vt=Math.pow(2,-K);Re=Math.floor(dt.width*vt),Le=Math.floor(dt.height*vt),R.isDataArrayTexture?Ne=dt.depth:R.isData3DTexture?Ne=Math.floor(dt.depth*vt):Ne=1,We=0,Ze=0,tt=0}J!==null?(Fe=J.x,ot=J.y,xt=J.z):(Fe=0,ot=0,xt=0);const pt=Ae.convert(W.format),mt=Ae.convert(W.type);let Oe;W.isData3DTexture?(q.setTexture3D(W,0),Oe=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(q.setTexture2DArray(W,0),Oe=D.TEXTURE_2D_ARRAY):(q.setTexture2D(W,0),Oe=D.TEXTURE_2D),M.activeTexture(D.TEXTURE0),M.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),M.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),M.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);const It=M.getParameter(D.UNPACK_ROW_LENGTH),nn=M.getParameter(D.UNPACK_IMAGE_HEIGHT),$t=M.getParameter(D.UNPACK_SKIP_PIXELS),gi=M.getParameter(D.UNPACK_SKIP_ROWS),Wi=M.getParameter(D.UNPACK_SKIP_IMAGES);M.pixelStorei(D.UNPACK_ROW_LENGTH,dt.width),M.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dt.height),M.pixelStorei(D.UNPACK_SKIP_PIXELS,We),M.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),M.pixelStorei(D.UNPACK_SKIP_IMAGES,tt);const Tn=R.isDataArrayTexture||R.isData3DTexture,lt=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const vt=Y.get(R),Vi=Y.get(W),ht=Y.get(vt.__renderTarget),lr=Y.get(Vi.__renderTarget);M.bindFramebuffer(D.READ_FRAMEBUFFER,ht.__webglFramebuffer),M.bindFramebuffer(D.DRAW_FRAMEBUFFER,lr.__webglFramebuffer);for(let Rn=0;Rn<Ne;Rn++)Tn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(R).__webglTexture,K,tt+Rn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Y.get(W).__webglTexture,_e,xt+Rn)),D.blitFramebuffer(We,Ze,Re,Le,Fe,ot,Re,Le,D.DEPTH_BUFFER_BIT,D.NEAREST);M.bindFramebuffer(D.READ_FRAMEBUFFER,null),M.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Y.has(R)){const vt=Y.get(R),Vi=Y.get(W);M.bindFramebuffer(D.READ_FRAMEBUFFER,L),M.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let ht=0;ht<Ne;ht++)Tn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,K,tt+ht):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,K),lt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vi.__webglTexture,_e,xt+ht):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Vi.__webglTexture,_e),K!==0?D.blitFramebuffer(We,Ze,Re,Le,Fe,ot,Re,Le,D.COLOR_BUFFER_BIT,D.NEAREST):lt?D.copyTexSubImage3D(Oe,_e,Fe,ot,xt+ht,We,Ze,Re,Le):D.copyTexSubImage2D(Oe,_e,Fe,ot,We,Ze,Re,Le);M.bindFramebuffer(D.READ_FRAMEBUFFER,null),M.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else lt?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Oe,_e,Fe,ot,xt,Re,Le,Ne,pt,mt,dt.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Oe,_e,Fe,ot,xt,Re,Le,Ne,pt,dt.data):D.texSubImage3D(Oe,_e,Fe,ot,xt,Re,Le,Ne,pt,mt,dt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_e,Fe,ot,Re,Le,pt,mt,dt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_e,Fe,ot,dt.width,dt.height,pt,dt.data):D.texSubImage2D(D.TEXTURE_2D,_e,Fe,ot,Re,Le,pt,mt,dt);M.pixelStorei(D.UNPACK_ROW_LENGTH,It),M.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nn),M.pixelStorei(D.UNPACK_SKIP_PIXELS,$t),M.pixelStorei(D.UNPACK_SKIP_ROWS,gi),M.pixelStorei(D.UNPACK_SKIP_IMAGES,Wi),_e===0&&W.generateMipmaps&&D.generateMipmap(Oe),M.unbindTexture()},this.initRenderTarget=function(R){Y.get(R).__webglFramebuffer===void 0&&q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?q.setTextureCube(R,0):R.isData3DTexture?q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?q.setTexture2DArray(R,0):q.setTexture2D(R,0),M.unbindTexture()},this.resetState=function(){B=0,F=0,Q=null,M.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Ct=new Map,iu=new WeakMap,Zo=new WeakSet,Ox=8,nu=260,ru=2e4;let Jo=0;const Ns=r=>Jo=Math.max(Jo,performance.now()+r),su=(r,e)=>r.width>=4&&r.height>=4&&r.height<=420&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function kx(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||Zo.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!su(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const s=n.getBoundingClientRect(),{backgroundColor:a,borderTopWidth:o,boxShadow:l}=e.getComputedStyle(n);if(!su(s,e)||s.height>i.height*1.25+8||l!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(a))break;[t,i]=[n,s]}return t}const Us=r=>{for(let e=r;e&&Ct.size;e=e.parentElement)if(Ct.has(e))return e;return null},Fx=r=>Ct.has(r);function Bx(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Us(r);if(i){const l=Ct.get(i),{width:h,height:u}=i.getBoundingClientRect();return Math.abs(h-l.w)<1.5&&Math.abs(u-l.h)<1.5?(t-l.last>nu&&l.bursts++,Object.assign(l,{dirty:!0,last:t}),"known"):(Ct.delete(i),Zo.add(i),"found")}if(t<Jo)return null;const n=kx(r);if(!n)return null;const{width:s,height:a}=n.getBoundingClientRect(),o=iu.get(n);if(!o)return iu.set(n,{since:t,last:t,bursts:1,w:s,h:a}),null;if(Math.abs(o.w-s)>1.5||Math.abs(o.h-a)>1.5)return o.bursts>1&&Zo.add(n),Object.assign(o,{w:s,h:a,last:t}),null;if(t-o.last>nu&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<2&&!(t-o.since>200&&e(n)))return null;if(Ct.size>=Ox){const[l]=[...Ct].sort((h,u)=>h[1].last-u[1].last)[0];if(t-Ct.get(l).last<ru/2)return null;Ct.delete(l)}for(const l of Ct.keys())n.contains(l)&&Ct.delete(l);return Ct.set(n,{dirty:!0,w:s,h:a,last:t,bursts:o.bursts}),"found"}function zx(){for(const[r,{last:e,bursts:t}]of Ct)(!r.isConnected||t<3&&performance.now()-e>ru)&&Ct.delete(r)}function Hx(r){const e=Ct.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(gn)}const au=r=>{const e=Ct.get(r);e&&(e.dirty=!0)},Lr=64,Gx=130,Wx=650,ou=4e3,lu=900,Vx=.25,Bi=new Set,Ds=new Set,Xx=.01,hu=["transform","translate","scale","rotate","opacity","filter"],qx=/^(transform|translate|scale|rotate|opacity)$/,cu=r=>hu.some(e=>r.getPropertyValue(e)),$x=({style:r})=>`${r.transform}|${r.translate}|${r.scale}|${r.opacity}`;class jx{constructor(e,t,i){this.host=e,this.top=t,this.quiet=i,this.texture.minFilter=this.texture.magFilter=bt,this.texture.generateMipmaps=!1}host;top;quiet;all=[];awake=0;latest=0;looked=0;shown=0;usual=16;seen=new WeakMap;habits=new WeakSet;texture=new hc(new Float32Array(Lr*4*4),Lr,4,Kt,ai);uniforms={uActs:{value:this.texture},uActing:{value:0}};playing=[];wake(e=1500){this.awake=Math.max(this.awake,performance.now()+e),e>1e3&&(this.latest=this.awake+4e3)}get busy(){return this.playing.length>0}get leaves(){return this.playing.some(e=>e.leaving&&e.element.isConnected)}get large(){return this.all.some(({rest:e,shots:t})=>{const i=e??t[0];return(i.r-i.l)*(i.b-i.top)>innerWidth*innerHeight*.2})}note(e){if(this.quiet||!(e instanceof HTMLElement))return;const t=performance.now(),i=$x(e),n=this.seen.get(e);if(n?.key===i)return;const s=n&&t-n.at<220?n.times+1:0,a=(n?.alone??0)+(s===1&&t>this.awake?1:0);this.seen.set(e,{key:i,at:t,times:s,alone:a}),a>1&&this.habits.add(e),s>0&&t<this.awake&&this.add(e)}enter(e){const t=performance.now();if(!(this.quiet||t>this.awake)){this.awake=Math.max(this.awake,Math.min(this.latest,t+1200));for(const i of e)if(!(!(i instanceof HTMLElement)||i===this.host||!i.isConnected))for(const n of[i,...i.querySelectorAll("[style]")]){if(!(n instanceof HTMLElement)||!cu(n.style))continue;const{opacity:s,transform:a,translate:o}=getComputedStyle(n),l=a!=="none"||o!=="none";(parseFloat(s)<.6||l&&(n.style.willChange||Yx(n)))&&this.add(n)}}}add(e){if(this.all.length>=Lr||Bi.has(e)||this.habits.has(e)||!this.fits(e))return;const t={element:e,shots:[],last:Qo(),rest:null,room:null,clip:null,late:!1,delay:0,doubt:null,doubts:0,leaving:!1,done:!1,stays:!1,fresh:!0},i=this.shot(e);i&&(t.shots.push(i),this.all.push(t),Bi.add(e),this.found.push(t))}found=[];fits(e){if(e.closest('[aria-hidden="true"]')||this.host.contains(e)||e===document.body||e===document.documentElement||mu(e)||Us(e))return!1;const{width:t,height:i,top:n,bottom:s}=e.getBoundingClientRect();if(t*i<40||s<-innerHeight||n>innerHeight*4)return!1;const a=be(e);if(a.display==="inline"||a.display==="contents"||il(e,a))return!1;for(let o=e;o&&o!==document.body;o=o.parentElement){const{position:l,overflowX:h}=o===e?a:getComputedStyle(o);if(l==="fixed"||l==="sticky"||o!==e&&h!=="visible"&&o.clientWidth<innerWidth*.95&&e.scrollWidth>o.clientWidth*1.3)return!1}return!0}shot(e){if(!e.isConnected)return null;const t=e.getBoundingClientRect();if(!t.width&&!t.height)return null;const i=this.top();let n=1;for(let s=e;s&&s!==document.body;s=s.parentElement){const{opacity:a}=getComputedStyle(s);a!=="1"&&(n*=parseFloat(a))}return{t:Qo(),l:t.left,r:t.right,top:t.top+i,b:t.bottom+i,alpha:n}}follow(e){const t=this.looked;if(this.looked=e,e<this.awake)for(const i of document.getAnimations()){const{target:n,pseudoElement:s}=i.effect??{};if(!(n instanceof HTMLElement)||s||Bi.has(n)||!gn(i))continue;const{iterations:a,endTime:o}=i.effect.getComputedTiming();a===1/0||Number(o)>ou||Number(o)<60||i.effect.getKeyframes().some(l=>Object.keys(l).some(h=>qx.test(h)))&&this.add(n)}for(const i of this.all){const n=i.shots[i.shots.length-1],s=this.shot(i.element);if(!s){i.leaving=!0;continue}const a=s.alpha-n.alpha,o=i.shots.length>1?n.alpha-i.shots[i.shots.length-2].alpha:0;if(Math.abs(a)>.3&&a*o<0&&(i.doubt||i.last>t-1)&&!(i.doubts>3&&e-i.doubt.t>300)){i.doubts++,i.doubt??=s;continue}i.doubt=null,i.doubts=0,Math.abs(s.l-n.l)+Math.abs(s.r-n.r)+Math.abs(s.top-n.top)+Math.abs(s.b-n.b)>.05||Math.abs(s.alpha-n.alpha)>.002?(t-n.t>40&&i.shots.length>1&&i.shots.push({...n,t}),i.shots.push(s),i.last=e,i.done=i.stays=!1,i.fresh||(s.alpha<n.alpha?i.leaving||=s.alpha<i.shots[0].alpha*.6:i.leaving&&s.alpha>n.alpha+.01&&this.found.push(Object.assign(i,{leaving:!1,done:!1,stays:!1,fresh:!0,shots:[n,s],rest:null})))):i.shots.length===1&&(n.t=e),i.shots.length>400&&i.shots.splice(1,100)}}at(e,t){const{shots:i,rest:n,element:s}=e,a=i[i.length-1],o=t-e.delay;if(i.length>1&&o<a.t){let h=i.length-1;for(;h>0&&i[h-1].t>o;)h--;const[u,c]=[i[Math.max(0,h-1)],i[h]];return u===c||c.t-u.t<.1?c:Kx(u,c,Math.max(0,Math.min(1,(o-u.t)/(c.t-u.t))))}if(e.leaving)return a;const l=Zx(a,n);return l&&i.length>1&&t-e.last>Gx?null:(t-Math.max(...this.all.map(h=>h.last))<Wx||s.isConnected&&s.getAnimations().some(gn))&&t-i[0].t<ou+e.delay?a:(l||this.habits.add(s),e.stays=!l,null)}show(e,t,i){const{playing:n}=this,s=this.texture.image.data;let a=!1;const o=e-this.shown,l=Math.max(0,o-Math.max(34,this.usual*1.6));if(o<400&&(this.usual+=(o-this.usual)*.15),this.shown=e,!l)for(const h of n)h.late&&h.shots.length>2&&(h.delay=Math.max(0,h.delay-o*Vx));if(l&&l<1e3)for(const h of n)h.late&&!h.done&&(h.delay=Math.min(lu,h.delay+l)),h.last=Math.min(e,h.last+l);return n.forEach((h,u)=>{const c=h.rest,d=h.done?null:this.at(h,e);d||(h.done=!0);const p=(f,...v)=>s.set(v,(f*Lr+u)*4),m=d??(h.stays?h.shots[h.shots.length-1]:c),x=h.room;p(0,x.x,x.y,x.x+x.w,x.y+x.h),p(1,(m.l+m.r-c.l-c.r)/2,(m.top+m.b-c.top-c.b)/2,(m.r-m.l)/Math.max(.01,c.r-c.l),(m.b-m.top)/Math.max(.01,c.b-c.top));const{clip:g}=h;g?p(2,g.x-t,g.y+i,g.x+g.w-t,g.y+g.h+i):p(2,-1e6,-1e6,1e6,1e6),p(3,c.alpha>.01?Math.min(1,m.alpha/c.alpha):m.alpha,(c.l+c.r)/2-t,(c.top+c.b)/2+i,0)}),n.length&&n.every(h=>h.done||h.leaving&&(!h.element.isConnected||e-h.last>400))&&(a=!0),this.uniforms.uActing.value=n.length,this.texture.needsUpdate=n.length>0,a}play(e,t){const i=Qo();for(const n of e)n.fresh=!1,n.delay=t?Math.min(lu,Math.max(0,i-n.shots[0].t)):0,n.late=t;this.playing=[...this.playing.filter(n=>!e.includes(n)),...e].sort((n,s)=>n.element.compareDocumentPosition(s.element)&Node.DOCUMENT_POSITION_PRECEDING?1:-1).slice(0,Lr),this.found=this.found.filter(n=>!e.includes(n))}clear(e=this.all){const t=new Set(e);for(const{element:i}of t)Bi.delete(i),Ds.delete(i);this.all=this.all.filter(i=>!t.has(i)),this.found=this.found.filter(i=>!t.has(i)),this.playing=this.playing.filter(i=>!t.has(i)),this.playing.length||(this.uniforms.uActing.value=0)}rested(e,t=null){if(!this.all.length)return e();const i=!!t,n=t?this.all.filter(a=>t.some(o=>a.element.contains(o.element))):this.all,s=[];if(!t){Ds.clear();for(const{element:a,leaving:o}of this.all)o&&Ds.add(a)}for(const{element:a}of n){if(!a.isConnected)continue;const o=a.getAnimations().filter(c=>{const d=c.effect?.getComputedTiming();return d&&d.iterations!==1/0&&gn(c)});for(const c of o){const d=c.currentTime;c.currentTime=i?0:Number(c.effect.getComputedTiming().endTime)-Xx,s.push(()=>c.currentTime=d)}if(o.some(c=>"transitionProperty"in c)||!cu(a.style))continue;const l=a.getAttribute("style"),{style:h}=a,u=[["transition","none"]];for(const c of hu)h.getPropertyValue(c)&&u.push([c,c==="opacity"?"1":"none"]);for(const[c,d]of u)h.setProperty(c,d,"important");s.push(()=>{const c=()=>l===null?a.removeAttribute("style"):a.setAttribute("style",l);c(),h.setProperty("transition","none","important"),a.getBoundingClientRect(),c()})}try{const a=e();for(const o of t??this.all)o.rest||(o.rest=this.shot(o.element),o.clip=this.clipOf(o.element));return a}finally{for(const a of s)a()}}clipOf(e){let t=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){const{overflowX:n,overflowY:s}=getComputedStyle(i);if(n==="visible"&&s==="visible")continue;const a=i.getBoundingClientRect();if(a.width>innerWidth*.97)continue;const o=t??{l:-1e6,t:-1e6,r:1e6,b:1e6},l=this.top();n!=="visible"&&([o.l,o.r]=[Math.max(o.l,a.left),Math.min(o.r,a.right)]),s!=="visible"&&([o.t,o.b]=[Math.max(o.t,a.top+l),Math.min(o.b,a.bottom+l)]),t=o}return t&&{x:t.l,y:t.t,w:t.r-t.l,h:t.b-t.t}}dispose(){this.clear(),this.texture.dispose()}}const Yx=r=>{const{left:e,right:t}=r.getBoundingClientRect();return e>=innerWidth*.98||t<=innerWidth*.02},Qo=()=>Number(document.timeline.currentTime??performance.now()),Kx=(r,e,t)=>({t:r.t+(e.t-r.t)*t,l:r.l+(e.l-r.l)*t,r:r.r+(e.r-r.r)*t,top:r.top+(e.top-r.top)*t,b:r.b+(e.b-r.b)*t,alpha:r.alpha+(e.alpha-r.alpha)*t}),Zx=(r,e)=>Math.abs(r.l-e.l)+Math.abs(r.r-e.r)+Math.abs(r.top-e.top)+Math.abs(r.b-e.b)<1.5&&Math.abs(r.alpha-e.alpha)<.02,el=14,uu=r=>r.ownerDocument.defaultView;function Zn(r){const{transform:e,translate:t}=uu(r).getComputedStyle(r),i=Ht(r),n={x:0,y:0};if(e&&e!=="none"){const s=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!s)return null;const a=s[2].split(",").map(Number),[o,l,h,u,c,d]=s[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(o-1)>.001||Math.abs(u-1)>.001||Math.abs(l)>.001||Math.abs(h)>.001)return null;[n.x,n.y]=[c*i,d*i]}if(t&&t!=="none"){const{offsetWidth:s=0,offsetHeight:a=0}=r,[o,l="0"]=t.split(" "),h=(u,c)=>i*(parseFloat(u)||0)*(u.endsWith("%")?c/100:1);n.x+=h(o,s),n.y+=h(l,a)}return n}const Ji=new Map,tl=new WeakMap,du=500;function Jx(r){const{transform:e,translate:t,opacity:i,filter:n,scale:s}=r.style??{},a=`${e} ${t}`,o=`${i} ${n} ${s}`,l=performance.now(),h=tl.get(r);if(h?.at===a&&h.look===o)return!1;if(!h||l-h.since>du||h.look!==o)return Ji.delete(r),tl.set(r,{at:a,look:o,since:l,times:1,looked:h&&h.look!==o?l:h?.looked??0}),!1;if(Object.assign(h,{at:a,since:l,times:h.times+1}),h.times<4||l-h.looked<600)return!1;const u=!Ji.has(r);return Ji.set(r,l),u}const Qx=r=>Ji.has(r)||(tl.get(r)?.times??0)>1;function ey(){let r=!1;for(const[e,t]of Ji)performance.now()-t<du&&e.isConnected||(Ji.delete(e),r=!0);return r}const gn=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),pu=r=>gu(r)||ty(r),ty=({element:r,slides:e})=>!!e&&r.isConnected&&(Ji.has(r)||r.getAnimations().some(gn));function iy(r){const e=new Set,t=new Set,i=new Map;for(const n of r.getAnimations?.()??[]){const s=n.effect;if(!gn(n)||!s?.target||s.pseudoElement||Bi.has(s.target))continue;const a=s.getKeyframes();if("transitionProperty"in n){for(const[c,d]of Object.entries(a[a.length-1]??{}))/color$|^boxShadow$/i.test(c)&&i.set(s.target,{...i.get(s.target),[c]:String(d)});const u=parseFloat(String(a[a.length-1]?.opacity??""));(u<.02||u>.98)&&i.set(s.target,{...i.get(s.target),opacity:String(u)})}const o=a.some(u=>"transform"in u||"translate"in u),l=!a.some(u=>"scale"in u||"rotate"in u||/scale|rotate|skew/.test(String(u.transform??""))),h=s.getComputedTiming().iterations===1/0;o&&l&&(h||"transitionProperty"in n)?e.add(s.target):h&&t.add(s.target)}for(const n of Ji.keys())n.ownerDocument===r&&!Bi.has(n)&&e.add(n);return{slides:e,idle:t,ends:i}}function il(r,e){if(e.transform==="none"&&e.translate==="none")return null;const t=uu(r);let i=r.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const n=i.getBoundingClientRect();if(n.width<160||n.height<60||n.height>t.innerHeight*.95&&n.width>t.innerWidth*.95)return null;const s=l=>l.width>n.width*.8&&l.width<n.width*1.1&&l.height<n.height*1.1,a=l=>{const[h,u]=[Math.max(...l.map(c=>c.right))-Math.min(...l.map(c=>c.left)),Math.max(...l.map(c=>c.bottom))-Math.min(...l.map(c=>c.top))];return h>n.width*1.7||u>n.height*1.7&&l.every(c=>c.height>n.height*.8)},o=l=>[...l.children].filter(h=>h.getClientRects().length&&h.getBoundingClientRect().height>20);for(const[l,h]of[[r,!0],[r.parentElement,!1]]){const u=o(l);if(u.length<2||u.length>(h?24:8)||!h&&!u.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const c=u.map(d=>d.getBoundingClientRect());if(c.every(s)&&a(c))return{window:i,slides:u}}return null}const Ei=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function nl(r){if(!r.mover)return r;const{box:e,ride:t}=r.mover;if(t){const a=al(r,r.mover),[o,l]=[Math.max(e.x,a.x),Math.max(e.y,a.y)];return{x:o,y:l,w:Math.max(0,Math.min(e.x+e.w,a.x+a.w)-o),h:Math.max(0,Math.min(e.y+e.h,a.y+a.h)-l)}}const i=Zn(r.mover.element)??{x:0,y:0},[n,s]=[Math.max(e.x,r.x+i.x),Math.max(e.y,r.y+i.y)];return{x:n,y:s,w:Math.max(0,Math.min(e.x+e.w,r.x+i.x+r.w)-n),h:Math.max(0,Math.min(e.y+e.h,r.y+i.y+r.h)-s)}}const ny=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,ry=48,sy=24,ay=4e3,Os=new WeakSet,rl=new WeakSet,Ti=new Set,fu=3,ks=r=>r.ownerDocument.defaultView,Jn=r=>ks(r).getComputedStyle(r),Fs=r=>!!r&&ny.test(`${r.getAttribute("class")??""} ${r.getAttribute("aria-roledescription")??""} ${r.getAttribute("data-slot")??""} ${r.tagName}`),Bs=r=>[...r.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function oy(r){return rl.has(r)||Os.has(r)?!1:(rl.add(r),!0)}function ly(r){const e=r.parentElement;if(!e||Ti.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=r.getBoundingClientRect();if(t.width<200||t.height<120||t.height>ks(r).innerHeight*1.1)return!1;const i=[...e.children].filter(n=>{const s=n.getBoundingClientRect();return Math.abs(s.left-t.left)<40&&Math.abs(s.top-t.top)<40&&Math.abs(s.width-t.width)<24&&Math.abs(s.height-t.height)<24});for(const n of Ti)n.isConnected||Ti.delete(n);return i.length<2||i.length<Bs(e).length||Ti.size>=fu||!i.every(n=>n.querySelector("img,video,picture")||n.matches("img,video,picture")||n.textContent.trim())||e.querySelector("iframe,canvas")?!1:(Ti.add(e),!0)}function hy(r){const e=r.childElementCount;if(e<2||e>12||Ti.size>=fu)return!1;const t=Bs(r);if(t.length<2||t.some(a=>a.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>ks(r).innerHeight*1.1||!t.every(a=>{const o=a.getBoundingClientRect();return Math.abs(o.left-i.left)<2&&Math.abs(o.top-i.top)<2&&Math.abs(o.width-i.width)<2&&Math.abs(o.height-i.height)<2}))return!1;const n=t.map(a=>parseFloat(Jn(a).opacity));if(n.filter(a=>a>.98).length!==1||n.filter(a=>a<.02).length!==t.length-1)return!1;const s=t.map(a=>a.matches("img,video,picture")||!!a.querySelector("img,video,picture"));return s.some(a=>a!==s[0])||!s[0]&&!t.every(a=>a.textContent.trim())||r.querySelector("iframe,canvas")?!1:(Ti.add(r),!0)}function mu(r){for(let e=r;e;e=e.parentElement)if(Os.has(e)||Ti.has(e))return!0;return!1}function cy(r,e,t){if(Ti.has(r)||hy(r)){const v=Bs(r);if(v.length>1)return{window:r,row:r,slides:v,down:!1,native:!1,alone:!0}}const[i,n]=[e.overflowX,e.overflowY].map(v=>v!=="visible");if(!i&&!n||r.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:s,clientHeight:a,scrollWidth:o,scrollHeight:l}=r;if(s<120||a<40)return null;const h=r.getBoundingClientRect(),u=ks(r);if(h.height>u.innerHeight*1.2)return null;const c=/auto|scroll/.test(e.overflowX)&&o>s+8,d=!c&&/auto|scroll/.test(e.overflowY)&&l>a+8&&rl.has(r),p=c||d,m=p||Os.has(r),[x,g]=[h.width,h.height];let f=r;for(let v=0;v<6;v++){const b=Bs(f),y=b.filter(B=>Jn(B).position!=="absolute"),w=y.length?y:b;if(!w.length)return null;const S=w.map(B=>B.getBoundingClientRect()),[E,_]=[Math.min(...S.map(B=>B.left)),Math.max(...S.map(B=>B.right))],[T,I]=[Math.min(...S.map(B=>B.top)),Math.max(...S.map(B=>B.bottom))],A=S.filter(B=>Math.min(B.bottom,S[0].bottom)-Math.max(B.top,S[0].top)>Math.min(B.height,S[0].height)*.5).length>w.length*.8,N=S.filter(B=>Math.abs(B.left-S[0].left)<24).length>w.length*.8,U=w.length>1&&A&&i&&_-E>x+8,L=w.length>1&&!U&&N&&n&&I-T>g+8;if((U||L)&&(!p||U===c)){if(w.length>ry||S.some(X=>X.width<40||X.height<24))return null;const B=S.every(X=>U?X.width>x*.8:X.height>g*.8);if(!m){if(f.getAnimations().some(Ge=>Ge.effect?.getComputedTiming().iterations===1/0)||B||L&&!B)return null;const X=[f,...w],Z=X.some(Ge=>t.has(Ge)),ae=Z&&X.some(Ge=>Ge.getAnimations().length);if(Z&&!ae)return null;const Ie=X.some(Ge=>{const ze=Zn(Ge);return!ze||Math.abs(ze.x)+Math.abs(ze.y)>1}),Me=Fs(r)||Fs(f)||Fs(r.parentElement)||Fs(r.closest("[aria-roledescription]"))||/transform/.test(Jn(f).willChange);if(!ae&&!Ie&&!Me)return null}if(r.querySelector("iframe")||il(f,Jn(f)))return null;const F=w.map(X=>{const Z=Jn(X);return`${Z.transform} ${Z.translate} ${Z.scale} ${Z.rotate} ${Z.opacity}`}),Q=!p&&w.length<=sy&&F.some(X=>X!==F[0]);return Os.add(r),{window:r,row:f,slides:w,down:!U,native:p,alone:Q}}const[k]=[...w].sort((B,F)=>F.scrollWidth*F.scrollHeight-B.scrollWidth*B.scrollHeight);if(w.length>1&&k.getBoundingClientRect().height<(I-T)*.7)return null;f=k}return null}function uy(r){if(Zn(r))return()=>{};const{style:e}=r,t=r.getAttribute("style");for(const[i,n]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,n,"important");return()=>{t===null?r.removeAttribute("style"):r.setAttribute("style",t),e.setProperty("transition","none","important"),r.getBoundingClientRect(),t===null?r.removeAttribute("style"):r.setAttribute("style",t)}}function dy({window:r,native:e,down:t,slides:i},n){const[s,a]=[r.getBoundingClientRect(),n.getBoundingClientRect()],o={x:a.left-s.left,y:a.top-s.top};if(Ti.has(r))return o;if(!e)return t?{x:o.x,y:0}:{x:0,y:o.y};const l=Ht(r);return{x:o.x+r.scrollLeft*l,y:o.y+r.scrollTop*l}}const py={x:0,y:0,sx:1,sy:1,alpha:1};function sl(r){const{ride:e}=r;if(!e)return{...py,...r.element.isConnected&&Zn(r.element)};const t=performance.now(),{live:i,window:n,ref:s,rest:a,size:o}=e;if(t-i.at<3||!s.isConnected)return i;const[l,h]=[n.getBoundingClientRect(),s.getBoundingClientRect()];if(i.at=t,!h.width||!h.height)return i.alpha=0,i;const u={x:h.left-l.left-a.x,y:h.top-l.top-a.y,sx:1,sy:1,alpha:1};if(e.alone){const[c,d]=[h.width/o.w,h.height/o.h];Math.abs(c-1)>.004&&(u.sx=c),Math.abs(d-1)>.004&&(u.sy=d);const{opacity:p,visibility:m}=Jn(s);u.alpha=m==="visible"?parseFloat(p):0}return(Math.abs(u.x-i.x)+Math.abs(u.y-i.y)>.2||Math.abs(u.alpha-i.alpha)>.01||Math.abs(u.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,u)}const gu=({ride:r})=>!!r&&performance.now()-r.moved<170&&performance.now()-r.began<ay;function al({x:r,y:e,w:t,h:i},n){const s=sl(n),a=n.ride?.slides[0]??{x:0,y:0};return{x:a.x+(r-a.x)*s.sx+s.x,y:a.y+(e-a.y)*s.sy+s.y,w:t*s.sx,h:i*s.sy}}const ol=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)};function vu(r){let e=r;for(;e.on?.ride;)e=e.on;return e}function fy(r,e){const t=al(vu(r),e),{box:i}=e,[n,s]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:a,alpha:o}=sl(e);return ol(.6,.95,Math.max(0,n)*Math.max(0,s)/(t.w*t.h||1))*ol(.9,.995,a)*ol(.6,.98,o)}const xu=(r,e)=>{const t=e.on?.top??0;return t+(r.top-t)*fy(r,e)},zs=new Map,Hs=new Set;function ll(r){if(!zs.has(r)){zs.set(r,null);const e=my(r).then(t=>{zs.set(r,t)},()=>{});Hs.add(e),e.finally(()=>Hs.delete(e))}return zs.get(r)}async function yu(r){return Hs.size?(await Promise.race([Promise.all(Hs),new Promise(e=>setTimeout(e,r))]),!0):!1}async function my(r){const e=await fetch(r,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,n)=>{const s=new FileReader;s.onload=()=>i(s.result),s.onerror=n,s.readAsDataURL(t)})}const gy="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class vy{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:s}of e.raise??[])for(const a of i.querySelectorAll(n))this.raised.set(a,s);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",s=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",a=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!n&&!(s&&i>=15||a)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,s){if(e.matches(gy)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const a=this.guess(e,t,i,n,s);if(!a||s&&Math.abs(s.w-i.w)<6&&Math.abs(s.h-i.h)<6)return null;let o=0;for(let l=s;l;l=l.on)o++;return o>2?null:[a[0],a[1]*this.k]}guess(e,t,i,{filled:n,lined:s,shadow:a},o){const{w:l,h}=i,u=n||s||a,c=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(h>640||c||l<10||h<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||h<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,h)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?u?["field",3]:null:!u||t.display==="inline"?null:d&&h<=84&&l<=460?["button",h<26?3:5]:h<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:l<=96&&h<=96?Math.abs(l-h)<16?["tile",4]:null:l>=90&&h>=40?l/h>24?null:["card",o?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const hl=60,di=[0,0,0,0],vn="dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]",xy="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",yy='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',cl="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",ct=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function pi(r){const e=[];let t=0,i=0,n="";for(let s=0;s<r.length;s++){const a=r[s];a==="\\"?s++:n?n=a===n?"":n:a==='"'||a==="'"?n=a:a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(r.slice(i,s).trim()),i=s+1)}return e.push(r.slice(i).trim()),e}const Gs=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,Ws=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function _u(r,e){const t=r&&(r.on?Ue.doc.querySelector(r.on):Ue.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),Ue.doc.adoptedStyleSheets=[...Ue.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),be(t).color,Ue.doc.adoptedStyleSheets=Ue.doc.adoptedStyleSheets.filter(s=>s!==n)}}const Lt={at:null};function _y(r,e,t){const i=Math.min(...r.map(c=>c.reach.from)),n=Math.max(...r.map(c=>c.reach.to)),s=r.some(c=>c.anchor()),a=Math.abs(i+n-e)/2,o=!s&&a<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:s?Math.round(o-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,n-o)+40)*2)),h=Math.round(s?o-l/2:Math.min(e-l,Math.max(0,o-l/2)));if(s||Lt.at?.view!==e)return{left:h,width:l};if(Lt.at.loose&&l<Lt.at.width*.94&&r.some(c=>!c.slight()))return{left:h,width:l};if(!s&&a<e*.12){const c=Math.max(l/2,e/2-Lt.at.left,Lt.at.left+Lt.at.width-e/2);return{left:Math.round(e/2-c),width:Math.round(c*2)}}const u=Math.min(h,Lt.at.left);return{left:u,width:Math.max(h+l,Lt.at.left+Lt.at.width)-u}}const Vs={at:null};function wy(r,e,{scroller:t,settings:i}){const n=performance.now(),{at:s}=Vs,a=t.most+t.view,o=location.pathname+location.search;if(i.width||e.some(h=>h.anchor()))return r;const l=s&&s.view===t.width&&s.path===o&&Math.abs(s.tall-a)<a*.03;return l&&s.left===r.left&&s.width===r.width?r:l&&n-s.since>3e3&&(!Lt.at||Lt.at.loose)&&e.every(h=>h.beyond(s.left,s.left+s.width)<.06)?{left:s.left,width:s.width}:(Vs.at={...r,view:t.width,path:o,tall:a,since:n},r)}function My(r,e){const t=[],i=new Map;zx();for(const p of r){Ur(p.doc);const{dark:m}=p.settings,x=iy(p.doc),g=_u(m,()=>{const f=p.first?Ey(p.scroller):null,v=by(p.scroller).filter(y=>y!==f?.hung),b=Cu(v,f,p.scroller);try{const y=new jl(p,e,x);return i.set(y,v),y.lane=f,y.collect()?y:null}finally{b()}});if(g)t.push(g);else if(p.first)return null}const n=r[0].scroller.width,{left:s,width:a}=wy(_y(t,n,r[0].settings.width),t,r[0]);let o=0;const l=t.map(p=>{Ur(p.source.doc);const m=Cu(i.get(p),p.lane,p.source.scroller);try{const x=p.finish(a,s,o);return o=x.to,x}finally{m()}}),h=p=>l.flatMap(m=>m[p]),u=[];for(const p of l){const m=u.length;u.push(...p.links);const x=p.ops.flatMap(({mover:g})=>g?.ride?[...g.ride.solids,...g.ride.cuts]:[]);for(const g of[...p.solids,...p.cuts,...p.notes,...x])g.link>=0&&(g.link+=m)}const c={ops:h("ops"),solids:h("solids"),cuts:h("cuts")};pp(c);let d=h("sections");for(;d.length>16;)d=d.filter((p,m)=>m%3!==2);return{left:s+t[0].anchor(),width:a,height:o,gutter:n>=768?24:8,parts:l.map(({from:p,to:m,background:x,doc:g,shift:f})=>({from:p,to:m,background:x,doc:g,shift:f})),background:l[0].background,ground:l[0].ground,...c,links:u,sections:d,notes:h("notes"),find:p=>{for(const m of l){const x=m.find(p);if(x)return x}return null},remarks:h("remarks"),scene:l.some(p=>p.scene),known:l[0].known}}const wu=new WeakMap;function Mu({root:r}){const e=r.getElementsByTagName("*"),t=wu.get(r);if(t&&t.of===e.length&&performance.now()-t.at<(t.of>6e3?Math.max(8e3,t.took*12):40))return t.found;const{defaultView:i}=r.ownerDocument,n=performance.now(),s=[...e].filter(a=>/sticky|fixed/.test(i.getComputedStyle(a).position));return wu.set(r,{of:e.length,at:performance.now(),took:performance.now()-n,found:s}),s}let Xs=[];function by(r){Xs=[];const e=r.top<1;return Mu(r).filter(t=>{const i=be(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")&&!(Sy(t,r)&&Xs.push(t))})}function Sy(r,e){const t=r.getBoundingClientRect();if(t.height<e.view*.7||t.width<e.width*.6)return!1;const i=r.parentElement.getBoundingClientRect().height;return i<t.height+e.view*1.2?!1:[...r.parentElement.children].filter(n=>n!==r&&!/absolute|fixed/.test(be(n).position)).reduce((n,s)=>n+s.getBoundingClientRect().height,t.height)<i*.6}const ul=new Set,Pr=new WeakMap;let bu=0;const Ir=new Set,Qn=new WeakMap;let er=null;const Su=new WeakMap,Eu=72;function Ey(r){const{width:e,view:t}=r;if(r.inner)return null;const{documentElement:i,body:n}=r.root.ownerDocument,s=r.most<t*.3&&i.scrollWidth>e*1.8&&![i,n].some(o=>/hidden|clip/.test(be(o).overflowX));if(!s&&r.most<t*1.2)return null;const a=Su.get(r.root);if(a&&a.hung.isConnected&&a.panels.every(o=>o.isConnected))return a;for(const o of s?[n]:Mu(r)){const{position:l}=be(o);if(!s&&l!=="fixed"&&l!=="sticky")continue;const h=[...o.querySelectorAll("div,section,article,li,a,main,figure")].flatMap(y=>{const w=y.getBoundingClientRect();return w.width<e*.3||w.height<t*(s?.15:.4)||w.width>e*1.02||w.height>t*1.02||wn(y)?[]:[{one:y,box:w,left:Math.round(w.left)}]}),u=(y,w)=>Math.abs(y.width-w.width)<=w.width*.1&&Math.abs(y.height-w.height)<=w.height*.1&&Math.abs(y.top-w.top)<=4,c=y=>new Set(h.filter(({box:w})=>u(w,y)).map(({left:w})=>w)).size;let[d,p]=[null,0];for(const{box:y}of h.slice(0,40))c(y)>p&&([d,p]=[y,c(y)]);if(!d||p<3)continue;const m=h.filter(({box:y})=>u(y,d)),x=new Map;for(const{one:y,left:w}of m)!x.has(w)&&!m.some(S=>S.left!==w&&y.contains(S.one))&&x.set(w,y);const g=[...x].sort(([y],[w])=>y-w).map(([,y])=>y);if(g.length<3)continue;const f=g.slice(1).map((y,w)=>y.getBoundingClientRect().left-g[w].getBoundingClientRect().left);if(f.some(y=>y<d.width*.9||y>d.width*1.6)||Math.max(...f)*g.length<e*1.8)continue;const v=(r.root.textContent??"").length-(o.textContent??"").length;if(l==="fixed"&&v>(o.textContent??"").length+400||l==="sticky"&&(o.parentElement?.getBoundingClientRect().height??0)<r.height*.7)continue;const b={hung:o,panels:g,to:0};return Su.set(r.root,b),b}return null}function Ty(r,e){const t=[],i=r.panels[0].getBoundingClientRect().width/(r.panels[0].offsetWidth*Ht(r.panels[0])||1),n=r.panels[0].offsetWidth*Ht(r.panels[0])<=e.width*1.02,s=n?1:i||1;if(n&&Math.abs(i-1)>.002&&i>.05){const l=r.hung.getAttribute("style");r.hung.style.setProperty("scale",String(1/i),"important"),t.push(()=>l===null?r.hung.removeAttribute("style"):r.hung.setAttribute("style",l))}const a=r.panels[0].getBoundingClientRect();let o=Math.max(Eu,Math.min(a.top,160));return r.panels.forEach(l=>{const h=l.getAttribute("style");l.style.setProperty("translate","none","important");const u=l.getBoundingClientRect(),c=Math.max(0,...[...l.children].map(d=>d.getBoundingClientRect()).filter(d=>d.width).map(d=>u.top-d.top));o+=c,l.style.setProperty("translate",`${((e.width-u.width)/2-u.left)/s}px ${(o-e.top-u.top)/s}px`,"important"),o+=u.height+Eu,t.push(()=>h===null?l.removeAttribute("style"):l.setAttribute("style",h))}),r.to=o,()=>t.forEach(l=>l())}function Ry(r){const e=[];for(const t of r){ul.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{ul.clear(),e.forEach(t=>t())}}const Tu=new WeakMap;function Ay(r){const e=Nr.get(r.root.ownerDocument);if(!e?.isConnected)return null;const t=[e,...e.querySelectorAll("*")].slice(0,600);for(let a=e.parentElement;a;a=a.parentElement)t.push(a);if(r.top<8)return void Tu.set(e,new Map(t.map(a=>[a,a.getAttribute("style")])));const i=Tu.get(e);if(!i)return null;const n=(a,o)=>o===null?a.removeAttribute("style"):a.setAttribute("style",o),s=t.flatMap(a=>{const o=a.getAttribute("style");return i.has(a)&&i.get(a)!==o?[[a,o]]:[]});for(const[a]of s)n(a,i.get(a));return()=>s.forEach(([a,o])=>n(a,o))}function Ru(r){for(const t of Ir)t.isConnected||Ir.delete(t);const e=r.root.ownerDocument.getAnimations().flatMap(({timeline:t,effect:i})=>t&&!(t instanceof DocumentTimeline)&&i?.target||[]);for(const t of new Set([...Ir,...e,...r.root.querySelectorAll('[style*="opacity"]')])){const{top:i,bottom:n,height:s}=t.getBoundingClientRect(),{opacity:a,position:o}=getComputedStyle(t);Qn.has(t)?parseFloat(a)>.001&&Qn.set(t,1/0):o==="absolute"&&parseFloat(a)<.001&&s>1&&i>=0&&n<=r.view&&Qn.set(t,performance.now()),s>4&&n>0&&i<r.view&&parseFloat(getComputedStyle(t).opacity)>=.95&&Pr.set(t,++bu)}for(const t of new Set([...e,...r.root.querySelectorAll('[style*="translate"],[style*="matrix"]')])){const i=t.getBoundingClientRect();if(i.height<40||i.width<40||i.bottom<-r.view||i.top>r.view*2)continue;const n=Au(t,i);n!==null&&n>=(dl.get(t)?.shown??.6)&&dl.set(t,{shown:n,x:i.left,y:i.top+r.top})}}const dl=new WeakMap;function Au(r,e){for(let t=r.parentElement,i=0;t&&i<5&&t!==t.ownerDocument.body;t=t.parentElement,i++){if(!/hidden|clip/.test(be(t).overflowY))continue;const n=t.getBoundingClientRect();return n.height<40?null:Math.max(0,Math.min(e.bottom,n.bottom)-Math.max(e.top,n.top))/Math.min(e.height,n.height)}return null}function Cu(r,e,t){const i=Ry(r),n=e&&Ty(e,t),s=Ay(t),a=Cy(t);return er=e,()=>{er=null,a?.(),s?.(),n?.(),i()}}const qs=40,Lu=new WeakSet,pl=new Set;function Cy(r){if(r.top<8)return null;const e=i=>getComputedStyle(i).visibility==="hidden"||parseFloat(getComputedStyle(i).opacity)<.95,t=[...pl].filter(i=>i.isConnected&&r.root.ownerDocument===i.ownerDocument||(pl.delete(i),!1)).filter(e).map(i=>{const n=i.getAttribute("style");i.style.setProperty("transition","none","important");const s=i.getAttribute("style");return i.style.setProperty("opacity","1","important"),i.style.setProperty("visibility","visible","important"),()=>{i.setAttribute("style",s),getComputedStyle(i).opacity,n===null?i.removeAttribute("style"):i.setAttribute("style",n)}});return()=>t.forEach(i=>i())}const xn=new WeakMap;class Vt{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,s)=>[n,s]).sort((n,s)=>n[0].z-s[0].z||n[1]-s[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const Ly=6,$s={most:110,kept:84,titleMost:52,titleKept:36},Pu=new WeakMap;function Iu(r){const e=r.root.ownerDocument,t=Pu.get(e);if(t!==void 0&&(!t||t.isConnected))return t;let i=null;if(!r.inner&&r.most>200){const n=o=>o.matches("script,style,template,noscript")?0:o.childElementCount?[...o.children].reduce((l,h)=>l+n(h),0):o.textContent.trim().length,s=n(e.body);let a=[...e.body.children];for(let o=0;o<6&&s>80&&!i&&a.length;o++)a=a.filter(l=>n(l)>s*.7),i=a.find(l=>{const{width:h,height:u,top:c}=l.getBoundingClientRect();return be(l).position==="fixed"&&h>r.width*.95&&u>r.view*.9&&Math.abs(c)<8&&!l.matches(vn)})??null,a=a.flatMap(l=>[...l.children]);i&&![...i.querySelectorAll("*")].slice(0,800).some(o=>o.getBoundingClientRect().top>r.view*1.2)&&(i=null)}return Pu.set(e,i),i}const Nr=new WeakMap;class jl{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new vy(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Vt(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,n=null){if(this.mover||i.turn||this.movers>=el||t.position==="fixed")return!1;const s=Zn(e),a=e.getBoundingClientRect();if(!s||a.width<24||a.height<8)return!1;const o=(t.position==="absolute"?i.held:i.clips).filter(x=>!x.turn),[l,h]=[Math.max(-1e4,...o.map(x=>x.x)),Math.max(-1e4,...o.map(x=>x.y))],u={x:l,y:h,w:Math.min(1e6,...o.map(x=>x.x+x.w))-l,h:Math.min(1e6,...o.map(x=>x.y+x.h))-h};if(u.w<8||u.h<8)return!1;const c={element:e,box:u,masks:fl(i.masks,o,u),ops:[],on:i.solid};n&&(c.slides=n.slides,this.paged.push(c),this.plates.has(n.window)||this.plates.set(n.window,this.plate(n.slides,u,i)),c.on=this.plates.get(n.window)??i.solid);const d=new Vt(0);if(this.mover=c,this.slid=s,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},c.ops=d.flat([]).filter(x=>x.alpha>.02),this.tidy(c.ops),!c.ops.length)return!0;if(u.h>this.scroller.view*1.6){const[x,g]=[Math.min(...c.ops.map(v=>v.y)),Math.max(...c.ops.map(v=>v.y+v.h))],f=Math.max(u.y,x+s.y-160);[u.h,u.y]=[Math.min(u.y+u.h,g+s.y+160)-f,f]}this.movers++;const p=parseInt(t.zIndex),m=new Vt(Number.isNaN(p)?0:p);return(m.z<0?i.context.under:i.context.over).push(m),m.flow.push({...this.common(u,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:di,mover:c}),!0}tidy(e){const t=n=>Math.round(n*64)/64,i=new Set;for(const n of e)for(const s of[n,...n.clips,...n.masks??[],...n.kind==="text"?[...n.lines,n.over]:[]])if(!(!s||i.has(s))){i.add(s);for(const a of["x","y","w","h","baseline"])typeof s[a]=="number"&&(s[a]=t(s[a]))}}rows=new Map;alone=null;ride(e,t,i,n){const s=i.clips.filter(g=>!g.turn),a=this.boxOf(n.window.getBoundingClientRect()),[o,l]=[Math.max(a.x,...s.map(g=>g.x)),Math.max(a.y,...s.map(g=>g.y))],h={x:o,y:l,w:Math.min(a.x+a.w,...s.map(g=>g.x+g.w))-o,h:Math.min(a.y+a.h,...s.map(g=>g.y+g.h))-l};if(this.mover||i.turn||this.movers>=el||h.w<40||h.h<24)return!1;this.movers++;const{window:u,slides:c,alone:d}=n,p=this.slot(c,h),m=(g,f,v)=>{const b=d?uy(g):()=>{},[y,w]=[u.getBoundingClientRect(),g.getBoundingClientRect()],S=dy(n,g),E=new Vt(0),_={element:d?g:e,box:{...h},masks:fl(i.masks,s,h),ops:[],on:i.solid,slides:f};this.mover=_,this.slid={x:w.left-y.left-S.x,y:w.top-y.top-S.y},_.ride={window:u,ref:g,rest:S,alone:d,size:{w:w.width,h:w.height},slides:f.map(U=>this.boxOf(U.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[T,I,A]=[this.solids.length,this.cuts.length,this.links.length];v({...i,clips:[],held:[],masks:void 0,context:E,layer:E}),this.mover=null,this.slid={x:0,y:0},b();for(const U of[...this.solids.slice(T),...this.cuts.slice(I)])U.ride=_;_.ops=E.flat([]).filter(U=>U.alpha>.02);const N=new Set([..._.ride.slides,...this.solids.slice(T),...this.links.slice(A)]);for(const U of N)for(const L of["x","y","w","h"])U[L]=Math.round(U[L]*64)/64;return this.tidy(_.ops),_.ops.length?(this.paged.push({..._,element:e,slides:c,box:d?p:_.ride.slides[0]}),_):null},x=g=>{g&&i.layer.flow.push({...this.common(g.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:di,mover:g})};if(!d)x(m(c[0],c,g=>this.inside(e,t,g)));else{const g=c.map(f=>({mover:m(f,[f],v=>{this.alone=f,this.walk(f,v),this.alone=null}),z:parseInt(be(f).zIndex)||0}));for(const{mover:f}of g.sort((v,b)=>v.z-b.z))x(f)}return!0}slot(e,t){const i=e.map(h=>{const u=this.boxOf(h.getBoundingClientRect()),[c,d]=[Math.max(u.x,t.x),Math.max(u.y,t.y)],p={x:c,y:d,w:Math.max(0,Math.min(u.x+u.w,t.x+t.w)-c),h:Math.max(0,Math.min(u.y+u.h,t.y+t.h)-d)};return{seen:p,much:p.w*p.h*parseFloat(be(h).opacity)}}),n=Math.max(...i.map(h=>h.much)),{x:s,y:a,w:o,h:l}=i.find(h=>h.much>n*.9).seen;return{x:Math.round(s),y:Math.round(a),w:o,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const n=e[0].getBoundingClientRect(),s=p=>{for(let m=p;m;){const[x,g]=[m.getBoundingClientRect(),be(m)];if(x.width<n.width*.85||x.height<t.h*.8)return null;const f=this.surface(g,i.behind);if(f.filled||f.lined||f.shadow)return m;const v=[...m.children].filter(b=>b.getClientRects().length);m=v.length===1?v[0]:void 0}return null},a=e.map(s);if(!a[0])return null;const o=p=>{if(!p)return"";const m=be(p),{width:x,height:g}=p.getBoundingClientRect();return[Math.round(x),Math.round(g),m.backgroundColor,m.backgroundImage,m.border,m.borderRadius,m.boxShadow,m.opacity].join("|")};if(a.some(p=>o(p)!==o(a[0])))return null;const[l,h]=[be(a[0]),a[0].getBoundingClientRect()],u={x:t.x+h.left-n.left,y:t.y+h.top-n.top,w:h.width,h:h.height},[c,d]=[{...i},Ys(l,u)];this.raise(a[0],l,u,d,c,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,u,d,c,a[0]);for(const p of a)this.faces.add(p);return c.solid===i.solid?null:c.solid}lies(e){const t=this.boxOf(e.getBoundingClientRect());this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(a=>a.element.contains(e)),n=i?.slides.find(a=>a.contains(e));if(!i||!n)return t;const s=this.boxOf(n.getBoundingClientRect());return i.ride?.alone&&s.w&&([t.w,t.h]=[t.w/s.w*i.box.w,t.h/s.h*i.box.h]),{...t,x:i.box.x+t.x-s.x,y:i.box.y+t.y-s.y}}beats(e){if(this.mover||this.movers>=Ly||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=el||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const s=Math.min(40,10+n.h*.5),a=[...t.position==="absolute"?i.held:i.clips].filter(b=>!b.turn),[o,l]=[Math.max(n.x-s,...a.map(b=>b.x)),Math.max(n.y-s,...a.map(b=>b.y))],h={x:o,y:l,w:Math.min(n.x+n.w+s,...a.map(b=>b.x+b.w))-o,h:Math.min(n.y+n.h+s,...a.map(b=>b.y+b.h))-l};if(h.w<4||h.h<4)return!1;const{source:u,pictures:c,moving:d}=this,p={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let m=null;const x={element:e,box:h,at:{...n},masks:fl(i.masks,a,h),ops:[],on:i.solid,again:()=>(Ur(u.doc),m??=new jl(u,c,d),_u(u.settings.dark,()=>m.part(e,p)))},g=new Vt(0);this.mover=x,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:g,layer:g},{...i,context:g,layer:g},t.position!=="static",t.position==="absolute"),this.mover=null,x.ops=g.flat([]),this.movers++;const f=parseInt(t.zIndex),v=new Vt(Number.isNaN(f)?0:f);return(v.z<0?i.context.under:i.context.over).push(v),v.flow.push({...this.common(h,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:di,mover:x}),!0}drawing(e,t){if(!this.drawn)return Bu(e,t);const i=`${be(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const s=Bu(e,t);return this.drawn.set(e,{as:i,src:s}),s}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=be(e),n=this.boxOf(e.getBoundingClientRect()),s=new Vt(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...n},{...t,context:s,layer:s},{...t,context:s,layer:s},i.position!=="static",i.position==="absolute"),{ops:s.flat([]).filter(a=>a.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const{view:e}=this.scroller;this.scroller.height>e*hl&&this.source.first&&this.source.last&&(this.span={from:-e*hl*.3,to:e*hl*.5});const t={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,t),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(t),this.raw=this.page.flat([]),this.reach=this.across(),this.menus.length&&this.lay(),this.hangs.length&&this.hang();const{width:i,height:n}=this.scroller;for(const a of this.raw)a.kind!=="fill"||a.paint.includes("gradient(")||a.masks||a.alpha<1||a.turn||a.element&&(Bi.has(a.element)||be(a.element).position==="fixed")||a.w<i*.97||a.h<n*.92||a.clips.some(o=>o.h<n*.92)||(this.background=yn(a.paint,this.background));const s=this.raw.filter(a=>a.kind==="fill"&&!a.paint.includes("gradient(")&&Nu(a.paint)&&!a.masks&&a.alpha===1&&!a.turn&&!a.mover&&a.h>n*.92&&a.w>120&&a.w<i*.97);for(const{paint:a}of s)s.filter(o=>o.paint===a).reduce((o,l)=>o+l.w,0)>i*.96&&(this.background=a);return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==Ue.doc.body;i=i.parentElement)for(const n of i.parentElement.children){const s=n.getBoundingClientRect();n===i||s.height<8||s.top>=60||(s.height<180&&s.width>200?(this.offset.y=this.tucked(n,s),this.walk(n,e),this.offset.y=0):s.height>this.scroller.view*.9&&this.behind(n,s,e))}this.offset.y=t}behind(e,t,i){const{scroller:n}=this,s=t.width>120&&t.width<n.width*.4,a=t.width>n.width*.97;if(!s&&!(a&&!e.matches(vn)&&this.free()))return;const o=new Vt(a?-1:0);(a?i.context.under:i.context.over).push(o),this.pinned=!0;const l=this.solids.length;this.walk(e,{...i,context:o,layer:o}),this.pinned=!1;for(const u of[...o.flat([]),...this.solids.slice(l)])this.outside.add(u);if(a){const u=Math.round(n.view*.3),c=o.flat([]).at(-1),d=Ut(this.background).map(p=>Math.round(p*255)).join(" ");c&&o.over.push(Object.assign(new Vt(1e9),{flow:[{...c,kind:"fill",x:0,y:n.view-u,w:n.width,h:u+1,clips:[],masks:void 0,alpha:1,turn:null,filter:"",blend:"",r:di,mover:void 0,paint:`linear-gradient(rgb(${d} / 0), rgb(${d}))`}]}))}const h=!/fixed|absolute/.test(be(e).position);if(s&&h)for(const u of o.flat([]))u.kind==="fill"&&u.h>n.view*.9&&u.x<t.left+2&&u.w>t.width-2&&(u.h=Math.max(u.h,n.height))}held=[];outside=new Set;free(){const{scroller:e}=this;return!this.page.flat([]).some(t=>t.alpha>.2&&t.y<e.view*.6&&t.y+t.h>100&&t.w>40&&t.h>8&&t.kind!=="shadow"&&!(t.kind==="fill"&&(ct(t.paint)||/gradient\(.*[, /]0\)/.test(t.paint))))}span=null;lane=null;banner=[];row=new Set;bar(e,t){const i=this.raw.filter(c=>c.kind!=="shadow"&&c.alpha>.1&&c.y>=t&&c.y+c.h<t+130&&c.w<this.scroller.width*.5).filter(c=>c.kind==="text"||c.kind==="image"||c.kind==="ring"),n=[i.filter(c=>c.x<8),i.filter(c=>c.x+c.w>e-8)].map((c,d)=>{if(!c.some(g=>d?g.x+g.w>e+2:g.x<-2))return null;const p=new Set(c);for(const g of p)for(const f of i)Math.max(g.x-f.x-f.w,f.x-g.x-g.w)<48&&f.y<g.y+g.h&&f.y+f.h>g.y&&p.add(f);const m=[...p],x={x:Math.min(...m.map(g=>g.x)),y:Math.min(...m.map(g=>g.y)),w:0,h:0};return x.w=Math.max(...m.map(g=>g.x+g.w))-x.x,x.h=Math.max(...m.map(g=>g.y+g.h))-x.y,{box:x,by:d?e-28-x.x-x.w:28-x.x,group:p}}),[s,a]=n;if(!s&&!a)return;const o=i.filter(c=>!s?.group.has(c)&&!a?.group.has(c)&&c.x<e&&c.x+c.w>0),l=n.filter(c=>c!==null),[h,u]=[s?28+s.box.w+20:0,a?e-28-a.box.w-20:e];if(!(h>u||o.some(c=>l.some(({box:d})=>c.y<d.y+d.h&&c.y+c.h>d.y)&&(c.x<h-20||c.x+c.w>u+20))))for(const{box:c,by:d}of l){const p=new Set,m=x=>x.x>c.x-26&&x.x+x.w<c.x+c.w+26&&x.y>c.y-26&&x.y+x.h<c.y+c.h+26;this.each(this.raw,x=>{m(x)&&p.add(x)},x=>x);for(const x of p)x.x+=d}}finish(e,t,i){const{settings:n,scroller:s,scope:a,source:o}=this,l=this.boxOf(a.getBoundingClientRect());let h=Math.round(a===s.root?this.lane?.to??s.height:l.y+l.h),u=o.first||a===s.root?0:l.y;const c=o.first&&!o.last&&s.most<4;if(!o.first||!o.last){const w=this.raw.filter(_=>_.alpha>.1&&(_.kind==="text"||_.kind==="ring"||_.kind==="image"&&_.h<s.view*.9)),[S,E]=[Math.min(...w.map(_=>_.y)),Math.max(...w.map(_=>_.y+_.h))];(!o.first||c)&&Number.isFinite(S)&&(u=Math.max(u,S-72)),Number.isFinite(E)&&(h=Math.min(h,Math.round(E+(o.last?48:72))))}const d=i-Math.round(u);this.shift(this.raw,Math.round(t+this.anchor()),d),h+=this.extra;let p=o.first&&!c?h+d:this.fold(i,h+d);const m=this.banner.filter(w=>w.w>e&&this.scenery(w)).map(w=>({...w}));for(const w of this.banner){if(w.w<=e)continue;const S=(e-24)/w.w;if(m.some(_=>Math.abs(_.y-w.y)<40&&Math.abs(_.h-w.h)<80)){w.x=(e-w.w)/2;continue}const E=w.y+w.h;Object.assign(w,{x:12,w:w.w*S,h:w.h*S}),o.last&&E>p-40&&!this.raw.some(_=>_!==w&&_.alpha>.1&&(_.kind==="text"||_.kind==="image")&&_.y+_.h>w.y+w.h)&&(p=Math.round(Math.max(w.y+w.h+24,p-(E-w.y-w.h))))}o.first&&s.width>=768&&this.bar(e,i);const[x,g]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],f=this.raw.filter(w=>s.width>=768&&w.kind!=="fill"&&w.w<220&&w.h<220&&!this.row.has(w)&&(w.x+w.w<=x+1||w.x>=g-1)),v=new Set(f.filter(w=>w.x<-2||w.x+w.w>e+2)),b=[...v];for(const w of v)for(const S of f)Math.max(w.x-S.x-S.w,S.x-w.x-w.w)<30&&Math.max(w.y-S.y-S.h,S.y-w.y-w.h)<24&&v.add(S);if(v.size>b.length*2)for(const w of[...v])b.includes(w)||v.delete(w);const y=this.raw.filter(w=>w.x<e&&w.x+w.w>0&&w.y<p&&w.y+w.h>i&&!v.has(w));if(this.cuts=this.cuts.filter(w=>!v.has(w.op)),!o.first||!o.last){const w={x:-10,y:i,w:e+20,h:p-i,r:di,turn:null};for(const S of y)(S.y<i||S.y+S.h>p)&&(S.clips=[...S.clips,w])}return this.under(),this.level(e,i,p),{from:i,to:p,shift:d,doc:o.doc,background:this.background,ground:Ut(this.background),ops:y,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(a,e,i,p),notes:n.names===!1?[]:this.notes(a,e),find:w=>{const S=o.doc.querySelector(w),E=S&&this.boxOf(S.getBoundingClientRect());return E&&E.w>0?E:null},remarks:this.remarks,scene:this.staged||Xs.length>0,known:this.span&&{from:s.top+this.span.from,to:s.top+this.span.to}}}beyond(e,t){let[i,n]=[0,0];for(const s of this.raw){if(s.kind!=="text"&&s.kind!=="image"||s.alpha<.5||s.w>this.scroller.width*.9)continue;const a=Math.min(s.h,400)*s.w;i+=a,(s.x+s.w>t+4||s.x<e-4)&&(n+=a)}return i?n/i:0}slight(){return this.scroller.most<4&&this.raw.filter(e=>e.kind==="text"||e.kind==="image"||e.kind==="ring").length<6}scenery(e){const t=e.live&&ir(e.live)?e.live:this.pictures.get(e.src);if(!t)return!e.live&&!!e.src&&!/svg/.test(e.src.slice(0,60))&&!/\.svg/.test(e.src);const i=24,n=Object.assign(document.createElement("canvas"),{width:i,height:i}).getContext("2d",{willReadFrequently:!0});try{n.drawImage(t,0,0,i,i);const{data:s}=n.getImageData(0,0,i,i);let a=0;for(let l=3;l<s.length;l+=4)s[l]>90&&a++;const o=Array.from({length:i},(l,h)=>[h*i,h*i+i-1]).flat().filter(l=>s[l*4+3]>90).length;return a>i*i*.55||a>i*i*.4&&o>i}catch{return!1}}ground(e){for(let i=e;i;i=i.parentElement){const n=be(i).backgroundColor;if(!ct(n))return n}const t=be(Ue.doc.body).backgroundColor;return ct(t)?be(Ue.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen||this.staged)return{from:0,to:e};let t=[];for(const v of this.raw){if(v.alpha<.25||v.w>e*.9||v.y+v.h<=0||v.kind==="image"&&v.live?.tagName==="CANVAS"&&!v.live.hasAttribute("width")&&v.live.width===300&&v.live.height===150||v.kind!=="text"&&v.kind!=="image"&&v.kind!=="ring"&&!v.mover)continue;const b=v.turn?Du(v,v.turn):v;let[y,w]=[b.x,b.x+b.w];for(const E of v.clips.map(_=>_.turn?Du(_,_.turn):_))[y,w]=[Math.max(y,E.x),Math.min(w,E.x+E.w)];if(w-y<2)continue;const S=v.kind==="ring"||v.clips.some(E=>this.frames.has(E))?0:Math.min(v.h,400)*(w-y);t.push({from:y,to:w,y:v.y,much:S,text:v.kind==="text",op:v,off:v.h>24&&(v.mover?.ride?v.mover.ride.slides.some(E=>E.x+E.w>e+8):!v.mover&&v.x+v.w>e+8)&&w>e-2})}if(!t.length)return{from:0,to:e};if(this.scroller.most<4&&this.source.last&&this.raw.some(v=>(v.kind==="image"||v.mover)&&v.alpha>.4&&v.w>e*.6&&v.h>this.scroller.view*.6))return{from:0,to:e};const i=t.filter(v=>v.op.alpha>.4&&v.op.h>6);if(this.scroller.most<4&&this.source.last&&i.some(v=>v.from<e*.12)&&i.some(v=>v.to>e*.88))return{from:0,to:e};const n=this.source.last&&this.source.first&&this.scroller.most<this.scroller.view*.3?0:.02,s=(v,b)=>{let y=0;const w=v.reduce((E,_)=>E+_.much,0),S=[...v].sort((E,_)=>b(E)-b(_));return b(S.find(E=>(y+=E.much)>w*n)??S[0])},a=t.filter(v=>v.off);let o=null;if(a.length){const v=E=>a.some(_=>E.y+E.op.h>_.y-4&&E.y<_.y+_.op.h+4),b=t.filter(E=>!v(E)),y=b.filter(E=>E.text&&E.from<Math.min(...a.map(_=>_.from))-110),[w,S]=y.length?[s(y,E=>E.from),-s(y,E=>-E.to)]:[0,e];if(y.length>3&&Math.abs(w+S-e)/2<e*.1){const E=I=>(I.from>S||I.to<w)&&a.some(A=>I.y>A.y&&I.y<A.y+A.op.h+260);this.row=new Set(t.filter(I=>v(I)||E(I)).map(I=>I.op)),t=b.filter(I=>!E(I));const _=Math.min(...a.map(I=>I.op.mover?.ride?Math.max(0,...I.op.mover.ride.slides.slice(0,1).map(A=>A.x)):I.from)),T=w-_;_>40&&T>60&&T<(S-w)*.5&&(o=[_-24,S+T+24])}}const l=t.filter(v=>v.text),h=l.length?-s(l,v=>-v.to)-s(l,v=>v.from):e;this.banner=this.raw.filter(v=>v.kind==="image"&&v.y>this.scroller.height-this.scroller.view&&v.w>h*1.35&&Math.abs(v.x+v.w/2-e/2)<20);for(const v of this.banner){const b=t.findIndex(y=>!y.text&&y.y===v.y&&y.to-y.from>h);b>=0&&t.splice(b,1)}let[u,c]=[s(t,v=>v.from),-s(t,v=>-v.to)];const d=[];let p=null;for(const v of[...t].sort((b,y)=>b.y-y.y||b.from-y.from))v.text?p&&Math.abs(v.y-p.y)<2&&v.from>=p.to-4&&v.from-p.to<p.h*.6?p.to=Math.max(p.to,v.to):d.push(p={from:v.from,to:v.to,y:v.y,h:v.op.h}):d.push(v);for(let v=0;v<3;v++)for(const b of d)b.from<u&&b.to>u+20&&(u=b.from),b.to>c&&b.from<c-20&&(c=b.to);for(const v of t)v.text&&v.op.h>90&&v.op.alpha>.5&&v.to<e+2&&v.from>-2&&([u,c]=[Math.min(u,v.from-24),Math.max(c,v.to+24)]);o&&([u,c]=[Math.min(u,o[0]),Math.max(c,o[1])]);const[m,x]=[u,c],g=v=>v<160||v>this.scroller.height-160?e*.06:4;for(const v of t)v.from<u&&v.from>m-g(v.y)&&(u=v.from),v.to>c&&v.to<x+g(v.y)&&(c=v.to);for(const v of this.raw)v.kind!=="fill"||v.alpha<.5||v.w<160||v.h<160||v.w>e*.5||v.x>=u&&v.x+v.w<=c||v.paint.includes("gradient(")||yn(v.paint,this.background)===yn(this.background,this.background)||t.filter(b=>b.text&&b.from>=v.x&&b.to<=v.x+v.w&&b.y>=v.y&&b.y<=v.y+v.h).length>3&&([u,c]=[Math.min(u,v.x),Math.max(c,v.x+v.w)]);if(this.source.first&&this.source.last&&e>=768)for(const v of Ue.doc.querySelectorAll("nav,aside")){const b=v.getBoundingClientRect();b.height<this.scroller.view*.6||b.width<100||b.width>e*.25||b.left<-2||b.right>e+2||b.left>e*.08&&b.right<e*.92||b.left>=u&&b.right<=c||t.filter(y=>y.text&&y.op.alpha>.4&&y.from>=b.left-2&&y.to<=b.right+2&&y.op.element&&v.contains(y.op.element)).length>3&&([u,c]=[Math.min(u,b.left),Math.max(c,b.right)])}c-u<e*.98&&this.banner.push(...this.raw.filter(v=>v.kind==="image"&&!!v.live&&!this.banner.includes(v)&&v.live.tagName==="CANVAS"&&v.w>e*.95&&v.h<this.scroller.view*.9&&v.y+v.h>this.scroller.height-160&&!l.some(b=>b.y>v.y&&b.y<v.y+v.h)));const f=this.anchor();return{from:Math.max(0,u)-f,to:Math.min(e,c)-f}}stays(e){if(e===this.scroller.root||e===Iu(this.scroller))return!0;if(!this.source.first||this.scroller.most>=4&&!this.staged)return!1;if(this.source.last&&this.onScreen)return!0;const t=i=>i.matches(vn)&&!(i.matches("[aria-live],[role=status]")&&i.textContent.trim()&&!i.matches("[class*=toast i]"))&&be(i).display!=="none";return!t(e)&&![...e.children].some(t)}get onScreen(){return this.wholly()}get staged(){return this.scene??=(()=>{const{scroller:e}=this;if(e.inner||e.most<e.view||!this.source.last)return!1;const t=Ue.doc.createTreeWalker(this.scope,1,n=>be(n).position==="fixed"||be(n).display==="none"?2:1);let i=0;for(let n=t.nextNode(),s=0;n;n=t.nextNode()){if((n.matches("img,video,canvas,svg,iframe")||[...n.childNodes].some(a=>a.nodeType===3&&a.data.trim()))&&!n.matches("script,style,noscript,template")){const{width:a,height:o}=n.getBoundingClientRect();if(a>4&&o>4&&++i>4)return!1}if(++s>4e3)return!1}return[...this.scope.querySelectorAll("*")].some(n=>{if(be(n).position!=="fixed")return!1;const{width:s,height:a}=n.getBoundingClientRect(),o=l=>{const h=l.getBoundingClientRect();return h.width>40&&h.height>8&&(h.left>e.width*2||h.right<-e.width||h.top>e.view*2||h.bottom<-e.view)};return s>e.width*.9&&a>e.view*.9&&!!n.textContent.trim()&&![...n.querySelectorAll("*")].slice(0,600).some(o)})})()}scene;wholly(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(be(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,s=a=>{!a||n.has(a)||(n.add(a),t(a))};for(const a of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(s(a),a.mover&&(s(a.mover.box),s(a.mover.at??null),a.mover.masks?.forEach(s),a.mover.ride?.slides.forEach(s)),a.clips.forEach(s),a.masks?.forEach(s),a.kind==="text"){s(a.over),a.baseline=i(a.baseline);for(const o of a.lines)o.y=i(o.y)}this.solids.forEach(s),this.links.forEach(s);for(const{box:a}of this.paged)s(a);for(const a of this.cuts)s(a.op),a.cy=a.op.y+a.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(l=>l.lift>=3).map(l=>l.op)),n=this.raw.filter(l=>l.alpha>.1&&l.y<t&&l.y+l.h>e&&(l.kind==="text"||l.h<this.scroller.view*.5||l.kind==="image"&&l.w<this.scroller.width*.9)).map(l=>({top:l.y,bottom:l.y+l.h,title:i.has(l)})).sort((l,h)=>l.top-h.top),s=[];let a=e,o=!1;for(const l of n){const[h,u]=o?[$s.titleMost,$s.titleKept]:[$s.most,$s.kept];l.top-a>h&&s.push({at:a+u/2,by:l.top-a-u}),l.bottom>a&&([a,o]=[l.bottom,l.title])}return s.length?(this.folded=l=>s.reduce((h,{at:u,by:c})=>h-Math.min(c,Math.max(0,l-u)),l),this.each(this.raw,l=>{const h=this.folded(l.y);l.h=this.folded(l.y+l.h)-h,l.y=h},this.folded),this.folded(t)):t}folded=e=>e;under(){const e=new Map(this.raw.map((a,o)=>[a,o])),t=this.raw.filter(a=>a.kind==="fill"&&!a.mover&&a.w*a.h>4e3&&a.alpha>.9&&!a.turn&&Nu(a.paint));if(!t.length)return;const i=(a,o,l,h)=>t.some(u=>{if(e.get(u)<=o||h&&(!u.element||h.contains(u.element)))return!1;let[c,d,p,m]=[u.x,u.y,u.x+u.w,u.y+u.h];for(const f of u.clips)[c,d,p,m]=[Math.max(c,f.x),Math.max(d,f.y),Math.min(p,f.x+f.w),Math.min(m,f.y+f.h)];const x=Math.min(p,a.x+a.w)-Math.max(c,a.x),g=Math.min(m,a.y+a.h)-Math.max(d,a.y);return x>0&&g>0&&x*g>a.w*a.h*l});this.cuts=this.cuts.filter(a=>a.ride||!i(a.op,e.get(a.op)??1/0,.4));const n=new Map;this.raw.forEach((a,o)=>a.element&&!n.has(a.element)&&n.set(a.element,o));const s=new Map(this.solids.map(a=>[a,null]));for(const a of n.keys()){const o=this.solidOf.get(a);o&&s.get(o)===null&&s.set(o,a)}this.solids=this.solids.filter(a=>{const o=s.get(a);return a.ride||!o||!i(a,n.get(o),.85,o)})}level(e,t,i){const n=c=>!!c.ride||c.x>=-1&&c.x+c.w<=e+1&&c.y>=t-1&&c.y+c.h<=i+1;this.links=this.links.map(c=>c.y+c.h>t&&c.y<i?c:{...c,w:0,h:0});const s=Math.min(1.3,Math.max(1,e/820)),a=this.solids.filter(c=>c.kind==="cell"),[o,l]=[Math.min(...a.map(c=>c.lift)),Math.max(...a.map(c=>c.lift))];for(const c of this.solids)c.kind==="cell"&&(c.lift=l-o<.02?0:this.pieces.cell((c.lift-o)/(l-o),c.w)),c.lift*=s;for(const c of this.cuts)c.lift*=s;this.solids=this.solids.filter(c=>c.lift>.3&&n(c));const h=new Set(this.solids),u=c=>{for(;c&&!h.has(c);)c=c.on;return c};for(const c of this.solids){const d=c.on=u(c.on);c.base=d?.top??0,c.top=Math.round((c.base+c.lift)*4)/4,c.cy=d?.cy??c.y+c.h/2,c.delay=d?.delay??c.x/e*.8}this.cuts=this.cuts.filter(c=>c.ride||n(c.op));for(const c of this.cuts)c.on=u(c.on),c.on?Object.assign(c,{cy:c.on.cy,delay:c.on.delay}):c.delay=c.op.x/e*1.1;for(const c of[...this.solids,...this.cuts]){if(!c.ride)continue;const{box:d,ride:p}=c.ride;c.cy=c.ride.on?.cy??d.y+d.h/2,c.delay=c.ride.on?.delay??Math.min(.5,c.delay),"op"in c?p.cuts.push(c):p.solids.push(c)}this.solids=this.solids.filter(c=>!c.ride),this.cuts=this.cuts.filter(c=>!c.ride)}styleOf(e){const t=be(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(n,s)=>{if(typeof s=="string"&&s in i)return i[s];if(s==="webkitTextFillColor"&&i.color&&n.webkitTextFillColor===n.color)return i.color;const a=Reflect.get(n,s,n);return typeof a=="function"?a.bind(n):a}}):t}walk(e,t){if(mp(e)||Ds.has(e)||e.matches(xy)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const{position:n}=i,s=this.mover?null:il(e,i),a=xn.has(e)&&e.matches("header,nav,:has(header,nav)");if(!(er&&er.hung.contains(e)&&er.panels.some(m=>e.contains(m)))&&(s||this.moving.slides.has(e)&&!a)&&!this.rows.has(e)&&this.slide(e,i,t,s)||(Fx(e)||this.beats(e))&&this.patch(e,i,t))return;const o={...t};(this.moving.idle.has(e)||wn(e)&&[...this.moving.idle,...this.moving.slides].some(m=>e.contains(m)))&&(o.idle=!0);const l=e.getBoundingClientRect();if(this.span&&l.height>0&&(l.top>this.span.to||l.bottom<this.span.from)&&n!=="fixed")return;const h=this.boxOf(l);if((n==="sticky"||ul.has(e))&&l.height<160&&l.width>200&&!e.childElementCount&&!e.textContent.trim())return;const u=n!=="static",c=n==="absolute"||n==="fixed";u&&n!=="fixed"&&this.scroller.top<8&&l.top<60&&l.bottom>4&&l.height<180&&l.width>this.scroller.width*.6&&xn.set(e,l.top);const d=n==="relative"&&i.transform!=="none"&&xn.has(e)?xn.get(e)-l.top-this.scroller.top:0;if(d>4&&d<=l.height+4){const m=this.offset.y;this.offset.y+=d,this.place(e,i,this.boxOf(l),o,t,u,c),this.offset.y=m;return}const p=!this.mover&&dl.get(e);if(p&&!o.turn&&!this.inWindow(e.parentElement??e)&&Au(e,l)===0){const{slid:m}=this;this.slid={x:m.x+l.left-p.x,y:m.y+l.top+this.scroller.top-p.y},this.place(e,i,this.boxOf(l),o,t,u,c),this.slid=m;return}if(n==="fixed"&&!this.framing&&er?.hung!==e&&!this.stays(e)){if(this.pinned)return this.place(e,i,h,o,t,u,c);if(this.opens(e,l)){const f=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(l),o,t,u,c),this.pinned=!1,this.offset.y=f;return}if(this.revealed(e,l)){const f=this.offset.y;this.offset.y=this.scroller.height-this.scroller.view,this.pinned=!0,this.place(e,i,this.boxOf(l),o,t,u,c),this.pinned=!1,this.offset.y=f;return}if(this.pinnedUp(e,l))return void this.hangs.push([e,o]);if(this.leads(e,i,l))return void this.menus.push([e,o]);const m=l.top+this.tucked(e,l),x=l.width>=16&&l.height>=16&&l.height<=120&&i.pointerEvents!=="none"&&(e.matches("a,button,img,svg")||!!e.querySelector("a,button"))&&l.left>=0&&l.right<=this.scroller.width;if(e.matches(ku)||e.childElementCount<3&&e.querySelector(`:scope>:is(${ku})`)){if(l.width<8||l.height>this.scroller.view*.9)return;const f=this.offset.y;[...Ue.doc.querySelectorAll("[aria-expanded=true]")].some(v=>{for(let b=v;b;b=b.parentElement)if(be(b).position==="fixed")return!0;return!1})&&(this.offset.y=0),this.place(e,i,this.boxOf(l),o,t,u,c),this.offset.y=f;return}if(m>60||l.height>180&&!Lu.has(e)||l.width<200&&!x||i.visibility==="hidden"||!this.source.first)return;Lu.add(e),this.scroller.top<8&&parseFloat(i.opacity)>=.95&&pl.add(e),this.held.push(e);const g=this.offset.y;this.offset.y=this.tucked(e,l),h.y=l.top+this.offset.y,this.place(e,i,h,o,t,u,c),this.offset.y=g;return}if(n==="fixed"&&!this.framing&&!this.pinned&&!this.staged&&l.width<240&&l.height<90&&l.top>this.scroller.view*.8&&(l.right<this.scroller.width*.16||l.left>this.scroller.width*.84)&&this.leads(e,i,l))return void this.menus.push([e,o]);this.place(e,i,h,o,t,u,c)}pinnedUp(e,t){if(!this.source.first||!this.source.last||this.scroller.width<768||t.width<60||t.height<60||e.matches(vn)||e.textContent.trim().length>60)return!1;const i=[e,...e.querySelectorAll("img,svg")].filter(s=>s.matches("img,svg")).map(s=>s.getBoundingClientRect()),n=i.filter(({width:s,height:a,left:o,right:l})=>s>=56&&a>=56&&s<this.scroller.width*.25&&(l<this.scroller.width*.3||o>this.scroller.width*.7));return n.length>0&&n.length>=i.length*.5}hangs=[];hang(){const e=this.hangs.map(([i])=>i.getBoundingClientRect()).map(i=>i.left+i.width/2);if(!e.some(i=>i<this.scroller.width/2)||!e.some(i=>i>this.scroller.width/2))return;const t=this.offset.y;this.offset.y=0;for(const[i,n]of this.hangs){const s=new Vt(0),a=[this.solids.length,this.cuts.length,this.links.length];this.pinned=!0,this.walk(i,{...n,clips:[],held:[],masks:void 0,context:s,layer:s}),this.pinned=!1;const o=s.flat([]),l=o.filter(u=>(u.kind==="image"||u.kind==="text")&&u.alpha>.1),h=l.some(u=>this.raw.some(c=>c.kind==="text"&&c.alpha>.3&&c.x<u.x+u.w&&c.x+c.w>u.x&&c.y<u.y+u.h&&c.y+c.h>u.y));if(!l.length||h){this.solids.length=a[0],this.cuts.length=a[1],this.links.length=a[2];continue}this.page.over.push(s),this.reach={from:Math.min(this.reach.from,...l.map(u=>Math.max(0,u.x-24))),to:Math.max(this.reach.to,...l.map(u=>Math.min(this.scroller.width,u.x+u.w+24)))};for(const u of o)this.row.add(u)}this.offset.y=t,this.raw=this.page.flat([])}revealed(e,t){const{view:i,width:n,most:s}=this.scroller;return!this.source.last||s<40||t.top<i*.12||t.height<90||t.width<n*.9||t.bottom<i-2||t.bottom>i+40||e.matches(vn)?!1:[...e.parentElement?.children??[]].some(a=>{const{marginBottom:o,paddingBottom:l,position:h}=be(a);return a===e||h==="fixed"?!1:Math.abs(parseFloat(o)-t.height)<t.height*.15||Math.abs(parseFloat(l)-t.height)<6||!a.textContent.trim()&&Math.abs(a.getBoundingClientRect().height-t.height)<6})}leads(e,t,i){const{width:n,view:s}=this.scroller;if(!this.source.first||!this.source.last||this.settings.content||n<768||this.lane||e.matches(vn)||/chat|widget|banner/i.test(`${e.id} ${e.getAttribute("class")}`)||t.visibility!=="visible"||t.pointerEvents==="none"||parseFloat(t.opacity)<.9||i.width<24||i.height<20||i.left<0||i.right>n||i.top<0||i.bottom>s+2)return!1;const a=i.top>s*.7&&i.height<130,o=i.top>40||i.height>180?i.width<n*.3&&i.height>60&&(i.right<n*.4||i.left>n*.6):!1;return!a&&!o?!1:[...e.querySelectorAll("a[href],button,[role=button],[role=link]")].filter(l=>{const h=l.getBoundingClientRect();return h.width>8&&h.height>8&&be(l).visibility==="visible"&&!l.parentElement.closest("a[href],button")}).length>1&&!/cookie|consent/i.test(e.textContent)}menus=[];extra=0;lay(){const{scroller:e,reach:t}=this,i={...t},n=this.offset.y,{slid:s}=this;for(const[a,o]of this.menus){const l=a.getBoundingClientRect(),h=l.top>e.view*.7&&l.height<130,u=l.left+l.width/2<e.width/2,c=new Vt(0);let d=0;if(h&&e.most<4)this.offset.y=0,Math.abs(t.from+t.to-e.width)/2<e.width*.12?d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0):[i.from,i.to]=[Math.min(i.from,l.left),Math.max(i.to,l.right)];else if(h)this.offset.y=e.height+qs-l.top,d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0),this.extra=Math.max(this.extra,Math.round(l.height)+qs*2);else{this.offset.y=0,d=u?Math.max(0,t.from-qs-l.right):Math.min(0,t.to+qs-l.left);const[m,x]=[l.left+d,l.right+d];if(this.raw.some(g=>(g.kind==="text"||g.kind==="image")&&g.alpha>.3&&g.w<e.width*.9&&g.x<x&&g.x+g.w>m&&g.y<l.bottom&&g.y+g.h>l.top))continue;i.from=Math.min(i.from,m),i.to=Math.max(i.to,x)}this.slid={x:s.x-d,y:s.y};const p=[this.solids.length,this.cuts.length];this.pinned=!0,this.walk(a,{...o,clips:[],held:[],masks:void 0,context:c,layer:c}),this.pinned=!1,this.page.over.push(c);for(const m of[...c.flat([]),...this.solids.slice(p[0])])this.outside.add(m);for(const m of c.flat([]))this.row.add(m)}if(this.slid=s,this.offset.y=n,Math.abs(t.from+t.to-e.width)/2<e.width*.06){const a=Math.max(t.from-i.from,i.to-t.to);a<(t.to-t.from)*.4&&([i.from,i.to]=[Math.max(0,t.from-a),Math.min(e.width,t.to+a)])}if(this.reach=i,this.raw=this.page.flat([]),this.extra)for(const a of this.raw)a.kind==="fill"&&!a.turn&&!a.mover&&a.w>e.width*.97&&a.y+a.h>e.height-3&&a.y+a.h<e.height+3&&(a.h+=this.extra)}title;opening(){return this.title!==void 0?this.title:this.title=this.openingOf()}openingOf(){if(!this.source.first||this.staged)return null;const{scroller:e}=this,t=Ue.doc;if(e.top<8&&!Nr.get(t)?.isConnected){let n=null;for(let a=this.scope.querySelector("h1");a&&a!==t.body;a=a.parentElement)be(a).position==="fixed"&&(n=a);const s=n?.getBoundingClientRect();n&&s&&s.height>e.view*(s.width>e.width*.9?.6:.9)&&Math.abs(s.top)<8&&!n.closest("dialog,[role=dialog],[aria-modal]")&&!n.contains(this.scroller.root)&&be(n).visibility==="visible"&&parseFloat(be(n).opacity)>.5&&Nr.set(t,n)}const i=Nr.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening();return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():this.source.first&&t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.textContent.trim()&&!e.matches(vn)&&[e,...e.querySelectorAll("canvas,video")].some(n=>n.matches("canvas,video")&&n.getBoundingClientRect().height>this.scroller.view*.6)&&this.bare()}bare(){return this.empty??=(()=>{const{scroller:e}=this,t=Ue.doc.createTreeWalker(this.scope,5,n=>n.nodeType===1&&/^(fixed)$/.test(be(n).position)?2:1);let i=0;for(let n=t.nextNode();n;n=t.nextNode()){const s=(n.nodeType===3?n.data.trim()?n.parentElement:null:n.matches("img,video,canvas,svg,iframe")?n:null)?.getBoundingClientRect();if(!(!s?.width||!s.height||s.top+e.top>e.view*.7)&&s.bottom+e.top>120&&++i>1)return!1}return!0})()}empty;tucked(e,t){return this.scroller.top<8&&(t.bottom>4||!xn.has(e))&&xn.set(e,t.top),Math.max(0,(xn.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,s,a,o){n.element=e;const l=Oy(t,s.space);if(n.space=t.transformStyle==="preserve-3d"?l:void 0,l&&t.backfaceVisibility==="hidden"&&ky(l))return;let h=parseFloat(!this.mover&&this.moving.ends.get(e)?.opacity||t.opacity);const u=h<.98&&(Nr.get(Ue.doc)===e||this.arriving(e,t,h,o)),c=!u&&this.lasting(e,h);(u||e===this.alone||c)&&(h=1);const d=u&&parseFloat(t.opacity)<.05&&!o&&!n.turn&&!this.mover&&!Bi.has(e)?Zn(e):null;if(d&&(d.x||d.y)&&Math.abs(d.x)+Math.abs(d.y)<240){const{slid:p}=this;this.slid={x:p.x+d.x,y:p.y+d.y},this.put(e,t,this.boxOf(e.getBoundingClientRect()),n,s,a,o,h,!0),this.slid=p;return}this.put(e,t,i,n,s,a,o,h,u||c)}put(e,t,i,n,s,a,o,l,h){if(l<.02)return void(Ir.size<400&&Ir.add(e));if(o&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(o&&t.clip.startsWith("rect(")){const[E,_,T,I]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(T-E<=1||_-I<=1)return}n.alpha*=l;const u=Ou(t);u&&(n.turn=n.turn?js(n.turn,u):u);const c=h?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;c!=="none"&&(n.filter=`${n.filter} ${c}`.trim()),t.mixBlendMode!=="normal"&&(e.childElementCount&&!wn(e)&&!n.group?[n.group,n.blend]=[{blend:t.mixBlendMode},""]:n.blend=t.mixBlendMode),o&&(n.clips=n.held);const d=parseInt(t.zIndex),p=a||/flex|grid/.test(e.parentElement?be(e.parentElement).display:""),m=p&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||Uy(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(a||m){const E=new Vt(p&&!Number.isNaN(d)?d:0);(E.z<0?s.context.under:s.context.over).push(E),n.layer=E,m&&(n.context=E)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const x=n.turn?this.sizeOf(e,t,i,n.turn):i,g=t.visibility==="visible",f=Ys(t,x),v=this.linkOf(e,t,i,g);v>=0&&(n.link=v);const b=h||x.w<=0||x.h<=0?[]:this.masksOf(t,x,f,n.turn);b.length&&(n.masks=[...n.masks??[],...b]);const y=this.surface(t,n.behind);if(g&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,f,n,y),ct(t.backgroundColor)||(n.behind=yn(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...x,r:di,turn:n.turn,path:t.clipPath}]),g&&x.w>0&&x.h>0&&e!==Ue.doc.documentElement&&!this.faces.has(e)){const E=e===Ue.doc.body&&!m?this.page.own:n.layer.own.length||!(a||m)?n.layer.flow:n.layer.own,_=t.display==="inline"&&!n.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(T=>T.width>.5):[];if(_.length>1)for(const[T,I]of _.entries()){const[A,N]=[T===0,T===_.length-1],U=f.map((L,k)=>(k===0||k===3?A:N)?L:0);this.paintBox(E,t,this.boxOf(I),U,n,e)}else this.paintBox(E,t,x,f,n,e)}if(!this.mover&&!n.turn&&e!==this.scroller.root){const E=cy(e,t,this.moving.slides);E&&this.rows.set(E.row,E)}const w=e===this.scroller.root||e===Iu(this.scroller)?null:this.clipOf(t,x,f,n.turn);if(w&&(n.clips=[...n.clips,w]),(a||u)&&(n.held=n.clips),g&&this.replaced(e,t,x,f,n))return;const S=this.rows.get(e);S&&this.ride(e,t,n,S)||this.inside(e,t,n)}inWindow(e){const{top:t,bottom:i,height:n}=e.getBoundingClientRect(),{view:s}=this.scroller;return Math.min(i,s)-Math.max(t,0)>Math.min(n,s)*.3}atEdge(e){const{top:t,bottom:i}=e.getBoundingClientRect(),{view:n}=this.scroller,s=(t+i)/2;return i-t<n*.6&&(s<n*.24||s>n*.76)}lasting(e,t){if(this.inWindow(e)&&(t>=.95?Pr.set(e,++bu):this.atEdge(e)||Pr.delete(e),t>=.95||!this.atEdge(e)))return!1;const i=Pr.get(e);if(t>=.95||!i)return!1;const n=e.getBoundingClientRect();return![...e.parentElement?.children??[]].some(s=>{if(s===e||(Pr.get(s)??0)<i)return!1;const a=s.getBoundingClientRect();return Math.min(a.right,n.right)-Math.max(a.left,n.left)>n.width*.5&&Math.min(a.bottom,n.bottom)-Math.max(a.top,n.top)>n.height*.5})}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal))return!0;if(ut(e,"IMG")||ut(e,"PICTURE"))return!(n&&(this.waits(e)||this.turned(e,i)||this.idle(e)));if(ut(e,"VIDEO")&&e.readyState<2&&!e.poster||i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const s=e.style?.opacity;if(n&&this.waits(e)||n&&this.covers(e)||n&&this.stacked(e))return!1;if(s)return!n||t.pointerEvents!=="none"&&!this.idle(e);if(n||this.doubled(e))return!1;const a=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s",{width:o,height:l}=e.getBoundingClientRect(),h=l>200&&o>this.scroller.width*.4;return i<.05&&(a||h)}turned(e,t){if(t>.02)return!1;const i=e.getBoundingClientRect();return i.width>8&&[...e.parentElement?.children??[]].some(n=>{if(n===e||n.tagName!==e.tagName||be(n).position!=="absolute"||parseFloat(be(n).opacity)<.9||ut(n,"IMG")&&(n.currentSrc.startsWith("data:")||n.naturalWidth<64))return!1;const s=n.getBoundingClientRect();return Math.max(0,Math.min(s.right,i.right)-Math.max(s.left,i.left))*Math.max(0,Math.min(s.bottom,i.bottom)-Math.max(s.top,i.top))>Math.min(i.width*i.height,s.width*s.height)*.5})}idle(e){const{top:t,bottom:i,height:n}=e.getBoundingClientRect(),{view:s}=this.scroller;if(n>1&&t>=-2&&i<=s+2&&parseFloat(be(e).opacity)<.02&&!e.getAnimations().length){const a=performance.now()>4e3&&this.scroller.top<8&&performance.getEntriesByType("navigation")[0]?.name.split("#")[0]===location.href.split("#")[0];Qn.has(e)||Qn.set(e,a?0:performance.now())}return performance.now()-(Qn.get(e)??1/0)>1200}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||ut(i,"IMG")&&(i.currentSrc.startsWith("data:")||i.naturalWidth<64))return!1;const n=i.getBoundingClientRect();return Math.abs(n.left-t.left)+Math.abs(n.top-t.top)+Math.abs(n.width-t.width)+Math.abs(n.height-t.height)<8&&parseFloat(be(i).opacity)>.9&&be(i).visibility==="visible"})}stacked(e){const t=e.getBoundingClientRect();return!e.textContent.trim()||t.height<4?!1:[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||!i.textContent.trim())return!1;const n=be(i);if(n.position!=="absolute"||parseFloat(n.opacity)>.02)return!1;const s=i.getBoundingClientRect();return Math.max(0,Math.min(s.right,t.right)-Math.max(s.left,t.left))*Math.max(0,Math.min(s.bottom,t.bottom)-Math.max(s.top,t.top))>Math.min(t.width*t.height,s.width*s.height)*.6})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=be(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const s=i.getBoundingClientRect();return s.width>=t.width*.9&&s.height>=t.height*.9})}framed(e,t,i,n){let s=null;try{s=e.contentDocument}catch{}if(!s?.defaultView||!s.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const a=()=>[n.layer,n.context].reduce((p,m)=>p+m.flow.length+m.over.length+m.under.length,0),[o,l,h]=[Ue.doc,this.slid,a()],u=e.getBoundingClientRect(),[c,d]=[u.left+e.clientLeft,u.top+e.clientTop];this.framing=!0,Ur(s),this.slid={x:l.x-c,y:l.y-d};try{const p=be(s.body),m={...t,r:i,turn:null};this.frames.add(m);const x=[...n.clips,m],g={...n,clips:x,held:x,title:0};for(const f of[be(s.documentElement).backgroundColor,p.backgroundColor])ct(f)||(n.layer.flow.push({...this.common(t,n),kind:"fill",paint:f,r:i}),g.behind=yn(f,g.behind));this.inside(s.body,p,g)}finally{this.slid=l,this.framing=!1,Ur(o)}return a()>h}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,s=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const a=ut(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(s??e).childNodes;for(const o of a)n&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,...t.group&&{group:t.group},idle:t.idle,element:t.element}}sizeOf(e,t,i,n){const s="offsetWidth"in e;let a=s?e.offsetWidth*Ht(e):parseFloat(t.width),o=s?e.offsetHeight*Ht(e):parseFloat(t.height);return(!a||!o)&&([a,o]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-a)/2,y:i.y+(i.h-o)/2,w:a,h:o}}linkOf(e,t,i,n){if(!e.matches(cl)||t.pointerEvents==="none"||!n)return-1;let s=i;for(const a of e.querySelectorAll(":scope > span")){if(be(a).position!=="absolute")continue;const o=this.boxOf(a.getBoundingClientRect());o.w*o.h>s.w*s.h&&(s=o)}for(const a of["::before","::after"]){const o=be(e,a);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const l=ml(e),h=l&&this.boxOf(l.getBoundingClientRect());h&&h.w*h.h>s.w*s.h&&(s=h)}}return s.w<2||s.h<2?-1:this.links.push({x:s.x,y:s.y,w:s.w,h:s.h,element:e,field:e.matches(yy),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[s,a]=[this.links[t.link],t.solid];return a&&s.w*s.h>a.w*a.h*.8?(a.link<0&&(a.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!ct(e.backgroundColor)&&Uu(e.backgroundColor,t)>.008||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(a=>parseFloat(e[`border${a}Width`])>0&&e[`border${a}Style`]!=="none"&&!ct(e[`border${a}Color`])).length,s=e.boxShadow!=="none"&&pi(e.boxShadow).some(a=>!ct(Gs.exec(a)?.[0]??"")&&Ny(a));return{filled:i,lined:n===4,shadow:s}}raise(e,t,i,n,s,a){if(this.mover&&(!this.mover.ride||this.mover.masks))return;const o=this.pieces.title(e,t);if(o&&s.solid?.kind!=="button"&&(s.title=o),a.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,Fy(i,t),t.backgroundColor,s.alpha,s);if(ut(e,"IMG")&&!this.sourceOf(e))return;const l=this.pieces.kind(e,t,i,a,s.solid);if(!l||!this.whole(i,s)||/blur/.test(s.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(cl)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(s.layer.z<0||/absolute|fixed/.test(t.position)))return;const[h,u]=l,c=y=>!y.childElementCount&&!y.textContent?.trim()&&!y.matches(cl);if(h==="tile"&&!this.pieces.asked(e)&&c(e)&&[...e.parentElement?.children??[]].filter(c).length>5||h==="image"&&this.seeThrough(e,a.filled)||h==="image"&&s.solid&&Math.abs(s.solid.y-i.y)<7&&Math.abs(s.solid.h-i.h)<14)return;const d=!a.lined&&!a.shadow&&ct(t.backgroundColor),p=h!=="image"&&d?Ws(pi(t.backgroundImage)[0]):null;if(p&&this.pictures.seeThrough(this.address(p)))return;const m=p?this.address(p):h==="image"&&ut(e,"IMG")&&!a.lined&&!a.shadow?this.address(this.sourceOf(e)):"",x=ut(e,"VIDEO")&&!a.lined&&!a.shadow?this.pictures.filmGround(e):m&&this.pictures.ground(m);if(x&&Ut(s.behind).every((y,w)=>Math.abs(y-x[w])<.035)||h==="card"&&!a.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||h==="card"&&!a.filled&&!a.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const g=s.clips.filter(y=>!y.path&&!y.turn&&Math.abs(y.x-i.x)<6&&Math.abs(y.y-i.y)<6&&Math.abs(y.w-i.w)<12&&Math.abs(y.h-i.h)<12).map(y=>Math.max(...y.r)),f=h==="image"&&ut(e,"IMG")?this.pictures.rounded(this.address(this.sourceOf(e)))*i.w:0;if(Math.max(...n)>40&&Math.max(...n)-Math.min(...n)>Math.min(i.w,i.h)*.3)return;const v=Math.min(Math.max(...n,...g,f),i.w/2,i.h/2),b={...i,r:v,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:h,link:s.link,on:s.solid,element:e};this.solids.push(b),this.solidOf.set(e,b),s.solid=b}ruled(e,t){if(ct(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Ut(t.backgroundColor,"#fff").some((n,s)=>Math.abs(n-Ut(this.background,"#fff")[s])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const s=n?.getBoundingClientRect();if(!s?.width)return!1;const a=Math.max(s.left-i.right,i.left-s.right,s.top-i.bottom,i.top-s.bottom);return a>-1.5&&a<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,s,a]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,n,s,a]=[Math.max(i,o.x),Math.max(n,o.y),Math.min(s,o.x+o.w),Math.min(a,o.y+o.h)]);return Math.max(0,s-i)*Math.max(0,a-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:wn(e)?!0:ut(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ut(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const s=c=>parseFloat(e[`border${c}Width`])||0,[a,o,l,h]=[s("Top"),s("Right"),s("Bottom"),s("Left")],u={x:t.x+h,y:t.y+a,w:t.w-h-o,h:t.h-a-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(u,{y:u.y-1e4,h:u.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(u,{x:u.x-1e4,w:u.w+2e4}),{...u,r:i.map(c=>Math.max(0,c-Math.max(a,h))),turn:n}}paintBox(e,t,i,n,s,a){const o=this.common(i,s),l=t.boxShadow==="none"?[]:pi(t.boxShadow).reverse(),h=(c,d)=>{if(c.includes("inset")!==d)return;const p=Gs.exec(c)?.[0]??"",[m=0,x=0,g=0,f=0]=(c.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);ct(p)||!m&&!x&&!g&&!f||e.push({...o,kind:"shadow",color:p,r:n,dx:m,dy:x,blur:g,spread:f,inset:d})};if(l.forEach(c=>h(c,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const c=pi(t.backgroundImage),d=c.length>1?Math.max(0,c.findIndex(m=>m.includes("gradient(")&&!/transparent|rgba\([^)]*, 0(\.\d+)?\)|\/ 0/.test(m))):0,p=c[d];p.includes("gradient(")?s.ink={paint:p,box:{...i}}:ct(t.backgroundColor)||(s.ink={paint:t.backgroundColor,box:{...i}})}else{if(!ct(t.backgroundColor)){const c=t,[d,p,m,x]=["Top","Right","Bottom","Left"].map(f=>/^(padding|content)-box$/.test(t.backgroundClip)&&ct(c[`border${f}Color`])&&parseFloat(c[`border${f}Width`])||0),g=d||p||m||x?{x:i.x+x,y:i.y+d,w:Math.max(0,i.w-x-p),h:Math.max(0,i.h-d-m)}:i;e.push({...o,...g,kind:"fill",paint:t.backgroundColor,r:g===i?n:n.map(f=>Math.max(0,f-Math.max(d,x)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,o,a)}l.forEach(c=>h(c,!0)),this.borders(e,t,o,n);const u=parseFloat(t.outlineWidth);if(u&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!ct(t.outlineColor)){const c=u+(parseFloat(t.outlineOffset)||0);e.push({...o,...Dy(i,c),kind:"ring",color:t.outlineColor,r:n.map(d=>d?d+c:0),width:u})}}masksOf(e,t,i,n){const s=e,a=pi(e.maskImage||s.webkitMaskImage||"none").filter(c=>c!=="none");if(!a.length)return[];const o={...t,r:i,turn:n},l=(c,d)=>{const p=pi(c);return p[d%p.length]},h=`${e.maskComposite} ${s.webkitMaskComposite}`;if(a.length>1&&/exclude|subtract|xor/.test(h)){const c=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(s[`padding${d}`])||0)+(parseFloat(s[`border${d}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:c("Top"),r:c("Right"),b:c("Bottom"),l:c("Left")}}]}const u=a.flatMap((c,d)=>{const p={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},m=Ws(c);return m?[{...o,src:this.address(m),fit:p}]:c.includes("gradient(")?[{...o,paint:c,fit:p}]:[]});return/intersect|source-in/.test(h)||u.length<2?u:[{...u[0],more:u.slice(1)}]}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Ue.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Ue.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,s,a){const o=pi(t.backgroundImage),l=(h,u)=>{const c=pi(h);return c[u%c.length]};for(let h=o.length-1;h>=0;h--){const u=o[h];if(u==="none")continue;const c={size:l(t.backgroundSize,h),position:l(t.backgroundPosition,h),repeat:l(t.backgroundRepeat,h)},d=l(t.backgroundBlendMode,h),p=d==="normal"?s:{...s,blend:d};l(t.backgroundAttachment,h)==="fixed"&&c.size==="auto"&&(c.size="cover");const m=Ws(u);m?e.push({...p,kind:"image",src:this.address(m),fit:c,r:n}):u.includes("gradient(")&&a&&a!==Ue.doc.body&&!s.turn&&l(t.backgroundAttachment,h)==="fixed"&&be(Ue.doc.body).backgroundImage.includes(u)?e.push({...p,...this.boxOf(Ue.doc.body.getBoundingClientRect()),clips:[...p.clips,{...i,r:n,turn:null}],kind:"fill",paint:u,r:di,fit:c}):u.includes("gradient(")?e.push({...p,kind:"fill",paint:u,r:n,fit:c}):a&&!this.remarks.includes(`background ${u.slice(0,24)}`)&&this.remarks.push(`background ${u.slice(0,24)}`)}}borders(e,t,i,n){const s=l=>{const[h,u]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:u==="none"||u==="hidden"||ct(h)?0:parseFloat(t[`border${l}Width`]),color:h,style:u}},a=[s("Top"),s("Right"),s("Bottom"),s("Left")],[o]=a;if(a.every(l=>l.width===o.width&&l.color===o.color&&l.style===o.style)&&o.width&&(o.style==="solid"||n.some(l=>l>0)))e.push({...i,kind:"ring",color:o.color,r:n,width:o.width});else if(a.some(l=>l.width)){const l=h=>parseFloat(t.getPropertyValue(`border-${h}-width`))||0;e.push({...i,kind:"sides",sides:a,...n.some(h=>h>0)&&{round:{r:n,by:[l("top"),l("right"),l("bottom"),l("left")]}}})}}replaced(e,t,i,n,s){const a=s.layer.flow,o=()=>{const d=f=>parseFloat(t.getPropertyValue(f))||0,[p,m,x,g]=["top","right","bottom","left"].map(f=>d(`border-${f}-width`)+d(`padding-${f}`));return{x:i.x+g,y:i.y+p,w:i.w-g-m,h:i.h-p-x}},l=d=>{a.push(d),this.pieces.stands(e,t,i,s.solid)&&s.alpha>.5&&!s.turn&&this.cut(d,this.pieces.stands(e,t,i,s.solid),s)},h={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ut(e,"IMG")){const d=this.sourceOf(e),p=o();if(!d||p.w<1||p.h<1)return!0;const m={...this.common(p,s),kind:"image",src:this.address(d),fit:h,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(m.src)?a.push(m):l(m),!0}const u=wn(e)&&e.querySelector(":scope>foreignObject,:scope>g>foreignObject");if(u&&u.textContent.trim()&&!e.querySelector("path,image,use,circle,text,mask,filter")){const d=u.getScreenCTM();d&&(s.turn=Math.abs(d.a-1)+Math.abs(d.d-1)+Math.abs(d.b)+Math.abs(d.c)<.002?null:[d.a,d.b,d.c,d.d]),s.held=s.clips;for(const p of u.children)this.walk(p,s);return!0}if(wn(e)){const d=this.cells(e,s),p=o();return p.w>0&&p.h>0&&(d?m=>a.push(m):l)({...this.common(p,s),kind:"image",src:this.drawing(e,p),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:di}),!0}if(ut(e,"CANVAS")||ut(e,"VIDEO")){const d=ut(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",p={...this.common(o(),s),kind:"image",src:d?this.address(d):"",fit:h,r:n};return d||(p.live=ut(e,"CANVAS")?np(e,this.inWindow(e)):h_(e)),a.push(p),!0}const c=fp(e);if(c||ut(e,"IFRAME")){if(!c&&this.framed(e,o(),n,s))return!0;const d=c??e,p=!!c||!s.turn&&s.alpha>.5&&gp(d,i);return a.push({...this.common(p?i:o(),s),kind:"fill",paint:p?"transparent":"rgba(127, 127, 127, 0.18)",r:n,...p&&{pane:d}}),this.remarks.push(`iframe ${d.src.slice(0,80)}`),!0}return ut(e,"INPUT")||ut(e,"TEXTAREA")||ut(e,"SELECT")?(this.field(e,t,o(),s),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const s of i){const a=be(s),o=this.boxOf(s.getBoundingClientRect());Math.abs(o.w-n.width)>1||Math.abs(o.h-n.height)>1||this.cell(s,o,a.fill,parseFloat(a.fillOpacity)*parseFloat(a.opacity),t)}return!0}cell(e,t,i,n,s){if(this.mover||s.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const a=Uu(i,s.behind)*n;this.solids.push({...t,r:0,lift:a,top:a,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:s.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const n=a=>Ut(a,i.behind).reduce((o,l)=>o+l,0);e.kind==="image"&&e.src&&e.w>50&&e.h>20&&this.pictures.fine(e.src)&&(t=Math.min(t,1.7));const s=e.kind==="image"&&t<2||e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&n(e.paint)<n(i.behind));this.cuts.push({op:e,lift:t,low:s,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ut(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const w=e.type==="radio",S=w?[50,50,50,50]:[2,2,2,2],E=this.common(i,n);if(e.type==="range")n.layer.flow.push({...E,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const _=(e.type==="checkbox"||w)&&e.checked;n.layer.flow.push({...E,kind:"fill",paint:_?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:S}),n.layer.flow.push({...E,kind:"ring",color:_?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:S,width:1})}return}const s=ut(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,a=!s&&!ut(e,"SELECT"),o=ut(e,"INPUT")&&e.type==="password",l=a?e.placeholder:o?"\u2022".repeat(s.length):s;if(!l)return;const h=_n(l,a?be(e,"::placeholder").textTransform:t.textTransform),u=a?be(e,"::placeholder").letterSpacing:t.letterSpacing,c=a?be(e,"::placeholder").color:t.color,d=a&&parseFloat(be(e,"::placeholder").opacity)||1,p=Ks(t),m=Zs(p),x=ut(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),g=ei(h,p,u),f=parseFloat(t.lineHeight)||m.ascent+m.descent,v=ut(e,"TEXTAREA")?i.y+f/2:i.y+i.h/2,b=x||t.textAlign==="center"?i.x+(i.w-g)/2:i.x,y={...i,r:di,turn:n.turn};n.layer.flow.push({...this.common({x:b,y:v-f/2,w:g,h:f},n),alpha:n.alpha*d,clips:[...n.clips,y],kind:"text",text:h,font:p,paint:c,over:null,spacing:u==="normal"?"0px":u,baseline:v+(m.ascent-m.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const s=/^disclosure-(open|closed)$/.exec(n)?.[1],a=Ue.doc.createRange();a.selectNodeContents(e);const o=a.getClientRects()[0];if(!o)return;const l=t.listStylePosition==="inside",h=be(e,"::marker"),u=Ks(h.fontSize?h:t),c=Zs(u),d=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(_=>_.tagName==="LI").indexOf(e),m=e.parentElement?.start??1,x=e.value||m+p,g=String.fromCharCode(97+(x-1)%26),f=s?s==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${g}.`,"upper-alpha":`${g.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${x}.`),v=parseFloat(t.fontSize),b=f==="\u2022"||f==="\u25E6"||f==="\u25AA",y=parseFloat(t.lineHeight)||c.ascent+c.descent,w=b?v*.36:ei(f,u),S=this.boxOf(o).y,E=l?this.boxOf(o).x-w-v*(s?.12:.3):d.x-w-v*.3;if(b){const _=c.ascent*2/3,T=(_+1)/4,I=l?this.boxOf(o).x-T*2-8:d.x-_-8,[A,N]=[I+T,S+(o.height-c.ascent-c.descent)/2+(c.ascent-_)*1.5+T];i.layer.flow.push({...this.common({x:A-T,y:N-T,w:T*2,h:T*2},i),kind:"fill",paint:h.color||t.color,r:f==="\u25AA"?di:[T,T,T,T]});return}i.layer.flow.push({...this.common({x:E,y:S,w,h:o.height},i),kind:"text",text:f,font:u,paint:h.color||t.color,over:null,spacing:"0px",baseline:S+(Math.min(y,o.height)-c.ascent-c.descent)/2+c.ascent,lines:[],rtl:!1})}counted(e,t,i){return i.replace(/counters?\(([\w-]+)(?:, "[^"]*")?(?:, ([\w-]+))?\)/g,(n,s,a="decimal")=>{let o=0;const l=c=>{const d=g=>new RegExp(`(?:^| )${s} (-?\\d+)`).exec(g)?.[1],[p,m,x]=[d(c.counterReset),d(c.counterIncrement),d(c.counterSet)];p!==void 0&&(o=Number(p)),m!==void 0&&(o+=Number(m)),x!==void 0&&(o=Number(x))},h=Ue.doc.createTreeWalker(Ue.doc.body,1);l(be(Ue.doc.body));for(let c=h.nextNode();c&&(l(be(c)),l(be(c,"::before")),c!==e);c=h.nextNode())l(be(c,"::after"));t==="::after"&&l(be(e,t));const u=c=>o>0&&o<27?String.fromCharCode(c+o-1):String(o);return`"${a==="decimal-leading-zero"?String(o).padStart(2,"0"):a==="upper-alpha"||a==="upper-latin"?u(65):a==="lower-alpha"||a==="lower-latin"?u(97):a==="upper-roman"||a==="lower-roman"?Py(o,a[0]==="u"):String(o)}"`})}pseudo(e,t,i,n){const s=be(e,t),a=s.content.includes("counter")?this.counted(e,t,s.content):s.content;if(a==="none"||a==="normal"||s.display==="none"||s.visibility!=="visible")return;let o=parseFloat(s.opacity);if(o<.02)return;const l=[...a.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(F=>F[1].replace(/\\(.)/g,"$1")).join(""),h=Ws(a.split(" / ")[0]),u=Ks(s),c=Zs(u),d=Ou(s),p={...n,alpha:n.alpha*o};s.filter!=="none"&&(p.filter=`${p.filter} ${s.filter}`.trim()),s.mixBlendMode!=="normal"&&(p.blend=s.mixBlendMode);const m=F=>parseFloat(F)||0,x={t:m(s.paddingTop)+m(s.borderTopWidth),r:m(s.paddingRight)+m(s.borderRightWidth),b:m(s.paddingBottom)+m(s.borderBottomWidth),l:m(s.paddingLeft)+m(s.borderLeftWidth)},g=parseFloat(s.lineHeight)||c.ascent+c.descent,f=s.boxSizing==="border-box";let v=m(s.width)+(f?0:x.l+x.r),b=m(s.height)+(f?0:x.t+x.b);(s.width==="auto"||s.display==="inline")&&(v=(l?ei(l,u,s.letterSpacing):0)+x.l+x.r),(s.height==="auto"||s.display==="inline")&&(b=(l?g:0)+x.t+x.b);let y,w;const S=s.position==="absolute"||s.position==="fixed";if(S){if(s.position==="fixed")return;const F=ml(e)??Ue.doc.documentElement,Q=this.boxOf(F.getBoundingClientRect()),X=be(F),Z={x:Q.x+m(X.borderLeftWidth),y:Q.y+m(X.borderTopWidth)};if(F===Ue.doc.documentElement&&Object.assign(Z,{x:-this.left,y:0}),y=Z.x+m(s.left)+m(s.marginLeft),w=Z.y+m(s.top)+m(s.marginTop),n.turn&&F!==Ue.doc.documentElement){const{offsetWidth:ae=Q.w,offsetHeight:Ie=Q.h}=F,[Me,Ge]=[y-Q.x+v/2-ae/2,w-Q.y+b/2-Ie/2],[ze,Ve,re,oe]=n.turn;y=Q.x+Q.w/2+ze*Me+re*Ge-v/2,w=Q.y+Q.h/2+Ve*Me+oe*Ge-b/2}}else{const F=this.boxOf(e.getBoundingClientRect()),Q={x:F.x+m(i.borderLeftWidth)+m(i.paddingLeft),y:F.y+m(i.borderTopWidth)+m(i.paddingTop)},X={x:F.x+F.w-m(i.borderRightWidth)-m(i.paddingRight),y:F.y+F.h-m(i.borderBottomWidth)-m(i.paddingBottom)},Z=i.display.includes("flex")||i.display.includes("grid"),ae=s.display.startsWith("inline")||Z,Ie=Ue.doc.createRange();Ie.selectNodeContents(e);const Me=[...Ie.getClientRects()].filter(ke=>ke.width>0),Ge=t==="::before"?Me[0]:Me.at(-1),ze=Ge&&this.boxOf(Ge),[Ve,re,oe,we]=[m(s.marginLeft),m(s.marginRight),m(s.marginTop),m(s.marginBottom)];if(ae&&!(Z&&i.flexDirection.startsWith("column"))){const ke=Z?m(i.columnGap):0;ze?y=t==="::before"?ze.x-v-re-ke:ze.x+ze.w+Ve+ke:y=i.textAlign==="center"||Z&&i.justifyContent==="center"?Q.x+(X.x-Q.x-v)/2:Q.x+Ve,w=(ze&&!Z?ze.y+ze.h/2:(Q.y+X.y)/2)-b/2+(oe-we)/2}else y=Q.x+Ve,w=t==="::before"?Q.y+oe:X.y-b-we}const E=/matrix(3d)?\(([^)]+)\)/.exec(s.transform);if(E){const F=E[2].split(",").map(Number),[Q,X]=E[1]?[F[12],F[13]]:[F[4],F[5]],[Z,ae]=s.transformOrigin.split(" ").map(parseFloat),Ie=d??[1,0,0,1],[Me,Ge]=[v/2-Z,b/2-ae];y+=Q+Z+Ie[0]*Me+Ie[2]*Ge-v/2,w+=X+ae+Ie[1]*Me+Ie[3]*Ge-b/2}if(s.translate&&s.translate!=="none"){const[F,Q="0"]=s.translate.split(" "),X=(Z,ae)=>m(Z)*(Z.endsWith("%")?ae/100:1);y+=X(F,v),w+=X(Q,b)}d&&(p.turn=p.turn?js(p.turn,d):d);const _={x:y,y:w,w:v,h:b};if(v<=0||b<=0)return;const T=parseInt(s.zIndex),I=S||s.position==="relative"?new Vt(Number.isNaN(T)?0:T):null;I&&(I.z<0?n.context.under:n.context.over).push(I),S&&(p.clips=ml(e)===e?n.clips:n.held);const A=I?I.flow:n.layer.flow,N=this.masksOf(s,_,Ys(s,_),p.turn);if(N.length&&(p.masks=[...p.masks??[],...N]),this.paintBox(A,s,_,Ys(s,_),p,null),h&&A.push({...this.common(_,p),kind:"image",src:this.address(h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:di}),!l.trim())return;const U=w+x.t+(b-x.t-x.b)/2,L=ei(l,u,s.letterSpacing),k=v-x.l-x.r,B=y+x.l+(s.textAlign==="center"||/flex|grid/.test(s.display)&&s.justifyContent==="center"?(k-L)/2:0);A.push({...this.common({x:B,y:U-g/2,w:L,h:g},p),kind:"text",text:_n(l,s.textTransform),font:u,paint:gl(s),over:null,spacing:s.letterSpacing==="normal"?"0px":s.letterSpacing,baseline:U+(c.ascent-c.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:s}=e;if(!s.trim()||i.fontSize==="0px")return;const a=Ks(i),o=Zs(a),l=Ue.doc.createRange(),h=i.letterSpacing==="normal"?"0px":i.letterSpacing,u=n.ink&&ct(gl(i))?n.ink:null,c=u?.paint??gl(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:p}=i,m=parseFloat(d)>0&&!ct(p)?{color:p,width:parseFloat(d)}:void 0;if(ct(c)&&!m)return;const x=parseFloat(i.fontSize),g=i.fontVariationSettings!=="normal"||i.fontOpticalSizing==="none"||i.fontFeatureSettings!=="normal",f=i.direction==="rtl",v=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*Ht(t)-(parseFloat(i.paddingRight)||0):1/0;let b=t;for(let T=0;T<3&&b&&!(parseInt(be(b).webkitLineClamp)>0);T++)b=b.parentElement;const y=b&&parseInt(be(b).webkitLineClamp)>0&&b.scrollHeight>b.clientHeight+2?b.getBoundingClientRect():null,w=(T,I,A)=>{if(n.turn||T.length>24||T.length<2||!/\d/.test(T)||_n(T,i.textTransform)!==T||Math.abs(ei(T,a,h)-A)<Math.max(.6,A*.01))return;const N=[];let U=0;for(const L of T){l.setStart(e,I),l.setEnd(e,I+=L.length);const k=l.getBoundingClientRect();N.length||(U=k.left),N.push(k.left-U+(/\d/.test(L)?(k.width-ei(L,a))/2:0))}return N},S=n.title||n.link<0||x<9?0:this.worded(t,n);let E=null;const _=(T,I,A)=>{const N=this.boxOf(I);let U=N;if(n.turn){const Q=ei(_n(T,i.textTransform),a,h),X=o.ascent+o.descent;U={x:N.x+(N.w-Q)/2,y:N.y+(N.h-X)/2,w:Q,h:X}}const L=U.y+(U.h-o.ascent-o.descent)/2+o.ascent;let k=h;if(g&&!A&&!n.turn&&T.length>1){const Q=(U.w-ei(_n(T,i.textTransform),a,h))/[...T].length;Math.abs(Q)>.04&&Math.abs(Q)<x*.12&&(k=`${(parseFloat(h)+Q).toFixed(3)}px`)}if(U.x+U.w>v){const Q=v-U.x;for(;T&&ei(`${T}\u2026`,a,h)>Q;)T=T.slice(0,-1);T+="\u2026",A=void 0,U={...U,w:ei(T,a,h)}}const B={...this.common(U,n),kind:"text",text:_n(T,i.textTransform),font:a,paint:c,over:u?.box??null,stroke:m,spacing:k,baseline:L,...A&&{places:A},lines:By(n.deco??i,L,x),rtl:f};if(E?.lines.length&&B.lines.length&&Math.abs(E.baseline-L)<1&&U.x>E.x)for(const Q of E.lines)Q.w=U.x-E.x;E=B,n.layer.flow.push(B);const F=n.title||S;return F&&!n.turn&&!ct(c)&&n.alpha>.4&&this.cut(B,F,n),U.x+U.w<v};for(const T of s.matchAll(/\S+/gu)){l.setStart(e,T.index),l.setEnd(e,T.index+T[0].length);const I=l.getClientRects();if(!I.length)continue;if(y&&I[0].top>y.bottom-3){const L=E;if(!L)break;const k=this.boxOf(y).x+y.width-L.x;let{text:B}=L;for(;B&&ei(`${B}\u2026`,a,h)>k;)B=B.slice(0,-1);Object.assign(L,{text:`${B}\u2026`,w:ei(`${B}\u2026`,a,h),places:void 0});break}if(I.length===1){const[L]=I;if(L.width>0&&!_(T[0],L,w(T[0],T.index,L.width)))break;continue}let A="",N=null,U=T.index;for(const L of T[0]){l.setStart(e,U),l.setEnd(e,U+=L.length);const k=l.getClientRects()[0];if(!k)continue;N&&Math.abs(k.top-N.top)>2&&(_(A,N),A="",N=null),A+=L;const B=N??k;N=new DOMRect(Math.min(B.left,k.left),B.top,Math.max(B.right,k.right)-Math.min(B.left,k.left),B.height)}A&&N&&_(A,N)}}sections(e,t,i,n){const{settings:s}=this;let a=[];const o=P=>{const{y:z}=this.lies(P),H=Xs.find(te=>te!==P&&te.contains(P));return H?z-this.lies(H).y+this.lies(H.parentElement).y:z},l=P=>{if(!/\p{L}/u.test(P))return"";const z=P.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"").replace(/^[-–—•·*›»→|/\\]+\s+|\s+[-–—•·*›»→|/\\]+$/g,"").replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu,"$1").trim();if(z.length<=18)return z;const H=z.slice(0,18);return`${(H.lastIndexOf(" ")>7?H.slice(0,H.lastIndexOf(" ")):H).replace(/[\s.,;:…]+$/,"")}\u2026`};if(this.lane&&!s.sections){const P=H=>{const te=[...H.children].find(pe=>Xt(pe).trim());return te&&!wn(te)?P(te):Xt(H)},z=H=>{const te=H.querySelector("h1,h2,h3,h4"),pe=[...H.children].find(ie=>ie.getBoundingClientRect().height<40&&Xt(ie).trim());return l(H.getAttribute("aria-label")??(pe&&Xt(pe))??(te&&zi(te))??P(H))};return this.lane.panels.map((H,te)=>({name:z(H)||(te?"":"Top"),y:o(H)-30,at:H})).filter(H=>H.name).map(({name:H,y:te,at:pe},ie,$)=>{const se=this.lies(pe),ce={x:se.x-t/2,y:se.y+Math.min(se.h/2,150),h:this.solidOf.get(pe)?.top??0,pale:Ut(this.background).reduce((D,ge)=>D+ge,0)>1.5},ye=$[ie+1]?.y??n;return{name:H,x:0,y:ie?te:i,w:t,h:ye-(ie?te:i),targets:[ce]}})}s.sections&&(a=s.sections.flatMap(({name:P,at:z})=>{const H=Ue.doc.querySelector(z);return H||this.remarks.push(`section "${P}": nothing matches ${z}`),H?[{name:P,y:o(H),at:H}]:[]}));const h=P=>{const z=be(P);return z.clip.startsWith("rect(")||/inset\((50|100)%/.test(z.clipPath)||P.getBoundingClientRect().height<P.offsetHeight*Ht(P)*.75?!1:P.getClientRects().length&&z.visibility==="visible"&&P.getBoundingClientRect().height>8&&P.getBoundingClientRect().width>4&&!P.closest("nav,footer,dialog,aside")},u=P=>{const z=P.closest('a,button,[role="button"]')??P.querySelector('a,button,[role="button"]');return!z||z.getBoundingClientRect().height>72||Xt(z).trim()!==Xt(P).trim()?!1:[z,...z.querySelectorAll("*")].some(H=>{const[te,pe]=[z.getBoundingClientRect(),H.getBoundingClientRect()];if(pe.width<te.width*.9||pe.height<te.height*.9)return!1;const ie=be(H);return!ct(ie.backgroundColor)||ie.backgroundImage!=="none"||ie.boxShadow!=="none"||parseFloat(ie.borderTopWidth)>0&&parseFloat(ie.borderLeftWidth)>0})},c=P=>{const z=[...Ue.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(z.some(P))return z;const H=[...Ue.doc.querySelectorAll('a[href*="#"]')].filter(te=>te.getClientRects().length&&te.getBoundingClientRect().height<72&&P(te)&&Xt(te).trim());for(const te of H)for(let pe=te.parentElement;pe&&pe!==Ue.doc.body;pe=pe.parentElement){const ie=H.filter($=>pe.contains($));if(!(new Set(ie.map(P)).size<3)){if(ie.reduce(($,se)=>$+Xt(se).trim().length,0)>Xt(pe).trim().length*.7)return ie;break}}return z},d=(P,z)=>{const[H,te]=[P.getBoundingClientRect(),z.getBoundingClientRect()];return H.top>te.top-8&&H.bottom<te.bottom+8&&(H.right<=te.left+4||H.left>=te.right-4)},p=P=>{const z=parseFloat(be(P).fontSize);return z<22&&P.getBoundingClientRect().height>z*2.2&&Xt(P).trim().length>60},m=P=>{const{span:z}=this;return z?P.filter(H=>{const{top:te,bottom:pe}=H.getBoundingClientRect();return pe>z.from&&te<z.to}):P};let x=m([...e.querySelectorAll("h1,h2")]).filter(P=>h(P)&&!u(P)&&!p(P));x=x.filter(P=>{const z=P.getBoundingClientRect();return!x.some(H=>{if(H===P||H.getBoundingClientRect().left>z.left-60||H.getBoundingClientRect().top>z.top+8)return!1;let te=H;for(;te.parentElement&&!te.parentElement.contains(P);)te=te.parentElement;const pe=te.getBoundingClientRect();return te!==H&&pe.right<=z.left+4&&pe.bottom>z.bottom+this.scroller.view*.6&&pe.width>z.width*1.2})});const g=P=>{for(let z=P.parentElement,H=0;z&&z!==e&&H<6;z=z.parentElement,H++){const te=z.getAttribute("class"),pe=[...z.parentElement?.children??[]].filter(se=>se.tagName===z.tagName&&se.getAttribute("class")===te&&se.querySelector(P.tagName));if(pe.length<2)continue;const ie=z.getBoundingClientRect();if(P.closest("article,li,a,figure")&&pe.some(se=>se!==z&&Math.abs(se.getBoundingClientRect().top-ie.top)<8&&ie.width>0))return!0;const $=be(z);return pe.length>2&&[$.borderLeftWidth,$.borderTopWidth,$.borderBottomWidth].every(se=>parseFloat(se)>0)&&!ct($.borderLeftColor)&&ie.height<this.scroller.view*.6}return!1},f=P=>{if(P.matches("h1"))return!1;const z=[...P.parentElement?.children??[]].find(te=>te.matches("h1")&&te.getClientRects().length),H=z?P.getBoundingClientRect().top-z.getBoundingClientRect().bottom:-1;return!!z&&H>-8&&H<60};x.filter(P=>!g(P)).length>1&&(x=x.filter(P=>!g(P))),x=x.filter(P=>!f(P));const v=m([...e.querySelectorAll("h3,h4,h5,h6")]).filter(P=>h(P)&&!u(P)),b=P=>{const z=P.length<3,H=$=>$.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim()||null,te=$=>{let se=$.parentElement;for(;se?.parentElement&&se.childElementCount===1;)se=se.parentElement;return se},pe=new Set(P.flatMap(({at:$})=>($?.closest("section")?te($.closest("section")):null)??[]));let ie=[...e.querySelectorAll("section,[id]")].flatMap($=>{const se=$.getBoundingClientRect();if(se.height<100||se.width<200||x.some(q=>$.contains(q))||$.closest("nav,footer,aside,dialog,header")||!$.matches("section")&&se.height<240)return[];const ce=[...$.querySelectorAll("*")].filter(q=>[...q.childNodes].some(ue=>ue.nodeType===3&&ue.data.trim())).map(q=>({at:q,box:q.getBoundingClientRect()})).filter(({at:q,box:ue})=>ue.height>6&&ue.width>6&&ue.left<this.scroller.width&&be(q).visibility==="visible"),ye=Math.min(...ce.map(q=>q.box.top)),D=ce.filter(q=>q.box.top<ye+40).sort((q,ue)=>q.box.left-ue.box.left)[0];if(!D||ye>se.top+140)return[];const ge=D.at.closest("a,button,li,label,[role=tab]");for(let q=D.at;q&&q!==$&&q.getBoundingClientRect().height<48;q=q.parentElement)H(q)&&(D.at=q);for(;D.at.parentElement!==$&&$.contains(D.at.parentElement)&&D.at.parentElement.getBoundingClientRect().height<48&&(H(D.at.parentElement)||Xt(D.at.parentElement).trim().length<=30);)D.at=D.at.parentElement;const me=H(D.at)??zi(D.at),[C,M]=[me.trim(),l(me)];if(!M||C.length>30||D.box.height>48||D.box.left>Math.min(...ce.map(q=>q.box.left))+60||ge&&$.contains(ge)&&!(ge.matches("a")&&$.matches("section")))return[];const{fontWeight:G,fontSize:Y}=be(D.at);return[{name:M,y:o($)-24,at:$,strong:parseInt(G)>=600||parseFloat(Y)>=18}]});return ie=ie.filter(($,se)=>!ie.some((ce,ye)=>ye<se&&(Math.abs(ce.y-$.y)<90||ce.name===$.name&&ce.at.contains($.at)))&&!P.some(ce=>Math.abs(ce.y-$.y)<90)),new Set(ie.map($=>$.name)).size<ie.length?[]:ie.length>2&&(z||ie.length>=P.length-1)?ie:ie.filter($=>$.strong&&$.at.matches("section")&&pe.has(te($.at)))},y=new Map,w=P=>{const z=P.getBoundingClientRect();for(let H=P.parentElement,te=0;H&&H!==e&&te<5;H=H.parentElement,te++){if(H.querySelectorAll("h1,h2").length>1)return null;const pe=[...H.querySelectorAll("img,video,canvas")].map(ie=>ie.getBoundingClientRect()).find(ie=>ie.height>120&&ie.width>160&&ie.bottom<=z.top+8&&z.top-ie.bottom<90&&ie.left<z.right&&ie.right>z.left);if(pe&&H.getBoundingClientRect().height<this.scroller.view*1.6)return this.boxOf(pe)}return null};if(!s.sections){const P=new Set,z=ie=>ie.pathname===Ue.doc.location.pathname&&ie.hash.length>1?Ue.doc.getElementById(decodeURIComponent(ie.hash.slice(1))):null;for(const ie of c(z)){const $=z(ie);if(!$||P.has($)||!e.contains($)||!$.getClientRects().length||$.getBoundingClientRect().height<4&&!$.textContent.trim()&&![...x,...e.querySelectorAll("h3,h4,section,article")].some(D=>D.getClientRects().length&&o(D)>o($)-8&&o(D)<o($)+240))continue;P.add($);const se=$.contains(e)||$.getBoundingClientRect().height>this.scroller.height*.8,ce=se&&e.querySelector("h1"),ye=se?ce&&Xt(ce).trim().length<=18&&l(zi(ce))||"Top":l(zi(ie));ye&&a.push({name:ye,y:o($),at:$})}if(a.length>=3){const ie=new Set([...P].map($=>($.matches("h1,h2")?$:$.querySelector("h1,h2"))?.tagName));for(const $ of x){const se=o($)-24,ce=l(zi($));ce&&ie.has($.tagName)&&![...P].some(ye=>ye.contains($)||$.contains(ye)||d($,ye))&&!a.some(ye=>Math.abs(ye.y-se)<90)&&a.push({name:ce,y:se,at:$})}}else{a=x.map((ce,ye)=>{const D=ye||!ce.matches("h1")?w(ce):null;return D&&y.set(ce,D),{name:l(zi(ce)),y:(D?.y??o(ce))-24,at:ce}}).filter(ce=>ce.name),a.length<3&&a.push(...b(a));let ie=[];const $=ce=>ce.length?ce[ce.length-1].y-ce[0].y+1:0,se=[];for(const ce of a.length>2?[]:["H3","H4","H5","H6"]){const ye=v.filter(ge=>ge.tagName===ce),D=[];for(const ge of ye.sort((me,C)=>o(me)-o(C))){const me=l(zi(ge));me&&(!D.length||o(ge)-24-D[D.length-1].y>60)&&D.push({name:me,y:o(ge)-24,at:ge})}!D.length||ye.length/D.length>2||new Set(D.map(ge=>ge.name)).size<D.length||(a.length+se.length<3&&se.push(...D.filter(ge=>parseFloat(be(ge.at).fontSize)>=19&&!se.some(me=>Math.abs(me.y-ge.y)<90))),$(D)>$(ie)*1.3&&(ie=D))}a.push(...(se.length?se:ie).filter(ce=>!a.some(ye=>Math.abs(ye.y-ce.y)<90)))}const H=a.flatMap(({at:ie})=>ie?[ie.matches("h1,h2,h3,h4,h5,h6")?ie:ie.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter(ie=>ie!==null&&!ie.matches("h1"));if(H.length){const ie=(ge,me)=>{const[C,M]=[ge.getBoundingClientRect(),me.getBoundingClientRect()];return Math.abs(o(ge)-o(me))<90&&(C.right<=M.left+4||C.left>=M.right-4)},$=ge=>parseFloat(be(ge).fontSize)*Ht(ge),se=H.map($).sort((ge,me)=>ge-me)[Math.floor(H.length/2)],ce=[...x,...v].filter(ge=>!H.includes(ge)&&!ge.matches("h1")&&$(ge)>=Math.max(20,se*.72)&&!ge.closest("li,a,button,figure,table")&&!g(ge)&&!x.some(me=>me.matches("h1")&&ie(me,ge))).sort((ge,me)=>o(ge)-o(me)),ye=ce.filter(ge=>!ce.some(me=>me!==ge&&Math.abs(o(me)-o(ge))<60)),D=[...a.map(ge=>ge.y+24),...ye.map(o),n].sort((ge,me)=>ge-me);for(const ge of ye){const me=o(ge),C=l(zi(ge)),M=D.find(q=>q>me+1)??n;if(!C||M-me<260||a.some(q=>Math.abs(q.y+24-me)<200))continue;const G=H.filter(q=>o(q)<me).sort((q,ue)=>o(ue)-o(q))[0];let Y=G??null;for(;Y?.parentElement&&!H.some(q=>q!==G&&Y.parentElement.contains(q));)Y=Y.parentElement;Y?.contains(ge)&&$(ge)<se*.95||a.push({name:C,y:me-24,at:ge})}}{const ie=a.length<3,$=a.flatMap(({at:se})=>se?[se.closest("section")??se]:[]);for(const se of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const ce=se.getBoundingClientRect(),ye=se.getAttribute("aria-labelledby"),D=l(se.getAttribute("aria-label")??(ye&&Ue.doc.getElementById(ye.split(" ")[0])?.textContent)??"");if(!D||ce.height<60||ce.width<200||be(se).visibility!=="visible"||x.some(me=>se.contains(me))||!ie&&(ce.height<160||$.some(me=>me.contains(se)||se.contains(me))||se.closest("nav,footer,aside,dialog,[role=dialog]")||!$.some(me=>me.matches("section")&&(me.parentElement===se.parentElement||me.parentElement===se.parentElement?.parentElement)))||se.querySelector("section[aria-label],section[aria-labelledby]"))continue;const ge=o(se)-24;a.some(me=>Math.abs(me.y-ge)<90)||a.push({name:D,y:ge,at:se})}}a.length>=3&&a.push(...b(a)),a.sort((ie,$)=>ie.y-$.y),a=a.filter((ie,$)=>$===0||ie.y-a[$-1].y>(a[$-1].at?.matches("h1")?90:60)),a=a.filter(ie=>ie.y>=i-40&&ie.y<n);const te=ie=>(a[ie+1]?.y??n)-a[ie].y,pe=new Map;if(a.forEach((ie,$)=>{const se=pe.get(ie.name);(se===void 0||a[se].y-i<this.scroller.view&&te($)>te(se)*1.5)&&pe.set(ie.name,$)}),a=a.filter((ie,$)=>pe.get(ie.name)===$),this.staged?a=[{name:e.querySelector("h1")&&l(zi(e.querySelector("h1")))||"Top",y:i}]:this.source.name&&!(this.source.first&&this.source.last)?a=[{name:this.source.name,y:i}]:(!a.length||a[0].y-i>500||a[0].y-i>100&&!a[0].at?.matches("h1")&&!a[0].at?.querySelector("h1"))&&a.unshift({name:this.source.name??"Top",y:i}),a.length>16){const ie=(a.length-1)/15;a=Array.from({length:16},($,se)=>a[Math.round(se*ie)])}}const S=a[0]?.at;if(!s.sections&&S?.matches("h1")&&!a.some(P=>P.name==="Top")){const P=Ue.doc.createRange();([...S.querySelectorAll("svg,img")].some(z=>{const H=z.getBoundingClientRect(),te=Ue.doc.createTreeWalker(S,4);for(;te.nextNode();){const pe=te.currentNode;if(!/^\p{Ll}/u.test(pe.data))continue;P.setStart(pe,0),P.setEnd(pe,1);const ie=P.getBoundingClientRect();if(Math.abs(ie.left-H.right)<4&&ie.top<H.bottom&&ie.bottom>H.top)return!0}return!1})||/^\p{Ll}\S*\s+\S+[\s…]/u.test(a[0].name))&&(a[0].name="Top")}a.sort((P,z)=>P.y-z.y);const E=P=>!this.outside.has(P)&&P.clips.every(z=>P.y+P.h/2>z.y&&P.y+P.h/2<z.y+z.h&&P.x+P.w>z.x&&P.x<z.x+z.w),_=[...this.raw,...this.cuts.map(P=>P.op)].filter(P=>P.kind==="text"&&P.alpha>.2&&E(P)),T=new Map(this.cuts.map(P=>[P.op,P.lift])),I=(P,z)=>P.x+P.w>z.x-2&&P.x<z.x+z.w+2&&P.y+P.h/2>z.y&&P.y+P.h/2<z.y+z.h,A=P=>P.reduce((z,H)=>!z||H.y+H.h/2<z.y||H.x<z.x&&H.y<z.y+z.h/2?H:z,null),N=[..._.map(P=>({x:P.x,y:P.y,w:P.w,h:P.h,top:T.get(P)??0,solid:!1})),...this.raw.filter(P=>P.kind!=="text"&&P.kind!=="shadow"&&P.alpha>.2&&E(P)&&P.w>3&&P.h>3&&Math.max(P.w,P.h)<(P.kind==="image"?240:48)).map(P=>({x:P.x,y:P.y,w:P.w,h:P.h,top:0,solid:!1})),...this.cuts.filter(P=>P.op.kind==="image"&&!P.on&&!this.outside.has(P.op)&&(P.op.w>=48||P.op.h>=48)).map(({op:P,lift:z})=>({x:P.x,y:P.y,w:P.w,h:P.h,top:z,solid:!0})),...this.solids.filter(P=>!P.on&&!this.outside.has(P)).map(P=>({x:P.x,y:P.y,w:P.w,h:P.h,top:P.top,solid:!0})),...this.raw.filter(P=>P.kind==="fill"&&P.pane&&E(P)).map(P=>({x:P.x,y:P.y,w:P.w,h:P.h,top:0,solid:!0}))],U=new Map([...new Map(this.paged.map(P=>[Object.values(P.box).join(),P.box])).values()].map(P=>{const z=this.solids.find(te=>!te.on&&te.x<P.x+8&&te.y<P.y+8&&te.x+te.w>P.x+P.w-8&&te.y+te.h>P.y+P.h-8),H=z&&N.find(te=>te.solid&&te.x===z.x&&te.y===z.y&&te.w===z.w)||{x:P.x,y:P.y,w:P.w,h:P.h,top:z?.top??0,solid:!0};return N.includes(H)||N.push(H),[H,P]})),L=(P,z)=>{const H=($,se)=>Ut($,se).reduce((ce,ye)=>ce+ye,0)>1.5;let te=this.background,pe=!1;for(const $ of this.raw)$.kind!=="fill"&&$.kind!=="image"||$.alpha<.6||$.turn||$.w<60||$.h<30||$.x>P||$.x+$.w<P||$.y>z||$.y+$.h<z||$.clips.some(se=>P<se.x||P>se.x+se.w||z<se.y||z>se.y+se.h)||($.kind==="image"?pe=!0:$.paint.includes("gradient(")?[te,pe]=[yn(Gs.exec($.paint)?.[0]??te,te),!1]:[te,pe]=[yn($.paint,te),pe&&Ut($.paint,"#000").join()!==Ut($.paint,"#fff").join()]);if(!pe)return H(te,"#fff");const ie=_.reduce(($,se)=>Math.abs(se.y+se.h/2-z)<60&&se.x>P-20&&(!$||se.x<$.x)?se:$,null);return ie?.kind==="text"&&!ie.paint.includes("gradient(")?!H(ie.paint,te):H(te,"#fff")},k=P=>{const z=P.y+Math.min(P.h/2,150);let H=P;for(const te of N)te.x<H.x-1&&te.y+2<z&&te.y+te.h-2>z&&(H=te);return{x:H.x-(H.solid?0:10)-t/2,y:z,h:H.top/(H.solid?1:2),pale:L(H.x-14,z)}},B=P=>P.reduce((z,H)=>!z||H.x<z.x?H:z,null),F=(P,z)=>P.x+P.w/2>z.x-4&&P.x+P.w/2<z.x+z.w+4&&P.y+P.h/2>z.y&&P.y+P.h/2<z.y+z.h,Q=(P,z=[])=>{const H=N.filter($=>F($,P)&&!z.some(se=>F($,se))),te=H.reduce(($,se)=>!$||se.y+se.h/2<$.y?se:$,null);if(!te)return null;const pe=B(H.filter($=>$.y<te.y+te.h&&$.y+$.h>te.y)),ie=H.find($=>U.has($))??B(H.filter($=>$.solid));return ie&&U.has(ie)?k(ie):k(ie&&ie.x<pe.x-6?ie:pe)},X=new Map,Z=P=>{let z=X.get(P);return z||X.set(P,z=this.lies(P)),z},ae=new Map,Ie=(P,z)=>{let H=ae.get(P);return H===void 0&&ae.set(P,H=N.some(te=>F(te,z))),H},Me=P=>!P.getClientRects().length&&be(P).display==="contents",Ge=P=>{const z=[...P.children];return z.filter(Me).length>2?z.flatMap(H=>Me(H)?[...H.children]:[H]):z},ze=(P,z,H)=>{const te=new Map,pe=new Set,ie=Ge(P);for(const D of ie){if(D.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span,dt+dd")||P.matches("pre,code")||!D.getClientRects().length)continue;const ge=Z(D);if(ge.h<12||ge.w<60||ge.y<z||ge.y+ge.h>H+30)continue;const me=`${D.tagName} ${P.matches("ul,ol,dl")?"":D.getAttribute("class")??""}`;if(!Ie(D,ge)){ge.h>80&&D.textContent.trim()&&pe.add(me);continue}te.set(me,[...te.get(me)??[],ge])}const $=ie.filter(D=>D.getClientRects().length),se=$[0]?.querySelector("h2,h3,h4,h5,h6")?.tagName;if($.length>2&&te.size>1&&se&&be(P).display.includes("grid")&&$.every(D=>D.tagName===$[0].tagName&&D.querySelectorAll(se).length===1)){const D=[...te.values()].flat();te.clear(),te.set("",D)}const ce=[...te].filter(([,D])=>D.length===1);for(const[D,[ge]]of ce){const me=ce.find(([C,[M]])=>C!==D&&te.has(C)&&C.split(" ")[0]===D.split(" ")[0]&&Math.abs(M.x-ge.x)<6&&Math.abs(M.w-ge.w)<6&&Math.abs(M.h-ge.h)<ge.h*.3);me&&(te.get(me[0]).push(...te.get(D)),te.delete(D))}const ye=[];for(const[D,ge]of te){const me=[];for(const C of ge.sort((M,G)=>M.y-G.y||M.x-G.x)){const M=me[me.length-1];M&&C.y<M.y+M.h-4?C.x<M.x&&(me[me.length-1]=C):me.push(C)}(me.length>1||pe.has(D)&&me[0].h>80)&&Math.max(...me.map(C=>C.x))-Math.min(...me.map(C=>C.x))<40&&ye.push(me)}return ye.length?ye:ie.flatMap(D=>{if(D.matches("nav,footer,dialog,aside,svg,pre")||!D.getClientRects().length&&!Me(D))return[];if(Me(D))return ze(D,z,H);const ge=Z(D);return ge.y+ge.h<z||ge.y>H?[]:ze(D,z,H)})},Ve=P=>!x.some(z=>o(z)>o(P)-90&&o(z)<o(P)+200&&!d(z,P)),re=(P,z,H)=>{const te=Z(P);let pe=P;for(;pe.parentElement&&pe.parentElement!==e&&e.contains(pe.parentElement)&&Z(pe.parentElement).x>te.x-40;)pe=pe.parentElement;const ie=Z(pe);if(pe===P||ie.x<t*.16||Math.min(H,ie.y+ie.h)-te.y<(H-z)*.5)return null;const $=N.filter(C=>C.x+C.w<ie.x+4&&C.y<H&&C.y+C.h>z),se=this.raw.some(C=>C.kind==="image"&&C.alpha>.5&&C.w>200&&C.h>160&&C.x+C.w<ie.x+40&&C.y<H-60&&C.y+C.h>te.y+60);if(!se&&!$.some(C=>C.w>60||C.solid))return null;const ce=te.y+te.h-2,ye=C=>Math.abs(C[0].x-te.x)<t*.2,D=[...new Set([...pe.querySelectorAll("p")].map(C=>C.parentElement))].map(C=>Ge(C).filter(M=>M.matches("p")).map(Z).filter(M=>M.h>12&&M.h<90&&M.y>ce&&M.y+M.h<H)).filter(C=>se&&C.length>2),ge=[...ze(pe,ce,H).filter(ye),...D.filter(ye)].sort((C,M)=>M.length-C.length)[0];if(!ge){const C=N.filter(G=>G.y>=ce&&G.y+G.h<=H&&F(G,ie)).sort((G,Y)=>G.y-Y.y||G.x-Y.x)[0];if(!C)return null;const M=C.y+Math.min(C.h/2,150);return{to:[{x:C.x-(C.solid?0:10)-t/2,y:M,h:C.top/(C.solid?1:2),pale:L(C.x-14,M)}],x:ie.x,points:!1}}const me=ge.flatMap(C=>{const M=N.filter(ue=>F(ue,C)),G=B(M.filter(ue=>ue.solid&&ue.h>C.h*.4))??B(M);if(!G)return[];const Y=G.y+Math.min(G.h/2,150),q=ue=>!$.some(j=>j.h<60&&j.y-5<ue&&j.y+j.h+5>ue);for(let ue=0;ue<Math.max(G.h,C.h);ue+=3)for(const j of[Y+ue,Y-ue]){const O=B(M.filter(he=>he.y<j&&he.y+he.h>j));if(j>C.y&&j<C.y+C.h&&O&&q(j))return[{x:O.x-(O.solid?0:10)-t/2,y:j,h:O.top/(O.solid?1:2),pale:L(O.x-14,j)}]}return[]});return me.length?{to:Js(me),x:ie.x,points:D.includes(ge)}:null},oe=(P,z)=>{const H=this.solids.filter(ce=>ce.kind!=="image"&&ce.element!==P&&ce.element.contains(P)&&ce.w<t*.6&&ce.h>90&&ce.y+ce.h<=z+30).sort((ce,ye)=>ce.w*ce.h-ye.w*ye.h)[0];if(!H)return null;let te=H.element;for(;te&&te!==e&&be(te).position!=="absolute";)te=te.parentElement;const pe=N.filter(ce=>ce.x<H.x-8&&ce.y+ce.h>H.y&&ce.y<H.y+H.h);if(!te||te===e||!pe.length)return null;const ie=H.y+Math.min(H.h/2,150),$=ce=>Math.min(20,...pe.map(ye=>Math.max(ye.y-ce,ce-ye.y-ye.h)));let se=ie;for(let ce=0;ce<H.h/2-12;ce+=3)for(const ye of[ie+ce,ie-ce])ye>H.y+12&&ye<H.y+H.h-12&&$(ye)>$(se)+2&&(se=ye);return[{x:H.x-t/2,y:se,h:H.top,pale:L(H.x-14,se)}]},we=[...new Set([...this.held,...Ue.doc.querySelectorAll("nav,header,[role=navigation]")])].flatMap(P=>{if(!P.isConnected||P.ownerDocument!==Ue.doc||!P.getClientRects().length||P.querySelector("h1"))return[];const z=Z(P);return z.y<120&&z.h<160?[z]:[]}),ke=(P,z,H,te)=>{const pe=P&&!te&&y.get(P);if(pe){const ye=pe.y+Math.min(pe.h/2,150);return[{x:Math.max(0,pe.x)-4-t/2,y:ye,h:0,pale:L(pe.x-14,ye)}]}const ie=Te(P,z,H,te),$=te?null:P&&(P.matches("h1,h2,h3,h4,h5,h6")?P:P.querySelector("h1,h2,h3,h4,h5,h6")),se=$&&oe($,H);if(se)return se;const ce=$&&re($,z,H);return ce&&(ce.points||ie.some(ye=>ye.x+t/2<ce.x-20))?ce.to:ie},Te=(P,z,H,te)=>{const pe=P&&(P.matches("h1,h2,h3,h4,h5,h6")?P:P.querySelector("h1,h2,h3,h4,h5,h6")),ie=x.filter(j=>o(j)>z-30&&o(j)<H).sort((j,O)=>o(j)-o(O)),$=pe?[pe]:P&&!P.contains(e)&&Ve(P)?[]:[ie.find(j=>j.matches("h1")),...ie].filter(j=>j!==void 0);let se=null,ce=null;for(const j of $){const O=Z(j);if(se=A(_.filter(he=>I(he,O))),se){ce=j;break}}if(te&&se&&ce?.matches("h1")&&(a.length>1||H-z<this.scroller.view*2))return[k({...se,top:T.get(se)??0,solid:!1})];const ye=se?se.y+se.h:z,D=ze(e,ye-2,H),ge=Math.max(1,Math.max(...N.filter(j=>j.y>=ye-2&&j.y+j.h<=H).map(j=>j.y+j.h),ye)-ye);for(const j of[...D]){const[O,he]=[j[0],j[j.length-1]];D.some(de=>de!==j&&de.every(Se=>Se.w<t*.3&&Se.h<130)&&O.w>de[0].w*1.5&&de[0].x+Math.max(...de.map(Se=>Se.w))<=O.x+8&&de[0].y<he.y+he.h&&de[de.length-1].y+de[de.length-1].h>O.y)&&D.splice(D.indexOf(j),1)}const me=j=>j[j.length-1].y+j[j.length-1].h-j[0].y,C=Math.min(...N.filter(j=>j.y>=ye-2&&j.y+j.h<=H).map(j=>j.x)),M=j=>j.x+t/2<C+t*.2,G=D.filter(j=>me(j)>ge*.2).flatMap(j=>{const O=j.flatMap(he=>Q(he)??[]);return O.filter(M).length>1?O.filter(he=>M(he)||he.x+t/2<C+t*.35):O.filter(M)}),Y=pe||!P||!Ve(P)?null:D.filter(j=>me(j)>ge*.2).map(j=>j.flatMap(O=>{const he=N.some(de=>de.solid&&de.h>120&&F(de,O))?Q(O):null;return he&&he.x+t/2>O.x-20?[he]:[]})).find(j=>j.length>2&&j.length>G.length);if(Y)return Js(Y);if(!G.length&&se){const j=D.filter(O=>O.length>2&&me(O)>ge*.3&&Math.abs(O[0].x-se.x)<t*.06).flat().flatMap(O=>{const he=Q(O);return he&&he.x+t/2>O.x-20?[he]:[]});if(j.length>2)return Js(j)}if(!G.length){const j=this.raw.find(O=>O.kind==="image"&&O.w>t*.4&&O.h>120&&O.x<t*.2&&!(O.live&&O.w>t*1.1)&&O.y>=ye-2&&O.y+O.h<=H+30);if(j)return[{x:Math.max(0,j.x)-4-t/2,y:j.y+j.h/2,h:0,pale:L(j.x-14,j.y+j.h/2)}]}if(G.length){const j=D.filter(O=>me(O)>ge*.2).flat();for(const O of this.raw){if(O.kind!=="image"||O.w<t*.35||O.w>t*.9||O.x<2||O.h<200||O.alpha<.5||O.x>C+t*.2||O.y<ye-2||O.y+O.h>H+30)continue;const he=N.some(Se=>Se.x<O.x-2&&Se.y<O.y+O.h&&Se.y+Se.h>O.y)||G.some(Se=>Se.y>O.y-12&&Se.y<O.y+O.h+12),de=O.y+Math.min(O.h/2,150);!he&&!j.some(Se=>F(O,Se))&&G.push({x:O.x-4-t/2,y:de,h:0,pale:L(O.x-14,de)})}}const q=G.length?null:N.filter(j=>j.solid&&j.w>t*.15&&j.h>90&&j.y>=ye-2&&j.y+j.h<=H+30).sort((j,O)=>j.y-O.y||j.x-O.x)[0],ue=G.length?G:[q?k(q):Q({x:0,y:ye-2,w:t,h:H-ye},we.filter(j=>j.y+j.h>ye))??Q({x:0,y:ye-2,w:t,h:H-ye})].filter(j=>j!==null);if(te&&se&&ce?.matches("h1")&&ue.length>40)return[k({...se,top:T.get(se)??0,solid:!1})];if(!ue.length){const j=this.raw.filter(O=>(O.kind==="image"||O.mover)&&O.alpha>.2&&O.y>=ye-30&&O.y+O.h<=H+60&&O.x<t*.6&&O.w*O.h>6e3).sort((O,he)=>he.w*he.h-O.w*O.h)[0];if(j){const[O,he]=[Math.max(0,j.x,...j.clips.filter(de=>!de.turn).map(de=>de.x)),j.y+Math.min(j.h/2,150)];return[{x:O-4-t/2,y:he,h:0,pale:L(O-14,he)}]}if(se)return[k({...se,top:T.get(se)??0,solid:!1})]}return Js(ue)},De=[...e.querySelectorAll("footer")].filter(P=>P.getClientRects().length&&!P.closest("article,li,blockquote")&&o(P)+P.getBoundingClientRect().height>n-300).map(o).sort((P,z)=>z-P)[0]??n;return a.map(({name:P,y:z,at:H},te)=>{const pe=te===0?i:Math.max(i,z),ie=a[te+1]?.y??n,$=te===a.length-1&&De>pe+120&&De<ie&&!(H&&H.closest("footer"))?De-4:ie;return{name:P,x:0,y:pe,w:t,h:ie-pe,targets:ke(H,pe,$,this.source.first&&te===0)}})}notes(e,t){const{names:i}=this.settings,n=[],s=(l,h,u,c)=>{const d=(h??"").replace(/\s+/g," ").trim();if(!d||d.length>28||n.length>=40)return;const p=l.x+l.w/2<t/2-20?-1:1,m=p<0?l.x:l.x+l.w;(p<0?m>t*.2:m<t*.8)||n.some(x=>x.side===p&&Math.abs(x.y-l.y)<40)||n.push({text:d,x:m-t/2,y:l.y,h:c,side:p,link:u})};if(i){for(const l of e.querySelectorAll(i.at)){const h=this.solidOf.get(l),u=h&&this.solids.includes(h)?h:null,c=this.links.findIndex(d=>l.contains(d.element)||d.element.contains(l));s(u??this.boxOf(l.getBoundingClientRect()),(l.querySelector(i.name)??l).textContent,c,u?.top??0)}return n}let a=0;for(const l of this.solids){if(l.kind!=="image"||l.w<140||l.w>t*.62)continue;let h=l.element.parentElement;for(let d=0;d<5&&h&&!h.querySelector("h1,h2,h3,h4,h5,h6");d++)h=h.parentElement;const u=h?.querySelectorAll("h2,h3,h4,h5,h6");if(!h||u?.length!==1)continue;const c=u[0].textContent;this.solids.filter(d=>d!==l&&d.kind==="image"&&!d.on&&h.contains(d.element)&&d.w>l.w*.6).length>1||(a++,s(l,c,l.link>=0?l.link:this.links.findIndex(d=>h.contains(d.element)),l.top))}const o=n.filter(l=>n.every(h=>h===l||h.text!==l.text));return o.length<a*.4?[]:o}}const Nu=r=>!/gradient\(|url\(/.test(r)&&!ct(r)&&Ut(r,"#000").every((e,t)=>Math.abs(e-Ut(r,"#fff")[t])<.06),yn=(r,e)=>`rgb(${Ut(r,e).map(t=>Math.round(t*255)).join(", ")})`;function Py(r,e){let t="";for(const[i,n]of[[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]])for(;r>=i;r-=i)t+=n;return e?t.toUpperCase():t}function Xt(r){const e=Ue.doc.createTreeWalker(r,4),t=Ue.doc.createRange();let i="",n=null;const s=l=>(l??"").replace(/\s+/g,""),a=[...r.querySelectorAll("[aria-hidden=true]")].filter(l=>!l.parentElement.closest("[aria-hidden=true]")).map(l=>s(l.textContent)).join(""),o=!!a&&a+a===s(r.textContent);for(;e.nextNode();){const l=e.currentNode;if(o&&l.parentElement.closest("[aria-hidden=true]"))continue;if(!l.data.trim()){i+=" ";continue}let h=!1;for(let d=l.parentElement;d&&d!==r&&!h;d=d.parentElement){const p=be(d);h=d.matches("[role=tooltip]")||p.position==="absolute"&&(p.visibility==="hidden"||parseFloat(p.opacity)<.02)}if(h)continue;t.selectNodeContents(l);const u=t.getBoundingClientRect(),c=i.trim()&&l.parentElement.closest("a,button");c&&c!==r&&r.contains(c)&&l.parentElement.getBoundingClientRect().width<=1.5||(n&&(u.left-n.right>2||u.top>=n.bottom-2||u.left<n.right-4&&u.top>n.top+n.height*.4)&&(i+=" "),i+=l.data,n=u)}return i}function fl(r,e,t){const i=e.filter(s=>{if(s.path)return!1;const[a,o,l,h]=[t.x-s.x,t.y-s.y,s.x+s.w-t.x-t.w,s.y+s.h-t.y-t.h];return[[a,o],[l,o],[l,h],[a,h]].some(([u,c],d)=>s.r[d]>4&&u<s.r[d]*.29&&c<s.r[d]*.29)});if(!i.length)return r;const n=i.map(({x:s,y:a,w:o,h:l,r:h})=>({x:s,y:a,w:o,h:l,r:h,turn:null,paint:"#fff",fit:{size:"auto",position:"0% 0%",repeat:"repeat"}}));return[...r??[],...n]}function Iy(r){const e=r.matches("h1,h2,h3")&&r.getAttribute("aria-label")?.trim();if(!e||!r.textContent.trim())return"";const t=Ue.doc.createTreeWalker(r,4);for(;t.nextNode();)if(t.currentNode.data.trim()&&!t.currentNode.parentElement.closest("[aria-hidden=true]"))return"";return e}const zi=r=>Iy(r)||_n(Xt(r),be(r).textTransform==="capitalize"?"capitalize":"none");function Ny(r){const[,,e=0,t=0]=r.replace(Gs,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function Uu(r,e){const[t,i]=[Ut(r,e),Ut(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const Uy=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",Dy=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),js=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function Du({x:r,y:e,w:t,h:i},[n,s,a,o]){const[l,h]=[Math.abs(n)*t+Math.abs(a)*i,Math.abs(s)*t+Math.abs(o)*i];return{x:r+(t-l)/2,y:e+(i-h)/2,w:l,h}}function Oy(r,e){const t=/^(x|y|[-\d.]+ [-\d.]+ [-\d.]+) (-?[\d.]+)deg$/.exec(r.rotate),i=r.transform.startsWith("matrix3d");if(!e&&!i&&!t)return;let n=e??new DOMMatrix;if(t){const[s,a,o]=t[1]==="x"?[1,0,0]:t[1]==="y"?[0,1,0]:t[1].split(" ").map(Number);n=n.rotateAxisAngle(s,a,o,Number(t[2]))}return r.transform==="none"?n:n.multiply(new DOMMatrix(r.transform))}const ky=r=>(r.m11*r.m22-r.m12*r.m21)*(r.m11*(r.m22*r.m33-r.m23*r.m32)-r.m12*(r.m21*r.m33-r.m23*r.m31)+r.m13*(r.m21*r.m32-r.m22*r.m31))<0;function Ou(r){let e=[1,0,0,1];const t=/^(x|y) /.exec(r.rotate)?.[1];if(t)e=Math.cos(parseFloat(r.rotate.slice(2))*Math.PI/180)<0?t==="x"?[1,0,0,-1]:[-1,0,0,1]:e;else if(r.rotate&&r.rotate!=="none"){const n=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(n),Math.sin(n),-Math.sin(n),Math.cos(n)]}if(r.scale&&r.scale!=="none"){const[n,s=n]=r.scale.split(" ").map(Number);e=js(e,[n,0,0,s])}const i=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(i){const n=i[2].split(",").map(Number);e=js(e,i[1]?[n[0],n[1],n[4],n[5]]:[n[0],n[1],n[2],n[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Fy(r,e){const t=ct(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:r.x+t,y:r.y+t,w:r.w-t*2,h:r.h-t*2}:r}function Ys(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const h=r[l],u=parseFloat(h)||0;return h.includes("%")?u/100*Math.min(e.w,e.h):u}),[i,n,s,a]=t,o=Math.min(1,e.w/(i+n||1),e.w/(s+a||1),e.h/(i+a||1),e.h/(n+s||1));return t.map(l=>l*o)}function ml(r){for(let e=r;e;e=e.parentElement){const t=be(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const Ks=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},gl=r=>r.webkitTextFillColor||r.color,_n=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function By(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),s=parseFloat(r.textUnderlineOffset)||t*.12,a=[],o=r.textDecorationColor||r.color;return ct(o)?[]:(i.includes("underline")&&a.push({y:e+s,h:n,color:o}),i.includes("line-through")&&a.push({y:e-t*.28,h:n,color:o}),a)}const vl=new WeakMap;let Ue;function Ur(r){let e=vl.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},vl.set(r,e)}Ue=e}const zy=r=>vl.get(r)?.metrics.clear(),ku="[role=menu],[role=listbox],[data-radix-popper-content-wrapper]",ut=(r,e)=>r.tagName===e,wn=r=>r.tagName==="svg";function Zs(r){let e=Ue.metrics.get(r);if(!e){Ue.g.font=r;const t=Ue.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Ue.metrics.set(r,e)}return e}function ei(r,e,t="0px"){const{g:i}=Ue;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const Fu=new Map;function Ut(r,e="#fff"){const t=`${r} ${e}`,i=Fu.get(t);if(i)return i;const{g:n}=Ue;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:s}=n.getImageData(0,0,1,1),a=[s[0]/255,s[1]/255,s[2]/255];return Fu.set(t,a),a}const Hy=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],Gy={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function Wy(r){const e=be(r),t=o=>o.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=pi(e.fontFamily).map(t),n=[...r.textContent??""].map(o=>o.codePointAt(0));if(!n.length)return[];const s=[],a=(o,l)=>{for(const h of o){if("cssRules"in h&&a(h.cssRules,l),h.constructor.name!=="CSSFontFaceRule"||s.length>3)continue;const u=h.style,c=f=>u.getPropertyValue(f);if(!i.includes(t(c("font-family")))||/italic|oblique/.test(c("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(c("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),p=Number(e.fontWeight);if(d.length>1?p<d[0]||p>d[1]:p!==d[0])continue;const m=c("unicode-range").split(",").flatMap(f=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(f)?.slice(1).map(v=>v&&parseInt(v,16))??[]);if(m.length&&!n.some(f=>m.some((v,b)=>b%2===0&&f>=v&&f<=(m[b+1]??v))))continue;const x=/url\((["']?)(.*?)\1\)/.exec(c("src"))?.[2],g=x&&(x.startsWith("data:")?x:ll(new URL(x,l).href));g&&s.push(`@font-face{font-family:${c("font-family")};font-style:${c("font-style")||"normal"};font-weight:${c("font-weight")||"400"};src:url(${g})}`)}};for(const o of Ue.doc.styleSheets)try{a(o.cssRules,o.href??Ue.doc.baseURI)}catch{}return s}function Vy(r){if(!xl.has(r)){const e=ll(r);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));xl.set(r,new DOMParser().parseFromString(t,"image/svg+xml"))}return xl.get(r)}const xl=new Map;function Bu(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((u,c)=>{const d=Ue.win.getComputedStyle(u),p=u.closest("defs,symbol")&&u.parentElement?Ue.win.getComputedStyle(u.parentElement):null,m=u.parentElement&&Ue.win.getComputedStyle(u.parentElement),x=c>0&&d.display==="none",g=x?[]:Hy;n[c].removeAttribute("class"),n[c].setAttribute("style",g.map(f=>[f,d.getPropertyValue(f)]).filter(([f,v])=>v&&!(p&&/^(fill|stroke)/.test(f)&&p.getPropertyValue(f)===v&&!u.hasAttribute(f))&&(Gy[f]!==v||c>0&&/^(fill|stroke)/.test(f)&&m?.getPropertyValue(f)!==v)&&!(c===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(f))&&!(f.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(f)&&!/^t(ext|span)$/i.test(u.tagName))&&!(f.startsWith("stop")&&u.tagName!=="stop")).map(([f,v])=>`${f}:${v.replace(/url\("[^"#]*#/g,'url("#')}`).join(";")),x&&/^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(u.tagName)&&n[c].setAttribute("style","display:none")}),i.forEach((u,c)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(u.tagName))return;const d=u.parentElement,p=u.getAttribute("attributeName")??"",m=d?.[p]?.animVal,x=n[i.indexOf(d)];m&&typeof m.value=="number"&&x?.setAttribute(p,String(m.value)),n[c].remove()});const s=document.createElementNS("http://www.w3.org/2000/svg","defs"),a=new Set,o=u=>{for(const c of u.querySelectorAll("use")){const[d,p]=(c.getAttribute("href")??c.getAttribute("xlink:href")??"").split("#");if(!p)continue;const m=d?Vy(new URL(d,Ue.doc.baseURI).href):null;if(d&&c.setAttribute("href",`#${p}`),a.has(p)||t.querySelector(`[id="${CSS.escape(p)}"]`))continue;const x=(d&&new URL(d,Ue.doc.baseURI).pathname!==Ue.doc.location.pathname?m:Ue.doc)?.getElementById(p);if(!x)continue;a.add(p);const g=x.cloneNode(!0);s.append(g),o(g)}};o(t);for(const u of t.querySelectorAll("image")){const c=u.getAttribute("href")??u.getAttribute("xlink:href")??"";if(!c||c.startsWith("data:"))continue;const d=ll(new URL(c,Ue.doc.baseURI).href);d&&u.setAttribute("href",d)}s.childNodes.length&&t.prepend(s);const l=[...r.querySelectorAll("text,tspan")].flatMap(u=>Wy(u));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/Ht(r)} ${e.h/Ht(r)}`);const h=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*h)),t.setAttribute("height",String(e.h*h)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=be(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function Js(r){const e=(n,s)=>n.filter((a,o)=>o===0||a.y-n[o-1].y>s),t=e(r.sort((n,s)=>n.y-s.y),8),i=t.slice(1).map((n,s)=>n.y-t[s].y).sort((n,s)=>n-s);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}async function yl(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function Xy(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await yl(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function qy(r){const e=xa();if(!e)return null;try{const t=await fetch(r,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const n=i.tracks.selectedTrack?.frameCount??1,{image:s}=await i.decode({frameIndex:Math.floor((n-1)*.6)}),a=Object.assign(document.createElement("canvas"),{width:s.displayWidth,height:s.displayHeight});a.getContext("2d").drawImage(s,0,0),s.close(),i.close();const o=await new Promise(l=>a.toBlob(l));return o&&await yl(URL.createObjectURL(o),!1)}catch{return null}}const zu=new WeakMap,[$y,jy]=[6e6,3200];async function Yy(r,e){const{naturalWidth:t,naturalHeight:i}=e;if(t*i<$y||!/^(https?|blob):/.test(r))return;const n=Math.min(1,jy/Math.max(t,i));try{const s=await fetch(r,{mode:"cors",credentials:"omit",cache:"force-cache"});s.ok&&zu.set(e,await createImageBitmap(await s.blob(),{resizeWidth:Math.round(t*n),resizeHeight:Math.round(i*n),resizeQuality:"high"}))}catch{}}const Dr=r=>zu.get(r)??r;class Ky{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=sp(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const s=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&s.add(l.src);for(const h of(l.masks??[]).flatMap(u=>[u,...u.more??[]]))h.src&&!this.found.has(h.src)&&s.add(h.src)}if(!s.size)return void await n;let a=!0;const o=Promise.all([...s].map(l=>{let h=this.coming.get(l);return h||this.coming.set(l,h=this.fetch(l)),h.then(()=>{a||i(l)})}));await Promise.race([o,new Promise(l=>setTimeout(l,t))]),a=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await qy(e):null)??await yl(e,t)??(t?await Xy(e):null);if(i&&await r_(e,i)&&qu.add(i),i&&await Yy(i.src,i),this.found.set(e,i),i)return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const n=(this.tries.get(e)??0)+1;this.tries.set(e,n),n<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(n-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[s,...a]=[[1,1],[22,1],[1,22],[22,22]].map(([o,l])=>[...i.getImageData(o,l,1,1).data]);a.every(o=>o.every((l,h)=>Math.abs(l-s[h])<8))&&(n=[s[0]/255,s[1]/255,s[2]/255])}catch{}return this.films.set(e,n),n}rounded(e){const t=this.corners.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return 0;const n=200,s=Object.assign(document.createElement("canvas"),{width:n,height:n}).getContext("2d",{willReadFrequently:!0});let a=0;try{s.drawImage(Dr(i),0,0,n,n);const o=(h,u)=>{let c=0;for(;c<n/2&&h[(u?n-1-c:c)*4+3]<128;)c++;return c},l=[0,n-1].map(h=>s.getImageData(0,h,n,1).data).flatMap(h=>[o(h,!1),o(h,!0)]);Math.min(...l)>0&&Math.max(...l)<n/2&&Math.max(...l)-Math.min(...l)<6&&(a=Math.max(...l)/n)}catch{}return this.corners.set(e,a),a}corners=new Map;fine(e){const t=this.thin.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return!1;const n=Math.min(1,240/Math.max(i.naturalWidth||240,i.naturalHeight||240)),[s,a]=[Math.max(8,Math.round((i.naturalWidth||240)*n)),Math.max(8,Math.round((i.naturalHeight||240)*n))],o=Object.assign(document.createElement("canvas"),{width:s,height:a}).getContext("2d",{willReadFrequently:!0});let l=!1;try{o.drawImage(Dr(i),0,0,s,a);const{data:h}=o.getImageData(0,0,s,a),u=(p,m)=>p>=0&&m>=0&&p<s&&m<a&&h[(m*s+p)*4+3]>60;let[c,d]=[0,0];for(let p=0;p<a;p++)for(let m=0;m<s;m++)u(m,p)&&(c++,u(m-3,p)&&u(m+3,p)&&u(m,p-3)&&u(m,p+3)&&d++);l=c>60&&d<c*.12}catch{}return this.thin.set(e,l),l}thin=new Map;guessed=new Map;mistaken(e){const t=this.guessed.get(e);return t===void 0||!this.found.get(e)?!1:(this.guessed.delete(e),this.seeThrough(e)!==t)}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i){const l=/\.svg([?#]|$)/.test(e);return this.guessed.set(e,l),l}const n=24,s=document.createElement("canvas");s.width=s.height=n;const a=s.getContext("2d",{willReadFrequently:!0});let o=!1;try{a.drawImage(Dr(i),0,0,n,n);const{data:l}=a.getImageData(0,0,n,n),h=(c,d)=>l[(d*n+c)*4+3]<128,u=[0,n-1].flatMap(c=>[0,n-1].map(d=>[...l.slice((c*n+d)*4,(c*n+d)*4+4)]));u.every(c=>c[3]>250&&c.every((d,p)=>Math.abs(d-u[0][p])<5))&&this.grounds.set(e,[u[0][0]/255,u[0][1]/255,u[0][2]/255]),o=[h(1,1),h(n-2,1),h(1,n-2),h(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const Hu=/drop-shadow\((?:[^()]|\([^()]*\))*\)/g,Qs=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return(r.filter.includes("drop-shadow")?[...r.filter.matchAll(Hu)].reduce((n,[s])=>Math.max(n,[...s.matchAll(/(-?[\d.]+)px/g)].reduce((a,[,o])=>a+Math.abs(Number(o))*1.5,0)),0):0)+t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},Qi=(r,e)=>{const t=Qs(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function ea(r,e,t,i,n,s){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const a=r.getContext("2d",{alpha:!1});a.fillStyle=n,a.fillRect(0,0,r.width,r.height),a.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),a.translate(-e.x,-e.y),Mn(a),_l(a,i.filter(o=>Qi(o,e)),t,s)}function _l(r,e,t,i){for(let n=0;n<e.length;n++){const{group:s}=e[n];if(!s){tr(r,e[n],t,i);continue}const a=Object.assign(document.createElement("canvas"),{width:r.canvas.width,height:r.canvas.height}).getContext("2d");for(Mn(a),a.setTransform(r.getTransform());e[n]?.group===s;n++)tr(a,e[n],t,i);n--,r.save(),r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation=wl(s.blend),r.drawImage(a.canvas,0,0),r.restore()}}const wl=r=>r==="plus-lighter"?"lighter":r;function Mn(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function Zy(r,e,t,i){const n=r.getTransform(),s=Qs(e)+1,[a,o]=[Math.max(0,Math.floor(n.a*(e.x-s)+n.e)),Math.max(0,Math.floor(n.d*(e.y-s)+n.f))],l=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+s)+n.e))-a,h=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+s)+n.f))-o;if(l<=0||h<=0)return;const u=()=>{const p=Object.assign(document.createElement("canvas"),{width:l,height:h}).getContext("2d");return Mn(p),p.setTransform(n.a,0,0,n.d,n.e-a,n.f-o),p},c=u();tr(c,{...e,masks:void 0,blend:""},t,i);const d=p=>{const m=u();p.turn&&Ml(m,p,p.turn),m.beginPath(),qt(m,p,p.r);const{hole:x}=p;if(x){const g={x:p.x+x.l,y:p.y+x.t,w:p.w-x.l-x.r,h:p.h-x.t-x.b};qt(m,g,p.r.map(f=>Math.max(0,f-x.t))),m.fill("evenodd")}else{m.clip();const g=p.src?i.get(p.src):null;if(p.src&&!g)return;try{bl(m,p,g?Xu(g,p):null,p.fit,t,(f,v)=>g?f.drawImage(Dr(g),v.x,v.y,v.w,v.h):Wu(f,p.paint,v,v))}catch{return null}}for(const g of p.more??[]){const f=d(g);if(!f)return f;m.save(),m.setTransform(1,0,0,1,0,0),m.drawImage(f.canvas,0,0),m.restore()}return m};for(const p of e.masks){const m=d(p);if(m===void 0)return;m&&(c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="destination-in",c.drawImage(m.canvas,0,0))}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=wl(e.blend)),r.drawImage(c.canvas,a,o),r.restore()}function Jy(r,e,t,i){const n=r.getTransform(),s=Number(/blur\(([\d.]+)px\)/.exec(e.filter)?.[1]??0),a=s&&!e.filter.includes("drop-shadow")?1/Math.max(1,Math.min(8,s*t/6)):1,o=Qs(e)+2,l=[Math.max(-o*n.a,n.a*(e.x-o)+n.e),Math.max(-o*n.d,n.d*(e.y-o)+n.f)].map(Math.floor),h=[Math.min(r.canvas.width+o*n.a,n.a*(e.x+e.w+o)+n.e),Math.min(r.canvas.height+o*n.d,n.d*(e.y+e.h+o)+n.f)].map(Math.ceil),[u,c]=[h[0]-l[0],h[1]-l[1]];if(u<=0||c<=0)return;const d=()=>{const x=Object.assign(document.createElement("canvas"),{width:Math.ceil(u*a),height:Math.ceil(c*a)}).getContext("2d");return Mn(x),x},p=d();p.setTransform(n.a*a,0,0,n.d*a,(n.e-l[0])*a,(n.f-l[1])*a),e.turn&&Ml(p,e,e.turn),Vu(p,e,t*a,i);const m=d();m.filter=e.filter.replace(/(-?[\d.]+)px/g,(x,g)=>`${Number(g)*t*a}px`),m.drawImage(p.canvas,0,0),r.setTransform(1,0,0,1,0,0),r.drawImage(m.canvas,l[0],l[1],m.canvas.width/a,m.canvas.height/a)}function tr(r,e,t,i){if(e.masks?.length)return Zy(r,e,t,i);r.save();try{for(const n of e.clips){const s=Qs(e);!n.path&&!n.turn&&n.r.every(a=>!a)&&e.x-s>=n.x-.5&&e.y-s>=n.y-.5&&e.x+e.w+s<=n.x+n.w+.5&&e.y+e.h+s<=n.y+n.h+.5||r.clip(Qy(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=wl(e.blend)),e.filter&&"filter"in r?Jy(r,e,t,i):(e.turn&&Ml(r,e,e.turn),Vu(r,e,t,i))}catch{}r.restore()}function Ml(r,e,[t,i,n,s]){const[a,o]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,s,a-t*a-n*o,o-i*a-s*o)}function qt(r,{x:e,y:t,w:i,h:n},s){s.every(a=>a<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),s.map(a=>Math.max(0,a)))}function Qy(r){const e=new Path2D;if(r.path?e_(e,r):qt(e,r,r.r),!r.turn)return e;const[t,i,n,s]=r.turn,[a,o]=[r.x+r.w/2,r.y+r.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,n,s,a-t*a-n*o,o-i*a-s*o])),l}const Tt=(r,e)=>{let t=0,i=!1;for(const[,n,s,a]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=a==="%"?Number(s)/100*e:Number(s);t+=n.startsWith("-")?-o:o,i=!0}return i?t:e/2};function e_(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")pi(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,s)=>{const[a,o]=Ri(n),l=[e.x+Tt(a,e.w),e.y+Tt(o,e.h)];s?r.lineTo(...l):r.moveTo(...l)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,s="50% 50%"]=i.split(/\s*at\s*/),[a,o="50%"]=Ri(s),[l,h]=[e.x+Tt(a,e.w),e.y+Tt(o,e.h)],[u,c=u]=Ri(n),d=Math.min(l-e.x,e.x+e.w-l,h-e.y,e.y+e.h-h),p=(x,g)=>!x||/closest|farthest/.test(x)?d:Tt(x,g),m=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(l,h,p(u,m||e.w),p(c,m||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,s]=i.split(/\s*round\s*/),[a,o=a,l=a,h=o]=Ri(n),u={x:e.x+Tt(h,e.w),y:e.y+Tt(a,e.h),w:0,h:0};u.w=e.x+e.w-Tt(o,e.w)-u.x,u.h=e.y+e.h-Tt(l,e.h)-u.y;const c=s?Math.min(Tt(Ri(s)[0],Math.min(e.w,e.h)),u.w/2,u.h/2):0;qt(r,u,[c,c,c,c])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function Ri(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function t_(r,e,t){let[i,n]=[r.w,r.h];const s=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(s){const c=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*c,e.h*c]}}else{const[c,d="auto"]=Ri(t.size||"auto"),[p,m]=[c==="auto",d==="auto"];i=p?e?.w??r.w:Tt(c,r.w),n=m?e?.h??r.h:Tt(d,r.h),p&&!m&&s&&(i=n*s),m&&!p&&s&&(n=i/s)}const a=(c,d,p)=>{const m={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[c]??c;let x=0;for(const[,g,f,v]of m.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const b=v==="%"?Number(f)/100*(d-p):Number(f);x+=g.startsWith("-")?-b:b}return x},[o,l="center"]=Ri(t.position||"0% 0%"),[h,u=h]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+a(o,r.w,i),y:r.y+a(l,r.h,n),w:i,h:n,rx:h!=="no-repeat",ry:u!=="no-repeat"}}function bl(r,e,t,i,n,s){const a=t_(e,t,i);if(a.w<.5||a.h<.5)return;if(a.x<=e.x+.5&&a.y<=e.y+.5&&a.x+a.w>=e.x+e.w-.5&&a.y+a.h>=e.y+e.h-.5||!a.rx&&!a.ry)return s(r,a);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(a.w*n))),o.height=Math.max(1,Math.min(4096,Math.round(a.h*n)));const l=o.getContext("2d");Mn(l),l.scale(o.width/a.w,o.height/a.h),s(l,{x:0,y:0,w:a.w,h:a.h});const h=r.createPattern(o,a.rx&&a.ry?"repeat":a.rx?"repeat-x":"repeat-y");h.setTransform(new DOMMatrix([a.w/o.width,0,0,a.h/o.height,a.x,a.y])),r.fillStyle=h,r.fillRect(e.x,e.y,e.w,e.h)}function Gu(r,e,{x:t,y:i,w:n,h:s}){const[,a,o,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const h=pi(l),u=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let c="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(h[0])||!u.test(h[0]))&&(c=h.shift()),c=c.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,p;if(o==="linear"){let b=Math.PI;const y=/(-?[\d.]+)(deg|turn|rad)/.exec(c);if(y)b=Number(y[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[y[2]];else if(c.startsWith("to ")){const[T,I,A,N]=["right","left","top","bottom"].map(B=>c.includes(B)),U=T||I,L=A||N,k=U&&L?Math.atan2(s,n):0;U&&L?b=A?T?k:-k:T?Math.PI-k:Math.PI+k:b=T?Math.PI/2:I?-Math.PI/2:A?0:Math.PI}const[w,S]=[Math.sin(b),-Math.cos(b)];p=Math.abs(n*w)+Math.abs(s*S)||1;const[E,_]=[t+n/2,i+s/2];d=T=>r.createLinearGradient(E-w*p/2,_-S*p/2,E+w*p*(T-.5),_+S*p*(T-.5))}else{const[b,y="50% 50%"]=c.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),w=I=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[I]??I,[S,E="50%"]=Ri(y).map(w),[_,T]=[t+Tt(S,n),i+Tt(E,s)];if(o==="conic"){const I=/from (-?[\d.]+)(deg|turn|rad)/.exec(c),A=I?Number(I[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[I[2]]:0;p=360,d=()=>r.createConicGradient(A-Math.PI/2,_,T)}else{const[I,A,N,U]=[_-t,t+n-_,T-i,i+s-T].map(Math.abs),L=/circle/.test(b)||/^[\d.]+px$/.test(b.trim())&&!/ellipse/.test(b);let[k,B]=[0,0];const F=b.includes("closest")?Math.min:Math.max;if(/side/.test(b))[k,B]=L?[F(I,A,N,U),F(I,A,N,U)]:[F(I,A),F(N,U)];else if(/\d/.test(b)){const[X,Z=X]=Ri(b.replace(/circle|ellipse/,""));[k,B]=[Tt(X,n),Tt(Z,L?n:s)]}else{const[X,Z]=[F(I,A),F(N,U)];[k,B]=L?[Math.hypot(X,Z),Math.hypot(X,Z)]:[X*Math.SQRT2,Z*Math.SQRT2]}p=k||1;const Q=B/(k||1);d=X=>Object.assign(r.createRadialGradient(_,T,0,_,T,Math.max(.01,p*X)),{squash:{cy:T,by:Q}})}}const m=[];for(const b of h){const y=Ri(b),w=y.filter(E=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(E)).map(E=>{const _=/(-?[\d.]+)(turn|rad)/.exec(E);return _?Number(_[1])*(_[2]==="turn"?1:1/(Math.PI*2)):Tt(E.replace("deg","px"),p)/p}),S=y.find(E=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(E));if(S){w.length||m.push({color:S,at:null});for(const E of w)m.push({color:S,at:E})}}if(!m.length)return"transparent";m[0].at??=0,m[m.length-1].at??=1;let x=-1/0;for(const b of m)b.at!==null&&(x=b.at=Math.max(b.at,x));for(let b=1;b<m.length;b++){if(m[b].at!==null)continue;let y=b;for(;m[y].at===null;)y++;const[w,S]=[m[b-1].at,m[y].at];for(let E=b;E<y;E++)m[E].at=w+(S-w)*(E-b+1)/(y-b+1)}let g=m;if(a){const b=g[g.length-1].at-g[0].at;if(b>5e-4){const y=g;g=[];for(let w=Math.floor(-y[0].at/b)-1;w*b<=1+b&&g.length<3e3;w++)for(const S of y)g.push({color:S.color,at:S.at+w*b});g=g.filter((w,S)=>(g[S+1]?.at??1)>=0&&(g[S-1]?.at??0)<=1)}}const f=o==="conic"?1:Math.max(1,g[g.length-1].at),v=d(f);return g.forEach((b,y)=>{let{color:w}=b;if(ct(w)){const S=g[y-1]&&!ct(g[y-1].color)?g[y-1]:g.slice(y+1).find(E=>!ct(E.color));w=S?i_(S.color):"rgba(0,0,0,0)"}v.addColorStop(Math.min(1,Math.max(0,b.at/f)),w)}),v}const i_=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function Wu(r,e,t,i){const n=Gu(r,e,t),s=n.squash;if(r.fillStyle=n,!s||Math.abs(s.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:a,by:o}=s;o<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,o,0,a-o*a),r.fillRect(i.x,a+(i.y-a)/o,i.w,i.h/o),r.restore())}function n_(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(s=>s>0))return r;const t=s=>Math.round(s*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function Vu(r,e,t,i){const n=n_(e,t),{x:s,y:a,w:o,h:l}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),qt(r,n,n.r),r.clip(),bl(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(h,u)=>Wu(h,n.paint,u,u))):(r.fillStyle=n.paint,r.beginPath(),qt(r,n,n.r),r.fill());case"shadow":{const{spread:h,inset:u}=n,c=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(h)+40,d=Math.ceil(n.w+c*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const p=r.getTransform();r.shadowOffsetX=p.a*(n.dx+d)+p.c*n.dy,r.shadowOffsetY=p.b*(n.dx+d)+p.d*n.dy,r.fillStyle="#000";const m=new Path2D,x=_=>n.blur?_:Math.round(_*t)/t,[g,f]=[x(n.x),x(n.y)],[v,b]=[x(n.x+n.w)-g,x(n.y+n.h)-f];qt(m,{x:g,y:f,w:v,h:b},n.r);const y=new Path2D,w=u?-h:h,S={x:g-w-d,y:f-w,w:v+w*2,h:b+w*2};if(S.w<=0||S.h<=0)return;const E=n.r.map(_=>_>0?Math.max(0,_+w):0);return u?(r.clip(m),y.rect(S.x-c,S.y-c,S.w+c*2,S.h+c*2),qt(y,S,E),r.fill(y,"evenodd")):(m.rect(g-c,f-c,v+c*2,b+c*2),r.clip(m,"evenodd"),qt(y,S,E),r.fill(y))}case"ring":{const h=new Path2D;qt(h,n,n.r);const u=n.width;return o>u*2&&l>u*2&&qt(h,{x:s+u,y:a+u,w:o-u*2,h:l-u*2},n.r.map(c=>Math.max(0,c-u))),r.fillStyle=n.color,r.fill(h,"evenodd")}case"sides":{const[h,u,c,d]=n.sides.map(g=>g.width),[p,m]=[s+o,a+l],x=[[[s,a],[p,a],[p-u,a+h],[s+d,a+h]],[[p,a],[p,m],[p-u,m-c],[p-u,a+h]],[[p,m],[s,m],[s+d,m-c],[p-u,m-c]],[[s,m],[s,a],[s+d,a+h],[s+d,m-c]]];n.sides.forEach((g,f)=>{if(g.width){if(g.style==="dashed"||g.style==="dotted"){const v=g.width/2,b=[[s,a+v,p,a+v],[p-v,a,p-v,m],[s,m-v,p,m-v],[s+v,a,s+v,m]][f];return r.strokeStyle=g.color,r.lineWidth=g.width,r.lineCap=g.style==="dotted"&&g.width>1.5?"round":"butt",r.setLineDash(g.style==="dotted"?g.width>1.5?[.01,g.width*2]:[g.width,g.width]:[Math.max(3,g.width*2),Math.max(3,g.width*2)]),r.beginPath(),r.moveTo(b[0],b[1]),r.lineTo(b[2],b[3]),r.stroke()}if(r.fillStyle=g.color,r.beginPath(),n.round){const[v,b,y,w]=n.round.by,S=Math.min(o,l)/2,E=(Q,X)=>Q||X?[S*Q/Math.max(Q,X),S*X/Math.max(Q,X)]:[S,S],[_,T,I,A]=[E(w,v),E(b,v),E(b,y),E(w,y)],N=[[s,a,s+_[0],a+_[1]],[p,a,p-T[0],a+T[1]],[p,m,p-I[0],m-I[1]],[s,m,s+A[0],m-A[1]]],[U,L]=[N[f],N[(f+1)%4]],k=new Path2D;qt(k,n,n.round.r);const B=n.round.r.map((Q,X)=>({x:Math.max(0,Q-[w,b,b,w][X]),y:Math.max(0,Q-[v,v,y,y][X])}));o>w+b&&l>v+y&&k.roundRect(s+w,a+v,o-w-b,l-v-y,B);const F=new Path2D;return F.moveTo(U[0],U[1]),F.lineTo(L[0],L[1]),F.lineTo(L[2],L[3]),F.lineTo(U[2],U[3]),F.closePath(),r.save(),r.clip(F),r.fill(k,"evenodd"),r.restore()}x[f].forEach(([v,b],y)=>y?r.lineTo(v,b):r.moveTo(v,b)),r.fill()}});return}case"image":{const h=n.live?Qd(n.live):i.get(n.src);if(!h||n.live&&!ir(n.live))return;r.beginPath(),qt(r,n,n.r),r.clip();const u=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:Xu(h,n);return bl(r,n,u,n.fit,t,(c,d)=>c.drawImage(n.live?h:Dr(h),d.x,d.y,d.w,d.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?Gu(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,s,n.baseline)),n.places)[...n.text].forEach((h,u)=>r.fillText(h,s+n.places[u],n.baseline));else if("letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,s,n.baseline);else{let h=s;for(const u of n.text)r.fillText(u,h,n.baseline),h+=r.measureText(u).width+parseFloat(n.spacing)}for(const h of n.lines)r.fillStyle=h.color,r.fillRect(s,h.y,h.w??o,h.h)}}}const Xu=(r,e)=>{const{naturalWidth:t,naturalHeight:i}=r;if(!t)return{w:e.w,h:e.h};const n=qu.has(r)?Math.min(e.w/t,e.h/i):1;return{w:t*n,h:i*n}},qu=new WeakSet;async function r_(r,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(r))return!1;const[t,...i]=r.startsWith("data:")?r.split(","):[];let n=null;try{n=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(r).then(a=>a.ok?a.text():null)}catch{n=t?i.join(","):null}const s=n&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(n)?.[0];return!!s&&/\sviewBox\s*=/.test(s)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(s)}const $u=r=>Sl.get(r)===!1||s_(r);function s_(r){const{currentSrc:e,crossOrigin:t}=r;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const Sl=new WeakMap;function ir(r){let e=Sl.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1);const[,,,n]=i.getImageData(0,0,1,1).data;if("readyState"in r&&!n)return!1;e=!0}catch{e=!1}Sl.set(r,e)}return e}function ju(r,{items:e,w:t,h:i},n,s){r.width=Math.ceil(t*n),r.height=Math.ceil(i*n);const a=r.getContext("2d");Mn(a);for(const{cut:o,x:l,y:h,pad:u}of e){const{op:c}=o;a.setTransform(r.width/t,0,0,r.height/i,0,0),a.beginPath(),a.save(),a.rect(l,h,c.w+u*2,c.h+u*2),a.clip(),a.translate(l+u-c.x,h+u-c.y),tr(a,{...c,filter:c.filter.replace(Hu,"").trim(),clips:c.clips.filter(d=>!!d.path)},n,s),a.restore()}}const a_=9,Hi=new Map,El=new WeakMap;let Tl=()=>{};const o_=r=>{Tl=r},l_=r=>El.get(r)??r;function h_(r){const e=Hi.get(r);if(e&&!e.refused&&e.own.src===r.currentSrc)return e.ready?e.own:r;if(e?.refused||r.readyState<2||!/^https?:/.test(r.currentSrc)||ir(r)||!$u(r))return r;if(e?.own.remove(),!e&&Hi.size>=a_){const n=[...Hi].find(([s])=>!s.isConnected);if(!n)return r;Yu(n[0])}const t=document.createElement("video"),i={own:t,ready:!1,refused:!1,asked:performance.now()};return Object.assign(t,{crossOrigin:"anonymous",muted:!0,playsInline:!0,loop:r.loop,preload:"auto"}),t.addEventListener("loadeddata",()=>{t.currentTime=r.currentTime,r.paused||t.play().catch(()=>{})}),t.addEventListener("seeked",()=>{i.ready||(i.ready=!0,Tl())}),t.addEventListener("error",()=>i.refused=!0),t.src=r.currentSrc,Hi.set(r,i),El.set(t,r),r}function c_(r){const e=El.get(r);if(!e)return;const t=Hi.get(e);t&&(t.asked=performance.now()),e.paused!==r.paused&&(e.paused?r.pause():r.play().catch(()=>{}));const i=Math.abs(r.currentTime-e.currentTime);i>.4&&i<(e.duration||0)-.4&&!r.seeking&&(r.currentTime=e.currentTime);for(const[,n]of Hi)n.ready&&!n.own.paused&&performance.now()-n.asked>3e3&&n.own.pause()}function Yu(r){const e=Hi.get(r)?.own;Hi.delete(r),e&&(e.pause(),e.removeAttribute("src"),e.load())}function u_(){Tl=()=>{};for(const r of[...Hi.keys()])Yu(r)}const Or=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),ti=(r,e,t)=>{const i=Or((r-e)/(t-e));return i*i*(3-2*i)},d_=([r,e,t])=>r+e+t>1.5,Ku=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},p_=(r,e,t)=>{const{a:i,b:n}=Ku(r,e),s=(a,o,l,h)=>(1-t)**3*a+3*(1-t)**2*t*o+3*(1-t)*t*t*l+t**3*h;return{x:s(r.x,i.x,n.x,e.x),y:s(r.y,i.y,n.y,e.y)}};class f_{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];hush=0;leave(){this.hush=performance.now()+700,this.picked=-1}ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:s}=e,a=Math.min(2,window.devicePixelRatio||1),[o,l]=[Math.round(n.width*a),Math.round(n.height*a)];(t.width!==o||t.height!==l)&&(t.width=o,t.height=l),i.setTransform(a,0,0,a,0,0),i.clearRect(0,0,n.width,n.height);const h=ti(s,.55,1);h<=0||(this.measures(e,h),this.passed=[],this.wires(e,h),this.areas=[],n.width>=1024&&this.notes(e,h),this.parts.progress&&this.progress(e,h),this.parts.rulers&&this.rulers(e,h))}fade(e,t){return ti(e,-10,t*.08)*(1-ti(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:s},a){const{g:o}=this,l=e.width/2+e.gutter,h=t.project(l+25,s.y-i);this.head=h.y;const u=!this.areas.some(m=>m.note.side>0&&h.y>m.y-14&&h.y<m.y+m.h+14),c=h.x<n.width-44;this.readout+=((u&&c?1:0)-this.readout)*.16,this.inset+=((c?0:1)-this.inset)*.16,o.font=`500 ${Or(12.5*h.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const d=.95*a*ti(h.y,-10,24)*(1-ti(h.y,n.height*.95,n.height)),p=`${Math.round(s.done*100)}%`;for(const[m,x,g]of[[this.readout,"left",h.x],[this.inset,"right",t.project(l-22,s.y-i).x]]){if(m<.01)continue;o.textAlign=x;const f=x==="right"&&d_(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${f},${d*m})`,o.fillText(p,g,h.y)}}rulers({scan:e,path:t,scroll:i,view:n},s){const{g:a}=this,o=e.width/2+e.gutter;a.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let h=l;h<=Math.min(e.height,i+t.bottom);h+=500)for(const u of[-1,1]){const c=t.project(u*(o+25),h-i);if(this.areas.some(x=>x.note.side===u&&c.y>x.y-12&&c.y<x.y+x.h+12)||u>0&&Math.abs(c.y-this.head)<20)continue;a.font=`${Or(11.5*c.scale,8,15)}px ${this.mono}`;const d=a.measureText(String(h)).width+4;if(u<0?c.x<d:c.x>n.width-d)continue;const p=this.dots,m=u<0?this.free(`${h}`,c.x-d,c.y-7,d,14)*(p.length&&c.x-d<p[0].x+12&&c.y>p[0].y-16&&c.y<p[p.length-1].y+16?0:1):1;a.textAlign=u<0?"right":"left",a.fillStyle=`rgba(255,255,255,${.5*m*s*this.fade(c.y,n.height)})`,a.fillText(String(h),c.x,c.y)}}measures({labels:e,path:t,scroll:i,view:n,things:s},a){const{g:o}=this;o.textBaseline="middle";for(const l of e){const h=s.shown[l.thing]??1,u=l.y-i;if(u<t.top-100||u>t.bottom+100)continue;const c=t.project(l.x,u,l.h),d=this.fade(c.y,n.height)*(1-ti(u,t.bottom*.45,t.bottom*.8));d<=.01||c.x<56||c.x>n.width-56||(o.font=`${Or(12*c.scale,8.5,14)}px ${this.mono}`,o.textAlign=l.align<0?"right":l.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*a*d*h*h})`,o.fillText(l.text,c.x,c.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:s,track:a,things:o,acting:l},h){const{g:u,dots:c}=this,d=e.sections[0]?.y??0,p=d+(i-n+t.current-d)*ti(a.done,0,.07),m=p+Math.max(0,e.height-p)*ti(a.done,.8,1);let x=0;if(e.sections.forEach((S,E)=>{S.y<=m&&(x=E)}),e.sections[this.picked]&&(x=this.picked),x!==this.active&&(this.active=x,this.onActive(x)),o.wire=[],!c.length)return;l&&this.hush&&(this.hush=Math.max(this.hush,performance.now()+60));const g=this.hush>performance.now();g||(this.hush=0),e.sections.forEach((S,E)=>{this.strength[E]=(this.strength[E]??0)+((E===x&&!g?1:0)-(this.strength[E]??0))*(g?.3:.12)});const f=-(e.width/2+e.gutter),v=performance.now(),b=1-Math.exp(-Math.min(50,v-this.last)/110);this.last=v;const y=e.sections.map(S=>({targets:this.settled(S,v,b)})).flatMap(({targets:S},E)=>S.map(_=>({target:_,i:E}))).flatMap(({target:S,i:E})=>{const _=c[E],T=this.strength[E];if(!_||T<.01)return[];const I=S.y-i;if(I<t.top||I>t.bottom)return[];const A=t.project(S.x,I,S.h),N=S.x-f>170?t.project(f,I,S.h):A,U=T*h*ti(A.y,-10,50)*(1-ti(A.y,s.height*.8,s.height*.95))*ti(N.x-_.x,16,60);return U<=.01?[]:[{dot:_,rim:N,p:A,alpha:U,lit:T,pale:S.pale}]});for(const{dot:S,rim:E,alpha:_,lit:T}of y){if(_<.05)continue;const I=Array.from({length:33},(A,N)=>p_(S,E,N/32));this.passed.push(...I),T>.4&&o.wire.push(...I)}const w=[{ink:"255,255,255"}];if(y.some(S=>S.pale)){const S=new Path2D,[E,_]=[t.top,t.bottom];for(let I=0;I<=40;I++){const A=t.project(f,E+(_-E)*I/40);S.lineTo(A.x,A.y)}S.lineTo(s.width,s.height*2),S.lineTo(s.width,-s.height);const T=new Path2D(S);T.rect(-s.width,-s.height*4,s.width*4,s.height*12),w[0].area=T,w.push({ink:"20,20,24",area:S,pale:!0},{ink:"255,255,255",area:S,pale:!1})}for(const{ink:S,area:E,pale:_}of w){u.save(),E&&u.clip(E,"evenodd"),u.lineWidth=1;for(const{dot:T,rim:I,p:A,alpha:N,lit:U,pale:L}of y){if(_!==void 0&&_!==L)continue;const{a:k,b:B}=Ku(T,I);u.strokeStyle=`rgba(${S},${.55*N})`;const F=Math.hypot(A.x-T.x,A.y-T.y)*1.3;u.setLineDash(U>.985?[]:[F*U,F*2]),u.beginPath(),u.moveTo(T.x,T.y),u.bezierCurveTo(k.x,k.y,B.x,B.y,I.x,I.y),u.lineTo(A.x,A.y),u.stroke(),u.setLineDash([]),u.fillStyle=`rgba(${S},${N})`,u.beginPath(),u.arc(A.x,A.y,2.2*U,0,6.2832),u.fill()}u.restore()}}settled({name:e,targets:t},i,n){const s=this.ends.get(e);if(!t.length&&s&&i-s.since<900)return s.at;const a=s?.at.length===t.length,o=t.map((l,h)=>{const u=a?s.at[h]:void 0;if(!u||Math.abs(u.y-l.y)>700)return{...l};const c=(d,p)=>Math.abs(p-d)<.3?p:d+(p-d)*n;return{x:c(u.x,l.x),y:c(u.y,l.y),h:c(u.h,l.h),pale:l.pale}});return this.ends.set(e,{at:o,since:i}),o}free(e,t,i,n,s){const a=this.passed.some(h=>h.x>t-8&&h.x<t+n+8&&h.y>i-6&&h.y<i+s+6),o=this.room.get(e)??(a?0:1),l=o+((a?0:1)-o)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:n,hit:s},a){const{g:o}=this,l=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const h of e.notes){const u=h.y-i;if(u<t.top||u>t.bottom)continue;const c=t.project(h.x,u,h.h),{side:d}=h,p=Or(17*c.scale,11,21),m=20*c.scale,x=c.y-m,g=t.project(d*l,u).x+d*22*c.scale;o.font=`500 ${p}px ${this.sans}`;const f=o.measureText(h.text).width,v=d<0?g-f-200:n.width-24-g-f,b=a*this.fade(c.y,n.height)*ti(v,-6,14)*(d<0?this.free(`${h.text} ${h.y}`,g-f,x-p*1.7,f,p*1.7+4):1);if(b<=.01)continue;const y=s.link===h.link?1:0,w=o.createLinearGradient(g,0,g+d*(f+40),0);w.addColorStop(0,`rgba(3,3,4,${.92*b})`),w.addColorStop(.75,`rgba(3,3,4,${.92*b})`),w.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=w,o.fillRect(d<0?g-f-40:g,x-p*1.7,f+40,p*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*y)*b})`,o.lineWidth=1,o.beginPath(),o.moveTo(c.x,c.y),o.lineTo(c.x+d*m,x),o.lineTo(g+d*(f+6),x),o.stroke(),o.fillStyle=`rgba(255,255,255,${b})`,o.beginPath(),o.arc(c.x,c.y,2,0,6.2832),o.fill(),o.textAlign=d<0?"right":"left",o.fillText(h.text,g,x-p*.45),this.areas.push({note:h,x:d<0?g-f:g,y:x-p*1.7,w:f,h:p*2.1})}}}class Rl{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement,this.look(t.scroller)}doc;root;inner;win;page;look(e){const{doc:t}=this,i=(e?t.querySelector(e):null)??this.find();this.inner=!!i&&i!==t.documentElement&&i!==t.body,this.root=this.inner?i:t.body}renew(e){const{root:t}=this;return!this.inner&&t!==this.doc.body?(this.look(e),!0):(this.inner?t.isConnected&&t.scrollHeight>t.clientHeight+4:this.page.scrollHeight>this.page.clientHeight+40)?!1:(this.look(e),this.root!==t)}find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const s of t.body.querySelectorAll("*"))s.scrollHeight<s.clientHeight+40||s.clientHeight<i.innerHeight*.6||s.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(s).overflowY)&&(!n||s.scrollHeight>n.scrollHeight)&&(n=s);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function Zu(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),nr(e)])}}const nr=r=>new Promise(e=>setTimeout(e,r));function m_(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const s of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const a=s.scrollHeight-s.clientHeight;a<=n||s.clientWidth<t*.4||s.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(s).overflowY)&&(n=a)}return n}class g_{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,s=await Promise.all(e.map(async a=>{const{at:o,name:l,open:h,settings:u={}}=typeof a=="string"?{at:a}:a,c=document.createElement("iframe");c.setAttribute("scrolling","no"),c.setAttribute("aria-hidden","true"),c.tabIndex=-1,c.dataset.curved3dPage="",c.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const d=new Promise(x=>c.addEventListener("load",x,{once:!0}));c.src=o,this.host.append(c),await Promise.race([d,nr(9e3)]);const p=c.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(o),c.remove(),null;if(await Promise.race([p.fonts.ready,nr(1500)]),await Promise.all([nr(350),Zu(p,2500)]),h){const x=p.querySelector(h);x?x.click():this.missing.push(`${o} ${h}`),await nr(1400)}let m=0;for(let x=0;x<3;x++){const g=m_(p,u.content);if(g<8||m>6e3)break;m+=g,c.style.height=`${window.innerHeight+m}px`,await nr(500)}return{frame:c,more:m,name:l??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:n,...u}}}));this.joined=s.filter(a=>a!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,s=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:a,name:o,settings:l},h)=>{const u=a.contentDocument;s.push({doc:u,scroller:new Rl(u,l),settings:l,first:!1,last:h===n.length-1,name:o})}),My(s,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const Ju=["top","right","bottom","left","width","height","margin-top","margin-right","margin-bottom","margin-left","padding-top","padding-right","padding-bottom","padding-left","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","overflow-x","overflow-y","color","background-color"],Qu="[role=dialog],[role=alertdialog],[aria-modal=true]",v_=[[.5,.5],[.12,.5],[.88,.5],[.5,.12],[.5,.88]];class x_{constructor(e){this.host=e}host;up=new Map;before=new Map;timers=[];beat=0;get open(){return this.up.size>0}own=e=>e.attributeName==="style"&&this.up.has(e.target);expect(){"showPopover"in this.host&&(this.open||(this.before=this.over(),this.from=location.pathname),this.timers.forEach(clearTimeout),this.timers=[20,90,200,400,800,1500].map(e=>window.setTimeout(this.look,e)))}over(){const e=new Set,t=[];for(const[n,s]of v_){let a=-1;for(const o of document.elementsFromPoint(innerWidth*n,innerHeight*s).reverse()){if(o===this.host||o===document.body||o===document.documentElement)continue;let l=null,h=!1;for(let c=o;c&&c!==document.body;c=c.parentElement){if(!(c instanceof HTMLElement)||getComputedStyle(c).position!=="fixed")continue;l=c;const{width:d,height:p}=c.getBoundingClientRect();h||=d>innerWidth*.7&&p>innerHeight*.7}if(!l||l.hasAttribute("data-curved-3d-ignore"))continue;(h||l.matches(Qu)||l.querySelector(Qu))&&e.add(l);const u=t.indexOf(l);u>=0?a=Math.max(a,u):t.splice(++a,0,l)}}const i=t.filter(n=>{const{opacity:s,visibility:a}=getComputedStyle(n);return a==="visible"&&parseFloat(s)>.004});return new Map(i.map(n=>[n,e.has(n)]))}from="";page(e){if(location.pathname===this.from)return!1;const{width:t,height:i}=e.getBoundingClientRect();if(t<innerWidth*.98||i<innerHeight*.98)return!1;const n=s=>s.innerText?.trim().length??0;return n(document.body)-n(e)<40}look=()=>{const e=this.over();for(const i of[...this.up.keys()])(!i.isConnected||!e.has(i)||this.before.has(i)&&!e.get(i))&&this.lower(i);for(const i of[...this.up.keys()])this.page(i)&&this.lower(i);const t=[...e].filter(([i,n])=>!this.page(i)&&(!this.before.has(i)||n&&!this.before.get(i)));if(this.open||t.some(([,i])=>i))for(const[i]of t)this.up.has(i)||this.lift(i);this.open&&!this.beat&&(this.beat=window.setInterval(this.look,120)),this.open||this.rest()};rest(){clearInterval(this.beat),this.beat=0}lift(e){if(e.hasAttribute("popover")||e.matches(":modal"))return;const t=getComputedStyle(e),i=Ju.map(s=>t.getPropertyValue(s));e.setAttribute("popover","manual");try{e.showPopover()}catch{e.removeAttribute("popover");return}const n=[];for(const[s,a]of Ju.entries())t.getPropertyValue(a)===i[s]||e.style.getPropertyValue(a)||(e.style.setProperty(a,s<6?"auto":i[s],"important"),n.push(a));this.up.set(e,n)}lower(e){for(const t of this.up.get(e)??[])e.style.removeProperty(t);e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),this.up.delete(e)}dispose(){this.timers.forEach(clearTimeout),this.rest();for(const e of[...this.up.keys()])this.lower(e)}}const Al="data-curved-hover",y_=450;class __{constructor(e){this.changed=e}changed;sheet=null;known=new WeakMap;menu=null;going=0;over(e){if(this.menu){if(e&&this.menu.item.contains(e)){clearTimeout(this.going),this.going=0;return}this.going||(this.going=window.setTimeout(()=>this.leave(),y_))}if(!e||e.ownerDocument!==document)return;const t=this.menuOf(e);t&&this.enter(t,e)}menuOf(e){const t=this.known.get(e);if(t!==void 0)return t?.item.isConnected?t:null;let i=null;const n=[e];for(let s=e.parentElement,a=0;s&&a<4&&!i&&!/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(s.tagName)&&(n.push(s),!(s.getBoundingClientRect().height>120));s=s.parentElement,a++)for(const o of s.children){if(!(o instanceof HTMLElement)||o.contains(e)||!o.querySelector("a,button"))continue;const{position:l,display:h,visibility:u,opacity:c}=getComputedStyle(o);(h==="none"||u==="hidden"||parseFloat(c)<.05)&&(l==="absolute"||l==="fixed")&&(i={item:s,drop:o,chain:[...n]})}return this.known.set(e,i),i}enter(e,t){this.menu&&this.leave(),this.rules();const i=()=>{const{display:s,visibility:a,opacity:o}=getComputedStyle(e.drop);return`${s} ${a} ${o} ${e.drop.getAnimations().length}`},n=i();for(const s of e.chain)s.setAttribute(Al,"");if(ed(e,t,!0),this.menu=e,i()!==n)return this.changed();window.setTimeout(()=>{if(this.menu===e){if(i()!==n)return this.changed();this.known.set(t,null),this.leave(!1)}},90)}leave(e=!0){clearTimeout(this.going),this.going=0;const{menu:t}=this;if(t){this.menu=null;for(const i of t.chain)i.removeAttribute(Al);ed(t,t.chain[0],!1),e&&this.changed()}}rules(){if(this.sheet)return;const e=i=>{const{cssText:n}=i;if(!w_.test(n))return"";const s=i.cssRules;return s?.length&&!("selectorText"in i)?`${n.slice(0,n.indexOf("{")+1)}${[...s].map(e).join(`
`)}}`:n.replace(M_,`[${Al}]`)};this.sheet=new CSSStyleSheet;let t="";for(const i of[...document.styleSheets,...document.adoptedStyleSheets])try{const n=[...i.cssRules].map(e).join(`
`);t+=i.media.length?`@media ${i.media.mediaText}{${n}}`:n}catch{}this.sheet.replaceSync(t),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}dispose(){this.leave(!1),this.sheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.sheet))}}const w_=/(?<!\\):hover\b/,M_=/(?<!\\):hover\b/g;function ed({item:r},e,t){const i=e.getBoundingClientRect(),n={bubbles:!0,cancelable:!0,composed:!0,view:window,clientX:i.x+i.width/2,clientY:i.y+i.height/2,relatedTarget:t?null:document.body},s={...n,pointerId:1,pointerType:"mouse",isPrimary:!0};if(t){e.dispatchEvent(new PointerEvent("pointerover",s)),r.dispatchEvent(new PointerEvent("pointerenter",{...s,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseover",n)),r.dispatchEvent(new MouseEvent("mouseenter",{...n,bubbles:!1}));return}e.dispatchEvent(new PointerEvent("pointerout",s)),r.dispatchEvent(new PointerEvent("pointerleave",{...s,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseout",n)),r.dispatchEvent(new MouseEvent("mouseleave",{...n,bubbles:!1}))}const b_=9,S_=40,td=(r,e,t=0)=>r.x<e.x+e.w+t&&r.x+r.w+t>e.x&&r.y<e.y+e.h+t&&r.y+r.h+t>e.y,Cl=(r,e)=>{const[t,i]=[Math.max(r.x,e.x),Math.max(r.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(r.x+r.w,e.x+e.w)-t),h:Math.max(0,Math.min(r.y+r.h,e.y+e.h)-i)}},E_=(r,e)=>{const[t,i]=[Math.min(r.x,e.x),Math.min(r.y,e.y)];return{x:t,y:i,w:Math.max(r.x+r.w,e.x+e.w)-t,h:Math.max(r.y+r.h,e.y+e.h)-i}};function id({x:r,y:e,w:t,h:i},n){const s=Math.min(t,i)/2,[a,o,l,h]=n.map(c=>Math.min(c,s)),u=c=>+c.toFixed(1);return`M${u(r+a)} ${u(e)}H${u(r+t-o)}A${u(o)} ${u(o)} 0 0 1 ${u(r+t)} ${u(e+o)}V${u(e+i-l)}A${u(l)} ${u(l)} 0 0 1 ${u(r+t-l)} ${u(e+i)}H${u(r+h)}A${u(h)} ${u(h)} 0 0 1 ${u(r)} ${u(e+i-h)}V${u(e+a)}A${u(a)} ${u(a)} 0 0 1 ${u(r+a)} ${u(e)}Z`}function T_(r,e){if(r.kind!=="image"||r.w<24||r.h<24||r.alpha<.5||r.turn||r.blend||r.group||r.masks)return!1;const{live:t}=r;if(!t)return/^https?:/.test(r.src)&&e.has(r.src)&&!e.get(r.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!ir(i)&&$u(i)}function R_({ops:r,solids:e,cuts:t},i){const n=[];return r.forEach((s,a)=>{if(n.length>=S_||!T_(s,i))return;const o=s.clips.reduce((v,b)=>b.turn?v:Cl(v,b),s);if(o.w<24||o.h<24)return;const l=e.filter(v=>o.x>=v.x-2&&o.y>=v.y-2&&o.x+o.w<=v.x+v.w+2&&o.y+o.h<=v.y+v.h+2),h=Math.max(0,...l.map(v=>v.top)),u=[s.r,...s.clips.filter(v=>Math.abs(v.x-o.x)+Math.abs(v.y-o.y)+Math.abs(v.w-o.w)+Math.abs(v.h-o.h)<8).map(v=>v.r),...l.filter(v=>Math.abs(v.w-o.w)+Math.abs(v.h-o.h)<12).map(v=>typeof v.r=="number"?[v.r,v.r,v.r,v.r]:v.r)],c=[0,1,2,3].map(v=>Math.max(...u.map(b=>b[v]))),d=v=>td(v,o)&&v.w*v.h<o.w*o.h*.5,p=v=>v.kind==="fill"&&v.w>o.w*.9&&(v.paint.includes("gradient(")||!v.paint.startsWith("rgb(")),m=[...r.slice(a+1).filter(v=>v.kind!=="shadow"&&v.alpha>.1&&!v.mover&&d(v)&&!p(v)).map(v=>v.clips.reduce((b,y)=>y.turn?b:Cl(b,y),v)).filter(v=>v.w>1&&v.h>1),...e.filter(v=>v.top>h+.1&&d(v)),...t.filter(v=>d(v.op)).map(v=>v.op)],x=[];for(const v of m){let b=Cl({x:v.x-5,y:v.y-3,w:v.w+10,h:v.h+6},o);for(let y=0;y<x.length;y++)td(x[y],b,2)&&(b=E_(b,x[y]),x.splice(y,1),y=-1);b.w>0&&b.h>0&&x.push(b)}if(x.reduce((v,b)=>v+b.w*b.h,0)>o.w*o.h*.6)return;const g=v=>({...v,x:v.x-s.x,y:v.y-s.y}),f=[id(g(o),c),...x.map(v=>{const b=e.some(y=>Math.abs(y.w-y.h)<4&&(typeof y.r=="number"?y.r:y.r[0])>y.w*.4&&Math.abs(y.x+y.w/2-v.x-v.w/2)<4&&Math.abs(y.y+y.h/2-v.y-v.h/2)<6&&v.w<y.w+14)?v.w/2:6;return id(g(v),[b,b,b,b])})].join("");n.push({op:s,box:o,h,outline:f,key:`${s.live?s.live.currentSrc:s.src} ${Math.round(s.x)} ${Math.round(s.w)} ${Math.round(s.h)}`})}),n}class A_{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=yp}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,n=document.createElement(i?"video":"img"),s=document.createElement("div"),a={frame:s,own:n,twin:e,seen:0,ready:!1},{size:o,position:l}=t.fit;if(n.style.objectFit=/cover|contain/.exec(o)?.[0]??(o.startsWith("100%")?"fill":"none"),n.style.objectPosition=l,i){const h=n;Object.assign(h,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),h.addEventListener("loadeddata",()=>a.ready=!0)}else n.addEventListener("load",()=>a.ready=!0),n.src=t.src;return s.append(n),this.room.append(s),a}draw({scan:e,path:t,scroll:i,open:n}){const s=performance.now(),a=Math.min(50,s-this.last);if(this.last=s,e!==this.of||s-this.looked>700){this.of=e,this.looked=s,this.twins=n>.98?R_(e,this.pictures):this.twins;const l=new Set(this.twins.map(h=>h.key));for(const[h,u]of this.prints)l.has(h)||this.drop(h,u)}let o=0;for(const l of this.twins){const{op:h,box:u,h:c,key:d}=l,p=u.y+u.h>i+t.top&&u.y<i+t.bottom;let m=this.prints.get(d);const x=!!h.live;if(x&&p&&o++,!p||x&&o>b_){m&&(m.frame.style.visibility="hidden",m.seen=0,x&&m.own.pause());continue}m||this.prints.set(d,m=this.make(l));const{style:g}=m.frame;(m.twin.outline!==l.outline||!g.clipPath)&&(g.width=`${h.w}px`,g.height=`${h.h}px`,g.clipPath=`path(evenodd, "${l.outline}")`),m.twin=l;const f=m.own;x&&!this.still&&f.paused&&f.play().catch(()=>{}),m.seen=m.ready&&n>.98?Math.min(1,m.seen+a/260):n<1?Math.max(0,m.seen-a/120):m.seen,g.opacity=(m.seen*h.alpha).toFixed(3),g.visibility=m.seen>0?"visible":"hidden";const[v,b]=[Math.max(h.y,i+t.top-60),Math.min(h.y+h.h,i+t.bottom+60)],y=(w,S)=>t.project(w-e.width/2,S-i,c);g.transform=fh(h.w,v-h.y,b-v,[y(h.x,v),y(h.x+h.w,v),y(h.x+h.w,b),y(h.x,b)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const Ll=32,C_=r=>-10-r,nd=8,L_=.15,P_=34,I_=.17,N_=220;function U_(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let s=0;s*3<t.length;s++){const a=-10-i[s*3+2];if(a<0)continue;const o=e[a]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,h,u]=[t[s*3],t[s*3+1],t[s*3+2]],[c,d,p,m]=[n[s*4],n[s*4+1],n[s*4+2],n[s*4+3]],x=m>5e5,g=m!==0&&!x,f=g?Math.hypot(l-c,h-d):0,[v,b]=g?[c,d]:[l,h];o.x0=Math.min(o.x0,v-f),o.x1=Math.max(o.x1,v+f),o.y0=Math.min(o.y0,b-f),o.y1=Math.max(o.y1,b+f),o.h=Math.max(o.h,u+(x?Math.max(0,p):0))}return e}const D_=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),ta=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},O_=240,ia=10;class k_{shown=new Float32Array(Ll).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Ll),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const s=(e.y1-e.y0)/2,a={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const h of[e.x0,e.x1])for(const u of[t-s,t+s])for(const c of[0,e.h]){const d=i.project(h,u,c);a.x0=Math.min(a.x0,d.x),a.x1=Math.max(a.x1,d.x),a.y0=Math.min(a.y0,d.y),a.y1=Math.max(a.y1,d.y)}const o=Math.min(a.x0,n.width-a.x1);let l=ta(0,n.height*I_,a.y1);for(const h of this.taken){const u=h.y1-h.y0>100?n.height*L_:P_;l=Math.min(l,ta(nd,nd+u,D_(a,h)))}return l*=n.width>=1024?ta(-30,4,o):ta(-2,10,o),{box:a,free:l}}plan(e,t,i){const{yaw:n,pitch:s}=e;e.yaw=e.pitch=0,e.bend(1);const a=e.top-300;this.stays=this.bounds.map(o=>{const l=[];for(let u=a;u<=e.bottom+300;u+=ia){const c=this.at(o,u,e,t);l.push(c.box.y1>0&&c.box.y0<t.height?c.free:0)}let h=[0,0];for(let u=0;u<l.length;u++){let c=u;for(;l[c]>.3;)c++;c-u>h[1]-h[0]&&(h=[u,c]),u=c}if((h[1]-h[0])*ia<O_)return[0,0];for(;h[0]>0&&l[h[0]]>0&&l[h[0]-1]<=l[h[0]];)h[0]--;for(;h[1]<l.length-1&&l[h[1]]>0&&l[h[1]+1]<=l[h[1]];)h[1]++;return[a+h[0]*ia,a+h[1]*ia]}),Object.assign(e,{yaw:n,pitch:s}),e.bend(i)}update(e,t,i,n,s){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const a=this.fresh?1:1-Math.exp(-s/N_);this.fresh=!1,this.bounds.forEach((o,l)=>{const h=(o.y0+o.y1)/2-t,[u,c]=this.stays[l];if(h<=u||h>=c){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:p}=this.at(o,h,e,i);this.boxes[l]=d;const m=this.wire.some(x=>x.x>d.x0-10&&x.x<d.x1+10&&x.y>d.y0-10&&x.y<d.y1+10);this.shown[l]=Math.min(p,this.shown[l]+((m?0:p)-this.shown[l])*a)})}}function Pl(r,e){return r.setAttribute("act",new ft(new Float32Array(r.attributes.position.count).fill(-1),1)),r.userData.runs=e,r}function F_(r,e){const t=r.attributes.act;t.array.fill(-1);for(const{of:i,from:n,to:s}of r.userData.runs)t.array.fill(e(i),n,s);t.needsUpdate=!0}class rd{position=[];uv=[];shade=[];seed=[];runs=[];vertex(e,t,i,n,s,a,o,l){this.position.push(e,t,i),this.uv.push(n,s),this.shade.push(a,o),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new Dt;return e.setAttribute("position",new ft(new Float32Array(this.position),3)),e.setAttribute("uv",new ft(new Float32Array(this.uv),2)),e.setAttribute("shade",new ft(new Float32Array(this.shade),2)),e.setAttribute("seed",new ft(new Float32Array(this.seed),3)),Pl(e,this.runs)}}class sd{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;runs=[];thing(e,t){this.seed=[e,t,C_(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let s=0;s<n;s++)for(const a of[s/n,(s+1)/n])this.position.push(e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Dt;return e.setAttribute("position",new ft(new Float32Array(this.position),3)),e.setAttribute("alpha",new ft(new Float32Array(this.alpha),1)),e.setAttribute("seed",new ft(new Float32Array(this.seeds),3)),e.setAttribute("spin",new ft(new Float32Array(this.spins),4)),Pl(e,this.runs)}}const B_=(r,e)=>.44+.2*e-.18*r;function z_(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let a=0;a<=i&&i;a++){const o=a/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const n=r.h-2*e,s=Math.max(1,Math.ceil(n/20));if(n>.01)for(let a=1;a<=s;a++)t.push({y:e+n*a/s,inset:0});for(let a=1;a<=i;a++){const o=a/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function ad(r,e,t,i,n){const s=[t.cy,t.delay,n],a=[s[0],s[1],-1],o=z_(t,t.r),[l,h]=[r.position.length/3,e.position.length/3],u=t.x-i,c=u+t.w,{top:d,base:p}=t,m=t.x+t.w/2,x=t.y+t.h/2,g=[...o.map(({y:b,inset:y})=>[c-y,t.y+b]),...o.toReversed().map(({y:b,inset:y})=>[u+y,t.y+b])];for(let b=0;b+1<o.length;b++){const y=o[b],w=o[b+1],S=[[u+y.inset,t.y+y.y],[u+w.inset,t.y+w.y],[c-w.inset,t.y+w.y],[c-y.inset,t.y+y.y]];for(const E of[0,1,2,0,2,3])r.vertex(S[E][0],S[E][1],d,S[E][0],S[E][1],1,1,s)}for(let b=0;b<g.length;b++){const[y,w]=g[b],[S,E]=g[(b+1)%g.length],_=Math.hypot(S-y,E-w);if(_<.01)continue;const T=B_((E-w)/_,-(S-y)/_),I=U=>U+Math.sign(m-i-U)*Math.min(3,Math.abs(m-i-U)),A=U=>U+Math.sign(x-U)*Math.min(3,Math.abs(x-U)),N=[[y,w,d],[y,w,p],[S,E,p],[S,E,d]];for(const U of[0,1,2,0,2,3]){const[L,k,B]=N[U];r.vertex(L,k,B,I(L),A(k),T*(B===p?.72:1),1,B===p?a:s)}}e.seed=s;const f=t.top-t.base>5,v=(b,y)=>e.path(g.map(([w,S])=>[w,S,b]),!0,y);if(v(d,f?.42:.3),f){e.seed=a,v(p,.2),e.seed=s;for(const b of[u+t.r*.3,c-t.r*.3])e.segment([b,t.y+t.h-t.r*.3,p],[b,t.y+t.h-t.r*.3,d],.3)}r.runs.push({of:t,from:l,to:r.position.length/3}),e.runs.push({of:t,from:h,to:e.position.length/3})}const Il=9,H_=.16;function od(r,e){const t=r.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*H_)+2:2})).sort((o,l)=>l.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,l)=>o+(l.cut.op.w+l.pad*2)*(l.cut.op.h+l.pad*2),0))*1.3));let[n,s,a]=[1,1,0];for(const o of t){const[l,h]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];n+l+1>i&&n>1&&([n,s,a]=[1,s+a+1,0]),[o.x,o.y]=[n,s],n+=l+1,a=Math.max(a,h)}return{items:t,w:Math.ceil(i),h:Math.ceil(s+a+1)}}function ld(r,e,t,i){const n=[],s=[],a=[],o=[],l=[],h=[];for(let c=-1;c<Il;c++){const d=c<0?-1:(c+1)/Il;for(const{cut:p,x:m,y:x,pad:g}of r.items){const{op:f}=p,v=p.low;if(p.lift<2.6&&!v&&c>=0&&c%3!==2||v&&c>=0&&c<Il-1)continue;const[b,y]=[f.x-g-e,f.x+f.w+g-e],w=f.h+g*2,S=Math.max(1,Math.ceil(w/22)),E=p.on?.top??0,_=t(p),T=s.length/3;for(let I=0;I<S;I++){const[A,N]=[w*I/S,w*(I+1)/S];for(const[U,L]of[[0,A],[0,N],[1,N],[0,A],[1,N],[1,A]])s.push(U?y:b,f.y-g+L,p.lift),a.push((m+(U?f.w+g*2:0))/r.w,(x+L)/r.h),o.push(p.cy,p.delay,_),l.push(E,v?c<0?-2:2:d),i&&n.push(...i(p))}h.push({of:f,from:T,to:s.length/3})}}const u=new Dt;return u.setAttribute("position",new ft(new Float32Array(s),3)),u.setAttribute("uv",new ft(new Float32Array(a),2)),u.setAttribute("seed",new ft(new Float32Array(o),3)),u.setAttribute("slab",new ft(new Float32Array(l),2)),i&&u.setAttribute("span",new ft(new Float32Array(n),4)),Pl(u,h)}const ii=121,rr=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Nl=r=>r*r*(3-2*r);class G_{table=new Float32Array(ii*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(ii);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),s=i*(1-1/t.far),a=y=>t.lean*(1-Nl(rr(y)));let o=0;const l=400;for(let y=0;y<l;y++)o+=Math.sin(a((y+.5)/l))/l;const h=(n-s)/o;let u=-e.height/2*(1-n/i),c=n;const d=h/l,p=e.height*(.5-t.anchor);let m=-1,x=-1;for(let y=0;y<l*3&&x<0;y++){const w=a((y+.5)/l);u+=Math.cos(w)*d,c-=Math.sin(w)*d;const S=u*i/(i-c);m<0&&S>=p&&(m=(y+1)*d,this.rest={y:u,z:c}),S>=e.height/2&&(x=(y+1)*d)}x<0&&(x=l*3*d),this.bottom=m,this.top=m-x;const g=Math.min(this.top-160,-e.height*.7),f=Math.max(this.bottom+320,e.height*.7);this.start=g,this.step=(f-g)/(ii-1);for(let y=0;y<ii;y++)this.lean[y]=a((m-(g+y*this.step))/h);this.bend(1);const{yaw:v,pitch:b}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:v,pitch:b}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,s=i*(ii-1),a=c=>{const d=c*i/s;return this.lean[c]*Nl(rr(e*1.35-d*.35))},o=Nl(rr(e)),l=Math.round(-n/i),h=l*i+n,u=a(l);t[l*3]=this.rest.y*o-Math.cos(u)*h,t[l*3+1]=this.rest.z*o+Math.sin(u)*h,t[l*3+2]=u;for(const c of[1,-1])for(let d=l+c;d>=0&&d<ii;d+=c){const p=a(d),m=(p+t[(d-c)*3+2])/2;t[d*3]=t[(d-c)*3]-Math.cos(m)*i*c,t[d*3+1]=t[(d-c)*3+1]+Math.sin(m)*i*c,t[d*3+2]=p}}project(e,t,i=0){const n=(t-this.start)/this.step,s=Math.min(ii-2,Math.max(0,Math.floor(n))),a=n-s,o=this.table,l=o[s*3+2]+(o[s*3+5]-o[s*3+2])*rr(a),h=o[s*3]+(o[s*3+3]-o[s*3])*a+Math.sin(l)*i;let u=o[s*3+1]+(o[s*3+4]-o[s*3+1])*a+Math.cos(l)*i;const c=e*Math.cos(this.yaw)+u*Math.sin(this.yaw);u=-e*Math.sin(this.yaw)+u*Math.cos(this.yaw);const d=h*Math.cos(this.pitch)-u*Math.sin(this.pitch);u=h*Math.sin(this.pitch)+u*Math.cos(this.pitch);const p=this.distance,m=p/Math.max(1,p-u);return{x:this.view.width/2+c*m,y:this.view.height/2-d*m,scale:m}}unproject(e,t,i=0){let n=0,s=0;for(let a=0;a<3;a++){let o=this.start,l=this.start+this.step*(ii-1);for(let c=0;c<24;c++)s=(o+l)/2,this.project(n,s,i).y<t?o=s:l=s;const h=this.project(0,s,i),u=(this.project(100,s,i).x-h.x)/100;n=(e-h.x)/(u||1)}return{x:n,s}}}function hd(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?69+5*rr((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*rr((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Ul=6,en=`
  #define HOVER 2.2
  #define HOVERS ${Ul}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${ii}];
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
    float at = clamp((s - uStart) / uStep, 0.0, ${(ii-1).toFixed(1)});
    int i = min(int(at), ${ii-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(ii-2).toFixed(1)}));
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
`,sr=`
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
`,Dl=`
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
`,Ol=`
  flat in float vAct;
  in vec2 vNow;
  in float vThere;
`,kl=`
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
`,Fl=`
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
`,W_=`
  uniform float uTime;
  uniform float uThings[${Ll}];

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
`,na=`${en}${kl}${Dl}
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
`,bn=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,cd=`
  // Light from above and behind: it pools where the sheet turns up towards it.
  vec3 lit(vec3 page, float lean, float pale) {
    float light = exp(-pow((lean - 0.52) / 0.36, 2.0));
    vec3 there = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    return mix(page, mix(there, page * (0.9 + 0.09 * light), pale), uOpen);
  }
`,ra=`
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
  ${bn}${cd}${Fl}${sr}${Ol}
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
`,Bl=`${en}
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
`,zl=`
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
  ${bn}${cd}${sr}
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
`,ud=`${en}${kl}${Dl}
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
`,dd=`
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
  ${bn}${Fl}${sr}${Ol}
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
`,pd=`${en}${W_}${kl}${Dl}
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
`,fd=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${bn}${Fl}${sr}${Ol}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,sa=12,V_=26,X_=`${en}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,q_=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${sa}];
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
    for (int i = 0; i < ${sa}; i++) {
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
`,md=`${en}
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
`,gd=`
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
  ${bn}${sr}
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
`,$_=`${en}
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
`,j_=`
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
  ${bn}${sr}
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
`,Y_=`${en}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,K_=`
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
  ${bn}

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
`,ar=Math.PI*2,Sn=(r,e)=>Array.from({length:r},(t,i)=>e(i));class Z_{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,s,a,o=.5){const l=c=>[[e-n/2,t-s/2,c],[e+n/2,t-s/2,c],[e+n/2,t+s/2,c],[e-n/2,t+s/2,c]],[h,u]=[l(i),l(i+a)];this.poly(h,!0,o*.7),this.poly(u,!0,o),h.forEach((c,d)=>this.line(c,u[d],o))}circle(e,t,i,n,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*n,t+Math.sin(l/s*6.28318)*n,i]),!0,a)}disc(e,t,i,n,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*n,t,i+Math.sin(l/s*6.28318)*n]),!0,a)}label(e,t,i,n,s=0){const[a,o,l]=this.to([t,i,n]);this.labels.push({text:e,x:a,y:o,h:l,align:s*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,s){this.still(),this.line([t,i,n],[t,i,s],.35);for(const a of[n,s])this.line([t-4,i,a],[t+4,i,a],.35);this.label(e,t+8,i,(n+s)/2,1)}}function J_(r,e,t=5){return r.flatMap(([i,n],s)=>{const[a,o]=r[(s+r.length-1)%r.length],[l,h]=r[(s+1)%r.length],u=Math.hypot(a-i,o-n),c=Math.hypot(l-i,h-n),d=Math.min(e,u/2)/u,p=Math.min(e,c/2)/c;return Sn(t+1,m=>{const x=m/t,g=1-x;return[i+(a-i)*d*g*g+(l-i)*p*x*x,n+(o-n)*d*g*g+(h-n)*p*x*x]})})}const Q_=(r,e)=>Sn(r,t=>[Math.cos((t+.5)/r*ar)*e,Math.sin((t+.5)/r*ar)*e]);function vd(r){const e=(i,n,s)=>{for(let a=0;a<n;a++){const o=a/n*6.28318+.3;r.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,s,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,s)=>{const a=-.9+s/15*1.8;return[Math.cos(a)*i,0,74+Math.sin(a)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function xd(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function yd(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],s=76-e*5;for(let a=0;a<6;a++){const o=J_(Q_(4,s*(1-a*.15)),24*(1-a*.12),7);r.poly(o.map(([l,h])=>[l*i-h*n,l*n+h*i,10+e*27]),!0,a?.34-a*.035:.9)}}}function _d(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function wd(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),s=t*2.39996,a=[Math.cos(s)*n,Math.sin(s)*n,i],o=h=>[a[0]*h,a[1]*h,98+a[2]*h],l=62+7*Math.sin(t*1.7);r.line(o(30),o(l),.2),r.line(o(l),o(l+3.5),1)}r.poly(Sn(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function e1(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,s=e.height+1400;for(const a of[-1,1]){for(let o=0;o<=e.height;o+=50){const l=o%500===0?13:o%100===0?7:4;r.segment([a*(t+5),o,0],[a*(t+5+l),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,l)=>{let h=n+l*170;for(;h<s;){const u=520+(h*7+l*131)%460;r.segment([a*(t+o),h,0],[a*(t+o),Math.min(s,h+u),0],.15-l*.025),h+=u+180+h*3%160}});for(let o=n;o<s;o+=100)r.segment([a*(t+34),o,0],[a*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function Md(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(Sn(56,i=>{const n=i/56*ar;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function bd(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(Sn(46,i=>{const n=(i/45-.5)*150,s=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,s)]}),!1,e===15?.95:.3+.02*e)}}function t1(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const s=document.createElementNS(i,"svg");if(s.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const m=document.createElementNS(i,"path");m.setAttribute("d",e),s.append(m),document.body.append(s),n=[m]}else{const m=t.querySelector(e);n=[...(m?.closest("svg")??m?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(x=>!x.closest("defs,clipPath,mask"))}const a=[];for(const m of n.slice(0,24)){const x=m.getTotalLength();if(!x)continue;const g=Math.min(260,Math.max(24,Math.round(x/2))),f=x/g;let v=[];for(let b=0;b<=g;b++){const y=m.getPointAtLength(b*f),w=v[v.length-1];w&&Math.hypot(y.x-w[0],y.y-w[1])>f*1.6&&(a.push(v),v=[]),v.push([y.x,y.y])}a.push(v)}s.remove();const o=a.flat();if(!o.length)return;const[l,h]=[Math.min(...o.map(m=>m[0])),Math.max(...o.map(m=>m[0]))],[u,c]=[Math.min(...o.map(m=>m[1])),Math.max(...o.map(m=>m[1]))],d=112/Math.max(h-l,c-u,.001);r.swaying(.5,66);const p=11;for(let m=0;m<p;m++){const x=(m/(p-1)-.5)*40,g=m===0||m===p-1?.85:.26;for(const f of a)f.length>2&&r.poly(f.map(([v,b])=>[(v-(l+h)/2)*d,x,(c-b)*d+14]),!0,g)}}function Sd(r){r.turning(.3,40);const e=72,t=(i,n)=>{const s=i/e*ar*1.6+n*Math.PI;return[Math.cos(s)*34,Math.sin(s)*34,8+i/e*158]};for(const i of[0,1])r.poly(Sn(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function Ed(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*ar;r.poly(Sn(150,i=>{const n=i/150*ar,s=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*s,Math.sin(2*n)*s,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Td=r=>{_d(r,-30,0),_d(r,44,-26)},i1={layers:yd,burst:wd,blossom:vd,pixels:xd,rings:Md,wave:bd,drums:Td,helix:Sd,knot:Ed};function n1(r,e,t,i){const n=e.width/2+e.gutter,s=n+(t?74:190);r.spin=[0,0,0,0],e1(r,e,n,t);const a=new Z_(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:u,at:c,side:d,from:p},m)=>{const x=e.find(c);if(!x)return void e.remarks.push(`shape "${u}": nothing matches ${c}`);const g=d==="left"||!d&&m%2===0?-1:1;a.place(g*s,x.y+Math.min(x.h/2,260),g,g>0?.3:0),u==="logo"?t1(a,p??"header svg",document):i1[u]?.(a)}),a.labels;const o=[yd,vd,Md,Td,Ed],l=[wd,bd,Sd,xd],h=(u,c,d,p)=>{const m=e.height-160-d,x=Math.min(u.length,Math.floor(m/p)+1),g=Math.max(p,m/Math.max(1,u.length-.5));for(let f=0;f<x;f++){let v=d+f*g;for(;e.notes.some(b=>b.side===c&&v>b.y-90&&v<b.y+210)&&v<e.height;)v+=30;if(f&&v>e.height-100)break;a.place(c*s,v,c,c>0?.3:0),u[f](a)}};return h(o,1,460,t?900:720),h(l,-1,900,t?1100:860),a.labels}const Rd=1500,r1=800,Gi=6,aa=2,Ad=2,s1=4,a1=60,o1=40,l1=14e5;let Cd=0;const Ld=new WeakMap,kr=r=>Ld.get(r)??(Ld.set(r,++Cd),Cd),h1=r=>!!r.blend||!!r.group;class c1{constructor(e,t,i,n){this.renderer=e,this.pictures=t,this.view=i,this.quiet=n,this.films=new hp(t)}renderer;pictures;view;quiet;all=[];films;density=aa;gutter=0;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:n}=this.view();for(const s of Ei(e.ops.filter(a=>!a.mover?.again)))t.size>=o1||s.w*s.h>i*n*1.5||!this.films.moves(s)||s.live&&!ir(s.live)||t.set(s,{bare:!this.films.solid(s)});return t}build(e,t,i,n,s){const a=new Map(this.all.map(u=>[u.key,u]));this.all=[];const o=e.width/2;this.gutter=e.gutter;const l=new Set(e.solids),h=new Set(e.cuts.map(u=>u.op));e.ops.forEach((u,c)=>{const{mover:d}=u,p=(w,S)=>e.ops.slice(c+1).filter(E=>!E.mover&&!n.has(E)&&!h1(E)&&E.alpha>.02&&!h.has(E)&&Qi(E,w)&&!e.solids.some(_=>_!==S&&_.top>(S?.top??0)&&E.x>=_.x-1&&E.y>=_.y-1&&E.x+E.w<=_.x+_.w+1&&E.y+E.h<=_.y+_.h+1));if(!d){if(!n.has(u))return;const w=Dd(u),S=s.get(u)??e.solids.reduce((T,I)=>I.top>(T?.top??0)&&Ud(I,w)?I:T,null),E=this.film(a,u,null,S,t,o,e.width),_=E?p(E,S):[];_.length&&this.add(a,null,S,E,_,void 0,t,o,i);return}let m=d.on;for(;m&&!l.has(m);)m=m.on;const x=Math.max(0,d.box.x),g={...d.box,x,w:Math.min(e.width,d.box.x+d.box.w)-x};if(g.w<Ad||g.h<Ad)return;const{ride:f}=d;f&&(f.cuts=f.cuts.filter(w=>!n.has(w.op)));const v=new Set(f?.cuts.filter(w=>w.op.kind==="text").map(w=>w.op));if(this.add(a,d,m,g,d.ops.filter(w=>!n.get(w)?.bare&&!v.has(w)),d.masks,t,o,i),d.ops.forEach((w,S)=>{if(!n.has(w))return;const E=f?.solids.reduce((T,I)=>I.top>(T?.top??0)&&Ud(I,Dd(w))?I:T,null)??null,_=this.film(a,w,d,E??m,t,o,e.width,E)?d.ops.slice(S+1).filter(T=>!n.has(T)&&!v.has(T)&&T.alpha>.02&&Qi(T,w)):[];_.length&&this.add(a,null,E??m,g,_,d.masks,t,o,i,d,E)}),f&&e.ops.slice(c+1).some(w=>w.mover?.ride?.window===f.window))return;const b=p(g,m),y=f?e.ops.reduce((w,{mover:S})=>(S?.ride?.window===f.window?S.ride.solids:[]).reduce((E,_)=>_.top>(E?.top??0)?_:E,w),null):null;b.length&&this.add(a,null,y?{...y,link:-1}:m,g,b,void 0,t,o,i)});for(const u of a.values())this.drop(u);return this.all.flatMap(u=>u.chunks.flatMap(c=>[c.mesh,...c.up]))}add(e,t,i,n,s,a,o,l,h,u=t,c=null){if(!s.length)return;const d=t?.again,p=u&&!d?{x:Math.min(...s.map(_=>_.x)),y:Math.min(...s.map(_=>_.y)),r:Math.max(...s.map(_=>_.x+_.w)),b:Math.max(...s.map(_=>_.y+_.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};u&&!d&&([p.r,p.b]=[Math.min(p.r,p.x+14e3),Math.min(p.b,p.y+6e3)]);const m=t?.ride,x=`${m?`rides ${kr(u.element)} ${m.solids.length} ${m.cuts.length}`:t?"on":u?`along ${kr(u.element)}`:"over"} ${Object.values(n)} ${JSON.stringify(a??0)} ${d?`part ${kr(t.element)}`:h(s)}`,g=e.get(x);e.delete(x);const f={key:x,mover:t,rides:u,film:null,foot:c,box:n,ops:s,chunks:[],fade:g?.fade??null,stale:g?.stale??!1,next:g?.next??0,news:g?.news??0};g&&(g.fade=null),!f.fade&&a?.length&&(f.fade=this.fade(n,a));const v={...o,uBox:{value:new rt(n.x-l,n.y,n.w,n.h)},uStand:{value:new rt(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...Pd(u,l),uFade:{value:f.fade},uFaded:{value:f.fade?1:0},uActOf:{value:-1},uNear:{value:t?3e-5:4e-5}},[b,y]=d?[1,1]:[Math.max(1,Math.ceil((p.r-p.x)/Rd)),Math.max(1,Math.ceil((p.b-p.y)/Rd))],[w,S]=[(p.r-p.x)/b,(p.b-p.y)/y],E=m?u1(m.slides,p):Array.from({length:y*b},(_,T)=>({x:p.x+T%b*w,y:p.y+Math.floor(T/b)*S,w,h:S}));for(const[_,T]of E.entries()){const I=m?`${Object.values(T)} ${this.density} ${h(s.filter(F=>Qi(F,Id(T))))} ${h(m.cuts.map(F=>F.op).filter(F=>Qi(F,T)))}`:"",A=g?.chunks[_]??(m?[...e.values()].flatMap(F=>F.rides?.ride?.window===m.window?F.chunks:[]).find(F=>F.key===I&&F.map):void 0),N=A?.map??null,U=A?.cuts??null;A&&(A.map=A.cuts=null);const L=new Xn({glslVersion:hn,vertexShader:md,fragmentShader:gd,side:kt,transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:si,blendDst:jt,blendSrcAlpha:si,blendDstAlpha:jt,uniforms:{...v,uMap:{value:N},uArea:{value:new rt(T.x-l,T.y,T.w,T.h)},uPad:{value:Gi}}}),k=new Bt(Od(n,l),L);k.frustumCulled=!1,k.renderOrder=3.5+Math.min(.4,this.all.length*.002);const B={key:I,area:T,map:N,mesh:k,up:[],packed:null,cuts:U};m&&this.raise(B,t,l,E),f.chunks.push(B)}this.all.push(f)}film(e,t,i,n,s,a,o,l=null){const h=(S,E)=>{const[_,T]=[Math.max(S.x,E.x),Math.max(S.y,E.y)];return{x:_,y:T,w:Math.min(S.x+S.w,E.x+E.w)-_,h:Math.min(S.y+S.h,E.y+E.h)-T}},u=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(S=>!S.turn).reduce(h,{x:t.x,y:t.y,w:t.w,h:t.h}),c=h(i?i.box:u,i?{x:0,y:-1e6,w:o,h:2e6}:{x:-this.gutter,y:-1e6,w:o+this.gutter*2,h:2e6});if(u.w<8||u.h<8||c.w<8||c.h<8)return null;const d=`plays ${t.live?`film ${kr(t.live)}`:t.src} ${i?kr(i.element):""} ${Object.values(u)} ${Object.values(c)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${n?n.top:0}`,p=e.get(d);e.delete(d);const m=p?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};m.op=t;const x=i?.masks,g={key:d,mover:null,rides:i,film:m,foot:l,box:c,ops:[t],chunks:[],fade:p?.fade??null,stale:!1,next:0,news:0};p&&(p.fade=null),!g.fade&&x?.length&&(g.fade=this.fade(c,x));const f=p?.chunks[0].map??null;p&&(p.chunks[0].map=null);const v=new Xn({glslVersion:hn,vertexShader:md,fragmentShader:gd,side:kt,transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:si,blendDst:jt,blendSrcAlpha:si,blendDstAlpha:jt,uniforms:{...s,uBox:{value:new rt(c.x-a,c.y,c.w,c.h)},uStand:{value:new rt(n?.top??0,n?.cy??0,n?.delay??0,n?n.link:-1)},...Pd(i,a),uFade:{value:g.fade},uFaded:{value:g.fade?1:0},uActOf:{value:-1},uNear:{value:4e-5},uMap:{value:f},uArea:{value:new rt(u.x-a,u.y,u.w,u.h)},uPad:{value:0}}}),b=new Bt(Od(c,a),v);b.frustumCulled=!1,b.renderOrder=3.5+Math.min(.4,this.all.length*.002);const y={key:"",area:u,map:f,mesh:b,up:[],packed:null,cuts:null};g.chunks.push(y);const w=Math.min(aa,Math.max(1,this.films.fine(t)),Math.sqrt(l1/(u.w*u.h)));return m.paint=S=>{const E=performance.now(),_=y.map?.image??oa(u,w),T=la(_,u);T.clearRect(u.x,u.y,u.w,u.h),tr(T,S,w,this.pictures),y.map?y.map.needsUpdate=!0:v.uniforms.uMap.value=y.map=this.texture(_,!0),m.ready=!0;const I=performance.now()-E;m.cost=m.cost?m.cost*.7+I*.3:Math.min(I,6)},f||(m.paint(t),t.live?.tagName==="CANVAS"&&(m.ready=!1)),this.all.push(g),c}update(e,t,i){const n=[];let s=!i,a=!1;for(const o of this.all){const{box:l,mover:h,rides:u}=o,c=Math.max(0,e-l.y-l.h,l.y-t);if(c>500){if(c>4e3&&!o.film)for(const m of o.chunks)this.empty(m);for(const m of o.chunks)Nd(m,!1);continue}if(h?.again){i&&o.chunks[0].map?o.chunks[0].mesh.visible=!0:this.renew(o);continue}const d=u?.element.isConnected?sl(u):null,p=u?.ride?.slides[0]??{x:0,y:0};for(const m of o.chunks){const{area:x,mesh:g}=m,{uniforms:f}=g.material,v=f.uPlace.value;d&&(v.set(d.x,d.y,d.sx,d.sy),f.uAlpha.value=d.alpha,o.foot&&(f.uStand.value.x=xu(o.foot,u)));const b={x:p.x+(x.x-p.x)*v.z+v.x,y:p.y+(x.y-p.y)*v.w+v.y,w:x.w*v.z,h:x.h*v.w},y=f.uAlpha.value<.004,w=E=>!(y&&!E)&&b.x<l.x+l.w+E&&b.x+b.w>l.x-E&&b.y<l.y+l.h+E&&b.y+b.h>l.y-E;if(o.film){o.stale&&o.film.time<0&&o.film.paint(o.film.op),g.visible=!!m.map&&w(0),w(0)&&!c&&n.push(o.film);continue}const S=!m.map||o.stale;S&&w(400)&&(w(0)||!a)?(a=!0,this.paint(o,m)):S&&s&&u?.slides&&(s=!1,this.paint(o,m)),Nd(m,!!m.map&&w(0))}o.stale=!1}!i&&n.length&&this.films.update(n,performance.now())}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>a1||!Hx(t.element)))return;const{ops:s,x:a,y:o}=t.again();if(s.some(x=>x.kind==="image"&&x.src&&!this.pictures.known(x.src))&&(e.news++,this.pictures.load(s,400,()=>{}).then(()=>au(t.element)),e.next=n+30,i.map))return au(t.element);const{at:l}=t,{box:h}=e,u={x:h.x-Gi,y:h.y-Gi,w:h.w+Gi*2,h:h.h+Gi*2},c=Math.min(aa,4096/u.w,4096/u.h),d=i.map?.image??oa(u,c),p=la(d,u);p.clearRect(u.x,u.y,u.w,u.h),p.translate(l.x-a,l.y-o),_l(p,s,c,this.pictures),i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(d,!0),i.mesh.visible=!0;const m=performance.now();e.next=Math.max(e.next,m+(m-n)*s1-14)}assign(e){for(const{mover:t,rides:i,ops:n,chunks:s}of this.all){const a=e((t??i)?.element??n[0]?.element);for(const{mesh:o}of s)o.material.uniforms.uActOf.value=a}}late(e){for(const t of this.all)Ei(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=Id(t.area),n=Math.min(e.rides?.slides?this.density:aa,4096/i.w,4096/i.h),s=oa(i,n),a=la(s,i);if(_l(a,e.ops.filter(l=>Qi(l,i)),n,this.pictures),t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const o=document.createElement("canvas");ju(o,t.packed,this.density,this.pictures),t.cuts=this.texture(o);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,n){const s=t.ride,{area:a,mesh:o,cuts:l}=e,h=f=>n.findIndex(v=>f.x+f.w/2<v.x+v.w&&f.y+f.h/2<v.y+v.h)===n.indexOf(a),u=s.solids.filter(h),c=s.cuts.filter(f=>h(f.op)),d=d1(s.ground),p={...o.material.uniforms,uSolid:o.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new rt(1,0,1,0)},uCuts:{value:l}},m=f=>[f.x-i,f.y,f.x+f.w-i,f.y+f.h],x=f=>m(vu(f)),g=(f,v,b,y,w,S={},E={},_=!1)=>{v&&f.setAttribute("span",new ft(new Float32Array(v.flat()),4));const T=new Xn({glslVersion:hn,vertexShader:b,fragmentShader:y,uniforms:{...p,...E},defines:{RIDE:""},side:kt,...S}),I=_?new mc(f,T):new Bt(f,T);I.frustumCulled=!1,I.renderOrder=w,I.visible=!1,e.up.push(I)};if(u.length){const[f,v]=[new rd,new sd],[b,y]=[[],[]];for(const w of u){ad(f,v,w,i,w.link);const S=x(w);for(;b.length<f.position.length/3;)b.push(S);for(;y.length<v.position.length/3;)y.push(S)}g(f.geometry(),b,na,ra,3.45),g(f.geometry(),b,na,ra,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Fh,stencilRef:0,stencilZPass:kh},{uShadow:{value:1}}),g(v.geometry(),y,pd,fd,5,{transparent:!0,depthWrite:!1},{},!0)}if(c.length){e.packed=od(c,Math.min(2e3,3600/this.density));const f=ld(e.packed,i,v=>v.on&&v.on.link>=0?v.on.link:v.link,v=>v.on?.ride?x(v.on):m(v.op));g(f,null,ud,dd,4,{transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:si,blendDst:jt,blendSrcAlpha:si,blendDstAlpha:jt})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=oa(e,i),s={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return tr(la(n,e),s,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new vc(e);return i.generateMipmaps=!0,i.minFilter=Pi,i.magFilter=St,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:n}of[t.mesh,...t.up])i.dispose(),n.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function Pd(r,e){const t=r?.ride?.slides[0];return{uPlace:{value:new rt(0,0,1,1)},uOrigin:{value:new et(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const Id=({x:r,y:e,w:t,h:i})=>({x:r-Gi,y:e-Gi,w:t+Gi*2,h:i+Gi*2});function Nd({mesh:r,up:e},t){r.visible=t;for(const i of e)i.visible=t}const Ud=(r,e)=>e.x>r.x-2&&e.y>r.y-2&&e.x+e.w<r.x+r.w+2&&e.y+e.h<r.y+r.h+2;function u1(r,e){const t=e.b-e.y>e.r-e.x&&r.length>1&&Math.abs(r[1].x-r[0].x)<24,[i,n]=t?[e.y,e.b]:[e.x,e.r],s=r.map(o=>t?[o.y,o.y+o.h]:[o.x,o.x+o.w]).sort((o,l)=>o[0]-l[0]),a=[i];return s.forEach(([,o],l)=>{const h=s[l+1],u=a[a.length-1];h&&h[0]>=o-1&&h[1]-u>r1&&o<n&&a.push((o+h[0])/2)}),a.push(n),a.slice(1).map((o,l)=>t?{x:e.x,y:a[l],w:e.r-e.x,h:o-a[l]}:{x:a[l],y:e.y,w:o-a[l],h:e.b-e.y})}function d1(r){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=r,e.fillRect(0,0,1,1);const[t,i,n]=[...e.getImageData(0,0,1,1).data].map(s=>s/255);return{color:new it().setRGB(t,i,n),light:t*.3+i*.59+n*.11}}function Dd(r){return r.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,n]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:n,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-n}},r)}function oa(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function la(r,e){const t=r.getContext("2d");return Mn(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Od(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],s=new Float32Array(t*18);for(let o=0;o<t;o++){const[l,h]=[r.y+r.h*o/t,r.y+r.h*(o+1)/t];s.set([i,l,0,i,h,0,n,h,0,i,l,0,n,h,0,n,l,0],o*18)}const a=new Dt;return a.setAttribute("position",new ft(s,3)),a}const Hl=4,p1=1450,f1=1e3,m1=85,g1=170,v1=7,Gl=1600,Wl=15,x1=520,y1=260,Vl={link:-1,solid:null},_1=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,w1=r=>1-Math.pow(1-Math.pow(r,1.35),2.6);class M1{constructor(e,t,i,n,s,a,o){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=s,this.reduced=a,this.acts=o,this.renderer=new Dx({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=mr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new c1(this.renderer,s,()=>this.view,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new et},uHover:{value:Array.from({length:Ul},()=>new et(-7,0))},uScreen:{value:new et(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new ee},uWide:{value:0},uClean:{value:null},uCleaned:{value:0},...o.uniforms}}canvas;settings;scroller;pages;pictures;reduced;acts;scan;path;open=0;hit=Vl;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new xf;root=new yr;camera=new Qt;view={width:1,height:1};shared;labels=[];things=new k_;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";standing=[];prints=[];widened={from:0,at:-1e4};onAct=()=>{};dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),Zu(document,1500)]),zy(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(Ei(t.ops),Gl,this.late);const i=await yu(Gl);return this.dead||((i||Ei(t.ops).some(n=>n.kind==="image"&&n.src&&!n.src.startsWith("data:")&&(e.seeThrough(n.src)||e.ground(n.src))))&&(t=this.pages.read(this.scroller,e)??t),await e.load(Ei(t.ops),Gl,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){const i=this.acts.all.length?90:700;let n=this.read();if(await yu(i)){if(t())return null;n=this.read()}if(!n||this.dead)return!1;if(!e&&kd(n)===this.signature){this.scan.links=n.links,this.follow(n),this.frames=uh(n);const s=n;return this.scan.ops.forEach((a,o)=>a.element=s.ops[o]?.element),this.scan.solids.forEach((a,o)=>a.element=s.solids[o]?.element??a.element),this.enter(),!1}return await this.pictures.load(Ei(n.ops),i,this.late),this.dead?!1:(Ei(n.ops).filter(s=>s.kind==="image"&&!!s.src&&this.pictures.mistaken(s.src)).length&&!t()&&(n=this.read()??n),t()?null:(this.build(n),this.enter(),!0))}read(){return this.acts.rested(()=>this.pages.read(this.scroller,this.pictures))}shows(e){return this.scan.ops.some(t=>t.alpha>.02&&t.element&&e.contains(t.element))}hold(){const{left:e,width:t}=this.scan;Lt.at={left:e,width:t,view:this.scroller.width}}loosen(){return!Lt.at||Lt.at.loose?!1:(Lt.at.loose=!0,Vs.at=null,!0)}enter(){const{acts:e}=this;e.all.length&&(e.clear(e.all.filter(t=>t.leaving||t.fresh&&(!t.rest||!this.shows(t.element)))),e.play(e.all.filter(t=>t.fresh),!0),this.act())}set(e){this.acts.rested(()=>{},e),this.acts.play(e.filter(t=>t.rest),!1),this.act()}act(){const{acts:e,scan:t}=this;for(const u of this.prints)this.root.remove(u),u.geometry.dispose(),u.material.dispose();this.prints=[];const i=t.width/2,{shift:n}=t.parts[0],s=(u,c)=>!!c&&u.element.contains(c),a=({rest:u})=>({x:u.l-t.left,y:u.top+n,w:u.r-u.l,h:u.b-u.top}),o=e.playing.filter(u=>e.playing.some(c=>{if(c===u||!c.element.contains(u.element))return!1;const d=a(u);return t.ops.some(p=>(p.kind==="fill"||p.kind==="image")&&!p.mover&&s(c,p.element)&&!s(u,p.element)&&p.x<=d.x+1&&p.y<=d.y+1&&p.x+p.w>=d.x+d.w-1&&p.y+p.h>=d.y+d.h-1)}));o.length&&e.clear(o);const{playing:l}=e,h=u=>{for(let c=l.length-1;c>=0;c--)if(s(l[c],u))return c;return-1};for(const u of this.standing)F_(u,c=>l.length?h(c.element):-1);this.strips.assign(h);for(const[u,c]of l.entries()){const d=a(c);let[p,m,x,g]=[d.x,d.y,d.x+d.w,d.y+d.h];for(const f of t.ops)f.mover||f.kind==="shadow"||h(f.element)!==u||([p,m]=[Math.min(p,Math.max(f.x-2,d.x-ha)),Math.min(m,Math.max(f.y-2,d.y-ha))],[x,g]=[Math.max(x,Math.min(f.x+f.w+2,d.x+d.w+ha)),Math.max(g,Math.min(f.y+f.h+2,d.y+d.h+ha))]);c.room={x:p-i,y:m,w:x-p,h:g-m}}for(const u of this.tiles){const c=l.filter(({room:x})=>x.y<u.to&&x.y+x.h>u.from);if(u.clean?.dispose(),u.clean=null,u.uniforms.uCleaned.value=c.length?1:0,u.uniforms.uClean.value=null,!c.length)continue;const d=u.doc.createElement("canvas"),p=u.ops.filter(x=>h(x.element)<0),m=!p.some(x=>!(x.kind==="fill"&&x.w>t.width*.9)&&c.some(({room:g})=>Qi(x,{...g,x:g.x+i})));ea(d,u,m?.5:this.fine(u),p,u.background,this.pictures),u.uniforms.uClean.value=u.clean=this.texture(d,!1);for(const x of c){const{x:g,y:f,w:v,h:b}=x.room,[y,w]=[Math.max(f,u.from),Math.min(f+b,u.to)],S=t.solids.reduce((T,I)=>I.top>(T?.top??0)&&!s(x,I.element)&&h(I.element)<0&&g+i>=I.x-2&&f>=I.y-2&&g+i+v<=I.x+I.w+2&&f+b<=I.y+I.h+2?I:T,null),E=new Xn({glslVersion:hn,vertexShader:$_,fragmentShader:j_,side:kt,transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:si,blendDst:jt,blendSrcAlpha:si,blendDstAlpha:jt,uniforms:{...u.uniforms,uActOf:{value:l.indexOf(x)},uStand:{value:new rt(S?.top??0,S?.cy??0,S?.delay??0,S?S.link:-1)}}}),_=new Bt(Bd(g,g+v,y,w),E);_.frustumCulled=!1,_.renderOrder=(S?3.2:.6)+l.indexOf(x)*.002,this.prints.push(_)}}this.prints.length&&this.root.add(...this.prints)}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},n)=>{const s=t[n]?.mover;if(!s)return;const{window:a,ref:o,rest:l,size:h,alone:u}=s.ride;i.element=s.element,Object.assign(i.ride,{window:a,ref:o,rest:l,size:h,alone:u})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=al(t,e),{box:n}=e,[s,a]=[Math.max(i.x,n.x),Math.max(i.y,n.y)],[o,l]=[Math.min(i.x+i.w,n.x+n.w)-s,Math.min(i.y+i.h,n.y+n.h)-a];return o>4&&l>4?[{...t,x:s,y:a,w:o,h:l,top:Math.round(xu(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}onShape=()=>{};carryOn=()=>{};late=e=>{this.strips.late(e),typeof e=="string"&&this.pictures.mistaken(e)&&this.onShape(),this.scan?.ops.some(t=>t.kind==="image"&&(t.src===e||t.live===e)&&t.w>this.scan.width*.9)&&this.carryOn();for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t=this.scan?.width,i={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.standing=[],this.trash=[],this.tiles=[],this.scan=e,this.signature=kd(e),this.frames=uh(e),this.resize();const{shared:n,pictures:s}=this,a=e.width/2,o=e.width+e.gutter*2;t&&t!==e.width&&this.open>.9&&!this.reduced&&(this.widened={from:t,at:performance.now()});const l={...n,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},h=[],u=this.path.near,c=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*u),c/o),this.strips.density=this.density;const d=T1(e),p=({from:L,to:k},B,F)=>B+F/2>=L&&B+F/2<k,m=d.map(L=>{const k=[...e.solids,...e.cuts.map(B=>B.op)].filter(B=>p(L,B.y,B.h)&&B.h<ql);return{top:Math.min(L.from,...k.map(B=>B.y-3)),end:Math.max(L.to,...k.map(B=>B.y+B.h+3))}}),x=(L,k)=>d.some((B,F)=>p(B,L,k)&&L>=m[F].top&&L+k<=m[F].end);e.solids=e.solids.filter(L=>x(L.y,L.h));const g=new Set(e.solids);e.cuts=e.cuts.filter(L=>x(L.op.y,L.op.h)&&(!L.on||g.has(L.on)));const f=new sd,v=new Map(i.tiles.map(L=>[L.key,L])),b=new Set(e.cuts.filter(L=>L.op.kind==="text").map(L=>L.op)),y=this.strips.pick(e),w=new Map;for(const{op:L,on:k,lift:B,cy:F,delay:Q,link:X}of e.cuts)y.has(L)&&w.set(L,{...L,r:0,lift:B,base:k?.top??0,top:(k?.top??0)+B,cy:F,delay:Q,link:X,kind:"image",on:k,element:document.body});e.cuts=e.cuts.filter(L=>!w.has(L.op));for(const[L,{bare:k}]of y)(k||w.has(L))&&b.add(L);for(const[L,{from:k,to:B,background:F,doc:Q}]of d.entries()){const{top:X,end:Z}=m[L],ae={x:0,y:X-Fd,w:e.width,h:Z-X+Fd*2},Ie=e.ops.filter(P=>Qi(P,ae)&&!b.has(P)),Me=e.cuts.filter(P=>P.op.y+P.op.h/2>=k&&P.op.y+P.op.h/2<B),Ge=E1(F,e),ze=Ge[0]*.3+Ge[1]*.59+Ge[2]*.11>.5,Ve={...l,uMap:{value:null},uCuts:{value:null},uGround:{value:new it().setRGB(...Ge)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uClean:{value:null},uCleaned:{value:0},uDark:{value:ze?.26:.5},uTile:{value:new ee(ae.w,ae.y,ae.h)}},re=Me.length?od(Me,Math.min(2e3,c/this.density)):null,oe=`${k} ${B} ${ae.y} ${ae.h} ${e.width} ${this.density} ${F} ${Xl(Ie)} ${Me.length}`,we={...ae,from:k,to:B,background:F,doc:Q,ops:Ie,key:oe,packed:re,uniforms:Ve,meshes:[],map:null,cuts:null,was:null,stale:!1,clean:null},ke=v.get(oe);if(ke&&!ke.stale)[we.map,we.cuts]=[ke.map,ke.cuts],[ke.map,ke.cuts]=[null,null],this.dress(we);else if(!this.reduced&&this.open>.9&&!this.acts.all.length&&!Ie.some(P=>P.mover)){const P=i.tiles.find(z=>z.map&&!z.was&&z.from===k&&z.to===B&&z.w===ae.w&&z.y===ae.y&&z.h===ae.h&&!z.ops.some(H=>H.mover));P&&([we.was,P.map]=[P.map,null],Ve.uWas.value=we.was,Ve.uMix.value=0)}const Te=(P,z,H,te,pe,ie={})=>{const $=this.mesh(P,z,H,te,pe,ie);return h.push($),$};Te(Fr(a+e.gutter,k,B),Bl,zl,Ve,0);const De=new rd;for(const P of e.solids)P.y+P.h/2>=k&&P.y+P.h/2<B&&ad(De,f,P,a,P.link);if(De.position.length){const P=De.geometry();this.standing.push(P),we.meshes.push(Te(P,na,ra,Ve,3)),we.meshes.push(Te(P,na,ra,{...Ve,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Fh,stencilRef:0,stencilZPass:kh}))}if(re){const P=ld(re,a,z=>z.on&&z.on.link>=0?z.on.link:z.link);this.standing.push(P),we.meshes.push(Te(P,ud,dd,Ve,4,{transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:si,blendDst:jt,blendSrcAlpha:si,blendDstAlpha:jt}))}for(const P of we.meshes)P.visible=!!we.map;this.tiles.push(we)}const[S,E]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],_=L=>({...l,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new ee(1,0,1)},uGround:{value:new it().setRGB(...L)}}),T=[_(S),_(E)];h.push(this.mesh(Fr(a+e.gutter,-3200,0),Bl,zl,T[0],0)),h.push(this.mesh(Fr(a+e.gutter,e.height,e.height+3200),Bl,zl,T[1],0));const I=L=>new ee(...L[0]*.3+L[1]*.59+L[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const L=e.sections.map(k=>k.y).slice(0,sa);for(;L.length<sa;)L.push(-9999);h.push(this.mesh(Fr(V_,-40,e.height+40),X_,q_,{...l,uDot:{value:I(e.ground)},uTrack:{value:this.track},uStops:{value:L},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const A=[];this.carryOn=()=>[this.edgeColor(e,0),this.edgeColor(e,e.height-1)].forEach((L,k)=>{T[k].uGround.value.setRGB(...L),A[k]&&(A[k].value=I(L))});const N=this.view.width<768;if(this.settings.stars!==!1){const L=(F,Q,X,Z,ae,Ie={value:I(Z)})=>{A.push(Ie);const Me={value:e.width/Math.round(e.width/X)};h.push(this.mesh(Fr(a,F,Q),Y_,K_,{...l,uPitch:Me,uDot:Ie,...ae},.5,{transparent:!0,depthWrite:!1}))},k=Math.max(1,1.2/u);L(-3200,-4,(N?6.5:9)*k,S,{uTop:this.above,uEnd:{value:-4}});const B=e.height+6;L(B,e.height+3200,(N?5:6.5)*k,E,{uTop:this.below,uEnd:{value:B},uSince:this.arrived}),this.horizon()}h.push(...this.strips.build(e,l,Xl,y,w)),this.labels=n1(f,e,N,this.settings.shapes),this.things.set(U_(f));const U=f.geometry();this.standing.push(U),h.push(this.mesh(U,pd,fd,l,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...h),this.renderer.compile(this.scene,this.camera),this.root.remove(...i.objects),this.prints=this.prints.filter(L=>(L.geometry.dispose(),L.material.dispose(),!1));for(const L of i.trash)L.dispose();for(const L of i.tiles)this.strip(L),this.fade(L);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,s,a={},o=!1){const l=new Xn({glslVersion:hn,vertexShader:t,fragmentShader:i,uniforms:n,side:kt,...a});this.trash.push(l,e);const h=o?new mc(e,l):new Bt(e,l);return h.frustumCulled=!1,h.renderOrder=s,h}edgeColor(e,t){const i=document.createElement("canvas"),n=t>0?e.width/24:Math.min(24,e.width/24),s=t>0?Math.max(0,t+1-n*1.5):0;if(ea(i,{x:0,y:s,w:e.width,h:n},1/n,e.ops.filter(c=>(c.kind==="fill"||c.kind==="image"&&c.alpha>.5)&&!c.mover&&(c.w>e.width*.9||c.kind==="fill"&&c.w>e.width*.1&&c.paint===(t?e.parts.at(-1):e.parts[0]).background)&&c.y<=s+1&&c.y+c.h>=s+n-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:a}=i.getContext("2d").getImageData(0,0,i.width,1),o=c=>a.reduce((d,p,m)=>m%4===c?d+p:d,0)/i.width/255,l=[o(0),o(1),o(2)],h=Math.max(...l),u=h>.12&&h<.62&&e.ops.some(c=>c.kind==="image"&&c.w>e.width*.9&&c.y<=s+1&&c.y+c.h>=s+n-1)?.2:1;return l.map(c=>c*u)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.clean?.dispose(),e.clean=e.uniforms.uClean.value=null,e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}turned=-1e4;develop(e,t,i=!1,n=0){const{path:s,middle:a,tiles:o}=this,[l,h]=[a+s.top,a+s.bottom],u=g=>Math.max(0,l-g.to,g.from-h),c=performance.now(),d=o.filter(g=>(!g.map||g.stale)&&u(g)<=t).sort((g,f)=>u(g)-u(f));for(const g of d)if(this.paint(g),this.painted=performance.now(),this.painted-c>(n>0&&u(g)===0?n:e))break;const p=o.filter(g=>g.map),m=(this.view.width<768?26e6:72e6)/(this.density*this.density);let x=p.reduce((g,f)=>g+f.w*f.h,0);if(i&&!d.length){const g=o.filter(f=>!f.map||f.stale).sort((f,v)=>u(f)-u(v))[0];g&&x+g.w*g.h<m*.9&&(this.paint(g),this.painted=performance.now())}if(!(x<=m))for(const g of p.sort((f,v)=>u(v)-u(f))){if(x<=m||u(g)<300)break;x-=g.w*g.h,this.strip(g),this.dress(g)}}fine=e=>Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h);paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=this.fine(e),n=e.doc.createElement("canvas");if(ea(n,e,i,e.ops,e.background,t),e.map=this.texture(n,!1),e.packed){const s=e.doc.createElement("canvas");ju(s,e.packed,i,t),e.cuts=this.texture(s,!0)}this.dress(e)}texture(e,t){const i=new vc(e);return i.generateMipmaps=!0,i.minFilter=Pi,i.magFilter=St,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=hd(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new G_(e,t);const{path:i,camera:n,shared:s}=this;this.widen(performance.now()),n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),s.uClear.value=e.width>=1024?212/e.width*s.uScreen.value.x:0,s.uPath.value=i.table,s.uStart.value=i.start,s.uStep.value=i.step,s.uRange.value.set(i.top,i.bottom)}widen(e){const{path:t,view:i,scan:n,shared:s,widened:a}=this,o=Math.min(1,(e-a.at)/x1),l=1-(1-o)**3,h=a.from+(n.width-a.from)*l,u=o<1?h:n.width;s.uWide.value!==u/2&&(s.uWide.value=u/2,t.fit(i,hd(i,u+n.gutter*2)),s.uPath.value=t.table,s.uStart.value=t.start,s.uStep.value=t.step,s.uRange.value.set(t.top,t.bottom),this.horizon())}frames=[];painted=0;moved=-1e4;drawn=0;out=()=>{};start(){const e=new Promise(t=>this.out=t);return this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick)),e}keepClear(e){this.things.keepClear(e)}close(){this.out(),this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,s=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,s-n-12)-this.view.height/2-i)/(1-this.given/this.most)}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[n,s]=[t+this.scan.width/2,i+this.middle],a=this.scan.ops.find(({mover:o})=>o?.ride&&n>=o.box.x&&n<=o.box.x+o.box.w&&s>=o.box.y&&s<=o.box.y+o.box.h)?.mover.ride.window;return a&&a.scrollWidth>a.clientWidth+8&&/auto|scroll/.test(getComputedStyle(a).overflowX)?a:null}beneath(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0);return{x:t+this.scan.width/2+this.scan.left,y:i+this.middle-this.scan.parts[0].shift-this.scroller.top}}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e){const{left:t,top:i,right:n,bottom:s}=e.getBoundingClientRect();if(this.scan.ops.some(l=>l.mover?.slides&&e.contains(l.mover.element)))return!1;const a=this.scroller.top+this.scan.parts[0].shift,o=({x:l,y:h,w:u,h:c})=>l+u>t-this.scan.left&&l<n-this.scan.left&&h+c>i+a&&h<s+a;return!this.scan.cuts.some(l=>o(l.op))&&![...this.scan.solids,...this.riders()].some(l=>o(l)&&!(l.w>n-t&&l.h>s-i))}pick(e){if(this.open<.9)return Vl;const{scan:t,path:i}=this,n=t.width/2,s=h=>{const{x:u,s:c}=i.unproject(e.x,e.y,h);return{x:u+n,y:c+this.middle}},a=s(0),o=[...t.solids,...this.riders()].filter(h=>Math.abs(h.y+h.h/2-a.y)<h.h/2+60),l=[...new Set(o.map(h=>h.top))].sort((h,u)=>u-h);for(const h of l){const u=s(h),c=o.find(p=>p.top===h&&u.x>=p.x&&u.x<=p.x+p.w&&u.y>=p.y&&u.y<=p.y+p.h);if(!c)continue;const d=this.linkAt(u);return{link:d>=0?d:c.link,solid:c.link>=0?c:null}}return{link:this.linkAt(a),solid:null}}linkAt(e){let t=-1,i=1/0;if(this.scan.links.forEach((s,a)=>{const o=nl(s);o.w*o.h<i&&o.w>0&&e.x>=o.x&&e.x<=o.x+o.w&&e.y>=o.y&&e.y<=o.y+o.h&&([t,i]=[a,o.w*o.h])}),t>=0)return t;let n=v1;return this.scan.links.forEach((s,a)=>{const o=nl(s);if(o.w<=0||o.h>32||o.w>200)return;const l=Math.hypot(Math.max(o.x-e.x,0,e.x-o.x-o.w),Math.max(o.y-e.y,0,e.y-o.y-o.h));l<n&&([t,n]=[a,l])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+(this.path.lead-this.given*e)*this.open,e}get given(){return Math.min(this.path.lead,this.most*.5)}above={value:-1};below={value:1};horizon(){const{path:e,view:t,scan:i,given:n}=this;this.above.value=Math.min(-44,e.top+t.height/2+e.lead),this.below.value=Math.max(i.height+46,this.most+t.height/2+e.lead-n+e.bottom)}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now();this.acts.follow(e),this.acts.found.length&&this.onAct("new"),this.widen(t);const i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/p1:-i/f1;this.drawn<Hl&&++this.drawn===Hl?this.out():this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+(this.drawn<Hl?0:n))),this.open=this.wanted?w1(this.progress):_1(this.progress);const s=this.position(),a=this.reduced?1:1-Math.exp(-i/m1);this.scroll+=(s-this.scroll)*a,Math.abs(s-this.scroll)<.05&&(this.scroll=s);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/g1));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},h=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*h,this.lean.y+=(l.y-this.lean.y)*h,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const u=e-this.moved<140,c=b1(this.scan),d=this.progress===1&&!c&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:e-this.turned<3e3?24:5,this.progress<1||c?0:this.view.height*(u?.6:1.4),d,e-this.turned<3e3&&!u&&!c?140:0),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=u?Vl:this.pick(this.pointer)),this.hover(i);for(const f of this.tiles)f.was&&(f.uniforms.uMix.value=Math.min(1,f.uniforms.uMix.value+i/y1),f.uniforms.uMix.value===1&&this.fade(f));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:p}=this;p.uOpen.value=this.open,this.reduced||(p.uTime.value=(e-this.started)/1e3),this.open>.45&&(p.uSince.value=this.reduced?99:p.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const m=p.uTouch.value,x=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;x&&m.set(x.x,x.s+this.middle,m.z),m.z+=((x?1:0)-m.z)*h,p.uDone.value=this.done*this.scan.height,p.uScroll.value=this.middle,this.acts.playing.length&&this.acts.show(e,this.scan.left+this.scan.width/2,this.scan.parts[0].shift)&&this.onAct("done"),this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,acting:this.acts.playing.length>0&&this.acts.large,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const g=performance.now()-t;this.cost.frames++,this.cost.total+=g,this.cost.worst=Math.max(this.cost.worst,g),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Ul;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const s=n.id===t?1:0;if(this.reduced)n.amount=s;else for(let a=e/1e3;a>0;a-=.008){const o=Math.min(.008,a);n.speed+=((s-n.amount)*Wl*Wl-2*Wl*n.speed)*o,n.amount+=n.speed*o}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,s)=>n.set(this.hovers[s]?.id??-7,this.hovers[s]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return ea(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,Ei(t.ops).filter(s=>!s.mover),t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const b1=r=>r.ops.some(e=>e.mover&&pu(e.mover)),S1=(r,e)=>r==="mover"&&e?.again?e.at:r==="ride"||r==="live"||r==="pane"||r==="slides"||r==="element"||r==="on"?void 0:r==="turn"&&e?e.map(t=>Math.round(t*100)):e,Xl=r=>JSON.stringify(r.filter(e=>!e.idle),S1),kd=r=>`${r.width} ${r.height} ${r.links.length} ${Xl(r.ops)}`;function E1(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const ha=40,Fd=24,ql=1100;function T1(r){const[e,t]=[260,620],i=[...r.solids.map(a=>[a.y-3,a.y+a.h+3]),...r.cuts.map(a=>[a.op.y-3,a.op.y+a.op.h+3])].sort((a,o)=>a[0]-o[0]),n=[];for(const[a,o]of i){const l=n[n.length-1];l&&a<=l[1]?l[1]=Math.max(l[1],o):n.push([a,o])}const s=[];for(const a of r.parts){let o=a.from;for(;o<a.to;){let l=Math.min(a.to,o+t);a.to-l<120&&(l=Math.min(a.to,o+ql));const h=l<a.to&&n.find(([u,c])=>l>u&&l<c);h&&(h[0]>=o+e?l=h[0]:h[1]<=o+ql&&(l=h[1])),l=Math.min(a.to,l),s.push({from:o,to:l,background:a.background,doc:a.doc}),o=l}}return s}const Fr=(r,e,t)=>Bd(-r,r,e,t);function Bd(r,e,t,i){const n=Math.max(1,Math.ceil((i-t)/16)),s=new Float32Array(n*18);for(let o=0;o<n;o++){const l=t+(i-t)*o/n,h=t+(i-t)*(o+1)/n;s.set([r,l,0,r,h,0,e,h,0,r,l,0,e,h,0,e,l,0],o*18)}const a=new Dt;return a.setAttribute("position",new ft(s,3)),a}const R1=`
:host { all: initial; }
.root { --ink: #fafafa; --quiet: rgb(255 255 255 / 0.5); position: fixed; inset: 0; z-index: 2147483000; color: var(--ink); font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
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
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${xp}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,zd=r=>r.kind==="text"?r.text:r.kind==="image"?r.src:r.kind,Hd=420,A1=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,or=new Ky;let ca=null;const $l=()=>{const{style:r}=document.documentElement,e=["scrollbar-width","scrollbar-gutter"].map(i=>[i,r.getPropertyValue(i),r.getPropertyPriority(i)]),{overflowY:t}=getComputedStyle(document.documentElement);return window.innerWidth===document.documentElement.clientWidth&&document.documentElement.getBoundingClientRect().width>=window.innerWidth-.5?()=>{}:(t!=="hidden"&&r.setProperty("scrollbar-width","none","important"),r.setProperty("scrollbar-gutter","auto","important"),()=>{for(const[i,n,s]of e)n?r.setProperty(i,n,s):r.removeProperty(i);r.length||document.documentElement.removeAttribute("style")})},C1=()=>{const r=new CSSStyleSheet;return r.replaceSync("body,body *{view-transition-name:none!important}"),document.adoptedStyleSheets=[...document.adoptedStyleSheets,r],()=>{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==r)}},L1=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},ua=r=>(ca?.of!==r&&(ca={of:r,is:new g_(r,L1())}),ca.is);async function P1(r){const e=ua(r);await e.open();const t=e.read(new Rl(document,r),or);t&&await or.load(Ei(t.ops),8e3,()=>{})}class I1{constructor(e){this.settings=e,this.unbar=$l();const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new Rl(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(R1),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const s=o=>i.querySelector(o);this.root=s(".root"),this.track=s(".track"),this.length=s(".length"),this.list=s("ul"),this.back=s(".back"),this.back.querySelector("span").textContent=t.back,s("nav").setAttribute("aria-label",t.sections),s(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this}),this.acts=new jx(this.host,()=>this.scroller.top,this.reduced),this.stage=new M1(this.canvas,e,this.scroller,ua(e),or,this.reduced,this.acts),this.overlay=new f_(s(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new A_(s(".twins"),or,this.reduced),this.fronts=new x_(this.host),this.hovers=new __(()=>{this.pressed=performance.now(),this.again(!1,!0),this.waits.push(window.setTimeout(()=>this.again(!1,!0),320))}),this.panes=new _p(i,this.back.parentElement,this.reduced),document.body.append(this.host);const a=Ht(document.body);a!==1&&this.host.style.setProperty("zoom",String(1/a))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;acts;overlay;panes;fronts;hovers;twins;scroller;abort=new AbortController;observers=[];reduced=A1();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};unbar;rename=C1();closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted||(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=s=>{t.draw(s),this.twins.draw(s),this.panes.draw(s,e.frames),this.root.dataset.phase==="open"&&this.hovers.over(e.scan.links[s.hit.link]?.element??null),this.root.toggleAttribute("data-hot",s.hit.link>=0||!!this.over&&!!this.panes.at(this.over))},t.onActive=s=>{this.list.querySelectorAll("button").forEach((a,o)=>o===s?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))},e.onAct=s=>s==="done"?this.finish():this.begin(),e.onShape=()=>this.again(!1,!0),e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),await e.start(),this.abort.signal.aborted||this.root.dataset.phase!=="loading")?!1:(this.root.dataset.phase="open",this.missed&&this.again(!0),this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.sweeps=1,this.sweep(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}sweeping=!1;sweeps=0;sweep=async()=>{const{scroller:e,track:t}=this;if(this.sweeping||this.waking||this.sweeps<1||this.late())return;const i=window.innerHeight*.85;if(e.most<40)return;this.sweeps--,this.sweeping=!0,Ns(1500);let n=e.top,s=!1;const a=performance.now(),o=()=>new Promise(l=>requestAnimationFrame(l));await o(),await o(),e.top<n-i/3&&(n=e.top);for(let l=n>i/2?0:i,h=0;h<15;l+=i,h++){const u=e.most;if(e.to(Math.min(l,u)),this.put=e.top,this.walked=performance.now(),await o(),await o(),Ru(e),this.abort.signal.aborted)return;if(Math.abs(e.top-this.put)>i/3&&([n,s]=[e.top,!0]),l>=u||performance.now()-a>1200||this.went>a)break}!s&&this.root.dataset.phase==="open"&&(n=Math.min(t.scrollTop,e.most)),e.to(n),this.put=e.top,this.walked=performance.now(),await o(),this.sweeping=!1,s&&(this.jump=n,this.land())};settledIn=-1e4;async arrived(){if(this.late())return;const e=this.went;if(await this.sweep(),!(e!==this.went||this.abort.signal.aborted||this.settledIn===e)){if(this.acts.leaves||this.sweeping||this.waking)return void this.waits.push(window.setTimeout(()=>e===this.went&&void this.arrived(),900));this.settledIn=e,this.unbar(),this.unbar=$l(),this.stage.loosen()&&this.again(!1,!0)}}woken=0;walked=-1e4;strolling=!1;wake=async()=>{const{scroller:e}=this,t=performance.now();if(this.sweeping||this.late()||t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,n=e.top,s=Math.min(e.most,i*14);if(s<40)return;Ns(2e3);const a=h=>{e.to(h),this.put=e.top,this.walked=performance.now()};this.waking=this.strolling=!0,n>i/2&&!this.gone&&(a(0),await new Promise(h=>setTimeout(h,400)));const o=h=>h.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(h=>{const{top:u,bottom:c,width:d,height:p}=h.getBoundingClientRect();return c>0&&u<window.innerHeight&&d>80&&p>60&&o(h)>3&&o(h)<200});for(const h of[!1,!0]){if(h&&l.filter(c=>!c.isConnected||o(c)<2).length<2)break;this.waking=!h;let u=h?i:Math.max(i,this.gone);for(;u<s+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.moved>t||this.pressed>t||performance.now()-t>(h?9e3:1500));u+=i)if(a(Math.min(u,s)),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),Ru(e),!!h){if(await new Promise(c=>setTimeout(c,320)),this.moved>t||this.pressed>t)break;this.stage.glance(),this.again(!1,!0)}h||(this.gone=u<s+i?u:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),(this.pressed<t||Math.abs(e.top-this.put)<1)&&a(this.moved>t||this.pressed>t?Math.min(this.track.scrollTop,e.most):n);for(const h of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0),!(h<1e3||this.sweeping||!this.strolling)&&(this.strolling=!1,performance.now()-this.moved>300&&this.sync())},h))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),clearTimeout(this.naming),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),u_(),this.panes.dispose(),this.fronts.dispose(),this.hovers.dispose(),this.stage.dispose(),this.acts.dispose(),Lt.at=Vs.at=null,this.host.remove(),this.unbar(),this.rename(),ca?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(s=>s.name);[...t.querySelectorAll(".name")].map(s=>s.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((s,a)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=s,o.querySelector("button").addEventListener("click",()=>this.goTo(a)),a===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const n=[t,this.back].map(s=>s.getBoundingClientRect()).filter(s=>s.width);e.keepClear(n.map(s=>({x0:s.left,y0:s.top,x1:s.right,y1:s.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(s=>s.getBoundingClientRect()).filter(s=>s.width).map(s=>({x:s.x+s.width/2,y:s.y+s.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;missed=!1;again=(e=!1,t=!1,i=0)=>{if(this.ready&&this.root.dataset.phase==="loading"&&(this.missed=!0),!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const n=performance.now(),s=n+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-n):e?140:350*2**this.busy));this.timer&&this.due<=s&&!e||(clearTimeout(this.timer),this.due=s,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&(this.coming||this.acts.busy)&&this.kept<50)return this.kept++,this.again(e,t,90);if(this.kept=0,this.sweeping||this.waking&&this.stage.scan?.scene)return this.again(e,t,40);if(!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const a=performance.now()-this.moved,o=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<Hd;if(o()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,Hd-a),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const l=this.scroller.root;this.scroller.renew(this.settings.scroller)&&(this.grown?.unobserve(l),this.grown?.observe(this.scroller.root));const h=performance.now(),u=this.stage.refresh(e,o);this.watch?.takeRecords();const c=await u;if(c===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-h,this.busy=c&&!e&&!t?Math.min(5,this.busy+1):0,c&&this.arrange(),this.land(),c&&performance.now()-this.went<(this.settledIn===this.went?5e3:2e4)&&this.arrived()},s-n))};begin(){const{acts:e,stage:t}=this;if(this.sweeping)return;if(this.waking||this.root.dataset.phase!=="open")return e.clear(e.found);const i=e.found.filter(n=>t.shows(n.element));i.length&&t.set(i),e.found.length&&!e.leaves&&this.arrive()}coming=!1;async arrive(){if(this.coming)return;this.coming=!0,clearTimeout(this.timer),this.timer=0,this.changed=!1;const e=this.stage.refresh();this.watch?.takeRecords();const t=await e;this.lastRead=performance.now(),this.coming=!1,t&&this.arrange(),this.land(),performance.now()-this.went<(this.settledIn===this.went?5e3:2e4)&&this.arrived()}finish(){if(this.acts.all.some(e=>e.leaving))return void this.arrive();this.acts.clear(),this.stage.act(),this.again(!1,!0)}jump=-1;land(){this.jump<0||(this.track.scrollTo({top:this.jump,behavior:"instant"}),this.jump=-1)}went=-1e4;moveOn(){if(this.address===location.href)return;const[e,t]=[new URL(this.address),location];if(this.address=location.href,e.pathname===t.pathname&&e.search===t.search)return;this.went=this.stage.turned=performance.now(),this.busy=this.named=0,this.stage.hold(),this.acts.wake(3e3),this.overlay.leave(),this.sweeps=3;const i=this.stage.scan.ops.flatMap(n=>n.kind==="text"&&n.element&&n.text.trim().length>2&&!n.element.closest("nav,header,footer")?[[n.element,n.text.trim()]]:[]);this.old=i.length>5?i.slice(0,60):null,this.rewake()}old=null;late(){const{old:e}=this;if(!e)return!1;const t=performance.now();return t-this.went<3e4&&e.filter(([i,n])=>i.isConnected&&i.textContent.includes(n)).length>e.length*.7?!0:(this.old=null,t-this.went>300&&(this.went=this.stage.turned=t,this.sweeps=3,this.rewake()),!1)}settle(e){if(mu(e)||this.stage.carries(e))return!1;const t=Bx(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"&&this.named<3&&e.closest("h1,h2")&&(clearTimeout(this.naming),this.naming=window.setTimeout(()=>{this.named++,this.again(!0,!0)},900)),t==="known"}naming=0;named=0;answer(e=!1){Ns(1500),this.acts.wake(),this.pressed=performance.now(),this.waking=this.strolling=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),e||this.again(!1,!0);const{scan:t}=this.stage,i=new Set(t.ops.map(zd));this.waits.push(window.setTimeout(()=>{const n=this.scroller.top+this.stage.scan.parts[0].shift;(this.stage.scan===t?[]:this.stage.scan.ops.filter(s=>!s.mover&&!i.has(zd(s))&&(s.y>n+window.innerHeight||s.y+s.h<n))).length>3&&this.rewake()},1100));for(const n of e?[900,1600]:[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),n))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&pu(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&gu(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}kept=0;held=0;watch;grown;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:s}=this,{signal:a}=this.abort;n.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,Ns(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync();const A=t.scan?.known;if(A&&(A.from>0&&n.scrollTop<A.from+innerHeight*6||n.scrollTop>A.to-innerHeight*8))return this.again(!1,!0);(this.changed||document.getAnimations().some(N=>N.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:a,passive:!0}),window.addEventListener("scroll",A=>{if(A.target!==(s.inner?s.root:document))return;const N=s.top<1&&this.put>40&&performance.now()-this.pressed<4e3&&!this.sweeping;if(this.fronts.open||Math.abs(s.top-this.put)<1||!N&&(this.sweeping||this.strolling||performance.now()-this.walked<500))return;this.put=-1;const U=performance.now(),L=Math.abs(s.top-Math.min(n.scrollTop,s.most));if(!(L<=1||U-this.hands<300)){if(this.moveOn(),U-this.went<1200){if(this.acts.leaves)return n.scrollTo({top:s.top,behavior:"instant"});this.jump=s.top,this.waits.push(window.setTimeout(()=>this.land(),1500));return}L>140&&(this.gliding=U+900),n.scrollTo({top:s.top,behavior:U<this.gliding&&!this.reduced?"smooth":"instant"})}},{signal:a,capture:!0,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const A of["wheel","touchmove"])e.addEventListener(A,o,{signal:a,passive:!0});const l=A=>({x:A.clientX,y:A.clientY});let h=null,u=0;const c=(A,N)=>{const U=h??t.scrolls(N);U&&(h||U.style.setProperty("scroll-snap-type","none"),h=U,U.scrollBy({left:A,behavior:"instant"}),clearTimeout(u),u=window.setTimeout(()=>{h=null,U.style.removeProperty("scroll-snap-type")},180))},d=(A,N,U)=>{if(this.scroller.most>=4||this.fronts.open)return;const{x:L,y:k}=t.beneath(l(A)),B=document.elementsFromPoint(L,k).find(Q=>!this.host.contains(Q))??document.body;let F=B;for(;F&&!(F.scrollHeight>F.clientHeight+4&&/auto|scroll/.test(getComputedStyle(F).overflowY));)F=F.parentElement;B.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,composed:!0,deltaX:N,deltaY:U,clientX:L,clientY:k,view:window}))&&F&&F!==document.documentElement&&F!==document.body&&F.scrollBy({top:U,behavior:"instant"})};e.addEventListener("wheel",A=>{Math.abs(A.deltaX)>Math.abs(A.deltaY)*1.2&&c(A.deltaX,l(A)),d(A,A.deltaX,A.deltaY)},{signal:a,passive:!0});let p=null;e.addEventListener("touchstart",({touches:[A]})=>p={x:A.clientX,y:A.clientY,sideways:!1},{signal:a,passive:!0}),e.addEventListener("touchmove",({touches:[A]})=>{if(!p)return;const[N,U]=[A.clientX-p.x,A.clientY-p.y];!p.sideways&&Math.abs(N)<Math.max(8,Math.abs(U)*1.5)||(c(-N,{x:p.x,y:p.y}),p={x:A.clientX,y:A.clientY,sideways:!0})},{signal:a,passive:!0}),n.addEventListener("pointerdown",o,{signal:a});let m=0,x=0;window.addEventListener("keydown",()=>this.fronts.expect(),{signal:a,capture:!0}),window.addEventListener("keydown",A=>{const N=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(A.key)&&(A.key!==" "||N)||(o(),A.ctrlKey||A.metaKey||A.altKey||A.defaultPrevented))return;A.preventDefault();const U=n.scrollHeight-n.clientHeight,L=n.clientHeight*.875,k=A.timeStamp-x<400?m:n.scrollTop,B={ArrowUp:-40,ArrowDown:40,PageUp:-L,PageDown:L," ":A.shiftKey?-L:L,Home:-U,End:U}[A.key];m=Math.max(0,Math.min(U,k+(A.key==="Home"||A.key==="End"?B*2:B))),x=A.timeStamp,n.scrollTo({top:m,behavior:this.reduced?"instant":"smooth"})},{signal:a,capture:!0});const g=A=>A.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",A=>{if(A.pointerType!=="mouse")return;this.stirred=performance.now();const N=l(A),U=i.noteAt(N);this.over=g(A)?null:N,t.setPointer(g(A)||U?null:N),U?t.point(U.link):g(A)&&t.point(-1)},{signal:a}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:a});for(const A of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(A,N=>N.stopPropagation(),{signal:a,passive:!0});for(const A of["click","auxclick"])e.addEventListener(A,N=>{if(g(N)||A==="auxclick"&&N.button!==1)return;const U=l(N),L=A==="click"&&this.panes.at(U);if(L)return this.panes.bring(L);this.press(i.noteAt(U)?.link??t.pick(U).link,N)},{signal:a});document.addEventListener("click",()=>this.acts.wake(),{signal:a,capture:!0}),document.addEventListener("focusin",A=>{if(this.host.contains(A.target))return;t.setPointer(null);const N=t.scan.links.findIndex(L=>L.element===A.target);t.point(N);const U=t.scan.links[N]&&nl(t.scan.links[N]);U?.w&&n.scrollTo({top:U.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:a});const f=A=>{A.key!=="Escape"||A.defaultPrevented||this.fronts.open||(this.panes.inFront?this.panes.release():this.close())};this.host.addEventListener("keydown",f,{signal:a}),window.addEventListener("keydown",A=>A.target!==this.host&&f(A),{signal:a});const v=new ResizeObserver(()=>{const A=`${e.clientWidth} ${e.clientHeight} ${s.height}`;if(A===b)return;const N=!b;b=A;const U=`${e.clientWidth} ${e.clientHeight}`;!N&&U!==y&&this.panes.dispose(),y=U,ua(this.settings).resize(),N||this.again(!0)});let b="",y="";v.observe(e),v.observe(document.body),s.inner?v.observe(s.root):v.observe(document.documentElement),this.grown=v;const w=new MutationObserver(A=>{if(this.moveOn(),this.late(),this.root.dataset.phase==="open"&&!this.waking)for(const U of A)this.host.contains(U.target)||this.fronts.own(U)||(U.addedNodes.length?this.acts.enter(U.addedNodes):U.attributeName==="style"&&!this.follows.has(U.target)&&this.acts.note(U.target));const N=A.filter(U=>this.panes.own(U)||this.fronts.own(U)?!1:U.attributeName!=="style"||U.target===document.documentElement?!0:this.host.contains(U.target)||Jd(U.target)||Bi.has(U.target)?!1:Us(U.target)?!0:this.follows.has(U.target)?!1:(Jx(U.target)&&this.again(!1,!0),!Qx(U.target))).filter(U=>{const L=U.target.nodeType===1?U.target:U.target.parentElement;return!L||this.host.contains(L)||L===document.documentElement||L===document.body?!0:!this.settle(U.type==="childList"?L.firstElementChild??L:L)});N.some(U=>!this.host.contains(U.target)&&!U.target.closest?.("[data-curved-3d-ignore]"))&&this.again(!1,performance.now()-this.went<1200&&N.some(U=>U.type==="childList"))});this.watch=w;const S=()=>{w.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),w.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})};S();let{body:E}=document;const _=new MutationObserver(()=>{if(document.body===E||!document.body)return;v.unobserve(E),{body:E}=document;const{scrollTop:A}=n;E.append(this.host),w.disconnect(),S(),v.observe(E),this.unbar=$l(),s.renew(this.settings.scroller),this.moveOn(),this.acts.enter(E.childNodes),n.scrollTo({top:this.went>performance.now()-200?s.top:A,behavior:"instant"}),n.focus({preventScroll:!0}),this.again(!1,!0)});_.observe(document.documentElement,{childList:!0}),this.observers.push(_);const T=new WeakMap,I=window.setInterval(()=>{for(const A of this.stage.scan?.ops??[]){if(A.kind!=="image"||A.live?.tagName!=="CANVAS"||A.turn||!A.live.isConnected)continue;const N=A.live.getBoundingClientRect().width,U=T.get(A.live)??{was:N,times:0};T.set(A.live,U),!(Math.abs(U.was-N)<4||U.times>3)&&(Object.assign(U,{was:N,times:U.times+1}),this.again(!1,!0))}ey()&&this.again(!1,!0);for(const A of document.getAnimations()){const{effect:N}=A,{target:U,pseudoElement:L}=N??{};gn(A)&&U&&!L&&!this.host.contains(U)&&N.getComputedTiming().iterations!==1/0&&this.settle(U)}},300);for(const A of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])document.addEventListener(A,N=>{this.host.contains(N.target)||Us(N.target)||(this.acts.wake(200),!(N instanceof TransitionEvent&&this.follows.has(N.target)&&/transform|translate|scale|opacity/.test(N.propertyName))&&(N instanceof TransitionEvent&&!/transform|translate|height|opacity|display|filter/.test(N.propertyName)||this.again(!1,!0)))},{signal:a,passive:!0});document.addEventListener("scroll",A=>{const N=A.target;N.nodeType===1&&N!==s.root&&!this.host.contains(N)&&oy(N)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.addEventListener("transitionrun",A=>{const N=A.target;A.propertyName==="opacity"&&!this.host.contains(N)&&ly(N)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.addEventListener("load",A=>{const{currentSrc:N}=A.target;N&&or.retry(N)},{signal:a,capture:!0}),o_(()=>this.again(!1,!0)),document.addEventListener("playing",A=>{!this.host.contains(A.target)&&!Ei(t.scan.ops).some(N=>N.kind==="image"&&!!N.live&&l_(N.live)===A.target)&&this.again(!1,!0)},{signal:a,capture:!0}),this.observers.push(v,w,{disconnect:()=>clearInterval(I)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:n,field:s}=i;if(s&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:a,metaKey:o,shiftKey:l,altKey:h,button:u}=t;if(n.ownerDocument!==document){const d=n.closest("a[href]");if(!d)return n.click(),this.answer();const p=document.createElement("a");return p.href=d.href,p.target=d.target,p.rel=d.rel,document.body.append(p),p.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:a,metaKey:o,shiftKey:l,altKey:h,button:u})),p.remove()}this.tap(n,t);const c=n.closest("a[href]");this.answer(!!c&&c.origin===location.origin&&c.pathname!==location.pathname)}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:s,button:a}){this.fronts.expect();const o=e.getBoundingClientRect(),l={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:s,button:a,clientX:o.x+o.width/2,clientY:o.y+o.height/2},h={...l,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...h,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...l,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",h)),e.dispatchEvent(new MouseEvent("mouseup",l)),e.dispatchEvent(new MouseEvent("click",l))}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const a of t.solids)n[a.kind]=(n[a.kind]??0)+1;const s=ua(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(a=>({name:a.name,at:Math.round(a.y),lines:a.targets.map(o=>[Math.round(o.x),Math.round(o.y)])})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...or.blocked]},notes:[...new Set(t.remarks),...s.map(a=>`page not opened: ${a}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{I1 as View,P1 as warm};
