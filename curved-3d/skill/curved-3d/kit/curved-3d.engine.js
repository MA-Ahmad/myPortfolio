/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Un=new WeakMap,cn=new WeakSet,Ro=new WeakMap,sp=9e3,lp=r=>performance.now()-(Ro.get(r)??-1e6)<sp,hp=r=>[r,...r.children].some(e=>cn.has(e)),cp=r=>{const e=Co.get(r);return Un.get(r)??(e&&pr(r)?e:r)},up=420,dp=6e3,pp=[90,700,1600,3200];let Li=null;function mh(r,e){if(e.every((i,n)=>n%4!==3||i===0))return!0;if(r.tagName!=="CANVAS"||!e.every((i,n)=>i===(n%4===3?255:0)))return!1;const t=r;try{return t.getContext("2d")?!1:!(t.getContext("webgl2")??t.getContext("webgl"))?.getContextAttributes()?.preserveDrawingBuffer}catch{return!1}}function pr(r){Li??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Li.clearRect(0,0,24,24);try{return Li.drawImage(r,0,0,24,24),mh(r,Li.getImageData(0,0,24,24).data)}catch{return!1}}const Co=new WeakMap;function fp(r,e){const t=r.width*r.height;if(!t||Un.has(r)||cn.has(r))return r;const i=Co.get(r);if(!e)return i&&pr(r)?i:r;if(t>4e6||pr(r))return r;const n=i&&i.width===r.width&&i.height===r.height?i:Object.assign(document.createElement("canvas"),{width:r.width,height:r.height}),a=n.getContext("2d");return a.clearRect(0,0,n.width,n.height),a.drawImage(r,0,0),Co.set(r,n),r}const gh=new WeakMap;function mp(r,e){if(!r.width||!r.height||!r.isConnected)return!1;Li??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Li.clearRect(0,0,24,24);let t;try{Li.drawImage(r,0,0,24,24),{data:t}=Li.getImageData(0,0,24,24)}catch{return Li=null,!1}if(mh(r,t))return!1;const i=String.fromCharCode(...t);if(gh.get(r)===i&&!e)return!1;gh.set(r,i);const n=Un.get(r)??(cn.has(r)||Ro.has(r)?document.createElement("canvas"):null);if(n){(n.width!==r.width||n.height!==r.height)&&([n.width,n.height]=[r.width,r.height]);const a=n.getContext("2d");a.clearRect(0,0,n.width,n.height),a.drawImage(r,0,0),Un.set(r,n)}return!0}function gp(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||Un.has(t)||cn.has(t)||lp(t))return;cn.add(t);const i=t;return!i.width||!i.height||!pr(i)?void cn.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let o=!1;const s=[i,i.parentElement].filter(f=>f!==null),l=s.map(f=>f.getAttribute("style")),h=()=>s.forEach((f,g)=>l[g]===null?f.removeAttribute("style"):f.setAttribute("style",l[g])),u=()=>{o||(o=!0,cn.delete(i),p.disconnect(),h(),n())};let c=!0;const d=()=>{if(o||pr(i))return;const f=document.createElement("canvas");[f.width,f.height]=[i.width,i.height],f.getContext("2d").drawImage(i,0,0),Un.set(i,f),c||e(i),u()},p=new a.ResizeObserver(()=>{d(),a.requestAnimationFrame(d)});s.forEach(f=>p.observe(f));const m=()=>{o||a.requestAnimationFrame(()=>{d(),setTimeout(m)})};m();const v=()=>{if(!o){a.dispatchEvent(new a.Event("resize"));for(const f of s)f!==i&&(f.style.width=`${f.getBoundingClientRect().width-1}px`);setTimeout(()=>!o&&h(),90)}};for(const f of pp)setTimeout(v,f);setTimeout(()=>{c=!1,n()},up),setTimeout(()=>{o||Ro.set(i,performance.now()),u()},dp)})}))}const vh=33,vp=300,xh=4,Lo=8,xp=24e6,Po=()=>window.ImageDecoder;class yp{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>xp)throw new Error;const n=this.decoder=new(Po())({data:i,type:"image/gif"});if(await Promise.all([n.tracks.ready,n.completed]),this.count=n.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:n}=this;n.width!==i.displayWidth&&([n.width,n.height]=[i.displayWidth,i.displayHeight]);const a=n.getContext("2d");a.clearRect(0,0,n.width,n.height),a.drawImage(i,0,0);const o=(i.duration??0)/1e3;this.due=performance.now()+(o>10?o:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class _p{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.group||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||An(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!Po()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),n=[];for(const a of e.filter(o=>o.next<=t).sort((o,s)=>o.next-s.next)){if(performance.now()-i>xh)break;const{op:o}=a;if(!o.live){let l=this.reels.get(o.src);l||this.reels.set(o.src,l=new yp(o.src)),l.dead?a.next=1/0:l.turn(t)&&(a.time=t,a.paint({...o,src:"",live:l.canvas}),a.next=t+a.cost*Lo);continue}if(o.live.tagName==="CANVAS"){n.push(a);continue}const s=o.live;E_(s),a.next=t+Math.max(vh,a.cost*Lo),!(s.readyState<2||a.ready&&s.currentTime===a.time)&&(a.time=s.currentTime,a.paint(o))}!n.length||this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const a=performance.now();for(const o of n){if(performance.now()-a>xh)break;const s=performance.now(),l=mp(o.op.live,!o.ready);o.rest=l?0:o.rest+1,o.next=s+(o.rest>6?vp:Math.max(vh,o.cost*Lo)),l&&o.paint(o.op)}})))}}const Yr=new WeakMap,yh=(r,e)=>{const[t,i]=[r.x+r.w/2,r.y+r.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},Kr=(r,e)=>Math.abs(r.w-e.w)<8&&Math.abs(r.h-e.h)<8,wp=(r,e)=>{const[t,i]=[Math.max(r.y,...r.clips.map(o=>o.y)),Math.max(r.x,...r.clips.map(o=>o.x))],[n,a]=[Math.min(r.y+r.h,...r.clips.map(o=>o.y+o.h)),Math.min(r.x+r.w,...r.clips.map(o=>o.x+o.w))];return n-t>e.h*1.6||a-i>e.w*1.6},Mp=(r,e)=>{const t=r.mover?.element??r.element;return!t||e.contains(t)||t.contains(e)},bp=(r,e)=>yh(r,e)&&!wp(r,e)&&!Kr(r,e)&&r.clips.every(t=>t.x<r.x+r.w&&t.x+t.w>r.x&&t.y<Math.min(r.y+r.h,e.y+e.h)&&t.y+t.h>Math.max(r.y,e.y));function _h(r,e,t){if(!e&&!t)return r;const i=a=>({...a,x:a.x+e,y:a.y+t}),n={...i(r),clips:r.clips.map(i),masks:r.masks?.map(i)};return n.kind==="text"&&(n.over&&=i(n.over),n.baseline+=t,n.lines=n.lines.map(a=>({...a,y:a.y+t}))),n}function Sp(r){const e=r.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=g=>{for(;g;g=g.on)if(g===t)return!0;return!1},n=r.ops.filter(g=>bp(g,t)&&Mp(g,t.element)),a=r.solids.filter(g=>g!==t&&i(g)),o=r.cuts.filter(g=>i(g.on)),s=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:n.flatMap(g=>g.mover?.again?g.mover.ops:g.mover?[]:[g]),solids:a,cuts:o,bare:0}),l=Yr.get(t.element),h=performance.now(),u=n.reduce((g,w)=>g+(w.mover?w.mover.ops.length:1),0)+a.length+o.length;if(u&&(!l||!Kr(l,t)||u>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){Yr.set(t.element,s());continue}if(!l||!Kr(l,t))continue;const c=t.element.getBoundingClientRect();if(!(c.bottom>0&&c.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(h-(l.bare||=h)>1200){u?Yr.set(t.element,s()):Yr.delete(t.element);continue}if(u){const[g,w,S]=[new Set(n),new Set(a),new Set(o)];r.ops=r.ops.filter(_=>!g.has(_)),r.solids=r.solids.filter(_=>!w.has(_)),r.cuts=r.cuts.filter(_=>!S.has(_))}const[d,p]=[t.x-l.x,t.y-l.y],m=new Map;for(const g of l.solids)m.set(g,{...g,x:g.x+d,y:g.y+p,cy:g.cy+p,link:t.link});for(const g of m.values())g&&(g.on=m.get(g.on)??t);let v=-1;r.ops.forEach((g,w)=>{yh(g,t)&&Kr(g,t)&&(v=w)});const f=new Map(l.ops.map(g=>[g,_h(g,d,p)]));r.ops.splice(v+1||r.ops.length,0,...f.values()),r.solids.push(...m.values()),r.cuts.push(...l.cuts.map(g=>({...g,op:f.get(g.op)??_h(g.op,d,p),cy:g.cy+p,link:t.link,on:m.get(g.on)??t})))}}const Vt=r=>r?.currentCSSZoom||1;function ve(r,e){const t=r.ownerDocument.defaultView.getComputedStyle(r,e),i=Vt(r);if(i===1||r.ownerSVGElement)return t;const n=a=>a.includes("px")?a.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(o,s)=>`${parseFloat(s)*i}px`):a;return new Proxy(t,{get:(a,o)=>{const s=Reflect.get(a,o,a);return typeof s=="string"?n(s):o==="getPropertyValue"?l=>n(a.getPropertyValue(l)):typeof s=="function"?s.bind(a):s}})}const wh=({ops:r,solids:e})=>r.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(n=>t.x>=n.x-1&&t.y>=n.y-1&&t.x+t.w<=n.x+n.w+1&&t.y+t.h<=n.y+n.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(n=>n.top))}]}),Zr=new WeakMap,Jr=new WeakSet,Ep=r=>Zr.get(r),Tp=r=>Jr.has(r),Ap=(r,{w:e,h:t})=>r.ownerDocument===document&&"showPopover"in r&&!r.hasAttribute("popover")&&e>=160&&t>=90,Rp=r=>1-(1-r)**3,Mh=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},bh=r=>1-Mh(-.05,.17,r)*(1+(.78-1)*Mh(.72,1.05,r)),Cp=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${bh(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,Lp=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${(1-bh(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function Sh(r,e,t,[i,n,a,o]){const[s,l,h,u]=[n.x-a.x,o.x-a.x,n.y-a.y,o.y-a.y],[c,d]=[i.x-n.x+a.x-o.x,i.y-n.y+a.y-o.y],p=s*u-l*h||1e-9,m=(c*u-l*d)/p,v=(s*d-c*h)/p,[f,g,w]=[(n.x-i.x+m*n.x)/r,(n.y-i.y+m*n.y)/r,m/r],[S,_,y]=[(o.x-i.x+v*o.x)/t,(o.y-i.y+v*o.y)/t,v/t];return`matrix3d(${[f,g,0,w,S,_,0,y,0,0,1,0,i.x-S*e,i.y-_*e,0,1-y*e].map(x=>x.toFixed(9)).join(",")})`}class Pp{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(Jr.has(e.target)||Zr.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>Zr.has(i))}set(e,t,i){const{style:n}=e.frame,a=e.ours.get(t);a?a.mine=i:e.ours.set(t,{value:n.getPropertyValue(t),priority:n.getPropertyPriority(t),mine:i}),n.setProperty(t,i,"important"),e.ours.get(t).mine=n.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[n,a]=[e.offsetWidth,e.offsetHeight],o=document.createElement("div");for(const u of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])o.style.setProperty(u,i.getPropertyValue(u));Object.assign(o.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${n}px`,height:`${a}px`,maxWidth:"100%",pointerEvents:"none"}),o.setAttribute("aria-hidden","true");const s=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(u=>[u,i.getPropertyValue(u)]),l={frame:e,place:o,box:t,w:n,h:a,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};Zr.set(o,e),Jr.add(e);for(const[u,c]of s)c&&this.set(l,u,c);const h={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${n}px`,height:`${a}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[u,c]of Object.entries(h))this.set(l,u,c);e.after(o),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:n,ours:a,watch:o}=e;o.disconnect(),n.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[s,{value:l,priority:h,mine:u}]of a)t.style.getPropertyValue(s)!==u||!t.style.getPropertyPriority(s)||(l?t.style.setProperty(s,l,h):t.style.removeProperty(s));i.remove(),Jr.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:n,seen:a}]of this.panes)if(!(a<.5||n.length<4)&&n.every((o,s)=>(n[(s+1)%4].x-o.x)*(t-o.y)-(n[(s+1)%4].y-o.y)*(e-o.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const n=this.fit(i,t);i.h*n>t.height-88&&this.set(i,"height",`${(t.height-88)/n}px`)}fit({w:e,h:t},i){const n=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(n,(i.height-150)/t),i.width<768?n:Math.min(n,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:n,view:a},o){const s=performance.now(),l=Math.min(50,s-this.last);if(this.last=s,!o.length&&!this.panes.size)return;const h=new Map(o.map(u=>[u.frame,u]));for(const u of[...this.panes.values()])(!u.frame.isConnected||!u.place.isConnected||!h.has(u.frame))&&(this.front===u&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(u));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[u,{box:c,h:d}]of h){n===1&&!this.panes.has(u)&&u.isConnected&&this.lift(u,c);const p=this.panes.get(u);if(!p)continue;p.box=c;const m=this.front===p,v=Math.max(c.y,i+t.top-60),f=Math.min(c.y+c.h,i+t.bottom+60),g=f-v>8,w=m||g&&n>.98?1:0;if(p.seen=this.reduced?w:w>p.seen?Math.min(1,p.seen+l/260):n<1?Math.max(0,p.seen-l/120):w,this.set(p,"opacity",p.seen.toFixed(3)),this.set(p,"visibility",p.seen>0?"visible":"hidden"),p.veil.style.visibility=p.seen>0&&!m?"visible":"hidden",!g&&!m)continue;const[S,_]=g?[v,f]:[c.y,c.y+c.h],y=(T,A)=>t.project(T-e.width/2,A-i,d);let x=[y(c.x,S),y(c.x+c.w,S),y(c.x+c.w,_),y(c.x,_)];const[E,M]=[(S-c.y)/c.h*p.h,(_-S)/c.h*p.h];if(m){const T=this.fit(p,a),[A,R]=[(a.width-p.w*T)/2,Math.max(72,(a.height-p.h*T)/2+22)],P=[[0,E],[p.w,E],[p.w,E+M],[0,E+M]],I=Rp(this.near);x=x.map((D,k)=>({x:D.x+(A+P[k][0]*T-D.x)*I,y:D.y+(R+P[k][1]*T-D.y)*I}))}p.quad=x,this.set(p,"transform",Sh(p.w,E,M,x)),p.veil.style.clipPath=`polygon(${x.map(T=>`${T.x.toFixed(1)}px ${T.y.toFixed(1)}px`).join(",")})`,p.veil.style.opacity=p.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const Io="186",Ip=0,Eh=1,Up=2,Qr=1,Np=2,fr=3,un=0,Ot=1,Ft=2,Pi=0,mr=1,Th=2,Ah=3,Rh=4,Nn=5,li=100,Dp=101,kp=102,Op=103,Fp=104,Bp=200,hi=201,zp=202,Hp=203,Ch=204,Zt=205,Vp=206,Wp=207,Gp=208,Xp=209,jp=210,qp=211,$p=212,Yp=213,Kp=214,Uo=0,No=1,Do=2,gr=3,ko=4,Oo=5,Fo=6,Bo=7,Lh=0,Zp=1,Jp=2,_i=0,Ph=1,Ih=2,Uh=3,Nh=4,Dh=5,kh=6,Oh=7,Fh=300,dn=301,Dn=302,zo=303,Ho=304,ea=306,Vo=1e3,Ii=1001,Wo=1002,Et=1003,Qp=1004,ta=1005,Tt=1006,Go=1007,Ui=1008,Jt=1009,Bh=1010,zh=1011,vr=1012,Xo=1013,wi=1014,ci=1015,Mi=1016,jo=1017,qo=1018,xr=1020,Hh=35902,Vh=35899,Wh=1021,Gh=1022,Qt=1023,Ni=1026,pn=1027,Xh=1028,$o=1029,fn=1030,Yo=1031,Ko=1033,ia=33776,na=33777,ra=33778,aa=33779,Zo=35840,Jo=35841,Qo=35842,es=35843,ts=36196,is=37492,ns=37496,rs=37488,as=37489,oa=37490,os=37491,ss=37808,ls=37809,hs=37810,cs=37811,us=37812,ds=37813,ps=37814,fs=37815,ms=37816,gs=37817,vs=37818,xs=37819,ys=37820,_s=37821,ws=36492,Ms=36494,bs=36495,Ss=36283,Es=36284,sa=36285,Ts=36286,ef=3200,jh=0,tf=1,ji="",ei="srgb",yr="srgb-linear",la="linear",ot="srgb",As=7680,qh=7682,$h=514,nf=519,rf=512,af=513,of=514,Rs=515,sf=516,lf=517,Cs=518,hf=519,cf=35044,mn="300 es",bi=2e3,ha=2001;function uf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ca(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function df(){const r=ca("canvas");return r.style.display="block",r}const Yh={};function Kh(...r){const e="THREE."+r.shift();console.log(e,...r)}function Zh(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Xe(...r){r=Zh(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function it(...r){r=Zh(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function kn(...r){const e=r.join(" ");e in Yh||(Yh[e]=!0,Xe(...r))}function pf(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const ff={[Uo]:No,[Do]:Fo,[ko]:Bo,[gr]:Oo,[No]:Uo,[Fo]:Do,[Bo]:ko,[Oo]:gr};class gn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,o=n.length;a<o;a++)n[a].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ls=Math.PI/180,Ps=180/Math.PI;function _r(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[r&255]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Ke(r,e,t){return Math.max(e,Math.min(t,r))}function mf(r,e){return(r%e+e)%e}function Is(r,e,t){return(1-t)*r+t*e}function wr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Bt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Je{static{Je.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*n+e.x,this.y=a*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,o,s){let l=i[n+0],h=i[n+1],u=i[n+2],c=i[n+3],d=a[o+0],p=a[o+1],m=a[o+2],v=a[o+3];if(c!==v||l!==d||h!==p||u!==m){let f=l*d+h*p+u*m+c*v;f<0&&(d=-d,p=-p,m=-m,v=-v,f=-f);let g=1-s;if(f<.9995){const w=Math.acos(f),S=Math.sin(w);g=Math.sin(g*w)/S,s=Math.sin(s*w)/S,l=l*g+d*s,h=h*g+p*s,u=u*g+m*s,c=c*g+v*s}else{l=l*g+d*s,h=h*g+p*s,u=u*g+m*s,c=c*g+v*s;const w=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=w,h*=w,u*=w,c*=w}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,n,a,o){const s=i[n],l=i[n+1],h=i[n+2],u=i[n+3],c=a[o],d=a[o+1],p=a[o+2],m=a[o+3];return e[t]=s*m+u*c+l*p-h*d,e[t+1]=l*m+u*d+h*c-s*p,e[t+2]=h*m+u*p+s*d-l*c,e[t+3]=u*m-s*c-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,o=e._order,s=Math.cos,l=Math.sin,h=s(i/2),u=s(n/2),c=s(a/2),d=l(i/2),p=l(n/2),m=l(a/2);switch(o){case"XYZ":this._x=d*u*c+h*p*m,this._y=h*p*c-d*u*m,this._z=h*u*m+d*p*c,this._w=h*u*c-d*p*m;break;case"YXZ":this._x=d*u*c+h*p*m,this._y=h*p*c-d*u*m,this._z=h*u*m-d*p*c,this._w=h*u*c+d*p*m;break;case"ZXY":this._x=d*u*c-h*p*m,this._y=h*p*c+d*u*m,this._z=h*u*m+d*p*c,this._w=h*u*c-d*p*m;break;case"ZYX":this._x=d*u*c-h*p*m,this._y=h*p*c+d*u*m,this._z=h*u*m-d*p*c,this._w=h*u*c+d*p*m;break;case"YZX":this._x=d*u*c+h*p*m,this._y=h*p*c+d*u*m,this._z=h*u*m-d*p*c,this._w=h*u*c-d*p*m;break;case"XZY":this._x=d*u*c-h*p*m,this._y=h*p*c-d*u*m,this._z=h*u*m+d*p*c,this._w=h*u*c+d*p*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],o=t[1],s=t[5],l=t[9],h=t[2],u=t[6],c=t[10],d=i+s+c;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-h)*p,this._z=(o-n)*p}else if(i>s&&i>c){const p=2*Math.sqrt(1+i-s-c);this._w=(u-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(a+h)/p}else if(s>c){const p=2*Math.sqrt(1+s-i-c);this._w=(a-h)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+c-i-s);this._w=(o-n)/p,this._x=(a+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,o=e._w,s=t._x,l=t._y,h=t._z,u=t._w;return this._x=i*u+o*s+n*h-a*l,this._y=n*u+o*l+a*s-i*h,this._z=a*u+o*h+i*l-n*s,this._w=o*u-i*s-n*l-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,o=e._w,s=this.dot(e);s<0&&(i=-i,n=-n,a=-a,o=-o,s=-s);let l=1-t;if(s<.9995){const h=Math.acos(s),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{static{te.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*o,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,o=e.y,s=e.z,l=e.w,h=2*(o*n-s*i),u=2*(s*t-a*n),c=2*(a*i-o*t);return this.x=t+l*h+o*c-s*u,this.y=i+l*u+s*h-a*c,this.z=n+l*c+a*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,o=t.x,s=t.y,l=t.z;return this.x=n*l-a*s,this.y=a*o-i*l,this.z=i*s-n*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Us.copy(this).projectOnVector(e),this.sub(Us)}reflect(e){return this.sub(Us.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Us=new te,Jh=new On;class je{static{je.prototype.isMatrix3=!0}constructor(e,t,i,n,a,o,s,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,o,s,l,h)}set(e,t,i,n,a,o,s,l,h){const u=this.elements;return u[0]=e,u[1]=n,u[2]=s,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,o=i[0],s=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],p=i[5],m=i[8],v=n[0],f=n[3],g=n[6],w=n[1],S=n[4],_=n[7],y=n[2],x=n[5],E=n[8];return a[0]=o*v+s*w+l*y,a[3]=o*f+s*S+l*x,a[6]=o*g+s*_+l*E,a[1]=h*v+u*w+c*y,a[4]=h*f+u*S+c*x,a[7]=h*g+u*_+c*E,a[2]=d*v+p*w+m*y,a[5]=d*f+p*S+m*x,a[8]=d*g+p*_+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8];return t*o*u-t*s*h-i*a*u+i*s*l+n*a*h-n*o*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8],c=u*o-s*h,d=s*l-u*a,p=h*a-o*l,m=t*c+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=c*v,e[1]=(n*h-u*i)*v,e[2]=(s*i-n*o)*v,e[3]=d*v,e[4]=(u*t-n*l)*v,e[5]=(n*a-s*t)*v,e[6]=p*v,e[7]=(i*l-h*t)*v,e[8]=(o*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,o,s){const l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*o+h*s)+o+e,-n*h,n*l,-n*(-h*o+l*s)+s+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ns.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ns.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ns.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ns=new je,Qh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){const r={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(n,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===ot&&(n.r=Di(n.r),n.g=Di(n.g),n.b=Di(n.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(n.r=Fn(n.r),n.g=Fn(n.g),n.b=Fn(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ji?la:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,o){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return kn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return kn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[yr]:{primaries:e,whitePoint:i,transfer:la,toXYZ:Qh,fromXYZ:ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Qh,fromXYZ:ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),r}const Ze=gf();function Di(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Fn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Bn;class vf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bn===void 0&&(Bn=ca("canvas")),Bn.width=e.width,Bn.height=e.height;const n=Bn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Bn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ca("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let o=0;o<a.length;o++)a[o]=Di(a[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xf=0;class Ds{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let o=0,s=n.length;o<s;o++)n[o].isDataTexture?a.push(ks(n[o].image)):a.push(ks(n[o]))}else a=ks(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function ks(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let yf=0;const Os=new te;class It extends gn{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=Ii,n=Ii,a=Tt,o=Ui,s=Qt,l=Jt,h=It.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=_r(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Os).x}get height(){return this.source.getSize(Os).y}get depth(){return this.source.getSize(Os).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vo:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vo:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null,It.DEFAULT_MAPPING=Fh,It.DEFAULT_ANISOTROPY=1;class nt{static{nt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const o=e.elements,s=o[0],l=o[4],h=o[8],u=o[1],c=o[5],d=o[9],p=o[2],m=o[6],v=o[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(d+m)<.1&&Math.abs(s+c+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(s+1)/2,w=(c+1)/2,S=(v+1)/2,_=(l+u)/4,y=(h+p)/4,x=(d+m)/4;return g>w&&g>S?g<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(g),n=_/i,a=y/i):w>S?w<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(w),i=_/n,a=x/n):S<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(S),i=y/a,n=x/a),this.set(i,n,a,t),this}let f=Math.sqrt((m-d)*(m-d)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(f)<.001&&(f=1),this.x=(m-d)/f,this.y=(h-p)/f,this.z=(u-l)/f,this.w=Math.acos((s+c+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _f extends gn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new It(n),o=i.count;for(let s=0;s<o;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends _f{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class tc extends It{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Et,this.minFilter=Et,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wf extends It{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Et,this.minFilter=Et,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class vt{static{vt.prototype.isMatrix4=!0}constructor(e,t,i,n,a,o,s,l,h,u,c,d,p,m,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,o,s,l,h,u,c,d,p,m,v,f)}set(e,t,i,n,a,o,s,l,h,u,c,d,p,m,v,f){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=a,g[5]=o,g[9]=s,g[13]=l,g[2]=h,g[6]=u,g[10]=c,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/zn.setFromMatrixColumn(e,0).length(),a=1/zn.setFromMatrixColumn(e,1).length(),o=1/zn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(n),h=Math.sin(n),u=Math.cos(a),c=Math.sin(a);if(e.order==="XYZ"){const d=o*u,p=o*c,m=s*u,v=s*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=p+m*h,t[5]=d-v*h,t[9]=-s*l,t[2]=v-d*h,t[6]=m+p*h,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*c,m=h*u,v=h*c;t[0]=d+v*s,t[4]=m*s-p,t[8]=o*h,t[1]=o*c,t[5]=o*u,t[9]=-s,t[2]=p*s-m,t[6]=v+d*s,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*c,m=h*u,v=h*c;t[0]=d-v*s,t[4]=-o*c,t[8]=m+p*s,t[1]=p+m*s,t[5]=o*u,t[9]=v-d*s,t[2]=-o*h,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*c,m=s*u,v=s*c;t[0]=l*u,t[4]=m*h-p,t[8]=d*h+v,t[1]=l*c,t[5]=v*h+d,t[9]=p*h-m,t[2]=-h,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*h,m=s*l,v=s*h;t[0]=l*u,t[4]=v-d*c,t[8]=m*c+p,t[1]=c,t[5]=o*u,t[9]=-s*u,t[2]=-h*u,t[6]=p*c+m,t[10]=d-v*c}else if(e.order==="XZY"){const d=o*l,p=o*h,m=s*l,v=s*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=d*c+v,t[5]=o*u,t[9]=p*c-m,t[2]=m*c-p,t[6]=s*u,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mf,e,bf)}lookAt(e,t,i){const n=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),qi.crossVectors(i,Wt),qi.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),qi.crossVectors(i,Wt)),qi.normalize(),ua.crossVectors(Wt,qi),n[0]=qi.x,n[4]=ua.x,n[8]=Wt.x,n[1]=qi.y,n[5]=ua.y,n[9]=Wt.y,n[2]=qi.z,n[6]=ua.z,n[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,o=i[0],s=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],w=i[3],S=i[7],_=i[11],y=i[15],x=n[0],E=n[4],M=n[8],T=n[12],A=n[1],R=n[5],P=n[9],I=n[13],D=n[2],k=n[6],F=n[10],B=n[14],K=n[3],$=n[7],Q=n[11],ae=n[15];return a[0]=o*x+s*A+l*D+h*K,a[4]=o*E+s*R+l*k+h*$,a[8]=o*M+s*P+l*F+h*Q,a[12]=o*T+s*I+l*B+h*ae,a[1]=u*x+c*A+d*D+p*K,a[5]=u*E+c*R+d*k+p*$,a[9]=u*M+c*P+d*F+p*Q,a[13]=u*T+c*I+d*B+p*ae,a[2]=m*x+v*A+f*D+g*K,a[6]=m*E+v*R+f*k+g*$,a[10]=m*M+v*P+f*F+g*Q,a[14]=m*T+v*I+f*B+g*ae,a[3]=w*x+S*A+_*D+y*K,a[7]=w*E+S*R+_*k+y*$,a[11]=w*M+S*P+_*F+y*Q,a[15]=w*T+S*I+_*B+y*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],o=e[1],s=e[5],l=e[9],h=e[13],u=e[2],c=e[6],d=e[10],p=e[14],m=e[3],v=e[7],f=e[11],g=e[15],w=l*p-h*d,S=s*p-h*c,_=s*d-l*c,y=o*p-h*u,x=o*d-l*u,E=o*c-s*u;return t*(v*w-f*S+g*_)-i*(m*w-f*y+g*x)+n*(m*S-v*y+g*E)-a*(m*_-v*x+f*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],o=e[5],s=e[9],l=e[2],h=e[6],u=e[10];return t*(o*u-s*h)-i*(a*u-s*l)+n*(a*h-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8],c=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],w=t*s-i*o,S=t*l-n*o,_=t*h-a*o,y=i*l-n*s,x=i*h-a*s,E=n*h-a*l,M=u*v-c*m,T=u*f-d*m,A=u*g-p*m,R=c*f-d*v,P=c*g-p*v,I=d*g-p*f,D=w*I-S*P+_*R+y*A-x*T+E*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/D;return e[0]=(s*I-l*P+h*R)*k,e[1]=(n*P-i*I-a*R)*k,e[2]=(v*E-f*x+g*y)*k,e[3]=(d*x-c*E-p*y)*k,e[4]=(l*A-o*I-h*T)*k,e[5]=(t*I-n*A+a*T)*k,e[6]=(f*_-m*E-g*S)*k,e[7]=(u*E-d*_+p*S)*k,e[8]=(o*P-s*A+h*M)*k,e[9]=(i*A-t*P-a*M)*k,e[10]=(m*x-v*_+g*w)*k,e[11]=(c*_-u*x-p*w)*k,e[12]=(s*T-o*R-l*M)*k,e[13]=(t*R-i*T+n*M)*k,e[14]=(v*S-m*y-f*w)*k,e[15]=(u*y-c*S+d*w)*k,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,o=e.x,s=e.y,l=e.z,h=a*o,u=a*s;return this.set(h*o+i,h*s-n*l,h*l+n*s,0,h*s+n*l,u*s+i,u*l-n*o,0,h*l-n*s,u*l+n*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,o){return this.set(1,i,a,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,o=t._y,s=t._z,l=t._w,h=a+a,u=o+o,c=s+s,d=a*h,p=a*u,m=a*c,v=o*u,f=o*c,g=s*c,w=l*h,S=l*u,_=l*c,y=i.x,x=i.y,E=i.z;return n[0]=(1-(v+g))*y,n[1]=(p+_)*y,n[2]=(m-S)*y,n[3]=0,n[4]=(p-_)*x,n[5]=(1-(d+g))*x,n[6]=(f+w)*x,n[7]=0,n[8]=(m+S)*E,n[9]=(f-w)*E,n[10]=(1-(d+v))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let o=zn.set(n[0],n[1],n[2]).length();const s=zn.set(n[4],n[5],n[6]).length(),l=zn.set(n[8],n[9],n[10]).length();a<0&&(o=-o),di.copy(this);const h=1/o,u=1/s,c=1/l;return di.elements[0]*=h,di.elements[1]*=h,di.elements[2]*=h,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=c,di.elements[9]*=c,di.elements[10]*=c,t.setFromRotationMatrix(di),i.x=o,i.y=s,i.z=l,this}makePerspective(e,t,i,n,a,o,s=bi,l=!1){const h=this.elements,u=2*a/(t-e),c=2*a/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n);let m,v;if(l)m=a/(o-a),v=o*a/(o-a);else if(s===bi)m=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(s===ha)m=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,n,a,o,s=bi,l=!1){const h=this.elements,u=2/(t-e),c=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n);let m,v;if(l)m=1/(o-a),v=o/(o-a);else if(s===bi)m=-2/(o-a),v=-(o+a)/(o-a);else if(s===ha)m=-1/(o-a),v=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const zn=new te,di=new vt,Mf=new te(0,0,0),bf=new te(1,1,1),qi=new te,ua=new te,Wt=new te,ic=new vt,nc=new On;class Ln{constructor(e=0,t=0,i=0,n=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],o=n[4],s=n[8],l=n[1],h=n[5],u=n[9],c=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Ke(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,a)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ic,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nc.setFromEuler(this),this.setFromQuaternion(nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class rc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sf=0;const ac=new te,Hn=new On,ki=new vt,da=new te,Mr=new te,Ef=new te,Tf=new On,oc=new te(1,0,0),sc=new te(0,1,0),lc=new te(0,0,1),hc={type:"added"},Af={type:"removed"},Vn={type:"childadded",child:null},Fs={type:"childremoved",child:null};class Ht extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new te,t=new Ln,i=new On,n=new te(1,1,1);function a(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new vt},normalMatrix:{value:new je}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hn.setFromAxisAngle(e,t),this.quaternion.multiply(Hn),this}rotateOnWorldAxis(e,t){return Hn.setFromAxisAngle(e,t),this.quaternion.premultiply(Hn),this}rotateX(e){return this.rotateOnAxis(oc,e)}rotateY(e){return this.rotateOnAxis(sc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return ac.copy(e).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oc,e)}translateY(e){return this.translateOnAxis(sc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?da.copy(e):da.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Mr,da,this.up):ki.lookAt(da,Mr,this.up),this.quaternion.setFromRotationMatrix(ki),n&&(ki.extractRotation(n.matrixWorld),Hn.setFromRotationMatrix(ki),this.quaternion.premultiply(Hn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Af),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let o=0,s=a.length;o<s;o++)a[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const c=l[h];a(e.shapes,c)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,h=this.material.length;l<h;l++)s.push(a(e.materials,this.material[l]));n.material=s}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];n.animations.push(a(e.animations,l))}}if(t){const s=o(e.geometries),l=o(e.materials),h=o(e.textures),u=o(e.images),c=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(s){const l=[];for(const h in s){const u=s[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.DEFAULT_UP=new te(0,1,0),Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class br extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rf={type:"move"};class Bs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new br,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new br,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new br,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,o=null;const s=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const v of e.hand.values()){const f=t.getJointPose(v,i),g=this._getHandJoint(h,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}const u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),p=.02,m=.005;h.inputState.pinching&&d>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Rf)))}return s!==null&&(s.visible=n!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new br;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},pa={h:0,s:0,l:0};function zs(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=mf(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=zs(o,a,e+1/3),this.g=zs(o,a,e),this.b=zs(o,a,e-1/3)}return Ze.colorSpaceToWorking(this,n),this}setStyle(e,t=ei){function i(a){a!==void 0&&parseFloat(a)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=n[1],s=n[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const i=cc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return Ze.workingToColorSpace(Ct.copy(this),e),Math.round(Ke(Ct.r*255,0,255))*65536+Math.round(Ke(Ct.g*255,0,255))*256+Math.round(Ke(Ct.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ct.copy(this),t);const i=Ct.r,n=Ct.g,a=Ct.b,o=Math.max(i,n,a),s=Math.min(i,n,a);let l,h;const u=(s+o)/2;if(s===o)l=0,h=0;else{const c=o-s;switch(h=u<=.5?c/(o+s):c/(2-o-s),o){case i:l=(n-a)/c+(n<a?6:0);break;case n:l=(a-i)/c+2;break;case a:l=(i-n)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=ei){Ze.workingToColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,n=Ct.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(pa);const i=Is($i.h,pa.h,t),n=Is($i.s,pa.s,t),a=Is($i.l,pa.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new tt;tt.NAMES=cc;class Cf extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pi=new te,Oi=new te,Hs=new te,Fi=new te,Wn=new te,Gn=new te,uc=new te,Vs=new te,Ws=new te,Gs=new te,Xs=new nt,js=new nt,qs=new nt;class vi{constructor(e=new te,t=new te,i=new te){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),pi.subVectors(e,t),n.cross(pi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){pi.subVectors(n,t),Oi.subVectors(i,t),Hs.subVectors(e,t);const o=pi.dot(pi),s=pi.dot(Oi),l=pi.dot(Hs),h=Oi.dot(Oi),u=Oi.dot(Hs),c=o*h-s*s;if(c===0)return a.set(0,0,0),null;const d=1/c,p=(h*l-s*u)*d,m=(o*u-s*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,n,a,o,s,l){return this.getBarycoord(e,t,i,n,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(s,Fi.z),l)}static getInterpolatedAttribute(e,t,i,n,a,o){return Xs.setScalar(0),js.setScalar(0),qs.setScalar(0),Xs.fromBufferAttribute(e,t),js.fromBufferAttribute(e,i),qs.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Xs,a.x),o.addScaledVector(js,a.y),o.addScaledVector(qs,a.z),o}static isFrontFacing(e,t,i,n){return pi.subVectors(i,t),Oi.subVectors(e,t),pi.cross(Oi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),pi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return vi.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let o,s;Wn.subVectors(n,i),Gn.subVectors(a,i),Vs.subVectors(e,i);const l=Wn.dot(Vs),h=Gn.dot(Vs);if(l<=0&&h<=0)return t.copy(i);Ws.subVectors(e,n);const u=Wn.dot(Ws),c=Gn.dot(Ws);if(u>=0&&c<=u)return t.copy(n);const d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Wn,o);Gs.subVectors(e,a);const p=Wn.dot(Gs),m=Gn.dot(Gs);if(m>=0&&p<=m)return t.copy(a);const v=p*h-l*m;if(v<=0&&h>=0&&m<=0)return s=h/(h-m),t.copy(i).addScaledVector(Gn,s);const f=u*m-p*c;if(f<=0&&c-u>=0&&p-m>=0)return uc.subVectors(a,n),s=(c-u)/(c-u+(p-m)),t.copy(n).addScaledVector(uc,s);const g=1/(f+v+d);return o=v*g,s=d*g,t.copy(i).addScaledVector(Wn,o).addScaledVector(Gn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Sr{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=a.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(a,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}const n=e.children;for(let a=0,o=n.length;a<o;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),ma.subVectors(this.max,Er),Xn.subVectors(e.a,Er),jn.subVectors(e.b,Er),qn.subVectors(e.c,Er),Yi.subVectors(jn,Xn),Ki.subVectors(qn,jn),vn.subVectors(Xn,qn);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-vn.z,vn.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,vn.z,0,-vn.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-vn.y,vn.x,0];return!$s(t,Xn,jn,qn,ma)||(t=[1,0,0,0,1,0,0,0,1],!$s(t,Xn,jn,qn,ma))?!1:(ga.crossVectors(Yi,Ki),t=[ga.x,ga.y,ga.z],$s(t,Xn,jn,qn,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new te,new te,new te,new te,new te,new te,new te,new te],fi=new te,fa=new Sr,Xn=new te,jn=new te,qn=new te,Yi=new te,Ki=new te,vn=new te,Er=new te,ma=new te,ga=new te,xn=new te;function $s(r,e,t,i,n){for(let a=0,o=r.length-3;a<=o;a+=3){xn.fromArray(r,a);const s=n.x*Math.abs(xn.x)+n.y*Math.abs(xn.y)+n.z*Math.abs(xn.z),l=e.dot(xn),h=t.dot(xn),u=i.dot(xn);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>s)return!1}return!0}const _t=new te,va=new Je;let Lf=0;class ft extends gn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cf,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),n=Bt(n,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class dc extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class pc extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mi extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Pf=new Sr,Tr=new te,Ys=new te;class xa{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Pf.setFromPoints(e).getCenter(i);let n=0;for(let a=0,o=e.length;a<o;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);const t=Tr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Tr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ys.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Ys)),this.expandByPoint(Tr.copy(e.center).sub(Ys))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let If=0;const ti=new vt,Ks=new Ht,$n=new te,Gt=new Sr,Ar=new Sr,At=new te;class kt extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uf(e)?pc:dc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Ks.lookAt(e),Ks.updateMatrix(),this.applyMatrix4(Ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mi(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];Gt.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const s=t[a];Ar.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(Gt.min,Ar.min),Gt.expandByPoint(At),At.addVectors(Gt.max,Ar.max),Gt.expandByPoint(At)):(Gt.expandByPoint(Ar.min),Gt.expandByPoint(Ar.max))}Gt.getCenter(i);let n=0;for(let a=0,o=e.count;a<o;a++)At.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(At));if(t)for(let a=0,o=t.length;a<o;a++){const s=t[a],l=this.morphTargetsRelative;for(let h=0,u=s.count;h<u;h++)At.fromBufferAttribute(s,h),l&&($n.fromBufferAttribute(e,h),At.add($n)),n=Math.max(n,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ft(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const s=[],l=[];for(let M=0;M<i.count;M++)s[M]=new te,l[M]=new te;const h=new te,u=new te,c=new te,d=new Je,p=new Je,m=new Je,v=new te,f=new te;function g(M,T,A){h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,T),c.fromBufferAttribute(i,A),d.fromBufferAttribute(a,M),p.fromBufferAttribute(a,T),m.fromBufferAttribute(a,A),u.sub(h),c.sub(h),p.sub(d),m.sub(d);const R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(c,-p.y).multiplyScalar(R),f.copy(c).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(R),s[M].add(v),s[T].add(v),s[A].add(v),l[M].add(f),l[T].add(f),l[A].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let M=0,T=w.length;M<T;++M){const A=w[M],R=A.start,P=A.count;for(let I=R,D=R+P;I<D;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new te,_=new te,y=new te,x=new te;function E(M){y.fromBufferAttribute(n,M),x.copy(y);const T=s[M];S.copy(T),S.sub(y.multiplyScalar(y.dot(T))).normalize(),_.crossVectors(x,T);const A=_.dot(l[M])<0?-1:1;o.setXYZW(M,S.x,S.y,S.z,A)}for(let M=0,T=w.length;M<T;++M){const A=w[M],R=A.start,P=A.count;for(let I=R,D=R+P;I<D;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const n=new te,a=new te,o=new te,s=new te,l=new te,h=new te,u=new te,c=new te;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);n.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),o.fromBufferAttribute(t,f),u.subVectors(o,a),c.subVectors(n,a),u.cross(c),s.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,f),s.add(u),l.add(u),h.add(u),i.setXYZ(m,s.x,s.y,s.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,a),c.subVectors(n,a),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(s,l){const h=s.array,u=s.itemSize,c=s.normalized,d=new h.constructor(l.length*u);let p=0,m=0;for(let v=0,f=l.length;v<f;v++){s.isInterleavedBufferAttribute?p=l[v]*s.data.stride+s.offset:p=l[v]*u;for(let g=0;g<u;g++)d[m++]=h[p++]}return new ft(d,u,c)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,i=this.index.array,n=this.attributes;for(const s in n){const l=n[s],h=e(l,i);t.setAttribute(s,h)}const a=this.morphAttributes;for(const s in a){const l=[],h=a[s];for(let u=0,c=h.length;u<c;u++){const d=h[u],p=e(d,i);l.push(p)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,l=o.length;s<l;s++){const h=o[s];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const n={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){const p=h[c];u.push(p.toJSON(e.data))}u.length>0&&(n[l]=u,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const h in n){const u=n[h];this.setAttribute(h,u.clone(t))}const a=e.morphAttributes;for(const h in a){const u=[],c=a[h];for(let d=0,p=c.length;d<p;d++)u.push(c[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,u=o.length;h<u;h++){const c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zs=new te,Uf=new te,Nf=new je;class Zi{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Zs.subVectors(i,t).cross(Uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Zs),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Nf.getNormalMatrix(e),n=this.coplanarPoint(Zs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Df=0;class Rr extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=mr,this.side=un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Zt,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const o=[];for(const s in a){const l=a[s];delete l.metadata,o.push(l)}return o}if(t){const a=n(e.textures),o=n(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new te,Js=new te,ya=new te,_a=new te;class fc{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Js.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(Js);const a=e.distanceTo(t)*.5,o=-this.direction.dot(ya),s=_a.dot(this.direction),l=-_a.dot(ya),h=_a.lengthSq(),u=Math.abs(1-o*o);let c,d,p,m;if(u>0)if(c=o*l-s,d=o*s-l,m=a*u,c>=0)if(d>=-m)if(d<=m){const v=1/u;c*=v,d*=v,p=c*(c+o*d+2*s)+d*(o*c+d+2*l)+h}else d=a,c=Math.max(0,-(o*d+s)),p=-c*c+d*(d+2*l)+h;else d=-a,c=Math.max(0,-(o*d+s)),p=-c*c+d*(d+2*l)+h;else d<=-m?(c=Math.max(0,-(-o*a+s)),d=c>0?-a:Math.min(Math.max(-a,-l),a),p=-c*c+d*(d+2*l)+h):d<=m?(c=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+h):(c=Math.max(0,-(o*a+s)),d=c>0?a:Math.min(Math.max(-a,-l),a),p=-c*c+d*(d+2*l)+h);else d=o>0?-a:a,c=Math.max(0,-(o*d+s)),p=-c*c+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(Js).addScaledVector(ya,d),p}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const i=zi.dot(this.direction),n=zi.dot(zi)-i*i,a=e.radius*e.radius;if(n>a)return null;const o=Math.sqrt(a-n),s=i-o,l=i+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,o,s,l;const h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,n=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,n=(e.min.x-d.x)*h),u>=0?(a=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||a>n||((a>i||isNaN(i))&&(i=a),(o<n||isNaN(n))&&(n=o),c>=0?(s=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||s>n)||((s>i||i!==i)&&(i=s),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,n,a){const o=this.origin,s=this.direction,l=s.x,h=s.y,u=s.z,c=e.x-o.x,d=e.y-o.y,p=e.z-o.z,m=t.x-o.x,v=t.y-o.y,f=t.z-o.z,g=i.x-o.x,w=i.y-o.y,S=i.z-o.z,_=Math.abs(l),y=Math.abs(h),x=Math.abs(u);let E,M,T,A,R,P,I,D,k,F,B,K;if(_>=y&&_>=x?(T=l,P=c,k=m,K=g,l>=0?(E=h,M=u,A=d,R=p,I=v,D=f,F=w,B=S):(E=u,M=h,A=p,R=d,I=f,D=v,F=S,B=w)):y>=x?(T=h,P=d,k=v,K=w,h>=0?(E=u,M=l,A=p,R=c,I=f,D=m,F=S,B=g):(E=l,M=u,A=c,R=p,I=m,D=f,F=g,B=S)):(T=u,P=p,k=f,K=S,u>=0?(E=l,M=h,A=c,R=d,I=m,D=v,F=g,B=w):(E=h,M=l,A=d,R=c,I=v,D=m,F=w,B=g)),T===0)return null;const $=E/T,Q=M/T,ae=1/T,we=A-$*P,Me=R-Q*P,Be=I-$*k,He=D-Q*k,qe=F-$*K,re=B-Q*K,ce=qe*He-re*Be,Te=we*re-Me*qe,Ne=Be*Me-He*we;if(n){if(ce<0||Te<0||Ne<0)return null}else if((ce<0||Te<0||Ne<0)&&(ce>0||Te>0||Ne>0))return null;const Ee=ce+Te+Ne;if(Ee===0)return null;const Oe=ae*(ce*P+Te*k+Ne*K);return(Ee>0?Oe<0:Oe>0)?null:this.at(Oe/Ee,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mc extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gc=new vt,yn=new fc,wa=new xa,vc=new te,Ma=new te,ba=new te,Sa=new te,Qs=new te,Ea=new te,xc=new te,Ta=new te;class zt extends Ht{constructor(e=new kt,t=new mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const s=this.morphTargetInfluences;if(a&&s){Ea.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const u=s[l],c=a[l];u!==0&&(Qs.fromBufferAttribute(c,e),o?Ea.addScaledVector(Qs,u):Ea.addScaledVector(Qs.sub(t),u))}t.add(Ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(a),yn.copy(e.ray).recast(e.near),!(wa.containsPoint(yn.origin)===!1&&(yn.intersectSphere(wa,vc)===null||yn.origin.distanceToSquared(vc)>(e.far-e.near)**2))&&(gc.copy(a).invert(),yn.copy(e.ray).applyMatrix4(gc),!(i.boundingBox!==null&&yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,yn)))}_computeIntersections(e,t,i){let n;const a=this.geometry,o=this.material,s=a.index,l=a.attributes.position,h=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,d=a.groups,p=a.drawRange;if(s!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const f=d[m],g=o[f.materialIndex],w=Math.max(f.start,p.start),S=Math.min(s.count,Math.min(f.start+f.count,p.start+p.count));for(let _=w,y=S;_<y;_+=3){const x=s.getX(_),E=s.getX(_+1),M=s.getX(_+2);n=Aa(this,g,e,i,h,u,c,x,E,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(s.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){const w=s.getX(f),S=s.getX(f+1),_=s.getX(f+2);n=Aa(this,o,e,i,h,u,c,w,S,_),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const f=d[m],g=o[f.materialIndex],w=Math.max(f.start,p.start),S=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let _=w,y=S;_<y;_+=3){const x=_,E=_+1,M=_+2;n=Aa(this,g,e,i,h,u,c,x,E,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){const w=f,S=f+1,_=f+2;n=Aa(this,o,e,i,h,u,c,w,S,_),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}}}function kf(r,e,t,i,n,a,o,s){let l;if(e.side===Ot?l=i.intersectTriangle(o,a,n,!0,s):l=i.intersectTriangle(n,a,o,e.side===un,s),l===null)return null;Ta.copy(s),Ta.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Ta);return h<t.near||h>t.far?null:{distance:h,point:Ta.clone(),object:r}}function Aa(r,e,t,i,n,a,o,s,l,h){r.getVertexPosition(s,Ma),r.getVertexPosition(l,ba),r.getVertexPosition(h,Sa);const u=kf(r,e,t,i,Ma,ba,Sa,xc);if(u){const c=new te;vi.getBarycoord(xc,Ma,ba,Sa,c),n&&(u.uv=vi.getInterpolatedAttribute(n,s,l,h,c,new Je)),a&&(u.uv1=vi.getInterpolatedAttribute(a,s,l,h,c,new Je)),o&&(u.normal=vi.getInterpolatedAttribute(o,s,l,h,c,new te),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:s,b:l,c:h,normal:new te,materialIndex:0};vi.getNormal(Ma,ba,Sa,d.normal),u.face=d,u.barycoord=c}return u}class yc extends It{constructor(e=null,t=1,i=1,n,a,o,s,l,h=Et,u=Et,c,d){super(null,o,s,l,h,u,n,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _n=new xa,Of=new Je(.5,.5),Ra=new te;class _c{constructor(e=new Zi,t=new Zi,i=new Zi,n=new Zi,a=new Zi,o=new Zi){this.planes=[e,t,i,n,a,o]}set(e,t,i,n,a,o){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(n),s[4].copy(a),s[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){const n=this.planes,a=e.elements,o=a[0],s=a[1],l=a[2],h=a[3],u=a[4],c=a[5],d=a[6],p=a[7],m=a[8],v=a[9],f=a[10],g=a[11],w=a[12],S=a[13],_=a[14],y=a[15];if(n[0].setComponents(h-o,p-u,g-m,y-w).normalize(),n[1].setComponents(h+o,p+u,g+m,y+w).normalize(),n[2].setComponents(h+s,p+c,g+v,y+S).normalize(),n[3].setComponents(h-s,p-c,g-v,y-S).normalize(),i)n[4].setComponents(l,d,f,_).normalize(),n[5].setComponents(h-l,p-d,g-f,y-_).normalize();else if(n[4].setComponents(h-l,p-d,g-f,y-_).normalize(),t===bi)n[5].setComponents(h+l,p+d,g+f,y+_).normalize();else if(t===ha)n[5].setComponents(l,d,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(e){_n.center.set(0,0,0);const t=Of.distanceTo(e.center);return _n.radius=.7071067811865476+t,_n.applyMatrix4(e.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Ra.x=n.normal.x>0?e.max.x:e.min.x,Ra.y=n.normal.y>0?e.max.y:e.min.y,Ra.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ff extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ca=new te,La=new te,wc=new vt,Cr=new fc,Pa=new xa,el=new te,Mc=new te;class Bf extends Ht{constructor(e=new kt,t=new Ff){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)Ca.fromBufferAttribute(t,n-1),La.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ca.distanceTo(La);e.setAttribute("lineDistance",new mi(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(n),Pa.radius+=a,e.ray.intersectsSphere(Pa)===!1)return;wc.copy(n).invert(),Cr.copy(e.ray).applyMatrix4(wc);const s=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,h=this.isLineSegments?2:1,u=i.index,c=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,v=p-1;m<v;m+=h){const f=u.getX(m),g=u.getX(m+1),w=Ia(this,e,Cr,l,f,g,m);w&&t.push(w)}if(this.isLineLoop){const m=u.getX(p-1),v=u.getX(d),f=Ia(this,e,Cr,l,m,v,p-1);f&&t.push(f)}}else{const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=d,v=p-1;m<v;m+=h){const f=Ia(this,e,Cr,l,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){const m=Ia(this,e,Cr,l,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}}function Ia(r,e,t,i,n,a,o){const s=r.geometry.attributes.position;if(Ca.fromBufferAttribute(s,n),La.fromBufferAttribute(s,a),t.distanceSqToSegment(Ca,La,el,Mc)>i)return;el.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(el);if(!(l<e.near||l>e.far))return{distance:l,point:Mc.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const bc=new te,Sc=new te;class Ec extends Bf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)bc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+bc.distanceTo(Sc);e.setAttribute("lineDistance",new mi(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tc extends It{constructor(e=[],t=dn,i,n,a,o,s,l,h,u){super(e,t,i,n,a,o,s,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ac extends It{constructor(e,t,i,n,a,o,s,l,h){super(e,t,i,n,a,o,s,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lr extends It{constructor(e,t,i=wi,n,a,o,s=Et,l=Et,h,u=Ni,c=1){if(u!==Ni&&u!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,n,a,o,s,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zf extends Lr{constructor(e,t=wi,i=dn,n,a,o=Et,s=Et,l,h=Ni){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,n,a,o,s,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Rc extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class jr extends kt{constructor(e=1,t=1,i=1,n=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:o};const s=this;n=Math.floor(n),a=Math.floor(a),o=Math.floor(o);const l=[],h=[],u=[],c=[];let d=0,p=0;m("z","y","x",-1,-1,i,t,e,o,a,0),m("z","y","x",1,-1,i,t,-e,o,a,1),m("x","z","y",1,1,e,i,t,n,o,2),m("x","z","y",1,-1,e,i,-t,n,o,3),m("x","y","z",1,-1,e,t,i,n,a,4),m("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new mi(h,3)),this.setAttribute("normal",new mi(u,3)),this.setAttribute("uv",new mi(c,2));function m(v,f,g,w,S,_,y,x,E,M,T){const A=_/E,R=y/M,P=_/2,I=y/2,D=x/2,k=E+1,F=M+1;let B=0,K=0;const $=new te;for(let Q=0;Q<F;Q++){const ae=Q*R-I;for(let we=0;we<k;we++){const Me=we*A-P;$[v]=Me*w,$[f]=ae*S,$[g]=D,h.push($.x,$.y,$.z),$[v]=0,$[f]=0,$[g]=x>0?1:-1,u.push($.x,$.y,$.z),c.push(we/E),c.push(1-Q/M),B+=1}}for(let Q=0;Q<M;Q++)for(let ae=0;ae<E;ae++){const we=d+ae+k*Q,Me=d+ae+k*(Q+1),Be=d+(ae+1)+k*(Q+1),He=d+(ae+1)+k*Q;l.push(we,Me,He),l.push(Me,Be,He),K+=6}s.addGroup(p,K,T),p+=K,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Eo extends kt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,o=t/2,s=Math.floor(i),l=Math.floor(n),h=s+1,u=l+1,c=e/s,d=t/l,p=[],m=[],v=[],f=[];for(let g=0;g<u;g++){const w=g*d-o;for(let S=0;S<h;S++){const _=S*c-a;m.push(_,-w,0),v.push(0,0,1),f.push(S/s),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<s;w++){const S=w+h*g,_=w+h*(g+1),y=w+1+h*(g+1),x=w+1+h*g;p.push(S,_,x),p.push(_,y,x)}this.setIndex(p),this.setAttribute("position",new mi(m,3)),this.setAttribute("normal",new mi(v,3)),this.setAttribute("uv",new mi(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.width,e.height,e.widthSegments,e.heightSegments)}}function Yn(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(Cc(n))n.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Cc(n[0])){const a=[];for(let o=0,s=n.length;o<s;o++)a[o]=n[o].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Nt(r){const e={};for(let t=0;t<r.length;t++){const i=Yn(r[t]);for(const n in i)e[n]=i[n]}return e}function Cc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Hf(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Lc(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Vf={clone:Yn,merge:Nt};var Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yn(e.uniforms),this.uniformsGroups=Hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(n.value);break;case"v3":this.uniforms[i].value=new te().fromArray(n.value);break;case"v4":this.uniforms[i].value=new nt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new je().fromArray(n.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Kn extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xf extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jf extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ua=new te,Na=new On,Ei=new te;class Pc extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ua,Na,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Na,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ua,Na,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Na,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new te,Ic=new Je,Uc=new Je;class ii extends Pc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Uc),t.subVectors(Uc,Ic)}setViewOffset(e,t,i,n,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;a+=o.offsetX*n/l,t-=o.offsetY*i/h,n*=o.width/l,i*=o.height/h}const s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Nc extends Pc{constructor(e=-1,t=1,i=1,n=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,o=i+e,s=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,o=a+h*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Zn=-90,Jn=1;class qf extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ii(Zn,Jn,e,t);n.layers=this.layers,this.add(n);const a=new ii(Zn,Jn,e,t);a.layers=this.layers,this.add(a);const o=new ii(Zn,Jn,e,t);o.layers=this.layers,this.add(o);const s=new ii(Zn,Jn,e,t);s.layers=this.layers,this.add(s);const l=new ii(Zn,Jn,e,t);l.layers=this.layers,this.add(l);const h=new ii(Zn,Jn,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,o,s,l]=t;for(const h of t)this.remove(h);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,s,l,h,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class $f extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Qd{static{Qd.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function Dc(r,e,t,i){const n=Yf(i);switch(t){case Wh:return r*e;case Xh:return r*e/n.components*n.byteLength;case $o:return r*e/n.components*n.byteLength;case fn:return r*e*2/n.components*n.byteLength;case Yo:return r*e*2/n.components*n.byteLength;case Gh:return r*e*3/n.components*n.byteLength;case Qt:return r*e*4/n.components*n.byteLength;case Ko:return r*e*4/n.components*n.byteLength;case ia:case na:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ra:case aa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jo:case es:return Math.max(r,16)*Math.max(e,8)/4;case Zo:case Qo:return Math.max(r,8)*Math.max(e,8)/2;case ts:case is:case rs:case as:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ns:case oa:case os:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ss:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ls:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case hs:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case cs:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case us:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ds:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ps:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case fs:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ms:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case gs:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case vs:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case xs:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ys:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case _s:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ws:case Ms:case bs:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ss:case Es:return Math.ceil(r/4)*Math.ceil(e/4)*8;case sa:case Ts:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yf(r){switch(r){case Jt:case Bh:return{byteLength:1,components:1};case vr:case zh:case Mi:return{byteLength:2,components:1};case jo:case qo:return{byteLength:2,components:4};case wi:case Xo:case ci:return{byteLength:4,components:1};case Hh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Io}})),typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Io);function kc(){let r=null,e=!1,t=null,i=null;function n(a,o){i=r.requestAnimationFrame(n),t(a,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Kf(r){const e=new WeakMap;function t(s,l){const h=s.array,u=s.usage,c=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,u),s.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)s.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:c}}function i(s,l,h){const u=l.array,c=l.updateRanges;if(r.bindBuffer(h,s),c.length===0)r.bufferSubData(h,0,u);else{c.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<c.length;p++){const m=c[d],v=c[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,c[d]=v)}c.length=d+1;for(let p=0,m=c.length;p<m;p++){const v=c[p];r.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=e.get(s);l&&(r.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const h=e.get(s);if(h===void 0)e.set(s,t(s,l));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,s,l),h.version=s.version}}return{get:n,remove:a,update:o}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Ym=`uniform sampler2D dfgLUT;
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
}`,Km=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,a0=`#define DISTANCE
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
}`,o0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`uniform float scale;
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
}`,c0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#define LAMBERT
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
}`,f0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,v0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,y0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,w0=`#define STANDARD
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
}`,M0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,S0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 color;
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
}`,C0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Zf,alphahash_pars_fragment:Jf,alphamap_fragment:Qf,alphamap_pars_fragment:em,alphatest_fragment:tm,alphatest_pars_fragment:im,aomap_fragment:nm,aomap_pars_fragment:rm,batching_pars_vertex:am,batching_vertex:om,begin_vertex:sm,beginnormal_vertex:lm,bsdfs:hm,iridescence_fragment:cm,bumpmap_pars_fragment:um,clipping_planes_fragment:dm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:vm,color_pars_vertex:xm,color_vertex:ym,common:_m,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Mm,displacementmap_pars_vertex:bm,displacementmap_vertex:Sm,emissivemap_fragment:Em,emissivemap_pars_fragment:Tm,colorspace_fragment:Am,colorspace_pars_fragment:Rm,envmap_fragment:Cm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Pm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Wm,envmap_vertex:Um,fog_vertex:Nm,fog_pars_vertex:Dm,fog_fragment:km,fog_pars_fragment:Om,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Bm,lights_lambert_fragment:zm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Vm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Xm,lights_phong_fragment:jm,lights_phong_pars_fragment:qm,lights_physical_fragment:$m,lights_physical_pars_fragment:Ym,lights_fragment_begin:Km,lights_fragment_maps:Zm,lights_fragment_end:Jm,lightprobes_pars_fragment:Qm,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:ng,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:og,map_particle_pars_fragment:sg,metalnessmap_fragment:lg,metalnessmap_pars_fragment:hg,morphinstance_vertex:cg,morphcolor_vertex:ug,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:fg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:vg,normal_pars_vertex:xg,normal_vertex:yg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:Sg,opaque_fragment:Eg,packing:Tg,premultiplied_alpha_fragment:Ag,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Lg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Ng,shadowmap_vertex:Dg,shadowmask_pars_fragment:kg,skinbase_vertex:Og,skinning_pars_vertex:Fg,skinning_vertex:Bg,skinnormal_vertex:zg,specularmap_fragment:Hg,specularmap_pars_fragment:Vg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Gg,transmission_fragment:Xg,transmission_pars_fragment:jg,uv_pars_fragment:qg,uv_pars_vertex:$g,uv_vertex:Yg,worldpos_vertex:Kg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:Qg,backgroundCube_frag:e0,cube_vert:t0,cube_frag:i0,depth_vert:n0,depth_frag:r0,distance_vert:a0,distance_frag:o0,equirect_vert:s0,equirect_frag:l0,linedashed_vert:h0,linedashed_frag:c0,meshbasic_vert:u0,meshbasic_frag:d0,meshlambert_vert:p0,meshlambert_frag:f0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:v0,meshnormal_frag:x0,meshphong_vert:y0,meshphong_frag:_0,meshphysical_vert:w0,meshphysical_frag:M0,meshtoon_vert:b0,meshtoon_frag:S0,points_vert:E0,points_frag:T0,shadow_vert:A0,shadow_frag:R0,sprite_vert:C0,sprite_frag:L0},Se={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new te},probesMax:{value:new te},probesResolution:{value:new te}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ti={basic:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Nt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Nt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new tt(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Nt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Nt([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Nt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Nt([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Nt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Nt([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Nt([Se.common,Se.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Nt([Se.lights,Se.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ti.physical={uniforms:Nt([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Da={r:0,b:0,g:0},P0=new vt,Oc=new je;Oc.set(-1,0,0,0,1,0,0,0,1);function I0(r,e,t,i,n,a){const o=new tt(0);let s=n===!0?0:1,l,h,u=null,c=0,d=null;function p(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){const _=w.backgroundBlurriness>0;S=e.get(S,_)}return S}function m(w){let S=!1;const _=p(w);_===null?f(o,s):_&&_.isColor&&(f(_,1),S=!0);const y=r.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(w,S){const _=p(S);_&&(_.isCubeTexture||_.mapping===ea)?(h===void 0&&(h=new zt(new jr(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Yn(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,x,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Oc),h.material.toneMapped=Ze.getTransfer(_.colorSpace)!==ot,(u!==_||c!==_.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,c=_.version,d=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new zt(new Eo(2,2),new Si({name:"BackgroundMaterial",uniforms:Yn(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(_.colorSpace)!==ot,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||c!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,c=_.version,d=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,S){w.getRGB(Da,Lc(r)),t.buffers.color.setClear(Da.r,Da.g,Da.b,S,a)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),s=S,f(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(w){s=w,f(o,s)},render:m,addToRenderList:v,dispose:g}}function U0(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let a=n,o=!1;function s(R,P,I,D,k){let F=!1;const B=c(R,D,I,P);a!==B&&(a=B,h(a.object)),F=p(R,D,I,k),F&&m(R,D,I,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(R,P,I,D),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function h(R){return r.bindVertexArray(R)}function u(R){return r.deleteVertexArray(R)}function c(R,P,I,D){const k=D.wireframe===!0;let F=i[P.id];F===void 0&&(F={},i[P.id]=F);const B=R.isInstancedMesh===!0?R.id:0;let K=F[B];K===void 0&&(K={},F[B]=K);let $=K[I.id];$===void 0&&($={},K[I.id]=$);let Q=$[k];return Q===void 0&&(Q=d(l()),$[k]=Q),Q}function d(R){const P=[],I=[],D=[];for(let k=0;k<t;k++)P[k]=0,I[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:D,object:R,attributes:{},index:null}}function p(R,P,I,D){const k=a.attributes,F=P.attributes;let B=0;const K=I.getAttributes();for(const $ in K)if(K[$].location>=0){const Q=k[$];let ae=F[$];if(ae===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),Q===void 0||Q.attribute!==ae||ae&&Q.data!==ae.data)return!0;B++}return a.attributesNum!==B||a.index!==D}function m(R,P,I,D){const k={},F=P.attributes;let B=0;const K=I.getAttributes();for(const $ in K)if(K[$].location>=0){let Q=F[$];Q===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));const ae={};ae.attribute=Q,Q&&Q.data&&(ae.data=Q.data),k[$]=ae,B++}a.attributes=k,a.attributesNum=B,a.index=D}function v(){const R=a.newAttributes;for(let P=0,I=R.length;P<I;P++)R[P]=0}function f(R){g(R,0)}function g(R,P){const I=a.newAttributes,D=a.enabledAttributes,k=a.attributeDivisors;I[R]=1,D[R]===0&&(r.enableVertexAttribArray(R),D[R]=1),k[R]!==P&&(r.vertexAttribDivisor(R,P),k[R]=P)}function w(){const R=a.newAttributes,P=a.enabledAttributes;for(let I=0,D=P.length;I<D;I++)P[I]!==R[I]&&(r.disableVertexAttribArray(I),P[I]=0)}function S(R,P,I,D,k,F,B){B===!0?r.vertexAttribIPointer(R,P,I,k,F):r.vertexAttribPointer(R,P,I,D,k,F)}function _(R,P,I,D){v();const k=D.attributes,F=I.getAttributes(),B=P.defaultAttributeValues;for(const K in F){const $=F[K];if($.location>=0){let Q=k[K];if(Q===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){const ae=Q.normalized,we=Q.itemSize,Me=e.get(Q);if(Me===void 0)continue;const Be=Me.buffer,He=Me.type,qe=Me.bytesPerElement,re=He===r.INT||He===r.UNSIGNED_INT||Q.gpuType===Xo;if(Q.isInterleavedBufferAttribute){const ce=Q.data,Te=ce.stride,Ne=Q.offset;if(ce.isInstancedInterleavedBuffer){for(let Ee=0;Ee<$.locationSize;Ee++)g($.location+Ee,ce.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ee=0;Ee<$.locationSize;Ee++)f($.location+Ee);r.bindBuffer(r.ARRAY_BUFFER,Be);for(let Ee=0;Ee<$.locationSize;Ee++)S($.location+Ee,we/$.locationSize,He,ae,Te*qe,(Ne+we/$.locationSize*Ee)*qe,re)}else{if(Q.isInstancedBufferAttribute){for(let ce=0;ce<$.locationSize;ce++)g($.location+ce,Q.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ce=0;ce<$.locationSize;ce++)f($.location+ce);r.bindBuffer(r.ARRAY_BUFFER,Be);for(let ce=0;ce<$.locationSize;ce++)S($.location+ce,we/$.locationSize,He,ae,we*qe,we/$.locationSize*ce*qe,re)}}else if(B!==void 0){const ae=B[K];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv($.location,ae);break;case 3:r.vertexAttrib3fv($.location,ae);break;case 4:r.vertexAttrib4fv($.location,ae);break;default:r.vertexAttrib1fv($.location,ae)}}}}w()}function y(){T();for(const R in i){const P=i[R];for(const I in P){const D=P[I];for(const k in D){const F=D[k];for(const B in F)u(F[B].object),delete F[B];delete D[k]}}delete i[R]}}function x(R){if(i[R.id]===void 0)return;const P=i[R.id];for(const I in P){const D=P[I];for(const k in D){const F=D[k];for(const B in F)u(F[B].object),delete F[B];delete D[k]}}delete i[R.id]}function E(R){for(const P in i){const I=i[P];for(const D in I){const k=I[D];if(k[R.id]===void 0)continue;const F=k[R.id];for(const B in F)u(F[B].object),delete F[B];delete k[R.id]}}}function M(R){for(const P in i){const I=i[P],D=R.isInstancedMesh===!0?R.id:0,k=I[D];if(k!==void 0){for(const F in k){const B=k[F];for(const K in B)u(B[K].object),delete B[K];delete k[F]}delete I[D],Object.keys(I).length===0&&delete i[P]}}}function T(){A(),o=!0,a!==n&&(a=n,h(a.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:T,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:x,releaseStatesOfObject:M,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:f,disableUnusedAttributes:w}}function N0(r,e,t){let i;function n(l){i=l}function a(l,h){r.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function s(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];t.update(c,i,1)}this.setMode=n,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function D0(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(E){return!(E!==Qt&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){const M=E===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Jt&&E!==ci&&!M&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=l(h);u!==h&&(Xe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=r.getParameter(r.MAX_SAMPLES),x=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:_,maxSamples:y,samples:x}}function k0(r){const e=this;let t=null,i=0,n=!1,a=!1;const o=new Zi,s=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const p=c.length!==0||d||i!==0||n;return n=d,i=c.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,d){t=u(c,d,0)},this.setState=function(c,d,p){const m=c.clippingPlanes,v=c.clipIntersection,f=c.clipShadows,g=r.get(c);if(!n||m===null||m.length===0||a&&!f)a?u(null):h();else{const w=a?0:i,S=w*4;let _=g.clippingState||null;l.value=_,_=u(m,d,S,p);for(let y=0;y!==S;++y)_[y]=t[y];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,d,p,m){const v=c!==null?c.length:0;let f=null;if(v!==0){if(f=l.value,m!==!0||f===null){const g=p+v*4,w=d.matrixWorldInverse;s.getNormalMatrix(w),(f===null||f.length<g)&&(f=new Float32Array(g));for(let S=0,_=p;S!==v;++S,_+=4)o.copy(c[S]).applyMatrix4(w,s),o.normal.toArray(f,_),f[_+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}const Qn=4,O0=6,F0=20,B0=256,Pr=new Nc,Fc=new tt;let tl=null,il=0,nl=0,rl=!1;const z0=new te,wn=new te;class Bc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:o=256,position:s=z0}=a;tl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(tl,il,nl),this._renderer.xr.enabled=rl,e.scissorTest=!1,er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dn||e.mapping===Dn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Mi,format:Qt,colorSpace:yr,depthBuffer:!1},n=zc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zc(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=H0(a)),this._blurMaterial=W0(a,e,t),this._ggxMaterial=V0(a,e,t)}return n}_compileMaterial(e){const t=new zt(new kt,e);this._renderer.compile(t,Pr)}_sceneToCubeUV(e,t,i,n,a){const o=new ii(90,1,t,i),s=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,c=h.toneMapping;h.getClearColor(Fc),h.toneMapping=_i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new jr,new mc({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,p=d.material;let m=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,m=!0):(p.color.copy(Fc),m=!0);for(let f=0;f<6;f++){const g=f%3;g===0?(o.up.set(0,s[f],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x+l[f],a.y,a.z)):g===1?(o.up.set(0,0,s[f]),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y+l[f],a.z)):(o.up.set(0,s[f],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y,a.z+l[f]));const w=this._cubeSize;er(n,g*w,f>2?w:0,w,w),h.setRenderTarget(n),m&&h.render(d,o),h.render(e,o)}h.toneMapping=c,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===dn||e.mapping===Dn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const a=n?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const s=a.uniforms;s.envMap.value=e;const l=this._cubeSize;er(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Pr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,s=this._lodMeshes[i];s.material=o;const l=o.uniforms,h=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),c=Math.sqrt(h*h-u*u),d=h*1.25,p=c*d,{_lodMax:m}=this,v=this._sizeLods[i],f=3*v*(i>m-Qn?i-m+Qn:0),g=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=m-t,er(a,f,g,3*v,2*v),n.setRenderTarget(a),n.render(s,Pr),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=m-i,er(e,f,g,3*v,2*v),n.setRenderTarget(e),n.render(s,Pr)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,o=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,o),this._blurPass(a,e,i,i,o)}_blurPass(e,t,i,n,a){const o=this._renderer,s=this._blurMaterial,l=this._lodMeshes[n];l.material=s;const h=s.uniforms;h.envMap.value=e.texture,h.sigma.value=a,h.mipInt.value=this._lodMax-i;const u=this._sizeLods[n],c=3*u*(n>this._lodMax-Qn?n-this._lodMax+Qn:0),d=4*(this._cubeSize-u);er(t,c,d,3*u,2*u),o.setRenderTarget(t),o.render(l,Pr)}}function H0(r){const e=[],t=[];let i=r;const n=r-Qn+1+O0;for(let a=0;a<n;a++){const o=Math.pow(2,i);e.push(o);const s=1/(o-2),l=-s,h=1+s,u=[l,l,h,l,h,h,l,l,h,h,l,h],c=6,d=6,p=3,m=new Float32Array(p*d*c),v=new Float32Array(p*d*c);for(let g=0;g<c;g++){const w=g%3*2/3-1,S=g>2?0:-1,_=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];m.set(_,p*d*g);for(let y=0;y<d;y++){const x=u[y*2]*2-1,E=u[y*2+1]*2-1;g===0?wn.set(1,E,x):g===1?wn.set(-x,1,-E):g===2?wn.set(-x,E,1):g===3?wn.set(-1,E,-x):g===4?wn.set(-x,-1,E):wn.set(x,E,-1),wn.toArray(v,(g*d+y)*p)}}const f=new kt;f.setAttribute("position",new ft(m,p)),f.setAttribute("outputDirection",new ft(v,p)),t.push(new zt(f,null)),i>Qn&&i--}return{lodMeshes:t,sizeLods:e}}function zc(r,e,t){const i=new ui(r,e,t);return i.texture.mapping=ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function er(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function V0(r,e,t){return new Si({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:B0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ka(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function W0(r,e,t){return new Si({name:"SphericalGaussianBlur",defines:{SAMPLES:F0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ka(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Hc(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ka(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Vc(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ka(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Wc extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Tc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new jr(5,5,5),a=new Si({name:"CubemapFromEquirect",uniforms:Yn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:Pi});a.uniforms.tEquirect.value=t;const o=new zt(n,a),s=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Tt),new qf(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(a)}}function G0(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?o(d):a(d)}function a(d){if(d&&d.isTexture){const p=d.mapping;if(p===zo||p===Ho)if(e.has(d)){const m=e.get(d).texture;return s(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Wc(m.height);return v.fromEquirectangularTexture(r,d),e.set(d,v),d.addEventListener("dispose",h),s(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const p=d.mapping,m=p===zo||p===Ho,v=p===dn||p===Dn;if(m||v){let f=t.get(d);const g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Bc(r)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{const w=d.image;return m&&w&&w.height>0||v&&w&&l(w)?(i===null&&(i=new Bc(r)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function s(d,p){return p===zo?d.mapping=dn:p===Ho&&(d.mapping=Dn),d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function h(d){const p=d.target;p.removeEventListener("dispose",h);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function c(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:c}}function X0(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&kn("WebGLRenderer: "+i+" extension not supported."),n}}}function j0(r,e,t,i){const n={},a=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete n[d.id];const p=a.get(d);p&&(e.remove(p),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(c,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,t.memory.geometries++),d}function l(c){const d=c.attributes;for(const p in d)e.update(d[p],r.ARRAY_BUFFER)}function h(c){const d=[],p=c.index,m=c.attributes.position;let v=0;if(m===void 0)return;if(p!==null){const w=p.array;v=p.version;for(let S=0,_=w.length;S<_;S+=3){const y=w[S+0],x=w[S+1],E=w[S+2];d.push(y,x,x,E,E,y)}}else{const w=m.array;v=m.version;for(let S=0,_=w.length/3-1;S<_;S+=3){const y=S+0,x=S+1,E=S+2;d.push(y,x,x,E,E,y)}}const f=new(m.count>=65535?pc:dc)(d,1);f.version=v;const g=a.get(c);g&&e.remove(g),a.set(c,f)}function u(c){const d=a.get(c);if(d){const p=c.index;p!==null&&d.version<p.version&&h(c)}else h(c);return a.get(c)}return{get:s,update:l,getWireframeAttribute:u}}function q0(r,e,t){let i;function n(c){i=c}let a,o;function s(c){a=c.type,o=c.bytesPerElement}function l(c,d){r.drawElements(i,d,a,c*o),t.update(d,i,1)}function h(c,d,p){p!==0&&(r.drawElementsInstanced(i,d,a,c*o,p),t.update(d,i,p))}function u(c,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,c,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v];t.update(m,i,1)}this.setMode=n,this.setIndex=s,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function $0(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=s*(a/3);break;case r.LINES:t.lines+=s*(a/2);break;case r.LINE_STRIP:t.lines+=s*(a-1);break;case r.LINE_LOOP:t.lines+=s*a;break;case r.POINTS:t.points+=s*a;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Y0(r,e,t){const i=new WeakMap,n=new nt;function a(o,s,l){const h=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=u!==void 0?u.length:0;let d=i.get(s);if(d===void 0||d.count!==c){let p=function(){M.dispose(),i.delete(s),s.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();const m=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],w=s.morphAttributes.normal||[],S=s.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),f===!0&&(_=3);let y=s.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*x*4*c),M=new tc(E,y,x,c);M.type=ci,M.needsUpdate=!0;const T=_*4;for(let A=0;A<c;A++){const R=g[A],P=w[A],I=S[A],D=y*x*4*A;for(let k=0;k<R.count;k++){const F=k*T;m===!0&&(n.fromBufferAttribute(R,k),E[D+F+0]=n.x,E[D+F+1]=n.y,E[D+F+2]=n.z,E[D+F+3]=0),v===!0&&(n.fromBufferAttribute(P,k),E[D+F+4]=n.x,E[D+F+5]=n.y,E[D+F+6]=n.z,E[D+F+7]=0),f===!0&&(n.fromBufferAttribute(I,k),E[D+F+8]=n.x,E[D+F+9]=n.y,E[D+F+10]=n.z,E[D+F+11]=I.itemSize===4?n.w:1)}}d={count:c,texture:M,size:new Je(y,x)},i.set(s,d),s.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];const m=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:a}}function K0(r,e,t,i,n){let a=new WeakMap;function o(h){const u=n.render.frame,c=h.geometry,d=e.get(h,c);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==u&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),a.set(h,u))),h.isSkinnedMesh){const p=h.skeleton;a.get(p)!==u&&(p.update(),a.set(p,u))}return d}function s(){a=new WeakMap}function l(h){const u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:s}}const Z0={[Ph]:"LINEAR_TONE_MAPPING",[Ih]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function J0(r,e,t,i,n,a){const o=new ui(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let s=null,l=null;const h=new kt;h.setAttribute("position",new mi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mi([0,2,0,0,2,0],2));const u=new Kn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new zt(h,u),d=new Nc(-1,1,1,-1,0,1);let p=null,m=null,v=!1,f,g=null,w=[],S=!1;this.setSize=function(_,y){o.setSize(_,y),s!==null&&s.setSize(_,y),l!==null&&l.setSize(_,y);for(let x=0;x<w.length;x++){const E=w[x];E.setSize&&E.setSize(_,y)}},this.setEffects=function(_){w=_,S=w.length>0&&w[0].isRenderPass===!0;const y=o.width,x=o.height;w.length>0&&s===null&&(s=new ui(y,x,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new ui(y,x,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<w.length;E++){const M=w[E];M.setSize&&M.setSize(y,x)}},this.begin=function(_,y){if(v||_.toneMapping===_i&&w.length===0)return!1;if(g=y,y!==null){const x=y.width,E=y.height;(o.width!==x||o.height!==E)&&this.setSize(x,E)}return S===!1&&_.setRenderTarget(o),f=_.toneMapping,_.toneMapping=_i,!0},this.hasRenderPass=function(){return S},this.end=function(_,y){_.toneMapping=f,v=!0;let x=o,E=s;for(let M=0;M<w.length;M++){const T=w[M];T.enabled!==!1&&(T.render(_,E,x,y),T.needsSwap!==!1&&(x=E,E=E===s?l:s))}if(p!==_.outputColorSpace||m!==_.toneMapping){p=_.outputColorSpace,m=_.toneMapping,u.defines={},Ze.getTransfer(p)===ot&&(u.defines.SRGB_TRANSFER="");const M=Z0[m];M&&(u.defines[M]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,_.setRenderTarget(g),_.render(c,d),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Gc=new It,al=new Lr(1,1),Xc=new tc,jc=new wf,qc=new Tc,$c=[],Yc=[],Kc=new Float32Array(16),Zc=new Float32Array(9),Jc=new Float32Array(4);function tr(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=$c[n];if(a===void 0&&(a=new Float32Array(n),$c[n]=a),e!==0){i.toArray(a,0);for(let o=1,s=0;o!==e;++o)s+=t,r[o].toArray(a,s)}return a}function Mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function bt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Oa(r,e){let t=Yc[e];t===void 0&&(t=new Int32Array(e),Yc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Q0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ev(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2fv(this.addr,e),bt(t,e)}}function tv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;r.uniform3fv(this.addr,e),bt(t,e)}}function iv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4fv(this.addr,e),bt(t,e)}}function nv(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Jc.set(i),r.uniformMatrix2fv(this.addr,!1,Jc),bt(t,i)}}function rv(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Zc.set(i),r.uniformMatrix3fv(this.addr,!1,Zc),bt(t,i)}}function av(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Kc.set(i),r.uniformMatrix4fv(this.addr,!1,Kc),bt(t,i)}}function ov(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function sv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2iv(this.addr,e),bt(t,e)}}function lv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3iv(this.addr,e),bt(t,e)}}function hv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4iv(this.addr,e),bt(t,e)}}function cv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function uv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2uiv(this.addr,e),bt(t,e)}}function dv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3uiv(this.addr,e),bt(t,e)}}function pv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4uiv(this.addr,e),bt(t,e)}}function fv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(al.compareFunction=t.isReversedDepthBuffer()?Cs:Rs,a=al):a=Gc,t.setTexture2D(e||a,n)}function mv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||jc,n)}function gv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||qc,n)}function vv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Xc,n)}function xv(r){switch(r){case 5126:return Q0;case 35664:return ev;case 35665:return tv;case 35666:return iv;case 35674:return nv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return sv;case 35668:case 35672:return lv;case 35669:case 35673:return hv;case 5125:return cv;case 36294:return uv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return vv}}function yv(r,e){r.uniform1fv(this.addr,e)}function _v(r,e){const t=tr(e,this.size,2);r.uniform2fv(this.addr,t)}function wv(r,e){const t=tr(e,this.size,3);r.uniform3fv(this.addr,t)}function Mv(r,e){const t=tr(e,this.size,4);r.uniform4fv(this.addr,t)}function bv(r,e){const t=tr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Sv(r,e){const t=tr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ev(r,e){const t=tr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Tv(r,e){r.uniform1iv(this.addr,e)}function Av(r,e){r.uniform2iv(this.addr,e)}function Rv(r,e){r.uniform3iv(this.addr,e)}function Cv(r,e){r.uniform4iv(this.addr,e)}function Lv(r,e){r.uniform1uiv(this.addr,e)}function Pv(r,e){r.uniform2uiv(this.addr,e)}function Iv(r,e){r.uniform3uiv(this.addr,e)}function Uv(r,e){r.uniform4uiv(this.addr,e)}function Nv(r,e,t){const i=this.cache,n=e.length,a=Oa(t,n);Mt(i,a)||(r.uniform1iv(this.addr,a),bt(i,a));let o;this.type===r.SAMPLER_2D_SHADOW?o=al:o=Gc;for(let s=0;s!==n;++s)t.setTexture2D(e[s]||o,a[s])}function Dv(r,e,t){const i=this.cache,n=e.length,a=Oa(t,n);Mt(i,a)||(r.uniform1iv(this.addr,a),bt(i,a));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||jc,a[o])}function kv(r,e,t){const i=this.cache,n=e.length,a=Oa(t,n);Mt(i,a)||(r.uniform1iv(this.addr,a),bt(i,a));for(let o=0;o!==n;++o)t.setTextureCube(e[o]||qc,a[o])}function Ov(r,e,t){const i=this.cache,n=e.length,a=Oa(t,n);Mt(i,a)||(r.uniform1iv(this.addr,a),bt(i,a));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Xc,a[o])}function Fv(r){switch(r){case 5126:return yv;case 35664:return _v;case 35665:return wv;case 35666:return Mv;case 35674:return bv;case 35675:return Sv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Lv;case 36294:return Pv;case 36295:return Iv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Ov}}class Bv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xv(t.type)}}class zv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}}class Hv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,o=n.length;a!==o;++a){const s=n[a];s.setValue(e,t[s.id],i)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function Qc(r,e){r.seq.push(e),r.map[e.id]=e}function Vv(r,e,t){const i=r.name,n=i.length;for(ol.lastIndex=0;;){const a=ol.exec(i),o=ol.lastIndex;let s=a[1];const l=a[2]==="]",h=a[3];if(l&&(s=s|0),h===void 0||h==="["&&o+2===n){Qc(t,h===void 0?new Bv(s,r,e):new zv(s,r,e));break}else{let u=t.map[s];u===void 0&&(u=new Hv(s),Qc(t,u)),t=u}}}class Fa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=e.getActiveUniform(t,o),l=e.getUniformLocation(t,s.name);Vv(s,l,this)}const n=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):a.push(o);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,o=t.length;a!==o;++a){const s=t[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const o=e[n];o.id in t&&i.push(o)}return i}}function eu(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const Wv=37297;let Gv=0;function Xv(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=n;o<a;o++){const s=o+1;i.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const tu=new je;function jv(r){Ze._getMatrix(tu,Ze.workingColorSpace,r);const e=`mat3( ${tu.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(r)){case la:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function iu(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Xv(r.getShaderSource(e),o)}else return n}function qv(r,e){const t=jv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const $v={[Ph]:"Linear",[Ih]:"Reinhard",[Uh]:"Cineon",[Nh]:"ACESFilmic",[kh]:"AgX",[Oh]:"Neutral",[Dh]:"Custom"};function Yv(r,e){const t=$v[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ba=new te;function Kv(){Ze.getLuminanceCoefficients(Ba);const r=Ba.x.toFixed(4),e=Ba.y.toFixed(4),t=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Jv(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qv(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),o=a.name;let s=1;a.type===r.FLOAT_MAT2&&(s=2),a.type===r.FLOAT_MAT3&&(s=3),a.type===r.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:r.getAttribLocation(e,o),locationSize:s}}return t}function Ir(r){return r!==""}function nu(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ru(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(r){return r.replace(ex,ix)}const tx=new Map;function ix(r,e){let t=$e[e];if(t===void 0){const i=tx.get(e);if(i!==void 0)t=$e[i],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return sl(t)}const nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(r){return r.replace(nx,rx)}function rx(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function ou(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const ax={[Qr]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function ox(r){return ax[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sx={[dn]:"ENVMAP_TYPE_CUBE",[Dn]:"ENVMAP_TYPE_CUBE",[ea]:"ENVMAP_TYPE_CUBE_UV"};function lx(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":sx[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const hx={[Dn]:"ENVMAP_MODE_REFRACTION"};function cx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":hx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ux={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function dx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":ux[r.combine]||"ENVMAP_BLENDING_NONE"}function px(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fx(r,e,t,i){const n=r.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const l=ox(t),h=lx(t),u=cx(t),c=dx(t),d=px(t),p=Zv(t),m=Jv(a),v=n.createProgram();let f,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ir).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ir).join(`
`),g.length>0&&(g+=`
`)):(f=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),g=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?$e.tonemapping_pars_fragment:"",t.toneMapping!==_i?Yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,qv("linearToOutputTexel",t.outputColorSpace),Kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),o=sl(o),o=nu(o,t),o=ru(o,t),s=sl(s),s=nu(s,t),s=ru(s,t),o=au(o),s=au(s),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===mn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=w+f+o,_=w+g+s,y=eu(n,n.VERTEX_SHADER,S),x=eu(n,n.FRAGMENT_SHADER,_);n.attachShader(v,y),n.attachShader(v,x),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function E(R){if(r.debug.checkShaderErrors){const P=n.getProgramInfoLog(v)||"",I=n.getShaderInfoLog(y)||"",D=n.getShaderInfoLog(x)||"",k=P.trim(),F=I.trim(),B=D.trim();let K=!0,$=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,y,x);else{const Q=iu(n,y,"vertex"),ae=iu(n,x,"fragment");it("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Q+`
`+ae)}else k!==""?Xe("WebGLProgram: Program Info Log:",k):(F===""||B==="")&&($=!1);$&&(R.diagnostics={runnable:K,programLog:k,vertexShader:{log:F,prefix:f},fragmentShader:{log:B,prefix:g}})}n.deleteShader(y),n.deleteShader(x),M=new Fa(n,v),T=Qv(n,v)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(v,Wv)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=x,this}let mx=0;class gx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vx(e),t.set(e,i)),i}}class vx{constructor(e){this.id=mx++,this.code=e,this.usedTimes=0}}function xx(r){return r===fn||r===oa||r===sa}function yx(r,e,t,i,n,a){const o=new rc,s=new gx,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function v(M,T,A,R,P,I){const D=R.fog,k=P.geometry,F=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,K=e.get(M.envMap||F,B),$=K&&K.mapping===ea?K.image.height:null,Q=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&Xe("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const ae=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,we=ae!==void 0?ae.length:0;let Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let Be,He,qe,re;if(Q){const wt=Ti[Q];Be=wt.vertexShader,He=wt.fragmentShader}else{Be=M.vertexShader,He=M.fragmentShader;const wt=s.getVertexShaderStage(M),rt=s.getFragmentShaderStage(M);s.update(M,wt,rt),qe=wt.id,re=rt.id}const ce=r.getRenderTarget(),Te=r.state.buffers.depth.getReversed(),Ne=P.isInstancedMesh===!0,Ee=P.isBatchedMesh===!0,Oe=!!M.map,Qe=!!M.matcap,Pe=!!K,Fe=!!M.aoMap,ut=!!M.lightMap,N=!!M.bumpMap&&M.wireframe===!1,G=!!M.normalMap,W=!!M.displacementMap,Y=!!M.emissiveMap,le=!!M.metalnessMap,J=!!M.roughnessMap,C=M.anisotropy>0,oe=M.clearcoat>0,ie=M.dispersion>0,U=M.retroreflectivity>0,b=M.iridescence>0,O=M.sheen>0,H=M.transmission>0,z=C&&!!M.anisotropyMap,ue=oe&&!!M.clearcoatMap,fe=oe&&!!M.clearcoatNormalMap,V=oe&&!!M.clearcoatRoughnessMap,he=b&&!!M.iridescenceMap,pe=b&&!!M.iridescenceThicknessMap,_e=O&&!!M.sheenColorMap,X=O&&!!M.sheenRoughnessMap,se=!!M.specularMap,xe=!!M.specularColorMap,be=!!M.specularIntensityMap,Ve=H&&!!M.transmissionMap,q=H&&!!M.thicknessMap,de=!!M.gradientMap,ge=!!M.alphaMap,Re=M.alphaTest>0,Ie=!!M.alphaHash,me=!!M.extensions;let We=_i;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(We=r.toneMapping);const Ce={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Be,fragmentShader:He,defines:M.defines,customVertexShaderID:qe,customFragmentShaderID:re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ee,batchingColor:Ee&&P._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&P.instanceColor!==null,instancingMorph:Ne&&P.morphTexture!==null,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Oe,matcap:Qe,envMap:Pe,envMapMode:Pe&&K.mapping,envMapCubeUVHeight:$,aoMap:Fe,lightMap:ut,bumpMap:N,normalMap:G,displacementMap:W,emissiveMap:Y,normalMapObjectSpace:G&&M.normalMapType===tf,normalMapTangentSpace:G&&M.normalMapType===jh,packedNormalMap:G&&M.normalMapType===jh&&xx(M.normalMap.format),metalnessMap:le,roughnessMap:J,anisotropy:C,anisotropyMap:z,clearcoat:oe,clearcoatMap:ue,clearcoatNormalMap:fe,clearcoatRoughnessMap:V,dispersion:ie,retroreflection:U,iridescence:b,iridescenceMap:he,iridescenceThicknessMap:pe,sheen:O,sheenColorMap:_e,sheenRoughnessMap:X,specularMap:se,specularColorMap:xe,specularIntensityMap:be,transmission:H,transmissionMap:Ve,thicknessMap:q,gradientMap:de,opaque:M.transparent===!1&&M.blending===mr&&M.alphaToCoverage===!1,alphaMap:ge,alphaTest:Re,alphaHash:Ie,combine:M.combine,mapUv:Oe&&m(M.map.channel),aoMapUv:Fe&&m(M.aoMap.channel),lightMapUv:ut&&m(M.lightMap.channel),bumpMapUv:N&&m(M.bumpMap.channel),normalMapUv:G&&m(M.normalMap.channel),displacementMapUv:W&&m(M.displacementMap.channel),emissiveMapUv:Y&&m(M.emissiveMap.channel),metalnessMapUv:le&&m(M.metalnessMap.channel),roughnessMapUv:J&&m(M.roughnessMap.channel),anisotropyMapUv:z&&m(M.anisotropyMap.channel),clearcoatMapUv:ue&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:X&&m(M.sheenRoughnessMap.channel),specularMapUv:se&&m(M.specularMap.channel),specularColorMapUv:xe&&m(M.specularColorMap.channel),specularIntensityMapUv:be&&m(M.specularIntensityMap.channel),transmissionMapUv:Ve&&m(M.transmissionMap.channel),thicknessMapUv:q&&m(M.thicknessMap.channel),alphaMapUv:ge&&m(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(G||C),vertexNormals:!!k.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Oe||ge),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||k.attributes.normal===void 0&&G===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Te,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:We,decodeVideoTexture:Oe&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:Y&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ft,flipSided:M.side===Ot,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:me&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&M.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function f(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)T.push(A),T.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(g(T,M),w(T,M),T.push(r.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function g(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function w(M,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function S(M){const T=p[M.type];let A;if(T){const R=Ti[T];A=Vf.clone(R.uniforms)}else A=M.uniforms;return A}function _(M,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new fx(r,T,M,n),h.push(A),u.set(T,A)),A}function y(M){if(--M.usedTimes===0){const T=h.indexOf(M);h[T]=h[h.length-1],h.pop(),u.delete(M.cacheKey),M.destroy()}}function x(M){s.remove(M)}function E(){s.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:S,acquireProgram:_,releaseProgram:y,releaseShaderCache:x,programs:h,dispose:E}}function _x(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let s=r.get(o);return s===void 0&&(s={},r.set(o,s)),s}function i(o){r.delete(o)}function n(o,s,l){r.get(o)[s]=l}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function wx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function su(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function lu(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function s(d,p,m,v,f,g){let w=r[e];return w===void 0?(w={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:g},r[e]=w):(w.id=d.id,w.object=d,w.geometry=p,w.material=m,w.materialVariant=o(d),w.groupOrder=v,w.renderOrder=d.renderOrder,w.z=f,w.group=g),e++,w}function l(d,p,m,v,f,g,w){w.reversedDepth===!0&&(f=-f);const S=s(d,p,m,v,f,g);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):t.push(S)}function h(d,p,m,v,f,g){const w=s(d,p,m,v,f,g);m.transmission>0?i.unshift(w):m.transparent===!0?n.unshift(w):t.unshift(w)}function u(d,p){t.length>1&&t.sort(d||wx),i.length>1&&i.sort(p||su),n.length>1&&n.sort(p||su)}function c(){for(let d=e,p=r.length;d<p;d++){const m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:l,unshift:h,finish:c,sort:u}}function Mx(){let r=new WeakMap;function e(i,n){const a=r.get(i);let o;return a===void 0?(o=new lu,r.set(i,[o])):n>=a.length?(o=new lu,a.push(o)):o=a[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function bx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new te,color:new tt};break;case"SpotLight":t={position:new te,direction:new te,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new te,halfWidth:new te,halfHeight:new te};break}return r[e.id]=t,t}}}function Sx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Ex=0;function Tx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Ax(r){const e=new bx,t=Sx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new te);const n=new te,a=new vt,o=new vt;function s(h){let u=0,c=0,d=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let p=0,m=0,v=0,f=0,g=0,w=0,S=0,_=0,y=0,x=0,E=0,M=0,T=0,A=0;h.sort(Tx);for(let P=0,I=h.length;P<I;P++){const D=h[P],k=D.color,F=D.intensity,B=D.distance;let K=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fn?K=D.shadow.map.texture:K=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*F,c+=k.g*F,d+=k.b*F;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],F);A++}else if(D.isSunLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,ae=t.get(D);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[m]=ae,i.sunShadowMap[m]=K;const we=Q.getViewportCount();for(let Me=0;Me<we;Me++)i.sunShadowMatrix[v+Me]=Q.getMatrix(Me),i.sunShadowCascade[v+Me]=Q._cascadeData[Me];v+=we,m++}i.sun[p]=$,p++}else if(D.isDirectionalLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,ae=t.get(D);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,i.directionalShadow[f]=ae,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=D.shadow.matrix,y++}i.directional[f]=$,f++}else if(D.isSpotLight){const $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(k).multiplyScalar(F),$.distance=B,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[w]=$;const Q=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,Q.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[w]=Q.matrix,D.castShadow){const ae=t.get(D);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,i.spotShadow[w]=ae,i.spotShadowMap[w]=K,E++}w++}else if(D.isRectAreaLight){const $=e.get(D);$.color.copy(k).multiplyScalar(F),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=$,S++}else if(D.isPointLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){const Q=D.shadow,ae=t.get(D);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,ae.shadowCameraNear=Q.camera.near,ae.shadowCameraFar=Q.camera.far,i.pointShadow[g]=ae,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=D.shadow.matrix,x++}i.point[g]=$,g++}else if(D.isHemisphereLight){const $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(F),$.groundColor.copy(D.groundColor).multiplyScalar(F),i.hemi[_]=$,_++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;const R=i.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==w||R.rectAreaLength!==S||R.hemiLength!==_||R.numSunShadows!==m||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==E||R.numSpotMaps!==M||R.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=f,i.spot.length=w,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=E,i.spotShadowMap.length=E,i.spotLightMatrix.length=E+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.sunLength=p,R.directionalLength=f,R.pointLength=g,R.spotLength=w,R.rectAreaLength=S,R.hemiLength=_,R.numSunShadows=m,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=E,R.numSpotMaps=M,R.numLightProbes=A,i.version=Ex++)}function l(h,u){let c=0,d=0,p=0,m=0,v=0,f=0;const g=u.matrixWorldInverse;for(let w=0,S=h.length;w<S;w++){const _=h[w];if(_.isSunLight){const y=i.sun[c];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),c++}else if(_.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),d++}else if(_.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),m++}else if(_.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),a.copy(_.matrixWorld),a.premultiply(g),o.extractRotation(a),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){const y=i.hemi[f];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),f++}}}return{setup:s,setupView:l,state:i}}function hu(r){const e=new Ax(r),t=[],i=[],n=[];function a(d){c.camera=d,t.length=0,i.length=0,n.length=0}function o(d){t.push(d)}function s(d){i.push(d)}function l(d){n.push(d)}function h(){e.setup(t)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:l}}function Rx(r){let e=new WeakMap;function t(n,a=0){const o=e.get(n);let s;return o===void 0?(s=new hu(r),e.set(n,[s])):a>=o.length?(s=new hu(r),o.push(s)):s=o[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}const Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`,Px=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],Ix=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],cu=new vt,Ur=new te,ll=new te;function Ux(r,e,t){let i=new _c;const n=new Je,a=new Je,o=new nt,s=new Xf,l=new jf,h={},u=t.maxTextureSize,c={[un]:Ot,[Ot]:un,[Ft]:Ft},d=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Cx,fragmentShader:Lx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new kt;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new zt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let g=this.type;this.render=function(x,E,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||x.length===0)return;this.type===Np&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);const T=r.getRenderTarget(),A=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),P=r.state;P.setBlending(Pi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=g!==this.type;I&&E.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=x.length;D<k;D++){const F=x[D],B=F.shadow;if(B===void 0){Xe("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const K=B.getFrameExtents();n.multiply(K),a.copy(B.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/K.x),n.x=a.x*K.x,B.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/K.y),n.y=a.y*K.y,B.mapSize.y=a.y));const $=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===fr){if(F.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ui(n.x,n.y,{format:fn,type:Mi,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new Lr(n.x,n.y,ci),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=Ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et}else F.isPointLight?(B.map=new Wc(n.x),B.map.depthTexture=new zf(n.x,wi)):(B.map=new ui(n.x,n.y),B.map.depthTexture=new Lr(n.x,n.y,wi)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=Ni,this.type===Qr?(B.map.depthTexture.compareFunction=$?Cs:Rs,B.map.depthTexture.minFilter=Tt,B.map.depthTexture.magFilter=Tt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,M);for(let ae=0;ae<Q;ae++){const we=B.getCamera(ae);if(F.isPointLight){const Me=B.camera,Be=B.matrix,He=F.distance||Me.far;He!==Me.far&&(Me.far=He,Me.updateProjectionMatrix()),Ur.setFromMatrixPosition(F.matrixWorld),Me.position.copy(Ur),ll.copy(Me.position),ll.add(Px[ae]),Me.up.copy(Ix[ae]),Me.lookAt(ll),Me.updateMatrixWorld(),Be.makeTranslation(-Ur.x,-Ur.y,-Ur.z),cu.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),B._frustum.setFromProjectionMatrix(cu,Me.coordinateSystem,Me.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,ae),r.clear();else{ae===0&&(r.setRenderTarget(B.map),r.clear());const Me=B.getViewport(ae);o.set(a.x*Me.x,a.y*Me.y,a.x*Me.z,a.y*Me.w),P.viewport(o)}i=B.getFrustum(ae),_(E,M,we,F,this.type)}B.isPointLightShadow!==!0&&this.type===fr&&w(B,M),B.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(T,A,R)};function w(x,E){const M=e.update(v);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null?x.mapPass=new ui(n.x,n.y,{format:fn,type:Mi}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),d.uniforms.shadow_pass.value=x.map.depthTexture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,r.setRenderTarget(x.mapPass),r.clear(),r.renderBufferDirect(E,null,M,d,v,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value.set(x.map.width,x.map.height),p.uniforms.radius.value=x.radius,r.setRenderTarget(x.map),r.clear(),r.renderBufferDirect(E,null,M,p,v,null)}function S(x,E,M,T){let A=null;const R=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(R!==void 0)A=R;else if(A=M.isPointLight===!0?l:s,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const P=A.uuid,I=E.uuid;let D=h[P];D===void 0&&(D={},h[P]=D);let k=D[I];k===void 0&&(k=A.clone(),D[I]=k,E.addEventListener("dispose",y)),A=k}if(A.visible=E.visible,A.wireframe=E.wireframe,T===fr?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:c[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const P=r.properties.get(A);P.light=M}return A}function _(x,E,M,T,A){if(x.visible===!1)return;if(x.layers.test(E.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&A===fr)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);const P=e.update(x),I=x.material;if(Array.isArray(I)){const D=P.groups;for(let k=0,F=D.length;k<F;k++){const B=D[k],K=I[B.materialIndex];if(K&&K.visible){const $=S(x,K,T,A);x.onBeforeShadow(r,x,E,M,P,$,B),r.renderBufferDirect(M,null,P,$,x,B),x.onAfterShadow(r,x,E,M,P,$,B)}}}else if(I.visible){const D=S(x,I,T,A);x.onBeforeShadow(r,x,E,M,P,D,null),r.renderBufferDirect(M,null,P,D,x,null),x.onAfterShadow(r,x,E,M,P,D,null)}}const R=x.children;for(let P=0,I=R.length;P<I;P++)_(R[P],E,M,T,A)}function y(x){x.target.removeEventListener("dispose",y);for(const E in h){const M=h[E],T=x.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}function Nx(r,e){function t(){let q=!1;const de=new nt;let ge=null;const Re=new nt(0,0,0,0);return{setMask:function(Ie){ge!==Ie&&!q&&(r.colorMask(Ie,Ie,Ie,Ie),ge=Ie)},setLocked:function(Ie){q=Ie},setClear:function(Ie,me,We,Ce,wt){wt===!0&&(Ie*=Ce,me*=Ce,We*=Ce),de.set(Ie,me,We,Ce),Re.equals(de)===!1&&(r.clearColor(Ie,me,We,Ce),Re.copy(de))},reset:function(){q=!1,ge=null,Re.set(-1,0,0,0)}}}function i(){let q=!1,de=!1,ge=null,Re=null,Ie=null;return{setReversed:function(me){if(de!==me){const We=e.get("EXT_clip_control");me?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),de=me;const Ce=Ie;Ie=null,this.setClear(Ce)}},getReversed:function(){return de},setTest:function(me){me?ce(r.DEPTH_TEST):Te(r.DEPTH_TEST)},setMask:function(me){ge!==me&&!q&&(r.depthMask(me),ge=me)},setFunc:function(me){if(de&&(me=ff[me]),Re!==me){switch(me){case Uo:r.depthFunc(r.NEVER);break;case No:r.depthFunc(r.ALWAYS);break;case Do:r.depthFunc(r.LESS);break;case gr:r.depthFunc(r.LEQUAL);break;case ko:r.depthFunc(r.EQUAL);break;case Oo:r.depthFunc(r.GEQUAL);break;case Fo:r.depthFunc(r.GREATER);break;case Bo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=me}},setLocked:function(me){q=me},setClear:function(me){Ie!==me&&(Ie=me,de&&(me=1-me),r.clearDepth(me))},reset:function(){q=!1,ge=null,Re=null,Ie=null,de=!1}}}function n(){let q=!1,de=null,ge=null,Re=null,Ie=null,me=null,We=null,Ce=null,wt=null;return{setTest:function(rt){q||(rt?ce(r.STENCIL_TEST):Te(r.STENCIL_TEST))},setMask:function(rt){de!==rt&&!q&&(r.stencilMask(rt),de=rt)},setFunc:function(rt,si,xi){(ge!==rt||Re!==si||Ie!==xi)&&(r.stencilFunc(rt,si,xi),ge=rt,Re=si,Ie=xi)},setOp:function(rt,si,xi){(me!==rt||We!==si||Ce!==xi)&&(r.stencilOp(rt,si,xi),me=rt,We=si,Ce=xi)},setLocked:function(rt){q=rt},setClear:function(rt){wt!==rt&&(r.clearStencil(rt),wt=rt)},reset:function(){q=!1,de=null,ge=null,Re=null,Ie=null,me=null,We=null,Ce=null,wt=null}}}const a=new t,o=new i,s=new n,l=new WeakMap,h=new WeakMap;let u={},c={},d={},p=new WeakMap,m=[],v=null,f=!1,g=null,w=null,S=null,_=null,y=null,x=null,E=null,M=new tt(0,0,0),T=0,A=!1,R=null,P=null,I=null,D=null,k=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,K=0;const $=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec($)[1]),B=K>=1):$.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=K>=2);let Q=null,ae={};const we=r.getParameter(r.SCISSOR_BOX),Me=r.getParameter(r.VIEWPORT),Be=new nt().fromArray(we),He=new nt().fromArray(Me);function qe(q,de,ge,Re){const Ie=new Uint8Array(4),me=r.createTexture();r.bindTexture(q,me),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let We=0;We<ge;We++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(de,0,r.RGBA,1,1,Re,0,r.RGBA,r.UNSIGNED_BYTE,Ie):r.texImage2D(de+We,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ie);return me}const re={};re[r.TEXTURE_2D]=qe(r.TEXTURE_2D,r.TEXTURE_2D,1),re[r.TEXTURE_CUBE_MAP]=qe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[r.TEXTURE_2D_ARRAY]=qe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),re[r.TEXTURE_3D]=qe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(r.DEPTH_TEST),o.setFunc(gr),N(!1),G(Eh),ce(r.CULL_FACE),Fe(Pi);function ce(q){u[q]!==!0&&(r.enable(q),u[q]=!0)}function Te(q){u[q]!==!1&&(r.disable(q),u[q]=!1)}function Ne(q,de){return d[q]!==de?(r.bindFramebuffer(q,de),d[q]=de,q===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=de),q===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=de),!0):!1}function Ee(q,de){let ge=m,Re=!1;if(q){ge=p.get(de),ge===void 0&&(ge=[],p.set(de,ge));const Ie=q.textures;if(ge.length!==Ie.length||ge[0]!==r.COLOR_ATTACHMENT0){for(let me=0,We=Ie.length;me<We;me++)ge[me]=r.COLOR_ATTACHMENT0+me;ge.length=Ie.length,Re=!0}}else ge[0]!==r.BACK&&(ge[0]=r.BACK,Re=!0);Re&&r.drawBuffers(ge)}function Oe(q){return v!==q?(r.useProgram(q),v=q,!0):!1}const Qe={[li]:r.FUNC_ADD,[Dp]:r.FUNC_SUBTRACT,[kp]:r.FUNC_REVERSE_SUBTRACT};Qe[Op]=r.MIN,Qe[Fp]=r.MAX;const Pe={[Bp]:r.ZERO,[hi]:r.ONE,[zp]:r.SRC_COLOR,[Ch]:r.SRC_ALPHA,[jp]:r.SRC_ALPHA_SATURATE,[Gp]:r.DST_COLOR,[Vp]:r.DST_ALPHA,[Hp]:r.ONE_MINUS_SRC_COLOR,[Zt]:r.ONE_MINUS_SRC_ALPHA,[Xp]:r.ONE_MINUS_DST_COLOR,[Wp]:r.ONE_MINUS_DST_ALPHA,[qp]:r.CONSTANT_COLOR,[$p]:r.ONE_MINUS_CONSTANT_COLOR,[Yp]:r.CONSTANT_ALPHA,[Kp]:r.ONE_MINUS_CONSTANT_ALPHA};function Fe(q,de,ge,Re,Ie,me,We,Ce,wt,rt){if(q===Pi){f===!0&&(Te(r.BLEND),f=!1);return}if(f===!1&&(ce(r.BLEND),f=!0),q!==Nn){if(q!==g||rt!==A){if((w!==li||y!==li)&&(r.blendEquation(r.FUNC_ADD),w=li,y=li),rt)switch(q){case mr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Th:r.blendFunc(r.ONE,r.ONE);break;case Ah:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:it("WebGLState: Invalid blending: ",q);break}else switch(q){case mr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Th:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ah:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",q);break}S=null,_=null,x=null,E=null,M.set(0,0,0),T=0,g=q,A=rt}return}Ie=Ie||de,me=me||ge,We=We||Re,(de!==w||Ie!==y)&&(r.blendEquationSeparate(Qe[de],Qe[Ie]),w=de,y=Ie),(ge!==S||Re!==_||me!==x||We!==E)&&(r.blendFuncSeparate(Pe[ge],Pe[Re],Pe[me],Pe[We]),S=ge,_=Re,x=me,E=We),(Ce.equals(M)===!1||wt!==T)&&(r.blendColor(Ce.r,Ce.g,Ce.b,wt),M.copy(Ce),T=wt),g=q,A=!1}function ut(q,de){q.side===Ft?Te(r.CULL_FACE):ce(r.CULL_FACE);let ge=q.side===Ot;de&&(ge=!ge),N(ge),q.blending===mr&&q.transparent===!1?Fe(Pi):Fe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),a.setMask(q.colorWrite);const Re=q.stencilWrite;s.setTest(Re),Re&&(s.setMask(q.stencilWriteMask),s.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),s.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Y(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):Te(r.SAMPLE_ALPHA_TO_COVERAGE)}function N(q){R!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),R=q)}function G(q){q!==Ip?(ce(r.CULL_FACE),q!==P&&(q===Eh?r.cullFace(r.BACK):q===Up?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Te(r.CULL_FACE),P=q}function W(q){q!==I&&(B&&r.lineWidth(q),I=q)}function Y(q,de,ge){q?(ce(r.POLYGON_OFFSET_FILL),(D!==de||k!==ge)&&(D=de,k=ge,o.getReversed()&&(de=-de),r.polygonOffset(de,ge))):Te(r.POLYGON_OFFSET_FILL)}function le(q){q?ce(r.SCISSOR_TEST):Te(r.SCISSOR_TEST)}function J(q){q===void 0&&(q=r.TEXTURE0+F-1),Q!==q&&(r.activeTexture(q),Q=q)}function C(q,de,ge){ge===void 0&&(Q===null?ge=r.TEXTURE0+F-1:ge=Q);let Re=ae[ge];Re===void 0&&(Re={type:void 0,texture:void 0},ae[ge]=Re),(Re.type!==q||Re.texture!==de)&&(Q!==ge&&(r.activeTexture(ge),Q=ge),r.bindTexture(q,de||re[q]),Re.type=q,Re.texture=de)}function oe(){const q=ae[Q];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ie(){try{r.compressedTexImage2D(...arguments)}catch(q){it("WebGLState:",q)}}function U(){try{r.compressedTexImage3D(...arguments)}catch(q){it("WebGLState:",q)}}function b(){try{r.texSubImage2D(...arguments)}catch(q){it("WebGLState:",q)}}function O(){try{r.texSubImage3D(...arguments)}catch(q){it("WebGLState:",q)}}function H(){try{r.compressedTexSubImage2D(...arguments)}catch(q){it("WebGLState:",q)}}function z(){try{r.compressedTexSubImage3D(...arguments)}catch(q){it("WebGLState:",q)}}function ue(){try{r.texStorage2D(...arguments)}catch(q){it("WebGLState:",q)}}function fe(){try{r.texStorage3D(...arguments)}catch(q){it("WebGLState:",q)}}function V(){try{r.texImage2D(...arguments)}catch(q){it("WebGLState:",q)}}function he(){try{r.texImage3D(...arguments)}catch(q){it("WebGLState:",q)}}function pe(q){return c[q]!==void 0?c[q]:r.getParameter(q)}function _e(q,de){c[q]!==de&&(r.pixelStorei(q,de),c[q]=de)}function X(q){Be.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),Be.copy(q))}function se(q){He.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),He.copy(q))}function xe(q,de){let ge=h.get(de);ge===void 0&&(ge=new WeakMap,h.set(de,ge));let Re=ge.get(q);Re===void 0&&(Re=r.getUniformBlockIndex(de,q.name),ge.set(q,Re))}function be(q,de){const ge=h.get(de).get(q);l.get(de)!==ge&&(r.uniformBlockBinding(de,ge,q.__bindingPointIndex),l.set(de,ge))}function Ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},c={},Q=null,ae={},d={},p=new WeakMap,m=[],v=null,f=!1,g=null,w=null,S=null,_=null,y=null,x=null,E=null,M=new tt(0,0,0),T=0,A=!1,R=null,P=null,I=null,D=null,k=null,Be.set(0,0,r.canvas.width,r.canvas.height),He.set(0,0,r.canvas.width,r.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:Te,bindFramebuffer:Ne,drawBuffers:Ee,useProgram:Oe,setBlending:Fe,setMaterial:ut,setFlipSided:N,setCullFace:G,setLineWidth:W,setPolygonOffset:Y,setScissorTest:le,activeTexture:J,bindTexture:C,unbindTexture:oe,compressedTexImage2D:ie,compressedTexImage3D:U,texImage2D:V,texImage3D:he,pixelStorei:_e,getParameter:pe,updateUBOMapping:xe,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:fe,texSubImage2D:b,texSubImage3D:O,compressedTexSubImage2D:H,compressedTexSubImage3D:z,scissor:X,viewport:se,reset:Ve}}function Dx(r,e,t,i,n,a,o){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Je,u=new WeakMap,c=new Set;let d;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,b){return m?new OffscreenCanvas(U,b):ca("canvas")}function f(U,b,O){let H=1;const z=ie(U);if((z.width>O||z.height>O)&&(H=O/Math.max(z.width,z.height)),H<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ue=Math.floor(H*z.width),fe=Math.floor(H*z.height);d===void 0&&(d=v(ue,fe));const V=b?v(ue,fe):d;return V.width=ue,V.height=fe,V.getContext("2d").drawImage(U,0,0,ue,fe),Xe("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ue+"x"+fe+")."),V}else return"data"in U&&Xe("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),U;return U}function g(U){return U.generateMipmaps}function w(U){r.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(U,b,O,H,z,ue=!1){if(U!==null){if(r[U]!==void 0)return r[U];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let fe;H&&(fe=e.get("EXT_texture_norm16"),fe||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=b;if(b===r.RED&&(O===r.FLOAT&&(V=r.R32F),O===r.HALF_FLOAT&&(V=r.R16F),O===r.UNSIGNED_BYTE&&(V=r.R8),O===r.UNSIGNED_SHORT&&fe&&(V=fe.R16_EXT),O===r.SHORT&&fe&&(V=fe.R16_SNORM_EXT)),b===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(V=r.R8UI),O===r.UNSIGNED_SHORT&&(V=r.R16UI),O===r.UNSIGNED_INT&&(V=r.R32UI),O===r.BYTE&&(V=r.R8I),O===r.SHORT&&(V=r.R16I),O===r.INT&&(V=r.R32I)),b===r.RG&&(O===r.FLOAT&&(V=r.RG32F),O===r.HALF_FLOAT&&(V=r.RG16F),O===r.UNSIGNED_BYTE&&(V=r.RG8),O===r.UNSIGNED_SHORT&&fe&&(V=fe.RG16_EXT),O===r.SHORT&&fe&&(V=fe.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(V=r.RG8UI),O===r.UNSIGNED_SHORT&&(V=r.RG16UI),O===r.UNSIGNED_INT&&(V=r.RG32UI),O===r.BYTE&&(V=r.RG8I),O===r.SHORT&&(V=r.RG16I),O===r.INT&&(V=r.RG32I)),b===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(V=r.RGB8UI),O===r.UNSIGNED_SHORT&&(V=r.RGB16UI),O===r.UNSIGNED_INT&&(V=r.RGB32UI),O===r.BYTE&&(V=r.RGB8I),O===r.SHORT&&(V=r.RGB16I),O===r.INT&&(V=r.RGB32I)),b===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(V=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(V=r.RGBA16UI),O===r.UNSIGNED_INT&&(V=r.RGBA32UI),O===r.BYTE&&(V=r.RGBA8I),O===r.SHORT&&(V=r.RGBA16I),O===r.INT&&(V=r.RGBA32I)),b===r.RGB&&(O===r.UNSIGNED_SHORT&&fe&&(V=fe.RGB16_EXT),O===r.SHORT&&fe&&(V=fe.RGB16_SNORM_EXT),O===r.UNSIGNED_INT_5_9_9_9_REV&&(V=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(V=r.R11F_G11F_B10F)),b===r.RGBA){const he=ue?la:Ze.getTransfer(z);O===r.FLOAT&&(V=r.RGBA32F),O===r.HALF_FLOAT&&(V=r.RGBA16F),O===r.UNSIGNED_BYTE&&(V=he===ot?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT&&fe&&(V=fe.RGBA16_EXT),O===r.SHORT&&fe&&(V=fe.RGBA16_SNORM_EXT),O===r.UNSIGNED_SHORT_4_4_4_4&&(V=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(V=r.RGB5_A1)}return(V===r.R16F||V===r.R32F||V===r.RG16F||V===r.RG32F||V===r.RGBA16F||V===r.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function y(U,b){let O;return U?b===null||b===wi||b===xr?O=r.DEPTH24_STENCIL8:b===ci?O=r.DEPTH32F_STENCIL8:b===vr&&(O=r.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===xr?O=r.DEPTH_COMPONENT24:b===ci?O=r.DEPTH_COMPONENT32F:b===vr&&(O=r.DEPTH_COMPONENT16),O}function x(U,b){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Et&&U.minFilter!==Tt?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function E(U){const b=U.target;b.removeEventListener("dispose",E),T(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&c.delete(b)}function M(U){const b=U.target;b.removeEventListener("dispose",M),R(b)}function T(U){const b=i.get(U);if(b.__webglInit===void 0)return;const O=U.source,H=p.get(O);if(H){const z=H[b.__cacheKey];z.usedTimes--,z.usedTimes===0&&A(U),Object.keys(H).length===0&&p.delete(O)}i.remove(U)}function A(U){const b=i.get(U);r.deleteTexture(b.__webglTexture);const O=U.source,H=p.get(O);delete H[b.__cacheKey],o.memory.textures--}function R(U){const b=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(b.__webglFramebuffer[H]))for(let z=0;z<b.__webglFramebuffer[H].length;z++)r.deleteFramebuffer(b.__webglFramebuffer[H][z]);else r.deleteFramebuffer(b.__webglFramebuffer[H]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[H])}else{if(Array.isArray(b.__webglFramebuffer))for(let H=0;H<b.__webglFramebuffer.length;H++)r.deleteFramebuffer(b.__webglFramebuffer[H]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let H=0;H<b.__webglColorRenderbuffer.length;H++)b.__webglColorRenderbuffer[H]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[H]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=U.textures;for(let H=0,z=O.length;H<z;H++){const ue=i.get(O[H]);ue.__webglTexture&&(r.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(O[H])}i.remove(U)}let P=0;function I(){P=0}function D(){return P}function k(U){P=U}function F(){const U=P;return U>=n.maxTextures&&Xe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+n.maxTextures),P+=1,U}function B(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function K(U,b){const O=i.get(U);if(U.isVideoTexture&&C(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&O.__version!==U.version){const H=U.image;if(H===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(O,U,b);return}}else U.isExternalTexture&&(O.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+b)}function $(U,b){const O=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&O.__version!==U.version){Te(O,U,b);return}else U.isExternalTexture&&(O.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+b)}function Q(U,b){const O=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&O.__version!==U.version){Te(O,U,b);return}t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+b)}function ae(U,b){const O=i.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&O.__version!==U.version){Ne(O,U,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+b)}const we={[Vo]:r.REPEAT,[Ii]:r.CLAMP_TO_EDGE,[Wo]:r.MIRRORED_REPEAT},Me={[Et]:r.NEAREST,[Qp]:r.NEAREST_MIPMAP_NEAREST,[ta]:r.NEAREST_MIPMAP_LINEAR,[Tt]:r.LINEAR,[Go]:r.LINEAR_MIPMAP_NEAREST,[Ui]:r.LINEAR_MIPMAP_LINEAR},Be={[rf]:r.NEVER,[hf]:r.ALWAYS,[af]:r.LESS,[Rs]:r.LEQUAL,[of]:r.EQUAL,[Cs]:r.GEQUAL,[sf]:r.GREATER,[lf]:r.NOTEQUAL};function He(U,b){if(b.type===ci&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Tt||b.magFilter===Go||b.magFilter===ta||b.magFilter===Ui||b.minFilter===Tt||b.minFilter===Go||b.minFilter===ta||b.minFilter===Ui)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,we[b.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,we[b.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,we[b.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,Me[b.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,Be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Et||b.minFilter!==ta&&b.minFilter!==Ui||b.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(U,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function qe(U,b){let O=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",E));const H=b.source;let z=p.get(H);z===void 0&&(z={},p.set(H,z));const ue=B(b);if(ue!==U.__cacheKey){z[ue]===void 0&&(z[ue]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),z[ue].usedTimes++;const fe=z[U.__cacheKey];fe!==void 0&&(z[U.__cacheKey].usedTimes--,fe.usedTimes===0&&A(b)),U.__cacheKey=ue,U.__webglTexture=z[ue].texture}return O}function re(U,b,O){return Math.floor(Math.floor(U/O)/b)}function ce(U,b,O,H){const z=U.updateRanges;if(z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,O,H,b.data);else{z.sort((pe,_e)=>pe.start-_e.start);let ue=0;for(let pe=1;pe<z.length;pe++){const _e=z[ue],X=z[pe],se=_e.start+_e.count,xe=re(X.start,b.width,4),be=re(_e.start,b.width,4);X.start<=se+1&&xe===be&&re(X.start+X.count-1,b.width,4)===xe?_e.count=Math.max(_e.count,X.start+X.count-_e.start):(++ue,z[ue]=X)}z.length=ue+1;const fe=t.getParameter(r.UNPACK_ROW_LENGTH),V=t.getParameter(r.UNPACK_SKIP_PIXELS),he=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let pe=0,_e=z.length;pe<_e;pe++){const X=z[pe],se=Math.floor(X.start/4),xe=Math.ceil(X.count/4),be=se%b.width,Ve=Math.floor(se/b.width),q=xe;t.pixelStorei(r.UNPACK_SKIP_PIXELS,be),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(r.TEXTURE_2D,0,be,Ve,q,1,O,H,b.data)}U.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,fe),t.pixelStorei(r.UNPACK_SKIP_PIXELS,V),t.pixelStorei(r.UNPACK_SKIP_ROWS,he)}}function Te(U,b,O){let H=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(H=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(H=r.TEXTURE_3D);const z=qe(U,b),ue=b.source;t.bindTexture(H,U.__webglTexture,r.TEXTURE0+O);const fe=i.get(ue);if(ue.version!==fe.__version||z===!0){if(t.activeTexture(r.TEXTURE0+O),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){const de=Ze.getPrimaries(Ze.workingColorSpace),ge=b.colorSpace===ji?null:Ze.getPrimaries(b.colorSpace),Re=b.colorSpace===ji||de===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let V=f(b.image,!1,n.maxTextureSize);V=oe(b,V);const he=a.convert(b.format,b.colorSpace),pe=a.convert(b.type);let _e=_(b.internalFormat,he,pe,b.normalized,b.colorSpace,b.isVideoTexture);He(H,b);let X;const se=b.mipmaps,xe=b.isVideoTexture!==!0,be=fe.__version===void 0||z===!0,Ve=ue.dataReady,q=x(b,V);if(b.isDepthTexture)_e=y(b.format===pn,b.type),be&&(xe?t.texStorage2D(r.TEXTURE_2D,1,_e,V.width,V.height):t.texImage2D(r.TEXTURE_2D,0,_e,V.width,V.height,0,he,pe,null));else if(b.isDataTexture)if(se.length>0){xe&&be&&t.texStorage2D(r.TEXTURE_2D,q,_e,se[0].width,se[0].height);for(let de=0,ge=se.length;de<ge;de++)X=se[de],xe?Ve&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,X.width,X.height,he,pe,X.data):t.texImage2D(r.TEXTURE_2D,de,_e,X.width,X.height,0,he,pe,X.data);b.generateMipmaps=!1}else xe?(be&&t.texStorage2D(r.TEXTURE_2D,q,_e,V.width,V.height),Ve&&ce(b,V,he,pe)):t.texImage2D(r.TEXTURE_2D,0,_e,V.width,V.height,0,he,pe,V.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,q,_e,se[0].width,se[0].height,V.depth);for(let de=0,ge=se.length;de<ge;de++)if(X=se[de],b.format!==Qt)if(he!==null)if(xe){if(Ve)if(b.layerUpdates.size>0){const Re=Dc(X.width,X.height,b.format,b.type);for(const Ie of b.layerUpdates){const me=X.data.subarray(Ie*Re/X.data.BYTES_PER_ELEMENT,(Ie+1)*Re/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,Ie,X.width,X.height,1,he,me)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,0,X.width,X.height,V.depth,he,X.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,de,_e,X.width,X.height,V.depth,0,X.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ve&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,0,X.width,X.height,V.depth,he,pe,X.data):t.texImage3D(r.TEXTURE_2D_ARRAY,de,_e,X.width,X.height,V.depth,0,he,pe,X.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&be&&t.texStorage2D(r.TEXTURE_2D,q,_e,se[0].width,se[0].height);for(let de=0,ge=se.length;de<ge;de++)X=se[de],b.format!==Qt?he!==null?xe?Ve&&t.compressedTexSubImage2D(r.TEXTURE_2D,de,0,0,X.width,X.height,he,X.data):t.compressedTexImage2D(r.TEXTURE_2D,de,_e,X.width,X.height,0,X.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ve&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,X.width,X.height,he,pe,X.data):t.texImage2D(r.TEXTURE_2D,de,_e,X.width,X.height,0,he,pe,X.data)}else if(b.isDataArrayTexture)if(xe){if(be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,q,_e,V.width,V.height,V.depth),Ve)if(b.layerUpdates.size>0){const de=Dc(V.width,V.height,b.format,b.type);for(const ge of b.layerUpdates){const Re=V.data.subarray(ge*de/V.data.BYTES_PER_ELEMENT,(ge+1)*de/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ge,V.width,V.height,1,he,pe,Re)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,he,pe,V.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,_e,V.width,V.height,V.depth,0,he,pe,V.data);else if(b.isData3DTexture)xe?(be&&t.texStorage3D(r.TEXTURE_3D,q,_e,V.width,V.height,V.depth),Ve&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,he,pe,V.data)):t.texImage3D(r.TEXTURE_3D,0,_e,V.width,V.height,V.depth,0,he,pe,V.data);else if(b.isFramebufferTexture){if(be)if(xe)t.texStorage2D(r.TEXTURE_2D,q,_e,V.width,V.height);else{let de=V.width,ge=V.height;for(let Re=0;Re<q;Re++)t.texImage2D(r.TEXTURE_2D,Re,_e,de,ge,0,he,pe,null),de>>=1,ge>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){const de=r.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),V.parentNode!==de){de.appendChild(V),c.add(b),de.onpaint=ge=>{const Re=ge.changedElements;for(const Ie of c)Re.includes(Ie.image)&&(Ie.needsUpdate=!0)},de.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,V);else{const ge=r.RGBA,Re=r.RGBA,Ie=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ge,Re,Ie,V)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(se.length>0){if(xe&&be){const de=ie(se[0]);t.texStorage2D(r.TEXTURE_2D,q,_e,de.width,de.height)}for(let de=0,ge=se.length;de<ge;de++)X=se[de],xe?Ve&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,he,pe,X):t.texImage2D(r.TEXTURE_2D,de,_e,he,pe,X);b.generateMipmaps=!1}else if(xe){if(be){const de=ie(V);t.texStorage2D(r.TEXTURE_2D,q,_e,de.width,de.height)}Ve&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,pe,V)}else t.texImage2D(r.TEXTURE_2D,0,_e,he,pe,V);g(b)&&w(H),fe.__version=ue.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Ne(U,b,O){if(b.image.length!==6)return;const H=qe(U,b),z=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+O);const ue=i.get(z);if(z.version!==ue.__version||H===!0){t.activeTexture(r.TEXTURE0+O);const fe=Ze.getPrimaries(Ze.workingColorSpace),V=b.colorSpace===ji?null:Ze.getPrimaries(b.colorSpace),he=b.colorSpace===ji||fe===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const pe=b.isCompressedTexture||b.image[0].isCompressedTexture,_e=b.image[0]&&b.image[0].isDataTexture,X=[];for(let me=0;me<6;me++)!pe&&!_e?X[me]=f(b.image[me],!0,n.maxCubemapSize):X[me]=_e?b.image[me].image:b.image[me],X[me]=oe(b,X[me]);const se=X[0],xe=a.convert(b.format,b.colorSpace),be=a.convert(b.type),Ve=_(b.internalFormat,xe,be,b.normalized,b.colorSpace),q=b.isVideoTexture!==!0,de=ue.__version===void 0||H===!0,ge=z.dataReady;let Re=x(b,se);He(r.TEXTURE_CUBE_MAP,b);let Ie;if(pe){q&&de&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,Ve,se.width,se.height);for(let me=0;me<6;me++){Ie=X[me].mipmaps;for(let We=0;We<Ie.length;We++){const Ce=Ie[We];b.format!==Qt?xe!==null?q?ge&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,0,0,Ce.width,Ce.height,xe,Ce.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,Ve,Ce.width,Ce.height,0,Ce.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,0,0,Ce.width,Ce.height,xe,be,Ce.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,Ve,Ce.width,Ce.height,0,xe,be,Ce.data)}}}else{if(Ie=b.mipmaps,q&&de){Ie.length>0&&Re++;const me=ie(X[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,Ve,me.width,me.height)}for(let me=0;me<6;me++)if(_e){q?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,X[me].width,X[me].height,xe,be,X[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ve,X[me].width,X[me].height,0,xe,be,X[me].data);for(let We=0;We<Ie.length;We++){const Ce=Ie[We].image[me].image;q?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,0,0,Ce.width,Ce.height,xe,be,Ce.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,Ve,Ce.width,Ce.height,0,xe,be,Ce.data)}}else{q?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,xe,be,X[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ve,xe,be,X[me]);for(let We=0;We<Ie.length;We++){const Ce=Ie[We];q?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,0,0,xe,be,Ce.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,Ve,xe,be,Ce.image[me])}}}g(b)&&w(r.TEXTURE_CUBE_MAP),ue.__version=z.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Ee(U,b,O,H,z,ue){const fe=a.convert(O.format,O.colorSpace),V=a.convert(O.type),he=_(O.internalFormat,fe,V,O.normalized,O.colorSpace),pe=i.get(b),_e=i.get(O);if(_e.__renderTarget=b,!pe.__hasExternalTextures){const X=Math.max(1,b.width>>ue),se=Math.max(1,b.height>>ue);z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?t.texImage3D(z,ue,he,X,se,b.depth,0,fe,V,null):t.texImage2D(z,ue,he,X,se,0,fe,V,null)}t.bindFramebuffer(r.FRAMEBUFFER,U),J(b)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,H,z,_e.__webglTexture,0,le(b)):(z===r.TEXTURE_2D||z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,H,z,_e.__webglTexture,ue),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(U,b,O){if(r.bindRenderbuffer(r.RENDERBUFFER,U),b.depthBuffer){const H=b.depthTexture,z=H&&H.isDepthTexture?H.type:null,ue=y(b.stencilBuffer,z),fe=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;J(b)?s.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le(b),ue,b.width,b.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,le(b),ue,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ue,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,U)}else{const H=b.textures;for(let z=0;z<H.length;z++){const ue=H[z],fe=a.convert(ue.format,ue.colorSpace),V=a.convert(ue.type),he=_(ue.internalFormat,fe,V,ue.normalized,ue.colorSpace);J(b)?s.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le(b),he,b.width,b.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,le(b),he,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,he,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Qe(U,b,O){const H=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(b.depthTexture);if(z.__renderTarget=b,(!z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H){if(z.__webglInit===void 0&&(z.__webglInit=!0,b.depthTexture.addEventListener("dispose",E)),z.__webglTexture===void 0){z.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture),He(r.TEXTURE_CUBE_MAP,b.depthTexture);const pe=a.convert(b.depthTexture.format),_e=a.convert(b.depthTexture.type);let X;b.depthTexture.format===Ni?X=r.DEPTH_COMPONENT24:b.depthTexture.format===pn&&(X=r.DEPTH24_STENCIL8);for(let se=0;se<6;se++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,X,b.width,b.height,0,pe,_e,null)}}else K(b.depthTexture,0);const ue=z.__webglTexture,fe=le(b),V=H?r.TEXTURE_CUBE_MAP_POSITIVE_X+O:r.TEXTURE_2D,he=b.depthTexture.format===pn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ni)J(b)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,V,ue,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,he,V,ue,0);else if(b.depthTexture.format===pn)J(b)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,V,ue,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,he,V,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(U){const b=i.get(U),O=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const H=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),H){const z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,H.removeEventListener("dispose",z)};H.addEventListener("dispose",z),b.__depthDisposeCallback=z}b.__boundDepthTexture=H}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let H=0;H<6;H++)Qe(b.__webglFramebuffer[H],U,H);else{const H=U.texture.mipmaps;H&&H.length>0?Qe(b.__webglFramebuffer[0],U,0):Qe(b.__webglFramebuffer,U,0)}else if(O){b.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[H]),b.__webglDepthbuffer[H]===void 0)b.__webglDepthbuffer[H]=r.createRenderbuffer(),Oe(b.__webglDepthbuffer[H],U,!1);else{const z=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[H];r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,z,r.RENDERBUFFER,ue)}}else{const H=U.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Oe(b.__webglDepthbuffer,U,!1);else{const z=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,z,r.RENDERBUFFER,ue)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(U,b,O){const H=i.get(U);b!==void 0&&Ee(H.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&Pe(U)}function ut(U){const b=U.texture,O=i.get(U),H=i.get(b);U.addEventListener("dispose",M);const z=U.textures,ue=U.isWebGLCubeRenderTarget===!0,fe=z.length>1;if(fe||(H.__webglTexture===void 0&&(H.__webglTexture=r.createTexture()),H.__version=b.version,o.memory.textures++),ue){O.__webglFramebuffer=[];for(let V=0;V<6;V++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[V]=[];for(let he=0;he<b.mipmaps.length;he++)O.__webglFramebuffer[V][he]=r.createFramebuffer()}else O.__webglFramebuffer[V]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let V=0;V<b.mipmaps.length;V++)O.__webglFramebuffer[V]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(fe)for(let V=0,he=z.length;V<he;V++){const pe=i.get(z[V]);pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture(),o.memory.textures++)}if(U.samples>0&&J(U)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let V=0;V<z.length;V++){const he=z[V];O.__webglColorRenderbuffer[V]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[V]);const pe=a.convert(he.format,he.colorSpace),_e=a.convert(he.type),X=_(he.internalFormat,pe,_e,he.normalized,he.colorSpace,U.isXRRenderTarget===!0),se=le(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,se,X,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,O.__webglColorRenderbuffer[V])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Oe(O.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ue){t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture),He(r.TEXTURE_CUBE_MAP,b);for(let V=0;V<6;V++)if(b.mipmaps&&b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)Ee(O.__webglFramebuffer[V][he],U,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+V,he);else Ee(O.__webglFramebuffer[V],U,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);g(b)&&w(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let V=0,he=z.length;V<he;V++){const pe=z[V],_e=i.get(pe);let X=r.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(X=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(X,_e.__webglTexture),He(X,pe),Ee(O.__webglFramebuffer,U,pe,r.COLOR_ATTACHMENT0+V,X,0),g(pe)&&w(X)}t.unbindTexture()}else{let V=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(V=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(V,H.__webglTexture),He(V,b),b.mipmaps&&b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)Ee(O.__webglFramebuffer[he],U,b,r.COLOR_ATTACHMENT0,V,he);else Ee(O.__webglFramebuffer,U,b,r.COLOR_ATTACHMENT0,V,0);g(b)&&w(V),t.unbindTexture()}U.depthBuffer&&Pe(U)}function N(U){const b=U.textures;for(let O=0,H=b.length;O<H;O++){const z=b[O];if(g(z)){const ue=S(U),fe=i.get(z).__webglTexture;t.bindTexture(ue,fe),w(ue),t.unbindTexture()}}}const G=[],W=[];function Y(U){if(U.samples>0){if(J(U)===!1){const b=U.textures,O=U.width,H=U.height;let z=r.COLOR_BUFFER_BIT;const ue=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=i.get(U),V=b.length>1;if(V)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,fe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);const he=U.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(z|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(z|=r.STENCIL_BUFFER_BIT)),V){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);const _e=i.get(b[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_e,0)}r.blitFramebuffer(0,0,O,H,0,0,O,H,z,r.NEAREST),l===!0&&(G.length=0,W.length=0,G.push(r.COLOR_ATTACHMENT0+pe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&(G.push(ue),W.push(ue),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),V)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);const _e=i.get(b[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,fe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,_e,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const b=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function le(U){return Math.min(n.maxSamples,U.samples)}function J(U){const b=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function C(U){const b=o.render.frame;u.get(U)!==b&&(u.set(U,b),U.update())}function oe(U,b){const O=U.colorSpace,H=U.format,z=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||O!==yr&&O!==ji&&(Ze.getTransfer(O)===ot?(H!==Qt||z!==Jt)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",O)),b}function ie(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.getTextureUnits=D,this.setTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=ae,this.rebindTextures=Fe,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=J,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function kx(r,e){function t(i,n=ji){let a;const o=Ze.getTransfer(n);if(i===Jt)return r.UNSIGNED_BYTE;if(i===jo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return r.BYTE;if(i===zh)return r.SHORT;if(i===vr)return r.UNSIGNED_SHORT;if(i===Xo)return r.INT;if(i===wi)return r.UNSIGNED_INT;if(i===ci)return r.FLOAT;if(i===Mi)return r.HALF_FLOAT;if(i===Wh)return r.ALPHA;if(i===Gh)return r.RGB;if(i===Qt)return r.RGBA;if(i===Ni)return r.DEPTH_COMPONENT;if(i===pn)return r.DEPTH_STENCIL;if(i===Xh)return r.RED;if(i===$o)return r.RED_INTEGER;if(i===fn)return r.RG;if(i===Yo)return r.RG_INTEGER;if(i===Ko)return r.RGBA_INTEGER;if(i===ia||i===na||i===ra||i===aa)if(o===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ia)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ia)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zo||i===Jo||i===Qo||i===es)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Zo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===es)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ts||i===is||i===ns||i===rs||i===as||i===oa||i===os)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ts||i===is)return o===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ns)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===rs)return a.COMPRESSED_R11_EAC;if(i===as)return a.COMPRESSED_SIGNED_R11_EAC;if(i===oa)return a.COMPRESSED_RG11_EAC;if(i===os)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ss||i===ls||i===hs||i===cs||i===us||i===ds||i===ps||i===fs||i===ms||i===gs||i===vs||i===xs||i===ys||i===_s)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ss)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ls)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hs)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cs)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===us)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ds)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ps)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fs)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ms)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gs)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vs)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xs)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ys)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_s)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ws||i===Ms||i===bs)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ws)return o===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ms)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bs)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ss||i===Es||i===sa||i===Ts)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ss)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Es)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sa)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ts)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`;class Bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Rc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Si({vertexShader:Ox,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Eo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zx extends gn{constructor(e,t){super();const i=this;let n=null,a=1,o=null,s="local-floor",l=1,h=null,u=null,c=null,d=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",f=new Bx,g={},w=t.getContextAttributes();let S=null,_=null;const y=[],x=[],E=new Je;let M=null,T=null;const A=new ii;A.viewport=new nt;const R=new ii;R.viewport=new nt;const P=[A,R],I=new $f;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ce=y[re];return ce===void 0&&(ce=new Bs,y[re]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(re){let ce=y[re];return ce===void 0&&(ce=new Bs,y[re]=ce),ce.getGripSpace()},this.getHand=function(re){let ce=y[re];return ce===void 0&&(ce=new Bs,y[re]=ce),ce.getHandSpace()};function F(re){const ce=x.indexOf(re.inputSource);if(ce===-1)return;const Te=y[ce];Te!==void 0&&(Te.update(re.inputSource,re.frame,h||o),Te.dispatchEvent({type:re.type,data:re.inputSource}))}function B(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",K);for(let re=0;re<y.length;re++){const ce=x[re];ce!==null&&(x[re]=null,y[re].disconnect(ce))}D=null,k=null,f.reset();for(const re in g)delete g[re];if(e.setRenderTarget(S),p=null,d=null,c=null,n=null,_=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),T!==null){const re=T.camera;re.fov=T.fov,re.zoom=T.zoom,re.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){a=re,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){s=re,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(n,t)),c},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(re){if(n=re,n!==null){if(S=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",B),n.addEventListener("inputsourceschange",K),w.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Te=null,Ne=null;w.depth&&(Ne=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=w.stencil?pn:Ni,Te=w.stencil?xr:wi);const Ee={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(Ee),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ui(d.textureWidth,d.textureHeight,{format:Qt,type:Jt,depthTexture:new Lr(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,ce),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ui(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await n.requestReferenceSpace(s),qe.setContext(n),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(re){for(let ce=0;ce<re.removed.length;ce++){const Te=re.removed[ce],Ne=x.indexOf(Te);Ne>=0&&(x[Ne]=null,y[Ne].disconnect(Te))}for(let ce=0;ce<re.added.length;ce++){const Te=re.added[ce];let Ne=x.indexOf(Te);if(Ne===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=x.length){x.push(Te),Ne=Oe;break}else if(x[Oe]===null){x[Oe]=Te,Ne=Oe;break}if(Ne===-1)break}const Ee=y[Ne];Ee&&Ee.connect(Te)}}const $=new te,Q=new te;function ae(re,ce,Te){$.setFromMatrixPosition(ce.matrixWorld),Q.setFromMatrixPosition(Te.matrixWorld);const Ne=$.distanceTo(Q),Ee=ce.projectionMatrix.elements,Oe=Te.projectionMatrix.elements,Qe=Ee[14]/(Ee[10]-1),Pe=Ee[14]/(Ee[10]+1),Fe=(Ee[9]+1)/Ee[5],ut=(Ee[9]-1)/Ee[5],N=(Ee[8]-1)/Ee[0],G=(Oe[8]+1)/Oe[0],W=Qe*N,Y=Qe*G,le=Ne/(-N+G),J=le*-N;if(ce.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(J),re.translateZ(le),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Ee[10]===-1)re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const C=Qe+le,oe=Pe+le,ie=W-J,U=Y+(Ne-J),b=Fe*Pe/oe*C,O=ut*Pe/oe*C;re.projectionMatrix.makePerspective(ie,U,b,O,C,oe),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function we(re,ce){ce===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ce.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(n===null)return;let ce=re.near,Te=re.far;f.texture!==null&&(f.depthNear>0&&(ce=f.depthNear),f.depthFar>0&&(Te=f.depthFar)),I.near=R.near=A.near=ce,I.far=R.far=A.far=Te,(D!==I.near||k!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,k=I.far),I.layers.mask=re.layers.mask|6,A.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;const Ne=re.parent,Ee=I.cameras;we(I,Ne);for(let Oe=0;Oe<Ee.length;Oe++)we(Ee[Oe],Ne);Ee.length===2?ae(I,A,R):I.projectionMatrix.copy(A.projectionMatrix),T===null&&re.isPerspectiveCamera&&(T={camera:re,fov:re.fov,zoom:re.zoom}),Me(re,I,Ne)};function Me(re,ce,Te){Te===null?re.matrix.copy(ce.matrixWorld):(re.matrix.copy(Te.matrixWorld),re.matrix.invert(),re.matrix.multiply(ce.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Ps*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function(re){return g[re]};let Be=null;function He(re,ce){if(u=ce.getViewerPose(h||o),m=ce,u!==null){const Te=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ne=!1;Te.length!==I.cameras.length&&(I.cameras.length=0,Ne=!0);for(let Oe=0;Oe<Te.length;Oe++){const Qe=Te[Oe];let Pe=null;if(p!==null)Pe=p.getViewport(Qe);else{const ut=c.getViewSubImage(d,Qe);Pe=ut.viewport,Oe===0&&(e.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(_))}let Fe=P[Oe];Fe===void 0&&(Fe=new ii,Fe.layers.enable(Oe),Fe.viewport=new nt,P[Oe]=Fe),Fe.matrix.fromArray(Qe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Qe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Oe===0&&(I.matrix.copy(Fe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ne===!0&&I.cameras.push(Fe)}const Ee=n.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){c=i.getBinding();const Oe=c.getDepthInformation(Te[0]);Oe&&Oe.isValid&&Oe.texture&&f.init(Oe,n.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let Oe=0;Oe<Te.length;Oe++){const Qe=Te[Oe].camera;if(Qe){let Pe=g[Qe];Pe||(Pe=new Rc,g[Qe]=Pe);const Fe=c.getCameraImage(Qe);Pe.sourceTexture=Fe}}}}for(let Te=0;Te<y.length;Te++){const Ne=x[Te],Ee=y[Te];Ne!==null&&Ee!==void 0&&Ee.update(Ne,ce,h||o)}Be&&Be(re,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}const qe=new kc;qe.setAnimationLoop(He),this.setAnimationLoop=function(re){Be=re},this.dispose=function(){}}}const Hx=new vt,uu=new je;uu.set(-1,0,0,0,1,0,0,0,1);function Vx(r,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,Lc(r)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function n(f,g,w,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(f,g):g.isMeshLambertMaterial?(a(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(f,g),c(f,g)):g.isMeshPhongMaterial?(a(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,_)):g.isMeshMatcapMaterial?(a(f,g),m(f,g)):g.isMeshDepthMaterial?a(f,g):g.isMeshDistanceMaterial?(a(f,g),v(f,g)):g.isMeshNormalMaterial?a(f,g):g.isLineBasicMaterial?(o(f,g),g.isLineDashedMaterial&&s(f,g)):g.isPointsMaterial?l(f,g,w,S):g.isSpriteMaterial?h(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Ot&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Ot&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);const w=e.get(g),S=w.envMap,_=w.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(uu),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function o(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function s(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,w,S){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*w,f.scale.value=S*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function c(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,w){f.ior.value=g.ior,g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ot&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function v(f,g){const w=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wx(r,e,t,i){let n={},a={},o=[];const s=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;i.uniformBlockBinding(_,x)}function h(_,y){let x=n[_.id];x===void 0&&(f(_),x=u(_),n[_.id]=x,_.addEventListener("dispose",w));const E=y.program;i.updateUBOMapping(_,E);const M=e.render.frame;a[_.id]!==M&&(d(_),a[_.id]=M)}function u(_){const y=c();_.__bindingPointIndex=y;const x=r.createBuffer(),E=_.__size,M=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function c(){for(let _=0;_<s;_++)if(o.indexOf(_)===-1)return o.push(_),_;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const y=n[_.id],x=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let M=0,T=x.length;M<T;M++){const A=x[M];if(Array.isArray(A))for(let R=0,P=A.length;R<P;R++)p(A[R],M,R,E);else p(A,M,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(_,y,x,E){if(v(_,y,x,E)===!0){const M=_.__offset,T=_.value;if(Array.isArray(T)){let A=0;for(let R=0;R<T.length;R++){const P=T[R],I=g(P);m(P,_.__data,A),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(A+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,_.__data)}}function m(_,y,x){typeof _=="number"||typeof _=="boolean"?y[0]=_:_.isMatrix3?(y[0]=_.elements[0],y[1]=_.elements[1],y[2]=_.elements[2],y[3]=0,y[4]=_.elements[3],y[5]=_.elements[4],y[6]=_.elements[5],y[7]=0,y[8]=_.elements[6],y[9]=_.elements[7],y[10]=_.elements[8],y[11]=0):ArrayBuffer.isView(_)?y.set(new _.constructor(_.buffer,_.byteOffset,y.length)):_.toArray(y,x)}function v(_,y,x,E){const M=_.value,T=y+"_"+x;if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{const A=E[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function f(_){const y=_.uniforms;let x=0;const E=16;for(let T=0,A=y.length;T<A;T++){const R=Array.isArray(y[T])?y[T]:[y[T]];for(let P=0,I=R.length;P<I;P++){const D=R[P],k=Array.isArray(D.value)?D.value:[D.value];for(let F=0,B=k.length;F<B;F++){const K=k[F],$=g(K),Q=x%E,ae=Q%$.boundary,we=Q+ae;x+=ae,we!==0&&E-we<$.storage&&(x+=E-we),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=$.storage}}}const M=x%E;return M>0&&(x+=E-M),_.__size=x,_.__cache={},this}function g(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),y}function w(_){const y=_.target;y.removeEventListener("dispose",w);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function S(){for(const _ in n)r.deleteBuffer(n[_]);o=[],n={},a={}}return{bind:l,update:h,dispose:S}}const Gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function Xx(){return Ai===null&&(Ai=new yc(Gx,16,16,fn,Mi),Ai.name="DFG_LUT",Ai.minFilter=Tt,Ai.magFilter=Tt,Ai.wrapS=Ii,Ai.wrapT=Ii,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class jx{constructor(e={}){const{canvas:t=df(),context:i=null,depth:n=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Jt}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const v=p,f=new Set([Ko,Yo,$o]),g=new Set([Jt,wi,vr,xr,jo,qo]),w=new Uint32Array(4),S=new Int32Array(4),_=new te;let y=null,x=null;const E=[],M=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let R=!1,P=null,I=null,D=null,k=null;this._outputColorSpace=ei;let F=0,B=0,K=null,$=-1,Q=null;const ae=new nt,we=new nt;let Me=null;const Be=new tt(0);let He=0,qe=t.width,re=t.height,ce=1,Te=null,Ne=null;const Ee=new nt(0,0,qe,re),Oe=new nt(0,0,qe,re);let Qe=!1;const Pe=new _c;let Fe=!1,ut=!1;const N=new vt,G=new te,W=new nt,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function J(){return K===null?ce:1}let C=i;function oe(L,j){return t.getContext(L,j)}let ie,U,b,O,H,z,ue,fe,V,he,pe,_e,X,se,xe,be,Ve,q,de,ge,Re,Ie,me;try{const L={alpha:!0,depth:n,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Io}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",si,!1),C===null){const j="webgl2";if(C=oe(j,L),C===null)throw oe(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(L){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",si,!1),it("WebGLRenderer: "+L.message),L}function We(){ie=new X0(C),ie.init(),Re=new kx(C,ie),U=new D0(C,ie,e,Re),b=new Nx(C,ie),U.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),I=C.createFramebuffer(),D=C.createFramebuffer(),k=C.createFramebuffer(),O=new $0(C),H=new _x,z=new Dx(C,ie,b,H,U,Re,O),ue=new G0(A),fe=new Kf(C),Ie=new U0(C,fe),V=new j0(C,fe,O,Ie),he=new K0(C,V,fe,Ie,O),q=new Y0(C,U,z),xe=new k0(H),pe=new yx(A,ue,ie,U,Ie,xe),_e=new Vx(A,H),X=new Mx,se=new Rx(ie),Ve=new I0(A,ue,b,he,m,l),be=new Ux(A,he,U),me=new Wx(C,O,U,b),de=new N0(C,ie,O),ge=new q0(C,ie,O),O.programs=pe.programs,A.capabilities=U,A.extensions=ie,A.properties=H,A.renderLists=X,A.shadowMap=be,A.state=b,A.info=O}v!==Jt&&(T=new J0(v,t.width,t.height,s,n,a));const Ce=new zx(A,C);this.xr=Ce,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const L=ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(L){L!==void 0&&(ce=L,this.setSize(qe,re,!1))},this.getSize=function(L){return L.set(qe,re)},this.setSize=function(L,j,ne=!0){if(Ce.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=L,re=j,t.width=Math.floor(L*ce),t.height=Math.floor(j*ce),ne===!0&&(t.style.width=L+"px",t.style.height=j+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(qe*ce,re*ce).floor()},this.setDrawingBufferSize=function(L,j,ne){qe=L,re=j,ce=ne,t.width=Math.floor(L*ne),t.height=Math.floor(j*ne),this.setViewport(0,0,L,j)},this.setEffects=function(L){if(v===Jt){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let j=0;j<L.length;j++)if(L[j].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(ae)},this.getViewport=function(L){return L.copy(Ee)},this.setViewport=function(L,j,ne,ee){L.isVector4?Ee.set(L.x,L.y,L.z,L.w):Ee.set(L,j,ne,ee),b.viewport(ae.copy(Ee).multiplyScalar(ce).round())},this.getScissor=function(L){return L.copy(Oe)},this.setScissor=function(L,j,ne,ee){L.isVector4?Oe.set(L.x,L.y,L.z,L.w):Oe.set(L,j,ne,ee),b.scissor(we.copy(Oe).multiplyScalar(ce).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(L){b.setScissorTest(Qe=L)},this.setOpaqueSort=function(L){Te=L},this.setTransparentSort=function(L){Ne=L},this.getClearColor=function(L){return L.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(L=!0,j=!0,ne=!0){let ee=0;if(L){let Z=!1;if(K!==null){const ye=K.texture.format;Z=f.has(ye)}if(Z){const ye=K.texture.type,Ae=g.has(ye),Le=Ve.getClearColor(),De=Ve.getClearAlpha(),Ge=Le.r,Ye=Le.g,et=Le.b;Ae?(w[0]=Ge,w[1]=Ye,w[2]=et,w[3]=De,C.clearBufferuiv(C.COLOR,0,w)):(S[0]=Ge,S[1]=Ye,S[2]=et,S[3]=De,C.clearBufferiv(C.COLOR,0,S))}else ee|=C.COLOR_BUFFER_BIT}j&&(ee|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",si,!1),Ve.dispose(),X.dispose(),se.dispose(),H.dispose(),ue.dispose(),he.dispose(),Ie.dispose(),me.dispose(),pe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",oh),Ce.removeEventListener("sessionend",sh),ln.stop()};function wt(L){L.preventDefault(),Kh("WebGLRenderer: Context Lost."),R=!0}function rt(){Kh("WebGLRenderer: Context Restored."),R=!1;const L=O.autoReset,j=be.enabled,ne=be.autoUpdate,ee=be.needsUpdate,Z=be.type;We(),O.autoReset=L,be.enabled=j,be.autoUpdate=ne,be.needsUpdate=ee,be.type=Z}function si(L){it("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function xi(L){const j=L.target;j.removeEventListener("dispose",xi),ep(j)}function ep(L){tp(L),H.remove(L)}function tp(L){const j=H.get(L).programs;j!==void 0&&(j.forEach(function(ne){pe.releaseProgram(ne)}),L.isShaderMaterial&&pe.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,ne,ee,Z,ye){j===null&&(j=Y);const Ae=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Le=rp(L,j,ne,ee,Z);b.setMaterial(ee,Ae);let De=ne.index,Ge=1;if(ee.wireframe===!0){if(De=V.getWireframeAttribute(ne),De===void 0)return;Ge=2}const Ye=ne.drawRange,et=ne.attributes.position;let ze=Ye.start*Ge,st=(Ye.start+Ye.count)*Ge;ye!==null&&(ze=Math.max(ze,ye.start*Ge),st=Math.min(st,(ye.start+ye.count)*Ge)),De!==null?(ze=Math.max(ze,0),st=Math.min(st,De.count)):et!=null&&(ze=Math.max(ze,0),st=Math.min(st,et.count));const yt=st-ze;if(yt<0||yt===1/0)return;Ie.setup(Z,ee,Le,ne,De);let dt,pt=de;if(De!==null&&(dt=fe.get(De),pt=ge,pt.setIndex(dt)),Z.isMesh)ee.wireframe===!0?(b.setLineWidth(ee.wireframeLinewidth*J()),pt.setMode(C.LINES)):pt.setMode(C.TRIANGLES);else if(Z.isLine){let gt=ee.linewidth;gt===void 0&&(gt=1),b.setLineWidth(gt*J()),Z.isLineSegments?pt.setMode(C.LINES):Z.isLineLoop?pt.setMode(C.LINE_LOOP):pt.setMode(C.LINE_STRIP)}else Z.isPoints?pt.setMode(C.POINTS):Z.isSprite&&pt.setMode(C.TRIANGLES);if(Z.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const gt=Z._multiDrawStarts,ke=Z._multiDrawCounts,Ut=Z._multiDrawCount,hn=De?fe.get(De).bytesPerElement:1,Kt=H.get(ee).currentProgram.getUniforms();for(let yi=0;yi<Ut;yi++)Kt.setValue(C,"_gl_DrawID",yi),pt.render(gt[yi]/hn,ke[yi])}else if(Z.isInstancedMesh)pt.renderInstances(ze,yt,Z.count);else if(ne.isInstancedBufferGeometry){const gt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ke=Math.min(ne.instanceCount,gt);pt.renderInstances(ze,yt,ke)}else pt.render(ze,yt)};function ah(L,j,ne,ee){P!==null&&L.isNodeMaterial&&P.setObject(ee,L),Fe===!0&&xe.setState(L,ne,!1),L.transparent===!0&&L.side===Ft&&L.forceSinglePass===!1?(L.side=Ot,L.needsUpdate=!0,$r(L,j,ee),L.side=un,L.needsUpdate=!0,$r(L,j,ee),L.side=Ft):$r(L,j,ee)}this.compile=function(L,j,ne=null){ne===null&&(ne=L),P!==null&&P.renderStart(L,j,ne),x=se.get(ne),x.init(j),M.push(x),ne.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),L!==ne&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(j.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),x.setupLights(),P!==null&&P.updateLights(x.state.lightsArray),ut=this.localClippingEnabled,Fe=xe.init(this.clippingPlanes,ut),Fe===!0&&xe.setGlobalState(this.clippingPlanes,j),P!==null&&be.render(x.state.shadowsArray,ne,j);const ee=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const ye=Z.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){const Le=ye[Ae];ah(Le,ne,j,Z),ee.add(Le)}else ah(ye,ne,j,Z),ee.add(ye)}),x=M.pop(),P!==null&&P.renderEnd(),ee},this.compileAsync=function(L,j,ne=null){const ee=this.compile(L,j,ne);return new Promise(Z=>{function ye(){if(ee.forEach(function(Ae){const Le=H.get(Ae).currentProgram;(Le===void 0||Le.isReady())&&ee.delete(Ae)}),ee.size===0){Z(L);return}setTimeout(ye,10)}ie.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let To=null;function ip(L){To&&To(L)}function oh(){ln.stop()}function sh(){ln.start()}const ln=new kc;ln.setAnimationLoop(ip),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(L){To=L,Ce.setAnimationLoop(L),L===null?ln.stop():ln.start()},Ce.addEventListener("sessionstart",oh),Ce.addEventListener("sessionend",sh),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(L,j);const ne=Ce.enabled===!0&&Ce.isPresenting===!0,ee=T!==null&&(K===null||ne)&&T.begin(A,K);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(j),j=Ce.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,j,K),x=se.get(L,M.length),x.init(j),x.state.textureUnits=z.getTextureUnits(),M.push(x),N.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Pe.setFromProjectionMatrix(N,bi,j.reversedDepth),ut=this.localClippingEnabled,Fe=xe.init(this.clippingPlanes,ut),y=X.get(L,E.length),y.init(),E.push(y),Ce.enabled===!0&&Ce.isPresenting===!0){const ye=A.xr.getDepthSensingMesh();ye!==null&&Ao(ye,j,-1/0,A.sortObjects)}Ao(L,j,0,A.sortObjects),y.finish(),P!==null&&P.updateLights(x.state.lightsArray),A.sortObjects===!0&&y.sort(Te,Ne),le=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,le&&Ve.addToRenderList(y,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Fe===!0&&xe.beginShadows();const Z=x.state.shadowsArray;if(be.render(Z,L,j),Fe===!0&&xe.endShadows(),(ee&&T.hasRenderPass())===!1){const ye=y.opaque,Ae=y.transmissive;if(x.setupLights(),j.isArrayCamera){const Le=j.cameras;if(Ae.length>0)for(let De=0,Ge=Le.length;De<Ge;De++){const Ye=Le[De];hh(ye,Ae,L,Ye)}le&&Ve.render(L);for(let De=0,Ge=Le.length;De<Ge;De++){const Ye=Le[De];lh(y,L,Ye,Ye.viewport)}}else Ae.length>0&&hh(ye,Ae,L,j),le&&Ve.render(L),lh(y,L,j)}K!==null&&B===0&&(z.updateMultisampleRenderTarget(K),z.updateRenderTargetMipmap(K)),ee&&T.end(A),L.isScene===!0&&L.onAfterRender(A,L,j),Ie.resetDefaultState(),$=-1,Q=null,M.pop(),M.length>0?(x=M[M.length-1],z.setTextureUnits(x.state.textureUnits),Fe===!0&&xe.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,P!==null&&P.renderEnd()};function Ao(L,j,ne,ee){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)ne=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLightProbeGrid)x.pushLightProbeGrid(L);else if(L.isLight)x.pushLight(L),L.castShadow&&x.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(Pe)){ee&&W.setFromMatrixPosition(L.matrixWorld).applyMatrix4(N);const ye=he.update(L),Ae=L.material;Ae.visible&&y.push(L,ye,Ae,ne,W.z,null,j)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(Pe))){const ye=he.update(L),Ae=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),W.copy(L.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),W.copy(ye.boundingSphere.center)),W.applyMatrix4(L.matrixWorld).applyMatrix4(N)),Array.isArray(Ae)){const Le=ye.groups;for(let De=0,Ge=Le.length;De<Ge;De++){const Ye=Le[De],et=Ae[Ye.materialIndex];et&&et.visible&&y.push(L,ye,et,ne,W.z,Ye,j)}}else Ae.visible&&y.push(L,ye,Ae,ne,W.z,null,j)}}const Z=L.children;for(let ye=0,Ae=Z.length;ye<Ae;ye++)Ao(Z[ye],j,ne,ee)}function lh(L,j,ne,ee){const{opaque:Z,transmissive:ye,transparent:Ae}=L;x.setupLightsView(ne),Fe===!0&&xe.setGlobalState(A.clippingPlanes,ne),ee&&b.viewport(ae.copy(ee)),Z.length>0&&qr(Z,j,ne),ye.length>0&&qr(ye,j,ne),Ae.length>0&&qr(Ae,j,ne),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function hh(L,j,ne,ee){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[ee.id]===void 0){const et=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[ee.id]=new ui(1,1,{generateMipmaps:!0,type:et?Mi:Jt,minFilter:Ui,samples:Math.max(4,U.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const Z=x.state.transmissionRenderTarget[ee.id],ye=ee.viewport||ae;Z.setSize(ye.z*A.transmissionResolutionScale,ye.w*A.transmissionResolutionScale);const Ae=A.getRenderTarget(),Le=A.getActiveCubeFace(),De=A.getActiveMipmapLevel();A.setRenderTarget(Z),A.getClearColor(Be),He=A.getClearAlpha(),He<1&&A.setClearColor(16777215,.5),A.clear(),le&&Ve.render(ne);const Ge=A.toneMapping;A.toneMapping=_i;const Ye=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),x.setupLightsView(ee),Fe===!0&&xe.setGlobalState(A.clippingPlanes,ee),qr(L,ne,ee),z.updateMultisampleRenderTarget(Z),z.updateRenderTargetMipmap(Z),ie.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ze=0,st=j.length;ze<st;ze++){const yt=j[ze],{object:dt,geometry:pt,material:gt,group:ke}=yt;if(gt.side===Ft&&dt.layers.test(ee.layers)){const Ut=gt.side;gt.side=Ot,gt.needsUpdate=!0,ch(dt,ne,ee,pt,gt,ke),gt.side=Ut,gt.needsUpdate=!0,et=!0}}et===!0&&(z.updateMultisampleRenderTarget(Z),z.updateRenderTargetMipmap(Z))}A.setRenderTarget(Ae,Le,De),A.setClearColor(Be,He),Ye!==void 0&&(ee.viewport=Ye),A.toneMapping=Ge}function qr(L,j,ne){const ee=j.isScene===!0?j.overrideMaterial:null;for(let Z=0,ye=L.length;Z<ye;Z++){const Ae=L[Z],{object:Le,geometry:De,group:Ge}=Ae;let Ye=Ae.material;Ye.allowOverride===!0&&ee!==null&&(Ye=ee),Le.layers.test(ne.layers)&&ch(Le,j,ne,De,Ye,Ge)}}function ch(L,j,ne,ee,Z,ye){P!==null&&Z.isNodeMaterial&&P.setObject(L,Z),L.onBeforeRender(A,j,ne,ee,Z,ye),L.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(A,j,ne,ee,L,ye),Z.transparent===!0&&Z.side===Ft&&Z.forceSinglePass===!1?(Z.side=Ot,Z.needsUpdate=!0,A.renderBufferDirect(ne,j,ee,Z,L,ye),Z.side=un,Z.needsUpdate=!0,A.renderBufferDirect(ne,j,ee,Z,L,ye),Z.side=Ft):A.renderBufferDirect(ne,j,ee,Z,L,ye),L.onAfterRender(A,j,ne,ee,Z,ye)}function $r(L,j,ne){j.isScene!==!0&&(j=Y);const ee=H.get(L),Z=x.state.lights,ye=x.state.shadowsArray,Ae=Z.state.version,Le=pe.getParameters(L,Z.state,ye,j,ne,x.state.lightProbeGridArray),De=pe.getProgramCacheKey(Le);let Ge=ee.programs;ee.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?j.environment:null,ee.fog=j.fog;const Ye=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ee.envMap=ue.get(L.envMap||ee.environment,Ye),ee.envMapRotation=ee.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,Ge===void 0&&(L.addEventListener("dispose",xi),Ge=new Map,ee.programs=Ge);let et=Ge.get(De);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Ae)return dh(L,Le),et}else Le.uniforms=pe.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,ne,Le),L.onBeforeCompile(Le,A),et=pe.acquireProgram(Le,De),Ge.set(De,et),ee.uniforms=Le.uniforms;const ze=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ze.clippingPlanes=xe.uniform),dh(L,Le),ee.needsLights=op(L),ee.lightsStateVersion=Ae,ee.needsLights&&(ze.ambientLightColor.value=Z.state.ambient,ze.lightProbe.value=Z.state.probe,ze.sunLights.value=Z.state.sun,ze.sunLightShadows.value=Z.state.sunShadow,ze.directionalLights.value=Z.state.directional,ze.directionalLightShadows.value=Z.state.directionalShadow,ze.spotLights.value=Z.state.spot,ze.spotLightShadows.value=Z.state.spotShadow,ze.rectAreaLights.value=Z.state.rectArea,ze.ltc_1.value=Z.state.rectAreaLTC1,ze.ltc_2.value=Z.state.rectAreaLTC2,ze.pointLights.value=Z.state.point,ze.pointLightShadows.value=Z.state.pointShadow,ze.hemisphereLights.value=Z.state.hemi,ze.sunShadowMatrix.value=Z.state.sunShadowMatrix,ze.sunShadowCascade.value=Z.state.sunShadowCascade,ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ze.spotLightMatrix.value=Z.state.spotLightMatrix,ze.spotLightMap.value=Z.state.spotLightMap,ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.lightProbeGrid=x.state.lightProbeGridArray.length>0,ee.currentProgram=et,ee.uniformsList=null,et}function uh(L){if(L.uniformsList===null){const j=L.currentProgram.getUniforms();L.uniformsList=Fa.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function dh(L,j){const ne=H.get(L);ne.outputColorSpace=j.outputColorSpace,ne.batching=j.batching,ne.batchingColor=j.batchingColor,ne.instancing=j.instancing,ne.instancingColor=j.instancingColor,ne.instancingMorph=j.instancingMorph,ne.skinning=j.skinning,ne.morphTargets=j.morphTargets,ne.morphNormals=j.morphNormals,ne.morphColors=j.morphColors,ne.morphTargetsCount=j.morphTargetsCount,ne.numClippingPlanes=j.numClippingPlanes,ne.numIntersection=j.numClipIntersection,ne.vertexAlphas=j.vertexAlphas,ne.vertexTangents=j.vertexTangents,ne.toneMapping=j.toneMapping}function np(L,j){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;_.setFromMatrixPosition(j.matrixWorld);for(let ne=0,ee=L.length;ne<ee;ne++){const Z=L[ne];if(Z.texture!==null&&Z.boundingBox.containsPoint(_))return Z}return null}function rp(L,j,ne,ee,Z){j.isScene!==!0&&(j=Y),z.resetTextureUnits();const ye=j.fog,Ae=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?j.environment:null,Le=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ze.workingColorSpace,De=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ge=ue.get(ee.envMap||Ae,De),Ye=ee.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,et=!!ne.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!ne.morphAttributes.position,st=!!ne.morphAttributes.normal,yt=!!ne.morphAttributes.color;let dt=_i;ee.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(dt=A.toneMapping);const pt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,gt=pt!==void 0?pt.length:0,ke=H.get(ee),Ut=x.state.lights;if(Fe===!0&&(ut===!0||L!==Q)){const ht=L===Q&&ee.id===$;xe.setState(ee,L,ht)}let hn=!1;ee.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ut.state.version||ke.outputColorSpace!==Le||Z.isBatchedMesh&&ke.batching===!1||!Z.isBatchedMesh&&ke.batching===!0||Z.isBatchedMesh&&ke.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ke.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ke.instancing===!1||!Z.isInstancedMesh&&ke.instancing===!0||Z.isSkinnedMesh&&ke.skinning===!1||!Z.isSkinnedMesh&&ke.skinning===!0||Z.isInstancedMesh&&ke.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ke.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ke.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ke.instancingMorph===!1&&Z.morphTexture!==null||ke.envMap!==Ge||ee.fog===!0&&ke.fog!==ye||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==xe.numPlanes||ke.numIntersection!==xe.numIntersection)||ke.vertexAlphas!==Ye||ke.vertexTangents!==et||ke.morphTargets!==ze||ke.morphNormals!==st||ke.morphColors!==yt||ke.toneMapping!==dt||ke.morphTargetsCount!==gt||!!ke.lightProbeGrid!=x.state.lightProbeGridArray.length>0)&&(hn=!0):(hn=!0,ke.__version=ee.version);let Kt=ke.currentProgram;hn===!0&&(Kt=$r(ee,j,Z),P&&ee.isNodeMaterial&&P.onUpdateProgram(ee,Kt,ke));let yi=!1,Gi=!1,Pn=!1;const lt=Kt.getUniforms(),xt=ke.uniforms;if(b.useProgram(Kt.program)&&(yi=!0,Gi=!0,Pn=!0),ee.id!==$&&($=ee.id,Gi=!0),ke.needsLights){const ht=np(x.state.lightProbeGridArray,Z);ke.lightProbeGrid!==ht&&(ke.lightProbeGrid=ht,Gi=!0)}if(yi||Q!==L){b.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),lt.setValue(C,"projectionMatrix",L.projectionMatrix),lt.setValue(C,"viewMatrix",L.matrixWorldInverse);const ht=lt.map.cameraPosition;ht!==void 0&&ht.setValue(C,G.setFromMatrixPosition(L.matrixWorld)),U.logarithmicDepthBuffer&&lt.setValue(C,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&lt.setValue(C,"isOrthographic",L.isOrthographicCamera===!0),Q!==L&&(Q=L,Gi=!0,Pn=!0)}if(ke.needsLights&&(Ut.state.sunShadowMap.length>0&&lt.setValue(C,"sunShadowMap",Ut.state.sunShadowMap,z),Ut.state.directionalShadowMap.length>0&&lt.setValue(C,"directionalShadowMap",Ut.state.directionalShadowMap,z),Ut.state.spotShadowMap.length>0&&lt.setValue(C,"spotShadowMap",Ut.state.spotShadowMap,z),Ut.state.pointShadowMap.length>0&&lt.setValue(C,"pointShadowMap",Ut.state.pointShadowMap,z)),Z.isSkinnedMesh){lt.setOptional(C,Z,"bindMatrix"),lt.setOptional(C,Z,"bindMatrixInverse");const ht=Z.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),lt.setValue(C,"boneTexture",ht.boneTexture,z))}Z.isBatchedMesh&&(lt.setOptional(C,Z,"batchingTexture"),lt.setValue(C,"batchingTexture",Z._matricesTexture,z),lt.setOptional(C,Z,"batchingIdTexture"),lt.setValue(C,"batchingIdTexture",Z._indirectTexture,z),lt.setOptional(C,Z,"batchingColorTexture"),Z._colorsTexture!==null&&lt.setValue(C,"batchingColorTexture",Z._colorsTexture,z));const Xi=ne.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&q.update(Z,ne,Kt),(Gi||ke.receiveShadow!==Z.receiveShadow)&&(ke.receiveShadow=Z.receiveShadow,lt.setValue(C,"receiveShadow",Z.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&j.environment!==null&&(xt.envMapIntensity.value=j.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=Xx()),Gi){if(lt.setValue(C,"toneMappingExposure",A.toneMappingExposure),ke.needsLights&&ap(xt,Pn),ye&&ee.fog===!0&&_e.refreshFogUniforms(xt,ye),_e.refreshMaterialUniforms(xt,ee,ce,re,x.state.transmissionRenderTarget[L.id]),ke.needsLights&&ke.lightProbeGrid){const ht=ke.lightProbeGrid;xt.probesSH.value=ht.texture,xt.probesMin.value.copy(ht.boundingBox.min),xt.probesMax.value.copy(ht.boundingBox.max),xt.probesResolution.value.copy(ht.resolution)}Fa.upload(C,uh(ke),xt,z)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Fa.upload(C,uh(ke),xt,z),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&lt.setValue(C,"center",Z.center),lt.setValue(C,"modelViewMatrix",Z.modelViewMatrix),lt.setValue(C,"normalMatrix",Z.normalMatrix),lt.setValue(C,"modelMatrix",Z.matrixWorld),ee.uniformsGroups!==void 0){const ht=ee.uniformsGroups;for(let dr=0,In=ht.length;dr<In;dr++){const fh=ht[dr];me.update(fh,Kt),me.bind(fh,Kt)}}return Kt}function ap(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.sunLights.needsUpdate=j,L.sunLightShadows.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function op(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(L,j,ne){const ee=H.get(L);ee.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),H.get(L.texture).__webglTexture=j,H.get(L.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ne,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,j){const ne=H.get(L);ne.__webglFramebuffer=j,ne.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,ne=0){K=L,F=j,B=ne;let ee=null,Z=!1,ye=!1;if(L){const Ae=H.get(L);if(Ae.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(C.FRAMEBUFFER,Ae.__webglFramebuffer),ae.copy(L.viewport),we.copy(L.scissor),Me=L.scissorTest,b.viewport(ae),b.scissor(we),b.setScissorTest(Me),$=-1;return}else if(Ae.__webglFramebuffer===void 0)z.setupRenderTarget(L);else if(Ae.__hasExternalTextures)z.rebindTextures(L,H.get(L.texture).__webglTexture,H.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ge=L.depthTexture;if(Ae.__boundDepthTexture!==Ge){if(Ge!==null&&H.has(Ge)&&(L.width!==Ge.image.width||L.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(L)}}const Le=L.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);const De=H.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(De[j])?ee=De[j][ne]:ee=De[j],Z=!0):L.samples>0&&z.useMultisampledRTT(L)===!1?ee=H.get(L).__webglMultisampledFramebuffer:Array.isArray(De)?ee=De[ne]:ee=De,ae.copy(L.viewport),we.copy(L.scissor),Me=L.scissorTest}else ae.copy(Ee).multiplyScalar(ce).floor(),we.copy(Oe).multiplyScalar(ce).floor(),Me=Qe;if(ne!==0&&(ee=I),b.bindFramebuffer(C.FRAMEBUFFER,ee)&&b.drawBuffers(L,ee),b.viewport(ae),b.scissor(we),b.setScissorTest(Me),Z){const Ae=H.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae.__webglTexture,ne)}else if(ye){const Ae=j;for(let Le=0;Le<L.textures.length;Le++){const De=H.get(L.textures[Le]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Le,De.__webglTexture,ne,Ae)}}else if(L!==null&&ne!==0){const Ae=H.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ae.__webglTexture,ne)}$=-1};function ph(L){const j=H.get(L);return(j.__readFormat!==L.format||j.__readType!==L.type)&&(j.__readFormat=L.format,j.__readType=L.type,j.__formatReadable=U.textureFormatReadable(L.format),j.__typeReadable=U.textureTypeReadable(L.type)),j}this.readRenderTargetPixels=function(L,j,ne,ee,Z,ye,Ae,Le=0){if(!(L&&L.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=H.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De){b.bindFramebuffer(C.FRAMEBUFFER,De);try{const Ge=L.textures[Le],Ye=Ge.format,et=Ge.type;L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Le);const ze=ph(Ge);if(ze.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-ee&&ne>=0&&ne<=L.height-Z&&C.readPixels(j,ne,ee,Z,Re.convert(Ye),Re.convert(et),ye)}finally{const Ge=K!==null?H.get(K).__webglFramebuffer:null;b.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(L,j,ne,ee,Z,ye,Ae,Le=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=H.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),De)if(j>=0&&j<=L.width-ee&&ne>=0&&ne<=L.height-Z){b.bindFramebuffer(C.FRAMEBUFFER,De);const Ge=L.textures[Le],Ye=Ge.format,et=Ge.type;L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Le);const ze=ph(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,st),C.bufferData(C.PIXEL_PACK_BUFFER,ye.byteLength,C.STREAM_READ),C.readPixels(j,ne,ee,Z,Re.convert(Ye),Re.convert(et),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);const yt=K!==null?H.get(K).__webglFramebuffer:null;b.bindFramebuffer(C.FRAMEBUFFER,yt);const dt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await pf(C,dt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,st),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ye),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(st),C.deleteSync(dt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,j=null,ne=0){const ee=Math.pow(2,-ne),Z=Math.floor(L.image.width*ee),ye=Math.floor(L.image.height*ee),Ae=j!==null?j.x:0,Le=j!==null?j.y:0;z.setTexture2D(L,0),C.copyTexSubImage2D(C.TEXTURE_2D,ne,0,0,Ae,Le,Z,ye),b.unbindTexture()},this.copyTextureToTexture=function(L,j,ne=null,ee=null,Z=0,ye=0){let Ae,Le,De,Ge,Ye,et,ze,st,yt;const dt=L.isCompressedTexture?L.mipmaps[ye]:L.image;if(ne!==null)Ae=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,De=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,Ye=ne.min.y,et=ne.isBox3?ne.min.z:0;else{const xt=Math.pow(2,-Z);Ae=Math.floor(dt.width*xt),Le=Math.floor(dt.height*xt),L.isDataArrayTexture?De=dt.depth:L.isData3DTexture?De=Math.floor(dt.depth*xt):De=1,Ge=0,Ye=0,et=0}ee!==null?(ze=ee.x,st=ee.y,yt=ee.z):(ze=0,st=0,yt=0);const pt=Re.convert(j.format),gt=Re.convert(j.type);let ke;j.isData3DTexture?(z.setTexture3D(j,0),ke=C.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(z.setTexture2DArray(j,0),ke=C.TEXTURE_2D_ARRAY):(z.setTexture2D(j,0),ke=C.TEXTURE_2D),b.activeTexture(C.TEXTURE0),b.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,j.flipY),b.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),b.pixelStorei(C.UNPACK_ALIGNMENT,j.unpackAlignment);const Ut=b.getParameter(C.UNPACK_ROW_LENGTH),hn=b.getParameter(C.UNPACK_IMAGE_HEIGHT),Kt=b.getParameter(C.UNPACK_SKIP_PIXELS),yi=b.getParameter(C.UNPACK_SKIP_ROWS),Gi=b.getParameter(C.UNPACK_SKIP_IMAGES);b.pixelStorei(C.UNPACK_ROW_LENGTH,dt.width),b.pixelStorei(C.UNPACK_IMAGE_HEIGHT,dt.height),b.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),b.pixelStorei(C.UNPACK_SKIP_ROWS,Ye),b.pixelStorei(C.UNPACK_SKIP_IMAGES,et);const Pn=L.isDataArrayTexture||L.isData3DTexture,lt=j.isDataArrayTexture||j.isData3DTexture;if(L.isDepthTexture){const xt=H.get(L),Xi=H.get(j),ht=H.get(xt.__renderTarget),dr=H.get(Xi.__renderTarget);b.bindFramebuffer(C.READ_FRAMEBUFFER,ht.__webglFramebuffer),b.bindFramebuffer(C.DRAW_FRAMEBUFFER,dr.__webglFramebuffer);for(let In=0;In<De;In++)Pn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,H.get(L).__webglTexture,Z,et+In),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,H.get(j).__webglTexture,ye,yt+In)),C.blitFramebuffer(Ge,Ye,Ae,Le,ze,st,Ae,Le,C.DEPTH_BUFFER_BIT,C.NEAREST);b.bindFramebuffer(C.READ_FRAMEBUFFER,null),b.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||H.has(L)){const xt=H.get(L),Xi=H.get(j);b.bindFramebuffer(C.READ_FRAMEBUFFER,D),b.bindFramebuffer(C.DRAW_FRAMEBUFFER,k);for(let ht=0;ht<De;ht++)Pn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xt.__webglTexture,Z,et+ht):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xt.__webglTexture,Z),lt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xi.__webglTexture,ye,yt+ht):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Xi.__webglTexture,ye),Z!==0?C.blitFramebuffer(Ge,Ye,Ae,Le,ze,st,Ae,Le,C.COLOR_BUFFER_BIT,C.NEAREST):lt?C.copyTexSubImage3D(ke,ye,ze,st,yt+ht,Ge,Ye,Ae,Le):C.copyTexSubImage2D(ke,ye,ze,st,Ge,Ye,Ae,Le);b.bindFramebuffer(C.READ_FRAMEBUFFER,null),b.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else lt?L.isDataTexture||L.isData3DTexture?C.texSubImage3D(ke,ye,ze,st,yt,Ae,Le,De,pt,gt,dt.data):j.isCompressedArrayTexture?C.compressedTexSubImage3D(ke,ye,ze,st,yt,Ae,Le,De,pt,dt.data):C.texSubImage3D(ke,ye,ze,st,yt,Ae,Le,De,pt,gt,dt):L.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ye,ze,st,Ae,Le,pt,gt,dt.data):L.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ye,ze,st,dt.width,dt.height,pt,dt.data):C.texSubImage2D(C.TEXTURE_2D,ye,ze,st,Ae,Le,pt,gt,dt);b.pixelStorei(C.UNPACK_ROW_LENGTH,Ut),b.pixelStorei(C.UNPACK_IMAGE_HEIGHT,hn),b.pixelStorei(C.UNPACK_SKIP_PIXELS,Kt),b.pixelStorei(C.UNPACK_SKIP_ROWS,yi),b.pixelStorei(C.UNPACK_SKIP_IMAGES,Gi),ye===0&&j.generateMipmaps&&C.generateMipmap(ke),b.unbindTexture()},this.initRenderTarget=function(L){H.get(L).__webglFramebuffer===void 0&&z.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?z.setTextureCube(L,0):L.isData3DTexture?z.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?z.setTexture2DArray(L,0):z.setTexture2D(L,0),b.unbindTexture()},this.resetState=function(){F=0,B=0,K=null,b.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const mt=new Map,du=new WeakMap,za=new WeakSet,pu=12,fu=260,mu=2e4;let hl=0;const Ha=r=>hl=Math.max(hl,performance.now()+r),gu=(r,e)=>r.width>=4&&r.height>=4&&r.height<=Math.max(420,Math.min(640,e.innerHeight*.7))&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function vu(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||za.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!gu(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const a=n.getBoundingClientRect(),{backgroundColor:o,borderTopWidth:s,boxShadow:l}=e.getComputedStyle(n);if(!gu(a,e)||a.height>i.height*1.25+8||l!=="none"||s!=="0px"||!/transparent|, 0\)$/.test(o))break;[t,i]=[n,a]}return t}const Nr=r=>{for(let e=r;e&&mt.size;e=e.parentElement)if(mt.has(e))return e;return null},qx=r=>mt.has(r);function xu(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Nr(r);if(i){const l=mt.get(i),{width:h,height:u}=i.getBoundingClientRect();return Math.abs(h-l.w)<1.5&&Math.abs(u-l.h)<1.5?(t-l.last>fu&&l.bursts++,Object.assign(l,{dirty:!0,last:t}),"known"):(mt.delete(i),za.add(i),"found")}if(t<hl)return null;const n=vu(r);if(!n)return null;const{width:a,height:o}=n.getBoundingClientRect(),s=du.get(n);if(!s)return du.set(n,{since:t,last:t,bursts:1,w:a,h:o}),null;if(Math.abs(s.w-a)>1.5||Math.abs(s.h-o)>1.5)return s.bursts>1&&za.add(n),Object.assign(s,{w:a,h:o,last:t}),null;if(t-s.last>fu&&Object.assign(s,{bursts:s.bursts+1,since:t}),s.last=t,s.bursts<2&&!(t-s.since>200&&e(n)))return null;if(mt.size>=pu){const[l]=[...mt].sort((h,u)=>h[1].last-u[1].last)[0];if(t-mt.get(l).last<mu/2)return null;mt.delete(l)}for(const l of mt.keys())n.contains(l)&&mt.delete(l);return mt.set(n,{dirty:!0,w:a,h:o,last:t,bursts:s.bursts}),"found"}const ir=new Map,yu=3,$x=({width:r,height:e},t)=>r>=4&&e>=4&&e<=Math.max(640,t.innerHeight*.7)&&r*e<=Math.max(42e4,t.innerWidth*t.innerHeight*.35);function Yx(r,e){const t=r.ownerDocument.defaultView,i=performance.now(),n=r.closest("svg")??r,a=h=>!!h&&!h.matches("body,html,main")&&!za.has(h)&&$x(h.getBoundingClientRect(),t);let o=[vu(r),n.parentElement,n].find(h=>a(h)&&e(h))??null;if(!o){for(const[h,u]of ir)(i-u>1500||!h.isConnected)&&ir.delete(h);if(ir.set(n,i),ir.size<yu)return!1;for(let h=n.parentElement;h&&a(h);h=h.parentElement)if(!([...ir.keys()].filter(u=>h.contains(u)).length<yu)){o=h;break}if(!o)return!1;ir.clear()}if(mt.has(o))return!1;const{width:s,height:l}=o.getBoundingClientRect();for(const h of mt.keys())if(h.contains(o))return!1;for(const h of mt.keys())o.contains(h)&&mt.delete(h);if(mt.size>=pu){const[h]=[...mt].sort((u,c)=>u[1].last-c[1].last)[0];if(i-mt.get(h).last<700)return!1;mt.delete(h)}return mt.set(o,{dirty:!0,w:s,h:l,last:i,bursts:1}),!0}function Kx(){for(const[r,{last:e,bursts:t}]of mt)(!r.isConnected||t<3&&performance.now()-e>mu)&&mt.delete(r)}function Zx(r){const e=mt.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(en)}const _u=r=>{const e=mt.get(r);e&&(e.dirty=!0)},Dr=64,Jx=130,Qx=650,wu=4e3,Mu=900,ey=.25,Hi=new Set,Va=new Set,ty=.01,bu=["transform","translate","scale","rotate","opacity","filter"],iy=/^(transform|translate|scale|rotate|opacity)$/,Su=r=>bu.some(e=>r.getPropertyValue(e)),ny=({style:r})=>`${r.transform}|${r.translate}|${r.scale}|${r.opacity}`;class ry{constructor(e,t,i){this.host=e,this.top=t,this.quiet=i,this.texture.minFilter=this.texture.magFilter=Et,this.texture.generateMipmaps=!1}host;top;quiet;all=[];awake=0;latest=0;looked=0;shown=0;usual=16;seen=new WeakMap;habits=new WeakSet;texture=new yc(new Float32Array(Dr*4*4),Dr,4,Qt,ci);uniforms={uActs:{value:this.texture},uActing:{value:0}};playing=[];wake(e=1500){this.awake=Math.max(this.awake,performance.now()+e),e>1e3&&(this.latest=this.awake+4e3)}get busy(){return this.playing.length>0}get leaves(){return this.playing.some(e=>e.leaving&&e.element.isConnected)}get large(){return this.all.some(({rest:e,shots:t})=>{const i=e??t[0];return(i.r-i.l)*(i.b-i.top)>innerWidth*innerHeight*.2})}note(e){if(this.quiet||!(e instanceof HTMLElement))return;const t=performance.now(),i=ny(e),n=this.seen.get(e);if(n?.key===i)return;const a=n&&t-n.at<220?n.times+1:0,o=(n?.alone??0)+(a===1&&t>this.awake?1:0);this.seen.set(e,{key:i,at:t,times:a,alone:o}),o>1&&this.habits.add(e),a>0&&t<this.awake&&this.add(e)}enter(e){const t=performance.now();if(!(this.quiet||t>this.awake)){this.awake=Math.max(this.awake,Math.min(this.latest,t+1200));for(const i of e)if(!(!(i instanceof HTMLElement)||i===this.host||!i.isConnected))for(const n of[i,...i.querySelectorAll("[style]")]){if(!(n instanceof HTMLElement)||!Su(n.style))continue;const{opacity:a,transform:o,translate:s}=getComputedStyle(n),l=o!=="none"||s!=="none";(parseFloat(a)<.6||l&&(n.style.willChange||ay(n)))&&this.add(n)}}}add(e){if(this.all.length>=Dr||Hi.has(e)||this.habits.has(e)||!this.fits(e))return;const t={element:e,shots:[],last:cl(),rest:null,room:null,clip:null,late:!1,delay:0,doubt:null,doubts:0,leaving:!1,done:!1,stays:!1,fresh:!0},i=this.shot(e);i&&(t.shots.push(i),this.all.push(t),Hi.add(e),this.found.push(t))}found=[];fits(e){if(e.closest('[aria-hidden="true"]')||this.host.contains(e)||e===document.body||e===document.documentElement||qa(e)||Nr(e))return!1;const{width:t,height:i,top:n,bottom:a}=e.getBoundingClientRect();if(t*i<40||a<-innerHeight||n>innerHeight*4)return!1;const o=ve(e);if(o.display==="inline"||o.display==="contents"||pl(e,o))return!1;for(let s=e;s&&s!==document.body;s=s.parentElement){const{position:l,overflowX:h}=s===e?o:getComputedStyle(s);if(l==="fixed"||l==="sticky"||s!==e&&h!=="visible"&&s.clientWidth<innerWidth*.95&&e.scrollWidth>s.clientWidth*1.3)return!1}return!0}shot(e){if(!e.isConnected)return null;const t=e.getBoundingClientRect();if(!t.width&&!t.height)return null;const i=this.top();let n=1;for(let a=e;a&&a!==document.body;a=a.parentElement){const{opacity:o}=getComputedStyle(a);o!=="1"&&(n*=parseFloat(o))}return{t:cl(),l:t.left,r:t.right,top:t.top+i,b:t.bottom+i,alpha:n}}follow(e){const t=this.looked;if(this.looked=e,e<this.awake)for(const i of document.getAnimations()){const{target:n,pseudoElement:a}=i.effect??{};if(!(n instanceof HTMLElement)||a||Hi.has(n)||!en(i))continue;const{iterations:o,endTime:s}=i.effect.getComputedTiming();o===1/0||Number(s)>wu||Number(s)<60||i.effect.getKeyframes().some(l=>Object.keys(l).some(h=>iy.test(h)))&&this.add(n)}for(const i of this.all){const n=i.shots[i.shots.length-1],a=this.shot(i.element);if(!a){i.leaving=!0;continue}const o=a.alpha-n.alpha,s=i.shots.length>1?n.alpha-i.shots[i.shots.length-2].alpha:0;if(Math.abs(o)>.3&&o*s<0&&(i.doubt||i.last>t-1)&&!(i.doubts>3&&e-i.doubt.t>300)){i.doubts++,i.doubt??=a;continue}i.doubt=null,i.doubts=0,Math.abs(a.l-n.l)+Math.abs(a.r-n.r)+Math.abs(a.top-n.top)+Math.abs(a.b-n.b)>.05||Math.abs(a.alpha-n.alpha)>.002?(t-n.t>40&&i.shots.length>1&&i.shots.push({...n,t}),i.shots.push(a),i.last=e,i.done=i.stays=!1,i.fresh||(a.alpha<n.alpha?i.leaving||=a.alpha<i.shots[0].alpha*.6:i.leaving&&a.alpha>n.alpha+.01&&this.found.push(Object.assign(i,{leaving:!1,done:!1,stays:!1,fresh:!0,shots:[n,a],again:!0})))):i.shots.length===1&&(n.t=e),i.shots.length>400&&i.shots.splice(1,100)}}at(e,t){const{shots:i,rest:n,element:a}=e,o=i[i.length-1],s=t-e.delay;if(i.length>1&&s<o.t){let h=i.length-1;for(;h>0&&i[h-1].t>s;)h--;const[u,c]=[i[Math.max(0,h-1)],i[h]];return u===c||c.t-u.t<.1?c:oy(u,c,Math.max(0,Math.min(1,(s-u.t)/(c.t-u.t))))}if(e.leaving)return o;const l=sy(o,n);return l&&i.length>1&&t-e.last>Jx?null:(t-Math.max(...this.all.map(h=>h.last))<Qx||a.isConnected&&a.getAnimations().some(en))&&t-i[0].t<wu+e.delay?o:(l||this.habits.add(a),e.stays=!l,null)}show(e,t,i){const{playing:n}=this,a=this.texture.image.data;let o=!1;const s=e-this.shown,l=Math.max(0,s-Math.max(34,this.usual*1.6));if(s<400&&(this.usual+=(s-this.usual)*.15),this.shown=e,!l)for(const h of n)h.late&&h.shots.length>2&&(h.delay=Math.max(0,h.delay-s*ey));if(l&&l<1e3)for(const h of n)h.late&&!h.done&&(h.delay=Math.min(Mu,h.delay+l)),h.last=Math.min(e,h.last+l);return n.forEach((h,u)=>{const c=h.rest,d=h.done?null:this.at(h,e);d||(h.done=!0);const p=(g,...w)=>a.set(w,(g*Dr+u)*4),m=d??(h.stays?h.shots[h.shots.length-1]:c),v=h.room;p(0,v.x,v.y,v.x+v.w,v.y+v.h),p(1,(m.l+m.r-c.l-c.r)/2,(m.top+m.b-c.top-c.b)/2,(m.r-m.l)/Math.max(.01,c.r-c.l),(m.b-m.top)/Math.max(.01,c.b-c.top));const{clip:f}=h;f?p(2,f.x-t,f.y+i,f.x+f.w-t,f.y+f.h+i):p(2,-1e6,-1e6,1e6,1e6),p(3,c.alpha>.01?Math.min(1,m.alpha/c.alpha):m.alpha,(c.l+c.r)/2-t,(c.top+c.b)/2+i,0)}),n.length&&n.every(h=>h.done||h.leaving&&(!h.element.isConnected||e-h.last>400))&&(o=!0),this.uniforms.uActing.value=n.length,this.texture.needsUpdate=n.length>0,o}play(e,t){const i=cl();for(const n of e)n.fresh=!1,n.delay=t?Math.min(Mu,Math.max(0,i-n.shots[0].t)):0,n.late=t;this.playing=[...this.playing.filter(n=>!e.includes(n)),...e].sort((n,a)=>n.element.compareDocumentPosition(a.element)&Node.DOCUMENT_POSITION_PRECEDING?1:-1).slice(0,Dr),this.found=this.found.filter(n=>!e.includes(n))}clear(e=this.all){const t=new Set(e);for(const{element:i}of t)Hi.delete(i),Va.delete(i);this.all=this.all.filter(i=>!t.has(i)),this.found=this.found.filter(i=>!t.has(i)),this.playing=this.playing.filter(i=>!t.has(i)),this.playing.length||(this.uniforms.uActing.value=0)}rested(e,t=null){if(!this.all.length)return e();const i=!!t,n=t?this.all.filter(o=>t.some(s=>o.element.contains(s.element))):this.all,a=[];if(!t){Va.clear();for(const{element:o,leaving:s}of this.all)s&&Va.add(o)}for(const{element:o}of n){if(!o.isConnected)continue;const s=o.getAnimations().filter(c=>{const d=c.effect?.getComputedTiming();return d&&d.iterations!==1/0&&en(c)});for(const c of s){const d=c.currentTime;c.currentTime=i?0:Number(c.effect.getComputedTiming().endTime)-ty,a.push(()=>c.currentTime=d)}if(s.some(c=>"transitionProperty"in c)||!Su(o.style))continue;const l=o.getAttribute("style"),{style:h}=o,u=[["transition","none"]];for(const c of bu)h.getPropertyValue(c)&&u.push([c,c==="opacity"?"1":"none"]);for(const[c,d]of u)h.setProperty(c,d,"important");a.push(()=>{const c=()=>l===null?o.removeAttribute("style"):o.setAttribute("style",l);c(),h.setProperty("transition","none","important"),o.getBoundingClientRect(),c()})}try{const o=e();for(const s of t??this.all)s.rest&&!s.again||(s.again=!1,s.rest=this.shot(s.element),s.clip=this.clipOf(s.element));return o}finally{for(const o of a)o()}}clipOf(e){let t=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){const{overflowX:n,overflowY:a}=getComputedStyle(i);if(n==="visible"&&a==="visible")continue;const o=i.getBoundingClientRect();if(o.width>innerWidth*.97)continue;const s=t??{l:-1e6,t:-1e6,r:1e6,b:1e6},l=this.top();n!=="visible"&&([s.l,s.r]=[Math.max(s.l,o.left),Math.min(s.r,o.right)]),a!=="visible"&&([s.t,s.b]=[Math.max(s.t,o.top+l),Math.min(s.b,o.bottom+l)]),t=s}return t&&{x:t.l,y:t.t,w:t.r-t.l,h:t.b-t.t}}dispose(){this.clear(),this.texture.dispose()}}const ay=r=>{const{left:e,right:t}=r.getBoundingClientRect();return e>=innerWidth*.98||t<=innerWidth*.02},cl=()=>Number(document.timeline.currentTime??performance.now()),oy=(r,e,t)=>({t:r.t+(e.t-r.t)*t,l:r.l+(e.l-r.l)*t,r:r.r+(e.r-r.r)*t,top:r.top+(e.top-r.top)*t,b:r.b+(e.b-r.b)*t,alpha:r.alpha+(e.alpha-r.alpha)*t}),sy=(r,e)=>Math.abs(r.l-e.l)+Math.abs(r.r-e.r)+Math.abs(r.top-e.top)+Math.abs(r.b-e.b)<1.5&&Math.abs(r.alpha-e.alpha)<.02,ul=20,Eu=r=>r.ownerDocument.defaultView;function nr(r){const{transform:e,translate:t}=Eu(r).getComputedStyle(r),i=Vt(r),n={x:0,y:0};if(e&&e!=="none"){const a=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!a)return null;const o=a[2].split(",").map(Number),[s,l,h,u,c,d]=a[1]?[o[0],o[1],o[4],o[5],o[12],o[13]]:o;if(Math.abs(s-1)>.001||Math.abs(u-1)>.001||Math.abs(l)>.001||Math.abs(h)>.001)return null;[n.x,n.y]=[c*i,d*i]}if(t&&t!=="none"){const{offsetWidth:a=0,offsetHeight:o=0}=r,[s,l="0"]=t.split(" "),h=(u,c)=>i*(parseFloat(u)||0)*(u.endsWith("%")?c/100:1);n.x+=h(s,a),n.y+=h(l,o)}return n}const Qi=new Map,dl=new WeakMap,Tu=500;function ly(r){const{transform:e,translate:t,opacity:i,filter:n,scale:a}=r.style??{},o=`${e} ${t}`,s=`${i} ${n} ${a}`,l=performance.now(),h=dl.get(r);if(h?.at===o&&h.look===s)return!1;if(!h||l-h.since>Tu||h.look!==s)return Qi.delete(r),dl.set(r,{at:o,look:s,since:l,times:1,looked:h&&h.look!==s?l:h?.looked??0}),!1;if(Object.assign(h,{at:o,since:l,times:h.times+1}),h.times<4||l-h.looked<600)return!1;const u=!Qi.has(r);return Qi.set(r,l),u}const hy=r=>Qi.has(r)||(dl.get(r)?.times??0)>1;function cy(){let r=!1;for(const[e,t]of Qi)performance.now()-t<Tu&&e.isConnected||(Qi.delete(e),r=!0);return r}const en=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),Au=r=>Cu(r)||uy(r),uy=({element:r,slides:e})=>!!e&&r.isConnected&&(Qi.has(r)||r.getAnimations().some(en));function dy(r){const e=new Set,t=new Set,i=new Map;for(const n of r.getAnimations?.()??[]){const a=n.effect;if(!en(n)||!a?.target||a.pseudoElement||Hi.has(a.target))continue;const o=a.getKeyframes();if("transitionProperty"in n){for(const[c,d]of Object.entries(o[o.length-1]??{}))/color$|^boxShadow$/i.test(c)&&i.set(a.target,{...i.get(a.target),[c]:String(d)});const u=parseFloat(String(o[o.length-1]?.opacity??""));(u<.02||u>.98)&&i.set(a.target,{...i.get(a.target),opacity:String(u)})}const s=o.some(u=>"transform"in u||"translate"in u),l=!o.some(u=>"scale"in u||"rotate"in u||/scale|rotate|skew/.test(String(u.transform??""))),h=a.getComputedTiming().iterations===1/0;s&&l&&(h||"transitionProperty"in n)?e.add(a.target):h&&t.add(a.target)}for(const n of Qi.keys())n.ownerDocument===r&&!Hi.has(n)&&e.add(n);return{slides:e,idle:t,ends:i}}function pl(r,e){if(e.transform==="none"&&e.translate==="none")return null;const t=Eu(r);let i=r.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const n=i.getBoundingClientRect();if(n.width<160||n.height<60||n.height>t.innerHeight*.95&&n.width>t.innerWidth*.95)return null;const a=l=>l.width>n.width*.8&&l.width<n.width*1.1&&l.height<n.height*1.1,o=l=>{const[h,u]=[Math.max(...l.map(c=>c.right))-Math.min(...l.map(c=>c.left)),Math.max(...l.map(c=>c.bottom))-Math.min(...l.map(c=>c.top))];return h>n.width*1.7||u>n.height*1.7&&l.every(c=>c.height>n.height*.8)},s=l=>[...l.children].filter(h=>h.getClientRects().length&&h.getBoundingClientRect().height>20);for(const[l,h]of[[r,!0],[r.parentElement,!1]]){const u=s(l);if(u.length<2||u.length>(h?24:8)||!h&&!u.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const c=u.map(d=>d.getBoundingClientRect());if(c.every(a)&&o(c))return{window:i,slides:u}}return null}const Ri=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function fl(r){if(!r.mover)return r;const{box:e,ride:t}=r.mover;if(t){const o=gl(r,r.mover),[s,l]=[Math.max(e.x,o.x),Math.max(e.y,o.y)];return{x:s,y:l,w:Math.max(0,Math.min(e.x+e.w,o.x+o.w)-s),h:Math.max(0,Math.min(e.y+e.h,o.y+o.h)-l)}}const i=nr(r.mover.element)??{x:0,y:0},[n,a]=[Math.max(e.x,r.x+i.x),Math.max(e.y,r.y+i.y)];return{x:n,y:a,w:Math.max(0,Math.min(e.x+e.w,r.x+i.x+r.w)-n),h:Math.max(0,Math.min(e.y+e.h,r.y+i.y+r.h)-a)}}const py=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,fy=48,my=24,gy=4e3,Wa=new WeakSet,ml=new WeakSet,Ci=new Set,Ru=3,Ga=r=>r.ownerDocument.defaultView,rr=r=>Ga(r).getComputedStyle(r),Xa=r=>!!r&&py.test(`${r.getAttribute("class")??""} ${r.getAttribute("aria-roledescription")??""} ${r.getAttribute("data-slot")??""} ${r.tagName}`),ja=r=>[...r.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function vy(r){return ml.has(r)||Wa.has(r)?!1:(ml.add(r),!0)}function xy(r){const e=r.parentElement;if(!e||Ci.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=r.getBoundingClientRect();if(t.width<200||t.height<120||t.height>Ga(r).innerHeight*1.1)return!1;const i=[...e.children].filter(n=>{const a=n.getBoundingClientRect();return Math.abs(a.left-t.left)<40&&Math.abs(a.top-t.top)<40&&Math.abs(a.width-t.width)<24&&Math.abs(a.height-t.height)<24});for(const n of Ci)n.isConnected||Ci.delete(n);return i.length<2||i.length<ja(e).length||Ci.size>=Ru||!i.every(n=>n.querySelector("img,video,picture")||n.matches("img,video,picture")||n.textContent.trim())||e.querySelector("iframe,canvas")?!1:(Ci.add(e),!0)}function yy(r){const e=r.childElementCount;if(e<2||e>12||Ci.size>=Ru)return!1;const t=ja(r);if(t.length<2||t.some(o=>o.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>Ga(r).innerHeight*1.1||!t.every(o=>{const s=o.getBoundingClientRect();return Math.abs(s.left-i.left)<2&&Math.abs(s.top-i.top)<2&&Math.abs(s.width-i.width)<2&&Math.abs(s.height-i.height)<2}))return!1;const n=t.map(o=>parseFloat(rr(o).opacity));if(n.filter(o=>o>.98).length!==1||n.filter(o=>o<.02).length!==t.length-1)return!1;const a=t.map(o=>o.matches("img,video,picture")||!!o.querySelector("img,video,picture"));return a.some(o=>o!==a[0])||!a[0]&&!t.every(o=>o.textContent.trim())||r.querySelector("iframe,canvas")?!1:(Ci.add(r),!0)}function qa(r){for(let e=r;e;e=e.parentElement)if(Wa.has(e)||Ci.has(e))return!0;return!1}function _y(r,e,t){if(Ci.has(r)||yy(r)){const w=ja(r);if(w.length>1)return{window:r,row:r,slides:w,down:!1,native:!1,alone:!0}}const[i,n]=[e.overflowX,e.overflowY].map(w=>w!=="visible");if(!i&&!n||r.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:a,clientHeight:o,scrollWidth:s,scrollHeight:l}=r;if(a<120||o<40)return null;const h=r.getBoundingClientRect(),u=Ga(r);if(h.height>u.innerHeight*1.2)return null;const c=/auto|scroll/.test(e.overflowX)&&s>a+8,d=!c&&/auto|scroll/.test(e.overflowY)&&l>o+8&&ml.has(r),p=c||d,m=p||Wa.has(r),[v,f]=[h.width,h.height];let g=r;for(let w=0;w<6;w++){const S=ja(g),_=S.filter(F=>rr(F).position!=="absolute"),y=_.length?_:S;if(!y.length)return null;const x=y.map(F=>F.getBoundingClientRect()),[E,M]=[Math.min(...x.map(F=>F.left)),Math.max(...x.map(F=>F.right))],[T,A]=[Math.min(...x.map(F=>F.top)),Math.max(...x.map(F=>F.bottom))],R=x.filter(F=>Math.min(F.bottom,x[0].bottom)-Math.max(F.top,x[0].top)>Math.min(F.height,x[0].height)*.5).length>y.length*.8,P=x.filter(F=>Math.abs(F.left-x[0].left)<24).length>y.length*.8,I=y.length>1&&R&&i&&M-E>v+8,D=y.length>1&&!I&&P&&n&&A-T>f+8;if((I||D)&&(!p||I===c)){if(y.length>fy||x.some($=>$.width<40||$.height<24))return null;const F=x.every($=>I?$.width>v*.8:$.height>f*.8);if(!m){if(g.getAnimations().some(Be=>Be.effect?.getComputedTiming().iterations===1/0)||F||D&&!F)return null;const $=[g,...y],Q=$.some(Be=>t.has(Be)),ae=Q&&$.some(Be=>Be.getAnimations().length);if(Q&&!ae)return null;const we=$.some(Be=>{const He=nr(Be);return!He||Math.abs(He.x)+Math.abs(He.y)>1}),Me=Xa(r)||Xa(g)||Xa(r.parentElement)||Xa(r.closest("[aria-roledescription]"))||/transform/.test(rr(g).willChange);if(!ae&&!we&&!Me)return null}if(r.querySelector("iframe")||pl(g,rr(g)))return null;const B=y.map($=>{const Q=rr($);return`${Q.transform} ${Q.translate} ${Q.scale} ${Q.rotate} ${Q.opacity}`}),K=!p&&y.length<=my&&B.some($=>$!==B[0]);return Wa.add(r),{window:r,row:g,slides:y,down:!I,native:p,alone:K}}const[k]=[...y].sort((F,B)=>B.scrollWidth*B.scrollHeight-F.scrollWidth*F.scrollHeight);if(y.length>1&&k.getBoundingClientRect().height<(A-T)*.7)return null;g=k}return null}function wy(r){if(nr(r))return()=>{};const{style:e}=r,t=r.getAttribute("style");for(const[i,n]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,n,"important");return()=>{t===null?r.removeAttribute("style"):r.setAttribute("style",t),e.setProperty("transition","none","important"),r.getBoundingClientRect(),t===null?r.removeAttribute("style"):r.setAttribute("style",t)}}function My({window:r,native:e,down:t,slides:i},n){const[a,o]=[r.getBoundingClientRect(),n.getBoundingClientRect()],s={x:o.left-a.left,y:o.top-a.top};if(Ci.has(r))return s;if(!e)return t?{x:s.x,y:0}:{x:0,y:s.y};const l=Vt(r);return{x:s.x+r.scrollLeft*l,y:s.y+r.scrollTop*l}}const by={x:0,y:0,sx:1,sy:1,alpha:1};function $a(r){const{ride:e}=r;if(!e)return{...by,...r.element.isConnected&&nr(r.element)};const t=performance.now(),{live:i,window:n,ref:a,rest:o,size:s}=e;if(t-i.at<3||!a.isConnected)return i;const[l,h]=[n.getBoundingClientRect(),a.getBoundingClientRect()];if(i.at=t,!h.width||!h.height)return i.alpha=0,i;const u={x:h.left-l.left-o.x,y:h.top-l.top-o.y,sx:1,sy:1,alpha:1};if(e.alone){const[c,d]=[h.width/s.w,h.height/s.h];Math.abs(c-1)>.004&&(u.sx=c),Math.abs(d-1)>.004&&(u.sy=d);const{opacity:p,visibility:m}=rr(a);u.alpha=m==="visible"?parseFloat(p):0}return(Math.abs(u.x-i.x)+Math.abs(u.y-i.y)>.2||Math.abs(u.alpha-i.alpha)>.01||Math.abs(u.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,u)}const Cu=({ride:r})=>!!r&&performance.now()-r.moved<170&&performance.now()-r.began<gy;function gl({x:r,y:e,w:t,h:i},n){const a=$a(n),o=n.ride?.slides[0]??{x:0,y:0};return{x:o.x+(r-o.x)*a.sx+a.x,y:o.y+(e-o.y)*a.sy+a.y,w:t*a.sx,h:i*a.sy}}const vl=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)};function Lu(r){let e=r;for(;e.on?.ride;)e=e.on;return e}function Sy(r,e){const t=gl(Lu(r),e),{box:i}=e,[n,a]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:o,alpha:s}=$a(e);return vl(.6,.95,Math.max(0,n)*Math.max(0,a)/(t.w*t.h||1))*vl(.9,.995,o)*vl(.6,.98,s)}const Pu=(r,e)=>{const t=e.on?.top??0;return t+(r.top-t)*Sy(r,e)},Ya=new Map,Ka=new Set;function xl(r){if(!Ya.has(r)){Ya.set(r,null);const e=Ey(r).then(t=>{Ya.set(r,t)},()=>{});Ka.add(e),e.finally(()=>Ka.delete(e))}return Ya.get(r)}async function Iu(r){return Ka.size?(await Promise.race([Promise.all(Ka),new Promise(e=>setTimeout(e,r))]),!0):!1}async function Ey(r){const e=await fetch(r,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,n)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=n,a.readAsDataURL(t)})}const Ty="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class Ay{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const o of i.querySelectorAll(n))this.raised.set(o,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",o=i>=34&&[...e.childNodes].some(s=>s.nodeType===3&&s.data.trim().length>1);return!n&&!(a&&i>=15||o)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches(Ty)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const o=this.guess(e,t,i,n,a);if(!o||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let s=0;for(let l=a;l;l=l.on)s++;return s>2?null:[o[0],o[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:o},s){const{w:l,h}=i,u=n||a||o,c=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(h>640||c||l<10||h<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||h<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,h)*.4||t.borderTopLeftRadius==="50%"?7:s?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?u?["field",3]:null:!u||t.display==="inline"?null:d&&h<=84&&l<=460?["button",h<26?3:5]:h<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:l<=96&&h<=96?Math.abs(l-h)<16?["tile",4]:null:l>=90&&h>=40?l/h>24?null:["card",s?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const yl=60,Xt=[0,0,0,0],tn="dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]",Ry="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",Cy='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',_l="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",at=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function jt(r){const e=[];let t=0,i=0,n="";for(let a=0;a<r.length;a++){const o=r[a];o==="\\"?a++:n?n=o===n?"":n:o==='"'||o==="'"?n=o:o==="("?t++:o===")"?t--:o===","&&!t&&(e.push(r.slice(i,a).trim()),i=a+1)}return e.push(r.slice(i).trim()),e}const Za=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,Ja=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function Uu(r,e){const t=r&&(r.on?Ue.doc.querySelector(r.on):Ue.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),Ue.doc.adoptedStyleSheets=[...Ue.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),ve(t).color,Ue.doc.adoptedStyleSheets=Ue.doc.adoptedStyleSheets.filter(a=>a!==n)}}const Lt={at:null};function Ly(r,e,t){const i=Math.min(...r.map(c=>c.reach.from)),n=Math.max(...r.map(c=>c.reach.to)),a=r.some(c=>c.anchor()),o=Math.abs(i+n-e)/2,s=!a&&o<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(s-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(s-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(s-i,n-s)+40)*2)),h=Math.round(a?s-l/2:Math.min(e-l,Math.max(0,s-l/2)));if(a||Lt.at?.view!==e)return{left:h,width:l};if(Lt.at.loose&&l<Lt.at.width*.94&&r.some(c=>!c.slight()))return{left:h,width:l};if(!a&&o<e*.12){const c=Math.max(l/2,e/2-Lt.at.left,Lt.at.left+Lt.at.width-e/2);return{left:Math.round(e/2-c),width:Math.round(c*2)}}const u=Math.min(h,Lt.at.left);return{left:u,width:Math.max(h+l,Lt.at.left+Lt.at.width)-u}}const ni={at:null,touched:0,refused:""};function Py(r,e,{scroller:t,settings:i}){const n=performance.now(),{at:a}=ni,o=t.most+t.view,s=location.pathname+location.search;if(i.width||e.some(u=>u.anchor()))return r;const l=a&&a.view===t.width&&a.path===s&&Math.abs(a.tall-o)<o*.03;if(l&&a.left===r.left&&a.width===r.width)return r;const h=`${r.left} ${r.width}`;return l&&r.width>a.width&&ni.touched&&(n-ni.touched<2500||ni.refused===h)?(ni.refused=h,{left:a.left,width:a.width}):(ni.refused="",l&&n-a.since>3e3&&(!Lt.at||Lt.at.loose)&&e.every(u=>u.beyond(a.left,a.left+a.width)<.06)?{left:a.left,width:a.width}:(ni.at={...r,view:t.width,path:s,tall:o,since:n},r))}function Iy(r,e){const t=[],i=new Map;Kx();for(const p of r){zr(p.doc);const{dark:m}=p.settings,v=dy(p.doc),f=Uu(m,()=>{const g=p.first?Dy(p.scroller):null,w=Uy(p.scroller).filter(_=>_!==g?.hung),S=Hu(w,g,p.scroller);try{const _=new rh(p,e,v);return i.set(_,w),_.lane=g,_.collect()?_:null}finally{S()}});if(f)t.push(f);else if(p.first)return null}const n=r[0].scroller.width,{left:a,width:o}=Py(Ly(t,n,r[0].settings.width),t,r[0]);if(ni.refused)for(const p of t)p.tuck(a,a+o);let s=0;const l=t.map(p=>{zr(p.source.doc);const m=Hu(i.get(p),p.lane,p.source.scroller);try{const v=p.finish(o,a,s);return s=v.to,v}finally{m()}}),h=p=>l.flatMap(m=>m[p]),u=[];for(const p of l){const m=u.length;u.push(...p.links);const v=p.ops.flatMap(({mover:f})=>f?.ride?[...f.ride.solids,...f.ride.cuts]:[]);for(const f of[...p.solids,...p.cuts,...p.notes,...v])f.link>=0&&(f.link+=m)}const c={ops:h("ops"),solids:h("solids"),cuts:h("cuts")};Sp(c);let d=h("sections");for(;d.length>16;)d=d.filter((p,m)=>m%3!==2);return{left:a+t[0].anchor(),width:o,height:s,gutter:n>=768?24:8,parts:l.map(({from:p,to:m,background:v,doc:f,shift:g})=>({from:p,to:m,background:v,doc:f,shift:g})),background:l[0].background,ground:l[0].ground,...c,links:u,sections:d,notes:h("notes"),find:p=>{for(const m of l){const v=m.find(p);if(v)return v}return null},remarks:h("remarks"),scene:l.some(p=>p.scene),known:l[0].known}}const Nu=new WeakMap;function Du({root:r}){const e=r.getElementsByTagName("*"),t=Nu.get(r);if(t&&t.of===e.length&&performance.now()-t.at<(t.of>6e3?Math.max(8e3,t.took*12):40))return t.found;const{defaultView:i}=r.ownerDocument,n=performance.now(),a=[...e].filter(o=>/sticky|fixed/.test(i.getComputedStyle(o).position));return Nu.set(r,{of:e.length,at:performance.now(),took:performance.now()-n,found:a}),a}let Qa=[];function Uy(r){Qa=[];const e=r.top<1;return Du(r).filter(t=>{const i=ve(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")&&!(Ny(t,r)&&Qa.push(t))})}function Ny(r,e){const t=r.getBoundingClientRect();if(t.height<e.view*.7||t.width<e.width*.6)return!1;const i=r.parentElement.getBoundingClientRect().height;return i<t.height+e.view*1.2?!1:[...r.parentElement.children].filter(n=>n!==r&&!/absolute|fixed/.test(ve(n).position)).reduce((n,a)=>n+a.getBoundingClientRect().height,t.height)<i*.6}const wl=new Set,kr=new WeakMap;let ku=0;const Or=new Set,ar=new WeakMap;let or=null;const Ou=new WeakMap,Fu=72;function Dy(r){const{width:e,view:t}=r;if(r.inner)return null;const{documentElement:i,body:n}=r.root.ownerDocument,a=r.most<t*.3&&i.scrollWidth>e*1.8&&![i,n].some(s=>/hidden|clip/.test(ve(s).overflowX));if(!a&&r.most<t*1.2)return null;const o=Ou.get(r.root);if(o&&o.hung.isConnected&&o.panels.every(s=>s.isConnected))return o;for(const s of a?[n]:Du(r)){const{position:l}=ve(s);if(!a&&l!=="fixed"&&l!=="sticky")continue;const h=[...s.querySelectorAll("div,section,article,li,a,main,figure")].flatMap(_=>{const y=_.getBoundingClientRect();return y.width<e*.3||y.height<t*(a?.15:.4)||y.width>e*1.02||y.height>t*1.02||En(_)?[]:[{one:_,box:y,left:Math.round(y.left)}]}),u=(_,y)=>Math.abs(_.width-y.width)<=y.width*.1&&Math.abs(_.height-y.height)<=y.height*.1&&Math.abs(_.top-y.top)<=4,c=_=>new Set(h.filter(({box:y})=>u(y,_)).map(({left:y})=>y)).size;let[d,p]=[null,0];for(const{box:_}of h.slice(0,40))c(_)>p&&([d,p]=[_,c(_)]);if(!d||p<3)continue;const m=h.filter(({box:_})=>u(_,d)),v=new Map;for(const{one:_,left:y}of m)!v.has(y)&&!m.some(x=>x.left!==y&&_.contains(x.one))&&v.set(y,_);const f=[...v].sort(([_],[y])=>_-y).map(([,_])=>_);if(f.length<3)continue;const g=f.slice(1).map((_,y)=>_.getBoundingClientRect().left-f[y].getBoundingClientRect().left);if(g.some(_=>_<d.width*.9||_>d.width*1.6)||Math.max(...g)*f.length<e*1.8)continue;const w=(r.root.textContent??"").length-(s.textContent??"").length;if(l==="fixed"&&w>(s.textContent??"").length+400||l==="sticky"&&(s.parentElement?.getBoundingClientRect().height??0)<r.height*.7)continue;const S={hung:s,panels:f,to:0};return Ou.set(r.root,S),S}return null}function ky(r,e){const t=[],i=r.panels[0].getBoundingClientRect().width/(r.panels[0].offsetWidth*Vt(r.panels[0])||1),n=r.panels[0].offsetWidth*Vt(r.panels[0])<=e.width*1.02,a=n?1:i||1;if(n&&Math.abs(i-1)>.002&&i>.05){const l=r.hung.getAttribute("style");r.hung.style.setProperty("scale",String(1/i),"important"),t.push(()=>l===null?r.hung.removeAttribute("style"):r.hung.setAttribute("style",l))}const o=r.panels[0].getBoundingClientRect();let s=Math.max(Fu,Math.min(o.top,160));return r.panels.forEach(l=>{const h=l.getAttribute("style");l.style.setProperty("translate","none","important");const u=l.getBoundingClientRect(),c=Math.max(0,...[...l.children].map(d=>d.getBoundingClientRect()).filter(d=>d.width).map(d=>u.top-d.top));s+=c,l.style.setProperty("translate",`${((e.width-u.width)/2-u.left)/a}px ${(s-e.top-u.top)/a}px`,"important"),s+=u.height+Fu,t.push(()=>h===null?l.removeAttribute("style"):l.setAttribute("style",h))}),r.to=s,()=>t.forEach(l=>l())}function Oy(r){const e=[];for(const t of r){wl.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{wl.clear(),e.forEach(t=>t())}}const Bu=new WeakMap;function Fy(r){const e=Fr.get(r.root.ownerDocument);if(!e?.isConnected)return null;const t=[e,...e.querySelectorAll("*")].slice(0,600);for(let o=e.parentElement;o;o=o.parentElement)t.push(o);if(r.top<8)return void Bu.set(e,new Map(t.map(o=>[o,o.getAttribute("style")])));const i=Bu.get(e);if(!i)return null;const n=(o,s)=>s===null?o.removeAttribute("style"):o.setAttribute("style",s),a=t.flatMap(o=>{const s=o.getAttribute("style");return i.has(o)&&i.get(o)!==s?[[o,s]]:[]});for(const[o]of a)n(o,i.get(o));return()=>a.forEach(([o,s])=>n(o,s))}function zu(r){for(const t of Or)t.isConnected||Or.delete(t);const e=r.root.ownerDocument.getAnimations().flatMap(({timeline:t,effect:i})=>t&&!(t instanceof DocumentTimeline)&&i?.target||[]);for(const t of new Set([...Or,...e,...r.root.querySelectorAll('[style*="opacity"]')])){const{top:i,bottom:n,height:a}=t.getBoundingClientRect(),{opacity:o,position:s}=getComputedStyle(t);ar.has(t)?parseFloat(o)>.001&&ar.set(t,1/0):s==="absolute"&&parseFloat(o)<.001&&a>1&&i>=0&&n<=r.view&&ar.set(t,performance.now()),a>4&&n>0&&i<r.view&&parseFloat(getComputedStyle(t).opacity)>=.95&&kr.set(t,++ku)}for(const t of new Set([...e,...r.root.querySelectorAll('[style*="translate"],[style*="matrix"]')])){const i=t.getBoundingClientRect();if(i.height<40||i.width<40||i.bottom<-r.view||i.top>r.view*2)continue;const n=bl(t,i);n!==null&&n>=(Ml.get(t)?.shown??.6)&&Ml.set(t,{shown:n,x:i.left,y:i.top+r.top})}}const Ml=new WeakMap;function bl(r,e){for(let t=r.parentElement,i=0;t&&i<5&&t!==t.ownerDocument.body;t=t.parentElement,i++){if(!/hidden|clip/.test(ve(t).overflowY))continue;const n=t.getBoundingClientRect();return n.height<40?null:Math.max(0,Math.min(e.bottom,n.bottom)-Math.max(e.top,n.top))/Math.min(e.height,n.height)}return null}function Hu(r,e,t){const i=Oy(r),n=e&&ky(e,t),a=Fy(t),o=By(t);return or=e,()=>{or=null,o?.(),a?.(),n?.(),i()}}const eo=40,Vu=new WeakSet,Sl=new Set;function By(r){if(r.top<8)return null;const e=i=>getComputedStyle(i).visibility==="hidden"||parseFloat(getComputedStyle(i).opacity)<.95,t=[...Sl].filter(i=>i.isConnected&&r.root.ownerDocument===i.ownerDocument||(Sl.delete(i),!1)).filter(e).map(i=>{const n=i.getAttribute("style");i.style.setProperty("transition","none","important");const a=i.getAttribute("style");return i.style.setProperty("opacity","1","important"),i.style.setProperty("visibility","visible","important"),()=>{i.setAttribute("style",a),getComputedStyle(i).opacity,n===null?i.removeAttribute("style"):i.setAttribute("style",n)}});return()=>t.forEach(i=>i())}const Mn=new WeakMap;class qt{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const zy=6,to={most:110,kept:84,titleMost:52,titleKept:36},Wu=new WeakMap;function Gu(r){const e=r.root.ownerDocument,t=Wu.get(e);if(t!==void 0&&(!t||t.isConnected))return t;let i=null;if(!r.inner&&r.most>200){const n=s=>s.matches("script,style,template,noscript")?0:s.childElementCount?[...s.children].reduce((l,h)=>l+n(h),0):s.textContent.trim().length,a=n(e.body);let o=[...e.body.children];for(let s=0;s<6&&a>80&&!i&&o.length;s++)o=o.filter(l=>n(l)>a*.7),i=o.find(l=>{const{width:h,height:u,top:c}=l.getBoundingClientRect();return ve(l).position==="fixed"&&h>r.width*.95&&u>r.view*.9&&Math.abs(c)<8&&!l.matches(tn)})??null,o=o.flatMap(l=>[...l.children]);i&&![...i.querySelectorAll("*")].slice(0,800).some(s=>s.getBoundingClientRect().top>r.view*1.2)&&(i=null)}return Wu.set(e,i),i}const Fr=new WeakMap;class rh{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new Ay(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new qt(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,n=null){if(this.mover||i.turn||this.movers>=ul||t.position==="fixed")return!1;const a=nr(e),o=e.getBoundingClientRect();if(!a||o.width<24||o.height<8)return!1;const s=(t.position==="absolute"?i.held:i.clips).filter(v=>!v.turn),[l,h]=[Math.max(-1e4,...s.map(v=>v.x)),Math.max(-1e4,...s.map(v=>v.y))],u={x:l,y:h,w:Math.min(1e6,...s.map(v=>v.x+v.w))-l,h:Math.min(1e6,...s.map(v=>v.y+v.h))-h};if(u.w<8||u.h<8)return!1;const c={element:e,box:u,masks:El(i.masks,s,u),ops:[],on:i.solid};n&&(c.slides=n.slides,this.paged.push(c),this.plates.has(n.window)||this.plates.set(n.window,this.plate(n.slides,u,i)),c.on=this.plates.get(n.window)??i.solid);const d=new qt(0);if(this.mover=c,this.slid=a,this.place(e,t,this.boxOf(o),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},c.ops=d.flat([]).filter(v=>v.alpha>.02),this.tidy(c.ops),!c.ops.length)return!0;if(u.h>this.scroller.view*1.6){const[v,f]=[Math.min(...c.ops.map(w=>w.y)),Math.max(...c.ops.map(w=>w.y+w.h))],g=Math.max(u.y,v+a.y-160);[u.h,u.y]=[Math.min(u.y+u.h,f+a.y+160)-g,g]}this.movers++;const p=parseInt(t.zIndex),m=new qt(Number.isNaN(p)?0:p);return(m.z<0?i.context.under:i.context.over).push(m),m.flow.push({...this.common(u,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Xt,mover:c}),!0}tidy(e){const t=n=>Math.round(n*64)/64,i=new Set;for(const n of e)for(const a of[n,...n.clips,...n.masks??[],...n.kind==="text"?[...n.lines,n.over]:[]])if(!(!a||i.has(a))){i.add(a);for(const o of["x","y","w","h","baseline"])typeof a[o]=="number"&&(a[o]=t(a[o]))}}rows=new Map;alone=null;ride(e,t,i,n){const a=i.clips.filter(f=>!f.turn),o=this.boxOf(n.window.getBoundingClientRect()),[s,l]=[Math.max(o.x,...a.map(f=>f.x)),Math.max(o.y,...a.map(f=>f.y))],h={x:s,y:l,w:Math.min(o.x+o.w,...a.map(f=>f.x+f.w))-s,h:Math.min(o.y+o.h,...a.map(f=>f.y+f.h))-l};if(this.mover||i.turn||this.movers>=ul||h.w<40||h.h<24)return!1;this.movers++;const{window:u,slides:c,alone:d}=n,p=this.slot(c,h),m=(f,g,w)=>{const S=d?wy(f):()=>{},[_,y]=[u.getBoundingClientRect(),f.getBoundingClientRect()],x=My(n,f),E=new qt(0),M={element:d?f:e,box:{...h},masks:El(i.masks,a,h),ops:[],on:i.solid,slides:g};this.mover=M,this.slid={x:y.left-_.left-x.x,y:y.top-_.top-x.y},M.ride={window:u,ref:f,rest:x,alone:d,size:{w:y.width,h:y.height},slides:g.map(I=>this.boxOf(I.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[T,A,R]=[this.solids.length,this.cuts.length,this.links.length];w({...i,clips:[],held:[],masks:void 0,context:E,layer:E}),this.mover=null,this.slid={x:0,y:0},S();for(const I of[...this.solids.slice(T),...this.cuts.slice(A)])I.ride=M;M.ops=E.flat([]).filter(I=>I.alpha>.02);const P=new Set([...M.ride.slides,...this.solids.slice(T),...this.links.slice(R)]);for(const I of P)for(const D of["x","y","w","h"])I[D]=Math.round(I[D]*64)/64;return this.tidy(M.ops),M.ops.length?(this.paged.push({...M,element:e,slides:c,box:d?p:M.ride.slides[0]}),M):null},v=f=>{f&&i.layer.flow.push({...this.common(f.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Xt,mover:f})};if(!d)v(m(c[0],c,f=>this.inside(e,t,f)));else{const f=c.map(g=>({mover:m(g,[g],w=>{this.alone=g,this.walk(g,w),this.alone=null}),z:parseInt(ve(g).zIndex)||0}));for(const{mover:g}of f.sort((w,S)=>w.z-S.z))v(g)}return!0}slot(e,t){const i=e.map(h=>{const u=this.boxOf(h.getBoundingClientRect()),[c,d]=[Math.max(u.x,t.x),Math.max(u.y,t.y)],p={x:c,y:d,w:Math.max(0,Math.min(u.x+u.w,t.x+t.w)-c),h:Math.max(0,Math.min(u.y+u.h,t.y+t.h)-d)};return{seen:p,much:p.w*p.h*parseFloat(ve(h).opacity)}}),n=Math.max(...i.map(h=>h.much)),{x:a,y:o,w:s,h:l}=(i.find(h=>h.much>n*.9)??i[0]).seen;return{x:Math.round(a),y:Math.round(o),w:s,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const n=e[0].getBoundingClientRect(),a=p=>{for(let m=p;m;){const[v,f]=[m.getBoundingClientRect(),ve(m)];if(v.width<n.width*.85||v.height<t.h*.8)return null;const g=this.surface(f,i.behind);if(g.filled||g.lined||g.shadow)return m;const w=[...m.children].filter(S=>S.getClientRects().length);m=w.length===1?w[0]:void 0}return null},o=e.map(a);if(!o[0])return null;const s=p=>{if(!p)return"";const m=ve(p),{width:v,height:f}=p.getBoundingClientRect();return[Math.round(v),Math.round(f),m.backgroundColor,m.backgroundImage,m.border,m.borderRadius,m.boxShadow,m.opacity].join("|")};if(o.some(p=>s(p)!==s(o[0])))return null;const[l,h]=[ve(o[0]),o[0].getBoundingClientRect()],u={x:t.x+h.left-n.left,y:t.y+h.top-n.top,w:h.width,h:h.height},[c,d]=[{...i},ro(l,u)];this.raise(o[0],l,u,d,c,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,u,d,c,o[0]);for(const p of o)this.faces.add(p);return c.solid===i.solid?null:c.solid}lies(e){const t=this.boxOf(e.getBoundingClientRect());this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(o=>o.element.contains(e)),n=i?.slides.find(o=>o.contains(e));if(!i||!n)return t;const a=this.boxOf(n.getBoundingClientRect());return i.ride?.alone&&a.w&&([t.w,t.h]=[t.w/a.w*i.box.w,t.h/a.h*i.box.h]),{...t,x:i.box.x+t.x-a.x,y:i.box.y+t.y-a.y}}beats(e){if(this.mover||this.movers>=zy||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=ul||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const a=Math.min(40,10+n.h*.5),o=[...t.position==="absolute"?i.held:i.clips].filter(A=>!A.turn),[s,l]=[Math.max(n.x-a,...o.map(A=>A.x)),Math.max(n.y-a,...o.map(A=>A.y))],h={x:s,y:l,w:Math.min(n.x+n.w+a,...o.map(A=>A.x+A.w))-s,h:Math.min(n.y+n.h+a,...o.map(A=>A.y+A.h))-l};if(h.w<4||h.h<4)return!1;const{source:u,pictures:c,moving:d}=this,p={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let m=null;const v={x:n.x+this.left,y:n.y},f={element:e,box:h,at:{...n},masks:void 0,ops:[],on:i.solid,again:()=>{zr(u.doc),m??=new rh(u,c,d);const A=Uu(u.settings.dark,()=>m.part(e,p));return{...A,dx:A.x+m.left-v.x,dy:A.y-v.y}}},g=new qt(0);this.mover=f,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:g,layer:g},{...i,context:g,layer:g},t.position!=="static",t.position==="absolute"),this.mover=null,f.ops=g.flat([]);const w=240,S=f.ops.flatMap(A=>A.alpha>.02?[Br(A)]:[]).filter(A=>A.w>0&&A.h>0&&A.x>h.x-w&&A.y>h.y-w&&A.x+A.w<h.x+h.w+w&&A.y+A.h<h.y+h.h+w),[_,y]=[Math.max(Math.min(h.x,...S.map(A=>A.x-8)),...o.map(A=>A.x)),Math.max(Math.min(h.y,...S.map(A=>A.y-8)),...o.map(A=>A.y))],[x,E]=[Math.min(Math.max(h.x+h.w,...S.map(A=>A.x+A.w+8)),...o.map(A=>A.x+A.w)),Math.min(Math.max(h.y+h.h,...S.map(A=>A.y+A.h+8)),...o.map(A=>A.y+A.h))];Object.assign(h,{x:_,y,w:x-_,h:E-y}),f.masks=El(i.masks,o,h),this.movers++;const M=parseInt(t.zIndex),T=new qt(Number.isNaN(M)?0:M);return(T.z<0?i.context.under:i.context.over).push(T),T.flow.push({...this.common(h,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Xt,mover:f}),!0}drawing(e,t){if(!this.drawn)return Zu(e,t);const i=`${ve(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const a=Zu(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=ve(e),n=this.boxOf(e.getBoundingClientRect()),a=new qt(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0,dx:0,dy:0})},this.place(e,i,{...n},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",i.position==="absolute"),{ops:a.flat([]).filter(o=>o.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const{view:e}=this.scroller;this.scroller.height>e*yl&&this.source.first&&this.source.last&&(this.span={from:-e*yl*.3,to:e*yl*.5});const t={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,t),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(t),this.raw=this.page.flat([]),this.reach=this.across(),this.menus.length&&this.lay(),this.hangs.length&&this.hang();const{width:i,height:n}=this.scroller;for(const o of this.raw)o.kind!=="fill"||o.paint.includes("gradient(")||o.masks||o.alpha<1||o.turn||o.element&&(Hi.has(o.element)||ve(o.element).position==="fixed")||o.w<i*.97||o.h<n*.92||o.clips.some(s=>s.h<n*.92)||(this.background=bn(o.paint,this.background));const a=this.raw.filter(o=>o.kind==="fill"&&!o.paint.includes("gradient(")&&Xu(o.paint)&&!o.masks&&o.alpha===1&&!o.turn&&!o.mover&&o.h>n*.92&&o.w>120&&o.w<i*.97);for(const{paint:o}of a)a.filter(s=>s.paint===o).reduce((s,l)=>s+l.w,0)>i*.96&&(this.background=o);return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==Ue.doc.body;i=i.parentElement)for(const n of i.parentElement.children){const a=n.getBoundingClientRect();n===i||a.height<8||a.top>=60||(a.height<180&&a.width>200?(this.offset.y=this.tucked(n,a),this.walk(n,e),this.offset.y=0):a.height>this.scroller.view*.9&&this.behind(n,a,e))}this.offset.y=t}behind(e,t,i){const{scroller:n}=this,a=t.width>120&&t.width<n.width*.4,o=t.width>n.width*.97;if(!a&&!(o&&!e.matches(tn)&&this.free()))return;const s=new qt(o?-1:0);(o?i.context.under:i.context.over).push(s),this.pinned=!0;const l=this.solids.length;this.walk(e,{...i,context:s,layer:s}),this.pinned=!1;for(const u of[...s.flat([]),...this.solids.slice(l)])this.outside.add(u);if(o){const u=Math.round(n.view*.3),c=s.flat([]).at(-1),d=Dt(this.background).map(p=>Math.round(p*255)).join(" ");c&&s.over.push(Object.assign(new qt(1e9),{flow:[{...c,kind:"fill",x:0,y:n.view-u,w:n.width,h:u+1,clips:[],masks:void 0,alpha:1,turn:null,filter:"",blend:"",r:Xt,mover:void 0,paint:`linear-gradient(rgb(${d} / 0), rgb(${d}))`}]}))}const h=!/fixed|absolute/.test(ve(e).position);if(a&&h)for(const u of s.flat([]))u.kind==="fill"&&u.h>n.view*.9&&u.x<t.left+2&&u.w>t.width-2&&(u.h=Math.max(u.h,n.height))}held=[];outside=new Set;free(){const{scroller:e}=this;return!this.page.flat([]).some(t=>t.alpha>.2&&t.y<e.view*.6&&t.y+t.h>100&&t.w>40&&t.h>8&&t.kind!=="shadow"&&!(t.kind==="fill"&&(at(t.paint)||/gradient\(.*[, /]0\)/.test(t.paint))))}span=null;lane=null;banner=[];row=new Set;bar(e,t){const i=this.raw.filter(c=>c.kind!=="shadow"&&c.alpha>.1&&c.y>=t&&c.y+c.h<t+130&&c.w<this.scroller.width*.5).filter(c=>c.kind==="text"||c.kind==="image"||c.kind==="ring"),n=[i.filter(c=>c.x<8),i.filter(c=>c.x+c.w>e-8)].map((c,d)=>{if(!c.some(f=>d?f.x+f.w>e+2:f.x<-2))return null;const p=new Set(c);for(const f of p)for(const g of i)Math.max(f.x-g.x-g.w,g.x-f.x-f.w)<48&&g.y<f.y+f.h&&g.y+g.h>f.y&&p.add(g);const m=[...p],v={x:Math.min(...m.map(f=>f.x)),y:Math.min(...m.map(f=>f.y)),w:0,h:0};return v.w=Math.max(...m.map(f=>f.x+f.w))-v.x,v.h=Math.max(...m.map(f=>f.y+f.h))-v.y,{box:v,by:d?e-28-v.x-v.w:28-v.x,group:p}}),[a,o]=n;if(!a&&!o)return;const s=i.filter(c=>!a?.group.has(c)&&!o?.group.has(c)&&c.x<e&&c.x+c.w>0),l=n.filter(c=>c!==null),[h,u]=[a?28+a.box.w+20:0,o?e-28-o.box.w-20:e];if(!(h>u||s.some(c=>l.some(({box:d})=>c.y<d.y+d.h&&c.y+c.h>d.y)&&(c.x<h-20||c.x+c.w>u+20))))for(const{box:c,by:d}of l){const p=new Set,m=v=>v.x>c.x-26&&v.x+v.w<c.x+c.w+26&&v.y>c.y-26&&v.y+v.h<c.y+c.h+26;this.each(this.raw,v=>{m(v)&&p.add(v)},v=>v);for(const v of p)v.x+=d}}finish(e,t,i){const{settings:n,scroller:a,scope:o,source:s}=this,l=this.boxOf(o.getBoundingClientRect());let h=Math.round(o===a.root?this.lane?.to??a.height:l.y+l.h),u=s.first||o===a.root?0:l.y;const c=s.first&&!s.last&&a.most<4;for(const y of this.raw)!y.element||y.mover||!this.backdrops.some(x=>x.contains(y.element))||(y.kind==="fill"&&y.w>a.width*.95&&y.h>a.view*.85?([y.y,y.h]=[0,Math.max(h,y.h)],y.clips=y.clips.filter(x=>x.w<a.width*.9||x.h<a.view*.85)):y.kind==="image"&&y.h>a.view*.6&&h>y.y+y.h+40&&!y.masks&&y.src&&/svg/.test(y.src.slice(0,40))&&(y.masks=[{x:y.x,y:y.y,w:y.w,h:y.h,r:Xt,turn:null,paint:"linear-gradient(#000 70%, transparent)",fit:{size:"auto",position:"0% 0%",repeat:"repeat"}}]));if(!s.first||!s.last){const y=this.raw.filter(M=>M.alpha>.1&&(M.kind==="text"||M.kind==="ring"||M.kind==="image"&&M.h<a.view*.9)),[x,E]=[Math.min(...y.map(M=>M.y)),Math.max(...y.map(M=>M.y+M.h))];(!s.first||c)&&Number.isFinite(x)&&(u=Math.max(u,x-72)),Number.isFinite(E)&&(h=Math.min(h,Math.round(E+(s.last?48:72))))}const d=i-Math.round(u);this.shift(this.raw,Math.round(t+this.anchor()),d),h+=this.extra;let p=s.first&&!c?h+d:this.fold(i,h+d);const m=this.banner.filter(y=>y.w>e&&this.scenery(y)).map(y=>({...y}));for(const y of this.banner){if(y.w<=e)continue;const x=(e-24)/y.w;if(m.some(M=>Math.abs(M.y-y.y)<40&&Math.abs(M.h-y.h)<80)){y.x=(e-y.w)/2;continue}const E=y.y+y.h;Object.assign(y,{x:12,w:y.w*x,h:y.h*x}),s.last&&E>p-40&&!this.raw.some(M=>M!==y&&M.alpha>.1&&(M.kind==="text"||M.kind==="image")&&M.y+M.h>y.y+y.h)&&(p=Math.round(Math.max(y.y+y.h+24,p-(E-y.y-y.h))))}s.first&&a.width>=768&&this.bar(e,i);const[v,f]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],g=this.raw.filter(y=>a.width>=768&&y.kind!=="fill"&&y.w<220&&y.h<220&&!this.row.has(y)&&(y.x+y.w<=v+1||y.x>=f-1)),w=new Set(g.filter(y=>y.x<-2||y.x+y.w>e+2)),S=[...w];for(const y of w)for(const x of g)Math.max(y.x-x.x-x.w,x.x-y.x-y.w)<30&&Math.max(y.y-x.y-x.h,x.y-y.y-y.h)<24&&w.add(x);if(w.size>S.length*2)for(const y of[...w])S.includes(y)||w.delete(y);const _=this.raw.filter(y=>y.x<e&&y.x+y.w>0&&y.y<p&&y.y+y.h>i&&!w.has(y));if(this.cuts=this.cuts.filter(y=>!w.has(y.op)),!s.first||!s.last){const y={x:-10,y:i,w:e+20,h:p-i,r:Xt,turn:null};for(const x of _)(x.y<i||x.y+x.h>p)&&(x.clips=[...x.clips,y])}return this.under(),this.level(e,i,p),this.laid(_),{from:i,to:p,shift:d,doc:s.doc,background:this.background,ground:Dt(this.background),ops:_,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(o,e,i,p),notes:n.names===!1?[]:this.notes(o,e),find:y=>{const x=s.doc.querySelector(y),E=x&&this.boxOf(x.getBoundingClientRect());return E&&E.w>0?E:null},remarks:this.remarks,scene:this.staged||Qa.length>0,known:this.span&&{from:a.top+this.span.from,to:a.top+this.span.to}}}beyond(e,t){let[i,n]=[0,0];for(const a of this.raw){if(a.kind!=="text"&&a.kind!=="image"||a.alpha<.5||a.w>this.scroller.width*.9)continue;const o=Math.min(a.h,400)*a.w;i+=o,(a.x+a.w>t+4||a.x<e-4)&&(n+=o)}return i?n/i:0}tuck(e,t){for(const i of this.raw){const{mover:n}=i;if(!n?.again||!n.at||n.masks||i.w>(t-e)*.6)continue;const a=Math.min(0,t-12-i.x-i.w)||Math.max(0,e+12-i.x);if(a){i.x+=a;for(const o of new Set([n.box,n.at]))o.x+=a}}}slight(){return this.scroller.most<4&&this.raw.filter(e=>e.kind==="text"||e.kind==="image"||e.kind==="ring").length<6}scenery(e){const t=e.live&&An(e.live)?e.live:this.pictures.get(e.src);if(!t)return!e.live&&!!e.src&&!/svg/.test(e.src.slice(0,60))&&!/\.svg/.test(e.src);const i=24,n=Object.assign(document.createElement("canvas"),{width:i,height:i}).getContext("2d",{willReadFrequently:!0});try{n.drawImage(t,0,0,i,i);const{data:a}=n.getImageData(0,0,i,i);let o=0;for(let l=3;l<a.length;l+=4)a[l]>90&&o++;const s=Array.from({length:i},(l,h)=>[h*i,h*i+i-1]).flat().filter(l=>a[l*4+3]>90).length;return o>i*i*.55||o>i*i*.4&&s>i}catch{return!1}}ground(e){for(let i=e;i;i=i.parentElement){const n=ve(i).backgroundColor;if(at(n))continue;const{width:a,height:o}=i.getBoundingClientRect();if(a>2&&o>2||i===Ue.doc.body||i===Ue.doc.documentElement)return n}const t=ve(Ue.doc.body).backgroundColor;return at(t)?ve(Ue.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen||this.staged)return{from:0,to:e};let t=[];for(const x of this.raw){if(x.alpha<.25||x.w>e*.9&&!x.mover?.ride||x.y+x.h<=0||x.kind==="image"&&x.live?.tagName==="CANVAS"&&!x.live.hasAttribute("width")&&x.live.width===300&&x.live.height===150||x.kind!=="text"&&x.kind!=="image"&&x.kind!=="ring"&&!x.mover)continue;const E=x.turn?no(x,x.turn):x;let[M,T]=[E.x,E.x+E.w];for(const R of x.clips.map(P=>P.turn?no(P,P.turn):P))[M,T]=[Math.max(M,R.x),Math.min(T,R.x+R.w)];if(T-M<2)continue;const A=x.kind==="ring"||x.clips.some(R=>this.frames.has(R))?0:Math.min(x.h,400)*(T-M);t.push({from:M,to:T,y:x.y,much:A,text:x.kind==="text",op:x,off:x.h>24&&(x.mover?.ride?x.mover.ride.slides.some(R=>R.x+R.w>e+8):!x.mover&&x.x+x.w>e+8)&&T>e-2})}if(!t.length)return{from:0,to:e};if(this.scroller.most<4&&this.source.last&&this.raw.some(x=>(x.kind==="image"||x.mover)&&x.alpha>.4&&x.w>e*.6&&x.h>this.scroller.view*.6))return{from:0,to:e};const i=t.filter(x=>x.op.alpha>.4&&x.op.h>6);if(this.scroller.most<4&&this.source.last&&i.some(x=>x.from<e*.12)&&i.some(x=>x.to>e*.88))return{from:0,to:e};const n=this.source.last&&this.source.first&&this.scroller.most<this.scroller.view*.3?0:.02,a=(x,E)=>{let M=0;const T=x.reduce((R,P)=>R+P.much,0),A=[...x].sort((R,P)=>E(R)-E(P));return E(A.find(R=>(M+=R.much)>T*n)??A[0])},o=t.filter(x=>x.off);let s=null;if(o.length){const x=I=>o.some(D=>I.y+I.op.h>D.y-4&&I.y<D.y+D.op.h+4),E=t.filter(I=>!x(I)),M=I=>I.op.mover?.ride?.slides[0]?.x??-1,T=o.some(I=>M(I)>=0),A=E.filter(I=>I.text&&(T||I.from<Math.min(...o.map(D=>D.from))-110)),[R,P]=A.length?[a(A,I=>I.from),-a(A,I=>-I.to)]:[0,e];if(A.length>3&&Math.abs(R+P-e)/2<e*.1){const I=F=>(F.from>P||F.to<R)&&o.some(B=>F.y>B.y&&F.y<B.y+B.op.h+260);this.row=new Set(t.filter(F=>x(F)||I(F)).map(F=>F.op)),t=E.filter(F=>!I(F));const D=Math.min(...o.map(F=>M(F)>=0?M(F):F.from)),k=R-D;(D>40||T)&&k>60&&(s=[D-24,P+k+24])}}const l=t.filter(x=>x.text),h=l.length?-a(l,x=>-x.to)-a(l,x=>x.from):e;this.banner=this.raw.filter(x=>x.kind==="image"&&x.y>this.scroller.height-this.scroller.view&&x.w>h*1.35&&Math.abs(x.x+x.w/2-e/2)<20);for(const x of this.banner){const E=t.findIndex(M=>!M.text&&M.y===x.y&&M.to-M.from>h);E>=0&&t.splice(E,1)}let[u,c]=[a(t,x=>x.from),-a(t,x=>-x.to)];const d=t.reduce((x,E)=>x+E.much,0);for(const x of[!0,!1]){const E=t.filter(P=>P.much).sort((P,I)=>x?P.from-I.from:I.to-P.to);let[M,T]=[0,x?-1/0:1/0];const A=E.findIndex(P=>isFinite(T)&&(x?P.from-T:T-P.to)>120||P.text||P.to-P.from>e*.12?!0:(M+=P.much,T=x?Math.max(T,P.to):Math.min(T,P.from),!1));if(A<1||M>d*.06||this.scroller.most<this.scroller.view)continue;const R=E[A];(x?R.from-T:T-R.to)>120&&([u,c]=x?[Math.max(u,R.from),c]:[u,Math.min(c,R.to)])}const p=[];let m=null;for(const x of[...t].sort((E,M)=>E.y-M.y||E.from-M.from))x.text?m&&Math.abs(x.y-m.y)<2&&x.from>=m.to-4&&x.from-m.to<m.h*.6?m.to=Math.max(m.to,x.to):p.push(m={from:x.from,to:x.to,y:x.y,h:x.op.h}):p.push(x);for(let x=0;x<3;x++)for(const E of p)E.from<u&&E.to>u+20&&(u=E.from),E.to>c&&E.from<c-20&&(c=E.to);for(const x of t)x.text&&x.op.h>90&&x.op.alpha>.5&&x.to<e+2&&x.from>-2&&([u,c]=[Math.min(u,x.from-24),Math.max(c,x.to+24)]);s&&([u,c]=[Math.min(u,s[0]),Math.max(c,s[1])]);const v=this.scroller.view,f=this.raw.find(x=>(x.kind==="image"||x.kind==="fill"&&/url\(/.test(x.paint))&&!x.mover&&x.alpha>.5&&x.y<v*.3&&x.w>e*.97&&x.h>v*.5&&x.h<v*1.6),g=x=>!!x&&(ve(x).position==="fixed"||g(x.parentElement));if(f&&this.source.first&&e>=768&&!g(f.element??(f.kind==="image"?f.live:null))){const x=E=>E.w>14&&E.h>14&&E.w<e*.5&&E.y>90&&E.y+E.h<f.y+f.h+40&&E.x>-E.w*.3&&E.x+E.w*.7<e&&(E.x+E.w*.6<u||E.x+E.w*.4>c);t.filter(E=>!E.text&&E.op!==f&&E.op.alpha>.4&&x(E.op)).length+this.links.filter(x).length&&([u,c]=[0,e])}const[w,S]=[u,c],_=x=>x<160||x>this.scroller.height-160?e*.06:4;for(const x of t)x.from<u&&x.from>w-_(x.y)&&(u=x.from),x.to>c&&x.to<S+_(x.y)&&(c=x.to);for(const x of this.raw)x.kind!=="fill"||x.alpha<.5||x.w<160||x.h<160||x.w>e*.5||x.x>=u&&x.x+x.w<=c||x.paint.includes("gradient(")||bn(x.paint,this.background)===bn(this.background,this.background)||t.filter(E=>E.text&&E.from>=x.x&&E.to<=x.x+x.w&&E.y>=x.y&&E.y<=x.y+x.h).length>3&&([u,c]=[Math.min(u,x.x),Math.max(c,x.x+x.w)]);if(this.source.first&&this.source.last&&e>=768)for(const x of Ue.doc.querySelectorAll("nav,aside")){const E=x.getBoundingClientRect();E.height<this.scroller.view*.6||E.width<100||E.width>e*.25||E.left<-2||E.right>e+2||E.left>e*.08&&E.right<e*.92||E.left>=u&&E.right<=c||t.filter(M=>M.text&&M.op.alpha>.4&&M.from>=E.left-2&&M.to<=E.right+2&&M.op.element&&x.contains(M.op.element)).length>3&&([u,c]=[Math.min(u,E.left),Math.max(c,E.right)])}if(this.source.first&&this.source.last&&e>=768)for(const x of[!0,!1]){const E=this.links.filter(A=>A.y<this.scroller.view&&A.w>12&&A.h>8&&A.h<72&&A.w<e*.25&&A.x>=-2&&A.x+A.w<=e+2&&(x?A.x+A.w*.5<u:A.x+A.w*.5>c)&&(A.element.textContent.trim().length>1||!!A.element.getAttribute("aria-label"))),M=new Set(E.map(A=>Math.round(A.y/12)));if(M.size<3||E.length>M.size*3)continue;const T=x?Math.min(...E.map(A=>A.x))-16:Math.max(...E.map(A=>A.x+A.w))+16;Math.abs(T-(x?u:c))>(c-u)*.6||(x?u=Math.min(u,T):c=Math.max(c,T))}c-u<e*.98&&this.banner.push(...this.raw.filter(x=>x.kind==="image"&&!!x.live&&!this.banner.includes(x)&&x.live.tagName==="CANVAS"&&x.w>e*.95&&x.h<this.scroller.view*.9&&x.y+x.h>this.scroller.height-160&&!l.some(E=>E.y>x.y&&E.y<x.y+x.h)));const y=this.anchor();return{from:Math.max(0,u)-y,to:Math.min(e,c)-y}}aside({left:e,right:t,top:i,bottom:n}){const{width:a,view:o}=this.scroller;return e>a-2||t<2||i>o-2||n<2}stays(e){if(e===this.scroller.root||e===Gu(this.scroller))return!0;if(!this.source.first||this.scroller.most>=4&&!this.staged)return!1;if(this.source.last&&this.onScreen)return!0;const t=i=>i.matches(tn)&&!(i.matches("[aria-live],[role=status]")&&i.textContent.trim()&&!i.matches("[class*=toast i]"))&&ve(i).display!=="none";return!t(e)&&![...e.children].some(t)}get onScreen(){return this.wholly()}get staged(){return this.scene??=(()=>{const{scroller:e}=this;if(e.inner||e.most<e.view||!this.source.last)return!1;const t=Ue.doc.createTreeWalker(this.scope,1,n=>ve(n).position==="fixed"||ve(n).display==="none"?2:1);let i=0;for(let n=t.nextNode(),a=0;n;n=t.nextNode()){if((n.matches("img,video,canvas,svg,iframe")||[...n.childNodes].some(o=>o.nodeType===3&&o.data.trim()))&&!n.matches("script,style,noscript,template")){const o=n.getBoundingClientRect();if(o.width>4&&o.height>4&&bl(n,o)!==0&&!n.closest("[id*=template]")&&++i>4)return!1}if(++a>4e3)return!1}return[...this.scope.querySelectorAll("*")].some(n=>{if(ve(n).position!=="fixed")return!1;const{width:a,height:o}=n.getBoundingClientRect(),s=l=>{const h=l.getBoundingClientRect();return h.width>40&&h.height>8&&(h.top>e.view*2||h.bottom<-e.view)};return a>e.width*.9&&o>e.view*.9&&!!n.textContent.trim()&&![...n.querySelectorAll("*")].slice(0,600).some(s)})})()}scene;wholly(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(ve(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=o=>{!o||n.has(o)||(n.add(o),t(o))};for(const o of e.flatMap(s=>s.mover?[s,...s.mover.ops]:[s]))if(a(o),o.mover&&(a(o.mover.box),a(o.mover.at??null),o.mover.masks?.forEach(a),o.mover.ride?.slides.forEach(a)),o.clips.forEach(a),o.masks?.forEach(a),o.kind==="text"){a(o.over),o.baseline=i(o.baseline);for(const s of o.lines)s.y=i(s.y)}this.solids.forEach(a),this.links.forEach(a);for(const{box:o}of this.paged)a(o);for(const o of this.cuts)a(o.op),o.cy=o.op.y+o.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(l=>l.lift>=3).map(l=>l.op)),n=this.raw.filter(l=>l.alpha>.1&&l.y<t&&l.y+l.h>e&&(l.kind==="text"||l.h<this.scroller.view*.5||l.kind==="image"&&l.w<this.scroller.width*.9)).map(l=>({top:l.y,bottom:l.y+l.h,title:i.has(l)})).sort((l,h)=>l.top-h.top),a=[];let o=e,s=!1;for(const l of n){const[h,u]=s?[to.titleMost,to.titleKept]:[to.most,to.kept];l.top-o>h&&a.push({at:o+u/2,by:l.top-o-u}),l.bottom>o&&([o,s]=[l.bottom,l.title])}return a.length?(this.folded=l=>a.reduce((h,{at:u,by:c})=>h-Math.min(c,Math.max(0,l-u)),l),this.each(this.raw,l=>{const h=this.folded(l.y);l.h=this.folded(l.y+l.h)-h,l.y=h},this.folded),this.folded(t)):t}folded=e=>e;under(){const e=new Map(this.raw.map((o,s)=>[o,s])),t=this.raw.filter(o=>o.kind==="fill"&&!o.mover&&o.w*o.h>4e3&&o.alpha>.9&&!o.turn&&Xu(o.paint));if(!t.length)return;const i=(o,s,l,h)=>t.some(u=>{if(e.get(u)<=s||h&&(!u.element||h.contains(u.element)))return!1;let[c,d,p,m]=[u.x,u.y,u.x+u.w,u.y+u.h];for(const g of u.clips)[c,d,p,m]=[Math.max(c,g.x),Math.max(d,g.y),Math.min(p,g.x+g.w),Math.min(m,g.y+g.h)];const v=Math.min(p,o.x+o.w)-Math.max(c,o.x),f=Math.min(m,o.y+o.h)-Math.max(d,o.y);return v>0&&f>0&&v*f>o.w*o.h*l});this.cuts=this.cuts.filter(o=>o.ride||!i(o.op,e.get(o.op)??1/0,.4));const n=new Map;this.raw.forEach((o,s)=>o.element&&!n.has(o.element)&&n.set(o.element,s));const a=new Map(this.solids.map(o=>[o,null]));for(const o of n.keys()){const s=this.solidOf.get(o);s&&a.get(s)===null&&a.set(s,o)}this.solids=this.solids.filter(o=>{const s=a.get(o);return o.ride||!s||!i(o,n.get(s),.85,s)})}level(e,t,i){const n=c=>!!c.ride||c.x>=-1&&c.x+c.w<=e+1&&c.y>=t-1&&c.y+c.h<=i+1;this.links=this.links.map(c=>c.y+c.h>t&&c.y<i?c:{...c,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),o=this.solids.filter(c=>c.kind==="cell"),[s,l]=[Math.min(...o.map(c=>c.lift)),Math.max(...o.map(c=>c.lift))];for(const c of this.solids)c.kind==="cell"&&(c.lift=l-s<.02?0:this.pieces.cell((c.lift-s)/(l-s),c.w)),c.lift*=a;for(const c of this.cuts)c.lift*=a;this.solids=this.solids.filter(c=>c.lift>.3&&n(c));const h=new Set(this.solids),u=c=>{for(;c&&!h.has(c);)c=c.on;return c};for(const c of this.solids){const d=c.on=u(c.on);c.base=d?.top??0,c.top=Math.round((c.base+c.lift)*4)/4,c.cy=d?.cy??c.y+c.h/2,c.delay=d?.delay??c.x/e*.8}this.cuts=this.cuts.filter(c=>c.ride||n(c.op));for(const c of this.cuts)c.on=u(c.on),c.on?Object.assign(c,{cy:c.on.cy,delay:c.on.delay}):c.delay=c.op.x/e*1.1;for(const c of[...this.solids,...this.cuts]){if(!c.ride)continue;const{box:d,ride:p}=c.ride;c.cy=c.ride.on?.cy??d.y+d.h/2,c.delay=c.ride.on?.delay??Math.min(.5,c.delay),"op"in c?p.cuts.push(c):p.solids.push(c)}this.solids=this.solids.filter(c=>!c.ride),this.cuts=this.cuts.filter(c=>!c.ride)}laid(e){const t=new Set(this.cuts.map(c=>c.op)),i=new Map,n=new Map(e.map((c,d)=>[c,d]));e.forEach((c,d)=>c.element&&!i.has(c.element)&&i.set(c.element,d));const a=c=>(c.kind==="image"?!c.live:c.kind!=="fill"||!c.pane)&&!c.mover&&!c.blend&&!c.group&&!c.masks&&c.alpha>.3,o=(c,d)=>Math.max(0,Math.min(c.x+c.w,d.x+d.w)-Math.max(c.x,d.x))*Math.max(0,Math.min(c.y+c.h,d.y+d.h)-Math.max(c.y,d.y))/(c.w*c.h),s=e.filter(c=>c.kind==="image"&&c.w*c.h>12e4&&c.alpha>.5&&!c.blend&&!t.has(c));this.cuts=this.cuts.filter(c=>c.op.kind!=="image"||!s.some(d=>n.get(d)>(n.get(c.op)??1/0)&&o(c.op,d)>.1&&o(c.op,d)<.97));const l=this.cuts.filter(c=>c.op.kind==="text"&&!c.op.turn&&c.op.h>30&&c.lift>2),h=[];for(const[c,d]of e.entries()){if(!a(d)||d.w*d.h>12e4||d.w*d.h<40||t.has(d)||!d.element)continue;const p=d.turn?no(d,d.turn):d;if(d.clips.filter(_=>!_.path).map(_=>_.turn&&d.turn?{...no(_,_.turn),turn:null}:_).some(_=>_.turn||p.x<_.x-1||p.y<_.y-1||p.x+p.w>_.x+_.w+1||p.y+p.h>_.y+_.h+1))continue;const m=this.solidOf.get(d.element),v=d.kind==="text";let f=0,g=null,w=null,S=-1;if(!m&&!d.turn&&(v||d.kind==="image"&&Math.min(d.w,d.h)>=14)){const _=v?{...d,y:d.y+d.h*.2,h:d.h*.6}:d,y=$u(_,this.solids,x=>(i.get(x.element)??1/0)<c&&(!v||!x.element.contains(d.element)),v?6:4);y&&([f,g,S]=[y.top,y,y.element.contains(d.element)?y.link:-1])}for(const _ of l){if((n.get(_.op)??1/0)>c||_.op.element===d.element||p.h>_.op.h*.6||o(p,_.op)<.35)continue;const y=(_.on?.top??0)+_.lift;y>f&&([f,g]=[y,_])}if(g)for(const _ of h)o(p,_.box??_.op)>.5&&(f=Math.max(f,_.lift-.35));if(v&&!g&&!d.turn&&d.h<60)for(const _ of this.solids){const y=_.y-d.y-d.h*.82,x=_.top-_.base;if(y<-d.h*.2||y>x*2||Math.min(_.x+_.w,d.x+d.w)-Math.max(_.x,d.x)<Math.min(d.w*.5,12)||_.element.contains(d.element)||_.on&&!_.on.element.contains(d.element))continue;const E=x-Math.max(0,y)/2;E>f+.5&&([f,g,w]=[E,_,_.on])}g&&h.push({op:d,box:p,over:!0,low:!0,lift:f+.6,on:w,cy:g.cy,delay:g.delay,link:S})}this.cuts.push(...h);const u=new Set(h.filter(c=>c.op.kind!=="text").map(c=>c.op.element));u.size&&(this.solids=this.solids.filter(c=>!u.has(c.element)))}styleOf(e){const t=ve(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(n,a)=>{if(typeof a=="string"&&a in i)return i[a];if(a==="webkitTextFillColor"&&i.color&&n.webkitTextFillColor===n.color)return i.color;const o=Reflect.get(n,a,n);return typeof o=="function"?o.bind(n):o}}):t}walk(e,t){if(Tp(e)||Va.has(e)||e.matches(Ry)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const{position:n}=i,a=this.mover?null:pl(e,i),o=Mn.has(e)&&e.matches("header,nav,:has(header,nav)");if(!(or&&or.hung.contains(e)&&or.panels.some(m=>e.contains(m)))&&(a||this.moving.slides.has(e)&&!o)&&!this.rows.has(e)&&this.slide(e,i,t,a)||(qx(e)||this.beats(e))&&this.patch(e,i,t))return;const s={...t};(this.moving.idle.has(e)||En(e)&&[...this.moving.idle,...this.moving.slides].some(m=>e.contains(m)))&&(s.idle=!0);const l=e.getBoundingClientRect();if(this.span&&l.height>0&&(l.top>this.span.to||l.bottom<this.span.from)&&n!=="fixed")return;const h=this.boxOf(l);if((n==="sticky"||wl.has(e))&&l.height<160&&l.width>200&&!e.childElementCount&&!e.textContent.trim())return;const u=n!=="static",c=n==="absolute"||n==="fixed";u&&n!=="fixed"&&this.scroller.top<8&&l.top<60&&l.bottom>4&&l.height<180&&l.width>this.scroller.width*.6&&Mn.set(e,l.top);const d=n==="relative"&&i.transform!=="none"&&Mn.has(e)?Mn.get(e)-l.top-this.scroller.top:0;if(d>4&&d<=l.height+4){const m=this.offset.y;this.offset.y+=d,this.place(e,i,this.boxOf(l),s,t,u,c),this.offset.y=m;return}const p=!this.mover&&Ml.get(e);if(p&&!s.turn&&!this.inWindow(e.parentElement??e)&&bl(e,l)===0){const{slid:m}=this;this.slid={x:m.x+l.left-p.x,y:m.y+l.top+this.scroller.top-p.y},this.place(e,i,this.boxOf(l),s,t,u,c),this.slid=m;return}if(!(n==="fixed"&&!this.framing&&!this.pinned&&!this.staged&&this.scroller.most<4&&l.width>40&&l.height>40&&this.aside(l)&&![...e.querySelectorAll("a,button,img,svg,p")].some(m=>!this.aside(m.getBoundingClientRect())))){if(n==="fixed"&&!this.framing&&or?.hung!==e&&!this.stays(e)){if(this.pinned)return this.place(e,i,h,s,t,u,c);if(this.opens(e,l)){const w=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(l),s,t,u,c),this.pinned=!1,this.offset.y=w;return}if(this.backdrop(e,i,l)){const w=this.offset.y;return this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(l),{...s,solid:null},t,u,c),this.pinned=!1,this.offset.y=w,void this.backdrops.push(e)}if(this.revealed(e,l)){const w=this.offset.y;this.offset.y=this.scroller.height-this.scroller.view,this.pinned=!0,this.place(e,i,this.boxOf(l),s,t,u,c),this.pinned=!1,this.offset.y=w;return}if(this.pinnedUp(e,l))return void this.hangs.push([e,s]);if(this.leads(e,i,l))return void this.menus.push([e,s]);const m=this.dock(e,i,l);if(m)return void this.menus.push([m,s]);const v=l.top+this.tucked(e,l),f=l.width>=16&&l.height>=16&&l.height<=120&&i.pointerEvents!=="none"&&(e.matches("a,button,img,svg")||!!e.querySelector("a,button"))&&l.left>=0&&l.right<=this.scroller.width;if(e.matches(Yu)||e.childElementCount<3&&e.querySelector(`:scope>:is(${Yu})`)){if(l.width<8||l.height>this.scroller.view*.9)return;const w=this.offset.y;[...Ue.doc.querySelectorAll("[aria-expanded=true]")].some(S=>{for(let _=S;_;_=_.parentElement)if(ve(_).position==="fixed")return!0;return!1})&&(this.offset.y=0),this.place(e,i,this.boxOf(l),s,t,u,c),this.offset.y=w;return}if(v>60||l.height>180&&!Vu.has(e)||l.width<200&&!f||i.visibility==="hidden"||!this.source.first)return;Vu.add(e),this.scroller.top<8&&parseFloat(i.opacity)>=.95&&Sl.add(e),this.held.push(e);const g=this.offset.y;this.offset.y=this.tucked(e,l),h.y=l.top+this.offset.y,this.place(e,i,h,s,t,u,c),this.offset.y=g;return}if(n==="fixed"&&!this.framing&&!this.pinned&&!this.staged&&l.width<240&&l.height<90&&l.top>this.scroller.view*.8&&(l.right<this.scroller.width*.16||l.left>this.scroller.width*.84)&&this.leads(e,i,l))return void this.menus.push([e,s]);this.place(e,i,h,s,t,u,c)}}pinnedUp(e,t){if(!this.source.first||!this.source.last||this.scroller.width<768||t.width<60||t.height<60||e.matches(tn)||e.textContent.trim().length>60)return!1;const i=[e,...e.querySelectorAll("img,svg")].filter(a=>a.matches("img,svg")).map(a=>a.getBoundingClientRect()),n=i.filter(({width:a,height:o,left:s,right:l})=>a>=56&&o>=56&&a<this.scroller.width*.25&&(l<this.scroller.width*.3||s>this.scroller.width*.7));return n.length>0&&n.length>=i.length*.5}hangs=[];hang(){const e=this.hangs.map(([i])=>i.getBoundingClientRect()).map(i=>i.left+i.width/2);if(!e.some(i=>i<this.scroller.width/2)||!e.some(i=>i>this.scroller.width/2))return;const t=this.offset.y;this.offset.y=0;for(const[i,n]of this.hangs){const a=new qt(0),o=[this.solids.length,this.cuts.length,this.links.length];this.pinned=!0,this.walk(i,{...n,clips:[],held:[],masks:void 0,context:a,layer:a}),this.pinned=!1;const s=a.flat([]),l=s.filter(u=>(u.kind==="image"||u.kind==="text")&&u.alpha>.1),h=l.some(u=>this.raw.some(c=>c.kind==="text"&&c.alpha>.3&&c.x<u.x+u.w&&c.x+c.w>u.x&&c.y<u.y+u.h&&c.y+c.h>u.y));if(!l.length||h){this.solids.length=o[0],this.cuts.length=o[1],this.links.length=o[2];continue}this.page.over.push(a),this.reach={from:Math.min(this.reach.from,...l.map(u=>Math.max(0,u.x-24))),to:Math.max(this.reach.to,...l.map(u=>Math.min(this.scroller.width,u.x+u.w+24)))};for(const u of s)this.row.add(u)}this.offset.y=t,this.raw=this.page.flat([])}backdrop(e,t,i){const{view:n,width:a}=this.scroller;if(!this.source.first||i.width<a*.95||i.height<n*.9||Math.abs(i.top)>n*.15||e.matches(tn)||t.visibility!=="visible"||parseFloat(t.opacity)<.2||e.matches("canvas,video")||e.contains(this.scroller.root)||!e.querySelector("img,svg")&&(e.querySelector("canvas,video")||![e,...e.querySelectorAll("*")].slice(0,40).some(s=>ve(s).backgroundImage!=="none"||!at(ve(s).backgroundColor)))||e.querySelectorAll("a[href],button,input,h1,h2,p").length>2)return!1;const o=[...this.scope.querySelectorAll("h1,h2,p,a,button")].find(s=>!e.contains(s)&&s.textContent.trim()&&s.getClientRects().length&&ve(s).position!=="fixed");return!!o&&Ky(e,o)}backdrops=[];revealed(e,t){const{view:i,width:n,most:a}=this.scroller;return!this.source.last||a<40||t.top<i*.12||t.height<90||t.width<n*.9||t.bottom<i-2||t.bottom>i+40||e.matches(tn)?!1:[...e.parentElement?.children??[]].some(o=>{const{marginBottom:s,paddingBottom:l,position:h}=ve(o);return o===e||h==="fixed"?!1:Math.abs(parseFloat(s)-t.height)<t.height*.15||Math.abs(parseFloat(l)-t.height)<6||!o.textContent.trim()&&Math.abs(o.getBoundingClientRect().height-t.height)<6})}leads(e,t,i){const{width:n,view:a}=this.scroller;if(!this.source.first||!this.source.last||this.settings.content||n<768||this.lane||e.matches(tn)||/chat|widget|banner/i.test(`${e.id} ${e.getAttribute("class")}`)||t.visibility!=="visible"||t.pointerEvents==="none"||parseFloat(t.opacity)<.9||i.width<24||i.height<20||i.left<0||i.right>n||i.top<0||i.bottom>a+2)return!1;const o=i.top>a*.7&&i.height<170,s=i.top>40||i.height>180?i.width<n*.3&&i.height>60&&(i.right<n*.4||i.left>n*.6):!1;return!o&&!s?!1:[...e.querySelectorAll("a[href],button,[role=button],[role=link]")].filter(l=>{const h=l.getBoundingClientRect();return h.width>8&&h.height>8&&ve(l).visibility==="visible"&&!l.parentElement.closest("a[href],button")}).length>1&&!/cookie|consent/i.test(e.textContent)}dock(e,t,i){if(t.pointerEvents!=="none"||i.width<this.scroller.width*.9)return null;let n=[...e.children];for(let a=0;a<4&&n.length&&n.length<40;a++){const o=n.find(s=>{const l=ve(s);return l.pointerEvents!=="none"&&this.leads(s,l,s.getBoundingClientRect())});if(o)return o;n=n.flatMap(s=>[...s.children])}return null}menus=[];extra=0;lay(){const{scroller:e,reach:t}=this,i={...t},n=this.offset.y,{slid:a}=this;for(const[o,s]of this.menus){const l=o.getBoundingClientRect(),h=l.top>e.view*.7&&l.height<170,u=l.left+l.width/2<e.width/2,c=new qt(0);let d=0;if(h&&e.most<4)this.offset.y=0,Math.abs(t.from+t.to-e.width)/2<e.width*.12?d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0):[i.from,i.to]=[Math.min(i.from,l.left),Math.max(i.to,l.right)];else if(h)this.offset.y=e.height+eo-l.top,d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0),this.extra=Math.max(this.extra,Math.round(l.height)+eo*2);else{this.offset.y=0,d=u?Math.max(0,t.from-eo-l.right):Math.min(0,t.to+eo-l.left);const[m,v]=[l.left+d,l.right+d];if(this.raw.some(f=>(f.kind==="text"||f.kind==="image")&&f.alpha>.3&&f.w<e.width*.9&&f.x<v&&f.x+f.w>m&&f.y<l.bottom&&f.y+f.h>l.top))continue;i.from=Math.min(i.from,m),i.to=Math.max(i.to,v)}this.slid={x:a.x-d,y:a.y};const p=[this.solids.length,this.cuts.length];this.pinned=!0,this.walk(o,{...s,clips:[],held:[],masks:void 0,context:c,layer:c}),this.pinned=!1,this.page.over.push(c);for(const m of[...c.flat([]),...this.solids.slice(p[0])])this.outside.add(m);for(const m of c.flat([]))this.row.add(m)}if(this.slid=a,this.offset.y=n,Math.abs(t.from+t.to-e.width)/2<e.width*.06){const o=Math.max(t.from-i.from,i.to-t.to);o<(t.to-t.from)*.4&&([i.from,i.to]=[Math.max(0,t.from-o),Math.min(e.width,t.to+o)])}if(this.reach=i,this.raw=this.page.flat([]),this.extra)for(const o of this.raw)o.kind==="fill"&&!o.turn&&!o.mover&&o.w>e.width*.97&&o.y+o.h>e.height-3&&o.y+o.h<e.height+3&&(o.h+=this.extra)}title;opening(){return this.title!==void 0?this.title:this.title=this.openingOf()}openingOf(){if(!this.source.first||this.staged)return null;const{scroller:e}=this,t=Ue.doc;if(e.top<8&&!Fr.get(t)?.isConnected){let n=null;for(let o=this.scope.querySelector("h1");o&&o!==t.body;o=o.parentElement)ve(o).position==="fixed"&&(n=o);const a=n?.getBoundingClientRect();n&&a&&a.height>e.view*(a.width>e.width*.9?.6:.9)&&Math.abs(a.top)<8&&!n.closest("dialog,[role=dialog],[aria-modal]")&&!n.contains(this.scroller.root)&&ve(n).visibility==="visible"&&parseFloat(ve(n).opacity)>.5&&Fr.set(t,n)}const i=Fr.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening();return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():this.source.first&&t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.textContent.trim()&&!e.matches(tn)&&[e,...e.querySelectorAll("canvas,video")].some(n=>n.matches("canvas,video")&&n.getBoundingClientRect().height>this.scroller.view*.6)&&this.bare()}bare(){return this.empty??=(()=>{const{scroller:e}=this,t=Ue.doc.createTreeWalker(this.scope,5,n=>n.nodeType===1&&/^(fixed)$/.test(ve(n).position)?2:1);let i=0;for(let n=t.nextNode();n;n=t.nextNode()){const a=(n.nodeType===3?n.data.trim()?n.parentElement:null:n.matches("img,video,canvas,svg,iframe")?n:null)?.getBoundingClientRect();if(!(!a?.width||!a.height||a.top+e.top>e.view*.7)&&a.bottom+e.top>120&&++i>1)return!1}return!0})()}empty;tucked(e,t){return this.scroller.top<8&&(t.bottom>4||!Mn.has(e))&&Mn.set(e,t.top),Math.max(0,(Mn.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,o,s){n.element=e;const l=qy(t,a.space);if(n.space=t.transformStyle==="preserve-3d"?l:void 0,l&&t.backfaceVisibility==="hidden"&&$y(l))return;let h=parseFloat(!this.mover&&this.moving.ends.get(e)?.opacity||t.opacity);const u=h<.98&&(Fr.get(Ue.doc)===e||this.arriving(e,t,h,s)),c=!u&&this.lasting(e,h);(u||e===this.alone||c)&&(h=1);const d=u&&parseFloat(t.opacity)<.05&&!s&&!n.turn&&!this.mover&&!Hi.has(e)?nr(e):null;if(d&&(d.x||d.y)&&Math.abs(d.x)+Math.abs(d.y)<240){const{slid:p}=this;this.slid={x:p.x+d.x,y:p.y+d.y},this.put(e,t,this.boxOf(e.getBoundingClientRect()),n,a,o,s,h,!0),this.slid=p;return}this.put(e,t,i,n,a,o,s,h,u||c)}put(e,t,i,n,a,o,s,l,h){if(l<.02)return void(Or.size<400&&Or.add(e));if(s&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(s&&t.clip.startsWith("rect(")){const[A,R,P,I]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(P-A<=1||R-I<=1)return}n.alpha*=l;const u=qu(t);u&&(n.turn=n.turn?io(n.turn,u):u);const c=h?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;c!=="none"&&(n.filter=`${n.filter} ${c}`.trim()),t.mixBlendMode!=="normal"&&(e.childElementCount&&!En(e)&&!n.group?[n.group,n.blend]=[{blend:t.mixBlendMode},""]:n.blend=t.mixBlendMode),s&&(n.clips=n.held);const d=parseInt(t.zIndex),p=o||/flex|grid/.test(e.parentElement?ve(e.parentElement).display:""),m=p&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||Xy(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(o||m){const A=new qt(p&&!Number.isNaN(d)?d:0);(A.z<0?a.context.under:a.context.over).push(A),n.layer=A,m&&(n.context=A)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(s||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const v=n.turn?this.sizeOf(e,t,i,n.turn):i,f=t.visibility==="visible",g=ro(t,v),w=this.linkOf(e,t,i,f);w>=0&&(n.link=w);const S=v.h>this.scroller.view*.8&&/^linear-gradient\(/.test(e.style?.maskImage??"")&&/-?[\d.]+px/.test(e.style.maskImage)&&e.textContent.trim().length>200,_=h||S||v.w<=0||v.h<=0?[]:this.masksOf(t,v,g,n.turn);_.length&&(n.masks=[...n.masks??[],..._]);const y=this.surface(t,n.behind),x=t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"?t.clipPath:"",E=x?Zy(x,v):null;if(f&&i.w>2&&i.h>2&&!n.turn&&(!x||E)&&this.raise(e,t,E??i,E&&Math.max(...E.r)>0?E.r:g,n,y),at(t.backgroundColor)||(n.behind=bn(t.backgroundColor,n.behind)),x&&(n.clips=[...n.clips,E?{...E,turn:n.turn}:{...v,r:Xt,turn:n.turn,path:x}]),f&&v.w>0&&v.h>0&&e!==Ue.doc.documentElement&&!this.faces.has(e)){const A=e===Ue.doc.body&&!m?this.page.own:n.layer.own.length||!(o||m)?n.layer.flow:n.layer.own,R=t.display==="inline"&&!n.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(P=>P.width>.5):[];if(R.length>1)for(const[P,I]of R.entries()){const[D,k]=[P===0,P===R.length-1],F=g.map((B,K)=>(K===0||K===3?D:k)?B:0);this.paintBox(A,t,this.boxOf(I),F,n,e)}else this.paintBox(A,t,v,g,n,e)}if(!this.mover&&!n.turn&&e!==this.scroller.root){const A=_y(e,t,this.moving.slides);A&&this.rows.set(A.row,A)}const M=e===this.scroller.root||e===Gu(this.scroller)?null:this.clipOf(t,v,g,n.turn);if(M&&(n.clips=[...n.clips,M]),(o||u)&&(n.held=n.clips),f&&this.replaced(e,t,v,g,n))return;const T=this.rows.get(e);T&&this.ride(e,t,n,T)||this.inside(e,t,n)}inWindow(e){const{top:t,bottom:i,height:n}=e.getBoundingClientRect(),{view:a}=this.scroller;return Math.min(i,a)-Math.max(t,0)>Math.min(n,a)*.3}atEdge(e){const{top:t,bottom:i}=e.getBoundingClientRect(),{view:n}=this.scroller,a=(t+i)/2;return i-t<n*.6&&(a<n*.24||a>n*.76)}lasting(e,t){if(this.inWindow(e)&&(t>=.95?kr.set(e,++ku):this.atEdge(e)||kr.delete(e),t>=.95||!this.atEdge(e)))return!1;const i=kr.get(e);if(t>=.95||!i)return!1;const n=e.getBoundingClientRect();return![...e.parentElement?.children??[]].some(a=>{if(a===e||(kr.get(a)??0)<i)return!1;const o=a.getBoundingClientRect();return Math.min(o.right,n.right)-Math.max(o.left,n.left)>n.width*.5&&Math.min(o.bottom,n.bottom)-Math.max(o.top,n.top)>n.height*.5})}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal))return!0;if(ct(e,"IMG")||ct(e,"PICTURE"))return!(n&&(this.waits(e)||this.turned(e,i)||this.idle(e)));if(ct(e,"VIDEO")&&e.readyState<2&&!e.poster||i>=.9||e.closest("[inert],[aria-hidden=true]")||e.matches(":disabled,[aria-disabled=true]"))return!1;const a=e.style?.opacity;if(n&&this.waits(e)||n&&this.covers(e)||n&&this.stacked(e))return!1;if(a)return n?t.pointerEvents!=="none"&&!this.idle(e):e.getBoundingClientRect().bottom>this.scroller.view*.75||!this.idle(e);if(n||this.doubled(e))return!1;const o=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s",{width:s,height:l}=e.getBoundingClientRect(),h=l>200&&s>this.scroller.width*.4;return i<.05&&(o||h)}turned(e,t){if(t>.02)return!1;const i=e.getBoundingClientRect();return i.width>8&&[...e.parentElement?.children??[]].some(n=>{if(n===e||n.tagName!==e.tagName||ve(n).position!=="absolute"||parseFloat(ve(n).opacity)<.9||ct(n,"IMG")&&(n.currentSrc.startsWith("data:")||n.naturalWidth<64))return!1;const a=n.getBoundingClientRect();return Math.max(0,Math.min(a.right,i.right)-Math.max(a.left,i.left))*Math.max(0,Math.min(a.bottom,i.bottom)-Math.max(a.top,i.top))>Math.min(i.width*i.height,a.width*a.height)*.5})}idle(e){const{top:t,bottom:i,height:n}=e.getBoundingClientRect(),{view:a}=this.scroller;if((n>1||e.scrollHeight>1)&&t>=-2&&i<=a+2&&parseFloat(ve(e).opacity)<.02&&!e.getAnimations().length){const o=performance.now()>4e3&&this.scroller.top<8&&performance.getEntriesByType("navigation")[0]?.name.split("#")[0]===location.href.split("#")[0];ar.has(e)||ar.set(e,o?0:performance.now())}return performance.now()-(ar.get(e)??1/0)>1200}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||ct(i,"IMG")&&(i.currentSrc.startsWith("data:")||i.naturalWidth<64))return!1;const n=i.getBoundingClientRect();return Math.abs(n.left-t.left)+Math.abs(n.top-t.top)+Math.abs(n.width-t.width)+Math.abs(n.height-t.height)<8&&parseFloat(ve(i).opacity)>.9&&ve(i).visibility==="visible"})}stacked(e){const t=e.getBoundingClientRect();return!e.textContent.trim()||t.height<4?!1:[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||!i.textContent.trim())return!1;const n=ve(i);if(n.position!=="absolute"||parseFloat(n.opacity)>.02)return!1;const a=i.getBoundingClientRect();return Math.max(0,Math.min(a.right,t.right)-Math.max(a.left,t.left))*Math.max(0,Math.min(a.bottom,t.bottom)-Math.max(a.top,t.top))>Math.min(t.width*t.height,a.width*a.height)*.6})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=ve(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}framed(e,t,i,n){let a=null;try{a=e.contentDocument}catch{}if(!a?.defaultView||!a.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const o=()=>[n.layer,n.context].reduce((p,m)=>p+m.flow.length+m.over.length+m.under.length,0),[s,l,h]=[Ue.doc,this.slid,o()],u=e.getBoundingClientRect(),[c,d]=[u.left+e.clientLeft,u.top+e.clientTop];this.framing=!0,zr(a),this.slid={x:l.x-c,y:l.y-d};try{const p=ve(a.body),m={...t,r:i,turn:null};this.frames.add(m);const v=[...n.clips,m],f={...n,clips:v,held:v,title:0};for(const g of[ve(a.documentElement).backgroundColor,p.backgroundColor])at(g)||(n.layer.flow.push({...this.common(t,n),kind:"fill",paint:g,r:i}),f.behind=bn(g,f.behind));this.inside(a.body,p,f)}finally{this.slid=l,this.framing=!1,zr(s)}return o()>h}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const o=ct(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const s of o)n&&s.tagName!=="SUMMARY"||(s.nodeType===3?t.visibility==="visible"&&this.text(s,e,t,i):s.nodeType===1&&this.walk(s,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,...t.group&&{group:t.group},idle:t.idle,element:t.element}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let o=a?e.offsetWidth*Vt(e):parseFloat(t.width),s=a?e.offsetHeight*Vt(e):parseFloat(t.height);return(!o||!s)&&([o,s]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-o)/2,y:i.y+(i.h-s)/2,w:o,h:s}}linkOf(e,t,i,n){if(!e.matches(_l)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const o of e.querySelectorAll(":scope > span")){const s=ve(o);if(s.position!=="absolute"||s.pointerEvents==="none")continue;const l=this.boxOf(o.getBoundingClientRect());l.w*l.h>a.w*a.h&&l.x<=i.x+2&&l.y<=i.y+2&&l.x+l.w>=i.x+i.w-2&&l.y+l.h>=i.y+i.h-2&&(a=l)}for(const o of["::before","::after"]){const s=ve(e,o);if(s.content!=="none"&&s.position==="absolute"&&s.top==="0px"&&s.left==="0px"&&s.right==="0px"&&s.bottom==="0px"){const l=Tl(e),h=l&&this.boxOf(l.getBoundingClientRect());h&&h.w*h.h>a.w*a.h&&(a=h)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(Cy),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[a,o]=[this.links[t.link],t.solid];return o&&a.w*a.h>o.w*o.h*.8?(o.link<0&&(o.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!at(e.backgroundColor)&&ju(e.backgroundColor,t)>.008||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(o=>parseFloat(e[`border${o}Width`])>0&&e[`border${o}Style`]!=="none"&&!at(e[`border${o}Color`])).length,a=e.boxShadow!=="none"&&jt(e.boxShadow).some(o=>!at(Za.exec(o)?.[0]??"")&&Gy(o));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,o){if(this.mover&&(!this.mover.ride||this.mover.masks))return;const s=this.pieces.title(e,t);if(s&&a.solid?.kind!=="button"&&(a.title=s),o.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,Yy(i,t),t.backgroundColor,a.alpha,a);if(ct(e,"IMG")&&!this.sourceOf(e))return;const l=this.pieces.kind(e,t,i,o,a.solid);if(!l||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(_l)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[h,u]=l,c=y=>!y.childElementCount&&!y.textContent?.trim()&&!y.matches(_l);if(h==="tile"&&!this.pieces.asked(e)&&c(e)&&[...e.parentElement?.children??[]].filter(c).length>5||h==="image"&&this.seeThrough(e,o.filled))return;const d=Br({...i,clips:a.clips});if((d.w<i.w-2||d.h<i.h-2)&&(i={x:d.x,y:d.y,w:d.w,h:d.h}),h==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<7&&Math.abs(a.solid.h-i.h)<14)return;const p=!o.lined&&!o.shadow&&at(t.backgroundColor),m=h!=="image"&&p?Ja(jt(t.backgroundImage)[0]):null;if(m&&this.pictures.seeThrough(this.address(m)))return;const v=m?this.address(m):h==="image"&&ct(e,"IMG")&&!o.lined&&!o.shadow?this.address(this.sourceOf(e)):"";if(ct(e,"VIDEO")&&!o.lined&&!o.shadow&&!o.filled&&this.pictures.filmClear(e))return;const f=ct(e,"VIDEO")&&!o.lined&&!o.shadow?this.pictures.filmGround(e):v&&this.pictures.ground(v);if(f&&Dt(a.behind).every((y,x)=>Math.abs(y-f[x])<.035)||h==="card"&&!o.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||h==="card"&&!o.filled&&!o.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const g=a.clips.filter(y=>!y.path&&!y.turn&&Math.abs(y.x-i.x)<6&&Math.abs(y.y-i.y)<6&&Math.abs(y.w-i.w)<12&&Math.abs(y.h-i.h)<12).map(y=>Math.max(...y.r)),w=h==="image"&&ct(e,"IMG")?this.pictures.rounded(this.address(this.sourceOf(e)))*i.w:0;if(Math.max(...n)>40&&Math.max(...n)-Math.min(...n)>Math.min(i.w,i.h)*.3)return;const S=Math.min(Math.max(...n,...g,w),i.w/2,i.h/2),_={...i,r:S,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:h,link:a.link,on:a.solid,element:e};this.solids.push(_),this.solidOf.set(e,_),a.solid=_}ruled(e,t){if(at(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Dt(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-Dt(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const o=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return o>-1.5&&o<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,o]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const s of t.clips)s.turn||([i,n,a,o]=[Math.max(i,s.x),Math.max(n,s.y),Math.min(a,s.x+s.w),Math.min(o,s.y+s.h)]);return Math.max(0,a-i)*Math.max(0,o-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:En(e)?!0:ct(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ct(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=c=>parseFloat(e[`border${c}Width`])||0,[o,s,l,h]=[a("Top"),a("Right"),a("Bottom"),a("Left")],u={x:t.x+h,y:t.y+o,w:t.w-h-s,h:t.h-o-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(u,{y:u.y-1e4,h:u.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(u,{x:u.x-1e4,w:u.w+2e4}),{...u,r:i.map(c=>Math.max(0,c-Math.max(o,h))),turn:n}}paintBox(e,t,i,n,a,o){const s=this.common(i,a),l=t.boxShadow==="none"?[]:jt(t.boxShadow).reverse(),h=(c,d)=>{if(c.includes("inset")!==d)return;const p=Za.exec(c)?.[0]??"",[m=0,v=0,f=0,g=0]=(c.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);at(p)||!m&&!v&&!f&&!g||e.push({...s,kind:"shadow",color:p,r:n,dx:m,dy:v,blur:f,spread:g,inset:d})};if(l.forEach(c=>h(c,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const c=jt(t.backgroundImage),d=c.length>1?Math.max(0,c.findIndex(m=>m.includes("gradient(")&&!/transparent|rgba\([^)]*, 0(\.\d+)?\)|\/ 0/.test(m))):0,p=c[d];p.includes("gradient(")?a.ink={paint:p,box:{...i}}:at(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else{if(!at(t.backgroundColor)){const c=t,[d,p,m,v]=["Top","Right","Bottom","Left"].map(g=>/^(padding|content)-box$/.test(t.backgroundClip)&&at(c[`border${g}Color`])&&parseFloat(c[`border${g}Width`])||0),f=d||p||m||v?{x:i.x+v,y:i.y+d,w:Math.max(0,i.w-v-p),h:Math.max(0,i.h-d-m)}:i;e.push({...s,...f,kind:"fill",paint:t.backgroundColor,r:f===i?n:n.map(g=>Math.max(0,g-Math.max(d,v)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,s,o)}l.forEach(c=>h(c,!0)),this.borders(e,t,s,n);const u=parseFloat(t.outlineWidth);if(u&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!at(t.outlineColor)){const c=u+(parseFloat(t.outlineOffset)||0);e.push({...s,...jy(i,c),kind:"ring",color:t.outlineColor,r:n.map(d=>d?d+c:0),width:u})}}masksOf(e,t,i,n){const a=e,o=jt(e.maskImage||a.webkitMaskImage||"none").filter(c=>c!=="none");if(!o.length)return[];const s={...t,r:i,turn:n},l=(c,d)=>{const p=jt(c);return p[d%p.length]},h=`${e.maskComposite} ${a.webkitMaskComposite}`;if(o.length>1&&/exclude|subtract|xor/.test(h)){const c=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${d}`])||0)+(parseFloat(a[`border${d}Width`])||0);return[{...s,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:c("Top"),r:c("Right"),b:c("Bottom"),l:c("Left")}}]}const u=o.flatMap((c,d)=>{const p={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},m=Ja(c);return m?[{...s,src:this.address(m),fit:p}]:c.includes("gradient(")?[{...s,paint:c,fit:p}]:[]});return/intersect|source-in/.test(h)||u.length<2?u:[{...u[0],more:u.slice(1)}]}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Ue.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Ue.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,o){const s=jt(t.backgroundImage),l=(h,u)=>{const c=jt(h);return c[u%c.length]};for(let h=s.length-1;h>=0;h--){const u=s[h];if(u==="none")continue;const c={size:l(t.backgroundSize,h),position:l(t.backgroundPosition,h),repeat:l(t.backgroundRepeat,h)},d=l(t.backgroundBlendMode,h),p=d==="normal"?a:{...a,blend:d};l(t.backgroundAttachment,h)==="fixed"&&c.size==="auto"&&(c.size="cover");const m=Ja(u);m?e.push({...p,kind:"image",src:this.address(m),fit:c,r:n}):u.includes("gradient(")&&o&&o!==Ue.doc.body&&!a.turn&&l(t.backgroundAttachment,h)==="fixed"&&ve(Ue.doc.body).backgroundImage.includes(u)?e.push({...p,...this.boxOf(Ue.doc.body.getBoundingClientRect()),clips:[...p.clips,{...i,r:n,turn:null}],kind:"fill",paint:u,r:Xt,fit:c}):u.includes("gradient(")?e.push({...p,kind:"fill",paint:u,r:n,fit:c}):o&&!this.remarks.includes(`background ${u.slice(0,24)}`)&&this.remarks.push(`background ${u.slice(0,24)}`)}}borders(e,t,i,n){const a=l=>{const[h,u]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:u==="none"||u==="hidden"||at(h)?0:parseFloat(t[`border${l}Width`]),color:h,style:u}},o=[a("Top"),a("Right"),a("Bottom"),a("Left")],[s]=o;if(o.every(l=>l.width===s.width&&l.color===s.color&&l.style===s.style)&&s.width&&(s.style==="solid"||n.some(l=>l>0)))e.push({...i,kind:"ring",color:s.color,r:n,width:s.width});else if(o.some(l=>l.width)){const l=h=>parseFloat(t.getPropertyValue(`border-${h}-width`))||0;e.push({...i,kind:"sides",sides:o,...n.some(h=>h>0)&&{round:{r:n,by:[l("top"),l("right"),l("bottom"),l("left")]}}})}}replaced(e,t,i,n,a){const o=a.layer.flow,s=()=>{const d=g=>parseFloat(t.getPropertyValue(g))||0,[p,m,v,f]=["top","right","bottom","left"].map(g=>d(`border-${g}-width`)+d(`padding-${g}`));return{x:i.x+f,y:i.y+p,w:i.w-f-m,h:i.h-p-v}},l=d=>{o.push(d),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(d,this.pieces.stands(e,t,i,a.solid),a)},h={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ct(e,"IMG")){const d=this.sourceOf(e),p=s();if(!d||p.w<1||p.h<1)return!0;const m={...this.common(p,a),kind:"image",src:this.address(d),fit:h,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(m.src)?o.push(m):l(m),!0}const u=En(e)&&e.querySelector(":scope>foreignObject,:scope>g>foreignObject");if(u&&u.textContent.trim()&&!e.querySelector("path,image,use,circle,text,mask,filter")){const d=u.getScreenCTM();d&&(a.turn=Math.abs(d.a-1)+Math.abs(d.d-1)+Math.abs(d.b)+Math.abs(d.c)<.002?null:[d.a,d.b,d.c,d.d]),a.held=a.clips;for(const p of u.children)this.walk(p,a);return!0}if(En(e)){const d=this.cells(e,a),p=s();return p.w>0&&p.h>0&&(d?m=>o.push(m):l)({...this.common(p,a),kind:"image",src:this.drawing(e,p),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Xt}),!0}if(ct(e,"CANVAS")||ct(e,"VIDEO")){const d=ct(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",p={...this.common(s(),a),kind:"image",src:d?this.address(d):"",fit:h,r:n};return d||(p.live=ct(e,"CANVAS")?fp(e,this.inWindow(e)):S_(e)),o.push(p),!0}const c=Ep(e);if(c||ct(e,"IFRAME")){if(!c&&this.framed(e,s(),n,a))return!0;const d=c??e,p=!!c||!a.turn&&a.alpha>.5&&Ap(d,i);return o.push({...this.common(p?i:s(),a),kind:"fill",paint:p?"transparent":"rgba(127, 127, 127, 0.18)",r:n,...p&&{pane:d}}),this.remarks.push(`iframe ${d.src.slice(0,80)}`),!0}return ct(e,"INPUT")||ct(e,"TEXTAREA")||ct(e,"SELECT")?(this.field(e,t,s(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const o=ve(a),s=this.boxOf(a.getBoundingClientRect());Math.abs(s.w-n.width)>1||Math.abs(s.h-n.height)>1||this.cell(a,s,o.fill,parseFloat(o.fillOpacity)*parseFloat(o.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(s=>t.x+t.w>s.x+s.w+1||t.x<s.x-1))return;const o=ju(i,a.behind)*n;this.solids.push({...t,r:0,lift:o,top:o,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const n=o=>Dt(o,i.behind).reduce((s,l)=>s+l,0);e.kind==="image"&&e.src&&e.w>50&&e.h>20&&this.pictures.fine(e.src)&&(t=Math.min(t,1.7));const a=e.kind==="image"&&t<2||e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&n(e.paint)<n(i.behind));this.cuts.push({op:e,lift:t,low:a,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ct(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const y=e.type==="radio",x=y?[50,50,50,50]:[2,2,2,2],E=this.common(i,n);if(e.type==="range")n.layer.flow.push({...E,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const M=(e.type==="checkbox"||y)&&e.checked;n.layer.flow.push({...E,kind:"fill",paint:M?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:x}),n.layer.flow.push({...E,kind:"ring",color:M?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:x,width:1})}return}const a=ct(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,o=!a&&!ct(e,"SELECT"),s=ct(e,"INPUT")&&e.type==="password",l=o?e.placeholder:s?"\u2022".repeat(a.length):a;if(!l)return;const h=Sn(l,o?ve(e,"::placeholder").textTransform:t.textTransform),u=o?ve(e,"::placeholder").letterSpacing:t.letterSpacing,c=o?ve(e,"::placeholder").color:t.color,d=o&&parseFloat(ve(e,"::placeholder").opacity)||1,p=ao(t),m=oo(p),v=ct(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),f=ri(h,p,u),g=parseFloat(t.lineHeight)||m.ascent+m.descent,w=ct(e,"TEXTAREA")?i.y+g/2:i.y+i.h/2,S=v||t.textAlign==="center"?i.x+(i.w-f)/2:i.x,_={...i,r:Xt,turn:n.turn};n.layer.flow.push({...this.common({x:S,y:w-g/2,w:f,h:g},n),alpha:n.alpha*d,clips:[...n.clips,_],kind:"text",text:h,font:p,paint:c,over:null,spacing:u==="normal"?"0px":u,baseline:w+(m.ascent-m.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],o=Ue.doc.createRange();o.selectNodeContents(e);const s=o.getClientRects()[0];if(!s)return;const l=t.listStylePosition==="inside",h=ve(e,"::marker"),u=ao(h.fontSize?h:t),c=oo(u),d=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(M=>M.tagName==="LI").indexOf(e),m=e.parentElement?.start??1,v=e.value||m+p,f=String.fromCharCode(97+(v-1)%26),g=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${f}.`,"upper-alpha":`${f.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${v}.`),w=parseFloat(t.fontSize),S=g==="\u2022"||g==="\u25E6"||g==="\u25AA",_=parseFloat(t.lineHeight)||c.ascent+c.descent,y=S?w*.36:ri(g,u),x=this.boxOf(s).y,E=l?this.boxOf(s).x-y-w*(a?.12:.3):d.x-y-w*.3;if(S){const M=c.ascent*2/3,T=(M+1)/4,A=l?this.boxOf(s).x-T*2-8:d.x-M-8,[R,P]=[A+T,x+(s.height-c.ascent-c.descent)/2+(c.ascent-M)*1.5+T];i.layer.flow.push({...this.common({x:R-T,y:P-T,w:T*2,h:T*2},i),kind:"fill",paint:h.color||t.color,r:g==="\u25AA"?Xt:[T,T,T,T]});return}i.layer.flow.push({...this.common({x:E,y:x,w:y,h:s.height},i),kind:"text",text:g,font:u,paint:h.color||t.color,over:null,spacing:"0px",baseline:x+(Math.min(_,s.height)-c.ascent-c.descent)/2+c.ascent,lines:[],rtl:!1})}counted(e,t,i){return i.replace(/counters?\(([\w-]+)(?:, "[^"]*")?(?:, ([\w-]+))?\)/g,(n,a,o="decimal")=>{let s=0;const l=c=>{const d=f=>new RegExp(`(?:^| )${a} (-?\\d+)`).exec(f)?.[1],[p,m,v]=[d(c.counterReset),d(c.counterIncrement),d(c.counterSet)];p!==void 0&&(s=Number(p)),m!==void 0&&(s+=Number(m)),v!==void 0&&(s=Number(v))},h=Ue.doc.createTreeWalker(Ue.doc.body,1);l(ve(Ue.doc.body));for(let c=h.nextNode();c&&(l(ve(c)),l(ve(c,"::before")),c!==e);c=h.nextNode())l(ve(c,"::after"));t==="::after"&&l(ve(e,t));const u=c=>s>0&&s<27?String.fromCharCode(c+s-1):String(s);return`"${o==="decimal-leading-zero"?String(s).padStart(2,"0"):o==="upper-alpha"||o==="upper-latin"?u(65):o==="lower-alpha"||o==="lower-latin"?u(97):o==="upper-roman"||o==="lower-roman"?Hy(s,o[0]==="u"):String(s)}"`})}pseudo(e,t,i,n){const a=ve(e,t),o=a.content.includes("counter")?this.counted(e,t,a.content):a.content;if(o==="none"||o==="normal"||a.display==="none"||a.visibility!=="visible")return;let s=parseFloat(a.opacity);if(s<.02)return;const l=[...o.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(B=>B[1].replace(/\\(.)/g,"$1")).join(""),h=Ja(o.split(" / ")[0]),u=ao(a),c=oo(u),d=qu(a),p={...n,alpha:n.alpha*s};a.filter!=="none"&&(p.filter=`${p.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(p.blend=a.mixBlendMode);const m=B=>parseFloat(B)||0,v={t:m(a.paddingTop)+m(a.borderTopWidth),r:m(a.paddingRight)+m(a.borderRightWidth),b:m(a.paddingBottom)+m(a.borderBottomWidth),l:m(a.paddingLeft)+m(a.borderLeftWidth)},f=parseFloat(a.lineHeight)||c.ascent+c.descent,g=a.boxSizing==="border-box";let w=m(a.width)+(g?0:v.l+v.r),S=m(a.height)+(g?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(w=(l?ri(l,u,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(S=(l?f:0)+v.t+v.b);let _,y;const x=a.position==="absolute"||a.position==="fixed";if(x){if(a.position==="fixed")return;const B=Tl(e)??Ue.doc.documentElement,K=this.boxOf(B.getBoundingClientRect()),$=ve(B),Q={x:K.x+m($.borderLeftWidth),y:K.y+m($.borderTopWidth)};if(B===Ue.doc.documentElement&&Object.assign(Q,{x:-this.left,y:0}),_=Q.x+m(a.left)+m(a.marginLeft),y=Q.y+m(a.top)+m(a.marginTop),n.turn&&B!==Ue.doc.documentElement){const{offsetWidth:ae=K.w,offsetHeight:we=K.h}=B,[Me,Be]=[_-K.x+w/2-ae/2,y-K.y+S/2-we/2],[He,qe,re,ce]=n.turn;_=K.x+K.w/2+He*Me+re*Be-w/2,y=K.y+K.h/2+qe*Me+ce*Be-S/2}}else{const B=this.boxOf(e.getBoundingClientRect()),K={x:B.x+m(i.borderLeftWidth)+m(i.paddingLeft),y:B.y+m(i.borderTopWidth)+m(i.paddingTop)},$={x:B.x+B.w-m(i.borderRightWidth)-m(i.paddingRight),y:B.y+B.h-m(i.borderBottomWidth)-m(i.paddingBottom)},Q=i.display.includes("flex")||i.display.includes("grid"),ae=a.display.startsWith("inline")||Q,we=Ue.doc.createRange();we.selectNodeContents(e);const Me=[...we.getClientRects()].filter(Ne=>Ne.width>0),Be=t==="::before"?Me[0]:Me.at(-1),He=Be&&this.boxOf(Be),[qe,re,ce,Te]=[m(a.marginLeft),m(a.marginRight),m(a.marginTop),m(a.marginBottom)];if(ae&&!(Q&&i.flexDirection.startsWith("column"))){const Ne=Q?m(i.columnGap):0;He?_=t==="::before"?He.x-w-re-Ne:He.x+He.w+qe+Ne:_=i.textAlign==="center"||Q&&i.justifyContent==="center"?K.x+($.x-K.x-w)/2:K.x+qe,y=(He&&!Q?He.y+He.h/2:(K.y+$.y)/2)-S/2+(ce-Te)/2}else _=K.x+qe,y=t==="::before"?K.y+ce:$.y-S-Te}const E=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(E){const B=E[2].split(",").map(Number),[K,$]=E[1]?[B[12],B[13]]:[B[4],B[5]],[Q,ae]=a.transformOrigin.split(" ").map(parseFloat),we=d??[1,0,0,1],[Me,Be]=[w/2-Q,S/2-ae];_+=K+Q+we[0]*Me+we[2]*Be-w/2,y+=$+ae+we[1]*Me+we[3]*Be-S/2}if(a.translate&&a.translate!=="none"){const[B,K="0"]=a.translate.split(" "),$=(Q,ae)=>m(Q)*(Q.endsWith("%")?ae/100:1);_+=$(B,w),y+=$(K,S)}d&&(p.turn=p.turn?io(p.turn,d):d);const M={x:_,y,w,h:S};if(w<=0||S<=0)return;const T=parseInt(a.zIndex),A=x||a.position==="relative"?new qt(Number.isNaN(T)?0:T):null;A&&(A.z<0?n.context.under:n.context.over).push(A),x&&(p.clips=Tl(e)===e?n.clips:n.held);const R=A?A.flow:n.layer.flow,P=this.masksOf(a,M,ro(a,M),p.turn);if(P.length&&(p.masks=[...p.masks??[],...P]),this.paintBox(R,a,M,ro(a,M),p,null),h&&R.push({...this.common(M,p),kind:"image",src:this.address(h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Xt}),!l.trim())return;const I=y+v.t+(S-v.t-v.b)/2,D=ri(l,u,a.letterSpacing),k=w-v.l-v.r,F=_+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(k-D)/2:0);R.push({...this.common({x:F,y:I-f/2,w:D,h:f},p),kind:"text",text:Sn(l,a.textTransform),font:u,paint:Al(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:I+(c.ascent-c.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const o=ao(i),s=oo(o),l=Ue.doc.createRange(),h=i.letterSpacing==="normal"?"0px":i.letterSpacing,u=n.ink&&at(Al(i))?n.ink:null,c=u?.paint??Al(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:p}=i,m=parseFloat(d)>0&&!at(p)?{color:p,width:parseFloat(d)}:void 0;if(at(c)&&!m)return;const v=parseFloat(i.fontSize),f=i.fontVariationSettings!=="normal"||i.fontOpticalSizing==="none"||i.fontFeatureSettings!=="normal",g=i.direction==="rtl",w=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*Vt(t)-(parseFloat(i.paddingRight)||0):1/0;let S=t;for(let T=0;T<3&&S&&!(parseInt(ve(S).webkitLineClamp)>0);T++)S=S.parentElement;const _=S&&parseInt(ve(S).webkitLineClamp)>0&&S.scrollHeight>S.clientHeight+2?S.getBoundingClientRect():null,y=(T,A,R)=>{if(n.turn||T.length>24||T.length<2||!/\d/.test(T)||Sn(T,i.textTransform)!==T||Math.abs(ri(T,o,h)-R)<Math.max(.6,R*.01))return;const P=[];let I=0;for(const D of T){l.setStart(e,A),l.setEnd(e,A+=D.length);const k=l.getBoundingClientRect();P.length||(I=k.left),P.push(k.left-I+(/\d/.test(D)?(k.width-ri(D,o))/2:0))}return P},x=n.title||n.link<0||v<9?0:this.worded(t,n);let E=null;const M=(T,A,R)=>{const P=this.boxOf(A);let I=P;if(n.turn){const K=ri(Sn(T,i.textTransform),o,h),$=s.ascent+s.descent;I={x:P.x+(P.w-K)/2,y:P.y+(P.h-$)/2,w:K,h:$}}const D=I.y+(I.h-s.ascent-s.descent)/2+s.ascent;let k=h;if(f&&!R&&!n.turn&&T.length>1){const K=(I.w-ri(Sn(T,i.textTransform),o,h))/[...T].length;Math.abs(K)>.04&&Math.abs(K)<v*.12&&(k=`${(parseFloat(h)+K).toFixed(3)}px`)}if(I.x+I.w>w){const K=w-I.x;for(;T&&ri(`${T}\u2026`,o,h)>K;)T=T.slice(0,-1);T+="\u2026",R=void 0,I={...I,w:ri(T,o,h)}}const F={...this.common(I,n),kind:"text",text:Sn(T,i.textTransform),font:o,paint:c,over:u?.box??null,stroke:m,spacing:k,baseline:D,...R&&{places:R},lines:Jy(n.deco??i,D,v),rtl:g};if(E?.lines.length&&F.lines.length&&Math.abs(E.baseline-D)<1&&I.x>E.x)for(const K of E.lines)K.w=I.x-E.x;E=F,n.layer.flow.push(F);const B=n.title||x;return B&&!n.turn&&!at(c)&&n.alpha>.4&&this.cut(F,B,n),I.x+I.w<w};for(const T of a.matchAll(/\S+/gu)){l.setStart(e,T.index),l.setEnd(e,T.index+T[0].length);const A=l.getClientRects();if(!A.length)continue;if(_&&A[0].top>_.bottom-3){const D=E;if(!D)break;const k=this.boxOf(_).x+_.width-D.x;let{text:F}=D;for(;F&&ri(`${F}\u2026`,o,h)>k;)F=F.slice(0,-1);Object.assign(D,{text:`${F}\u2026`,w:ri(`${F}\u2026`,o,h),places:void 0});break}if(A.length===1){const[D]=A;if(D.width>0&&!M(T[0],D,y(T[0],T.index,D.width)))break;continue}let R="",P=null,I=T.index;for(const D of T[0]){l.setStart(e,I),l.setEnd(e,I+=D.length);const k=l.getClientRects()[0];if(!k)continue;P&&Math.abs(k.top-P.top)>2&&(M(R,P),R="",P=null),R+=D;const F=P??k;P=new DOMRect(Math.min(F.left,k.left),F.top,Math.max(F.right,k.right)-Math.min(F.left,k.left),F.height)}R&&P&&M(R,P)}}sections(e,t,i,n){const{settings:a}=this;let o=[];const s=N=>{const{y:G}=this.lies(N),W=Qa.find(Y=>Y!==N&&Y.contains(N));return W?G-this.lies(W).y+this.lies(W.parentElement).y:G},l=N=>{if(!/\p{L}/u.test(N))return"";const G=N.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"").replace(/^[-–—•·*›»→|/\\]+\s+|\s+[-–—•·*›»→|/\\]+$/g,"").replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu,"$1").trim();if(G.length<=18)return G;const W=G.slice(0,18);return`${(W.lastIndexOf(" ")>7?W.slice(0,W.lastIndexOf(" ")):W).replace(/[\s.,;:…]+$/,"")}\u2026`};if(this.lane&&!a.sections){const N=W=>{const Y=[...W.children].find(le=>Pt(le).trim());return Y&&!En(Y)?N(Y):Pt(W)},G=W=>{const Y=W.querySelector("h1,h2,h3,h4"),le=[...W.children].find(J=>J.getBoundingClientRect().height<40&&Pt(J).trim());return l(W.getAttribute("aria-label")??(le&&Pt(le))??(Y&&gi(Y))??N(W))};return this.lane.panels.map((W,Y)=>({name:G(W)||(Y?"":"Top"),y:s(W)-30,at:W})).filter(W=>W.name).map(({name:W,y:Y,at:le},J,C)=>{const oe=this.lies(le),ie={x:oe.x-t/2,y:oe.y+Math.min(oe.h/2,150),h:this.solidOf.get(le)?.top??0,pale:Dt(this.background).reduce((b,O)=>b+O,0)>1.5},U=C[J+1]?.y??n;return{name:W,x:0,y:J?Y:i,w:t,h:U-(J?Y:i),targets:[ie]}})}a.sections&&(o=a.sections.flatMap(({name:N,at:G})=>{const W=Ue.doc.querySelector(G);return W||this.remarks.push(`section "${N}": nothing matches ${G}`),W?[{name:N,y:s(W),at:W}]:[]}));const h=N=>{const G=ve(N);return G.clip.startsWith("rect(")||/inset\((50|100)%/.test(G.clipPath)||N.getBoundingClientRect().height<N.offsetHeight*Vt(N)*.75?!1:N.getClientRects().length&&G.visibility==="visible"&&N.getBoundingClientRect().height>8&&N.getBoundingClientRect().width>4&&!N.closest("nav,footer,dialog,aside")},u=N=>{const G=N.closest('a,button,[role="button"]')??N.querySelector('a,button,[role="button"]');return!G||G.getBoundingClientRect().height>72||Pt(G).trim()!==Pt(N).trim()?!1:[G,...G.querySelectorAll("*")].some(W=>{const[Y,le]=[G.getBoundingClientRect(),W.getBoundingClientRect()];if(le.width<Y.width*.9||le.height<Y.height*.9)return!1;const J=ve(W);return!at(J.backgroundColor)||J.backgroundImage!=="none"||J.boxShadow!=="none"||parseFloat(J.borderTopWidth)>0&&parseFloat(J.borderLeftWidth)>0})},c=N=>{const G=[...Ue.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(G.some(N))return G;const W=[...Ue.doc.querySelectorAll('a[href*="#"]')].filter(Y=>Y.getClientRects().length&&Y.getBoundingClientRect().height<72&&N(Y)&&Pt(Y).trim());for(const Y of W)for(let le=Y.parentElement;le&&le!==Ue.doc.body;le=le.parentElement){const J=W.filter(C=>le.contains(C));if(!(new Set(J.map(N)).size<3)){if(J.reduce((C,oe)=>C+Pt(oe).trim().length,0)>Pt(le).trim().length*.7)return J;break}}return G},d=(N,G)=>{const[W,Y]=[N.getBoundingClientRect(),G.getBoundingClientRect()];return W.top>Y.top-8&&W.bottom<Y.bottom+8&&(W.right<=Y.left+4||W.left>=Y.right-4)},p=N=>{const G=parseFloat(ve(N).fontSize);return G<22&&N.getBoundingClientRect().height>G*2.2&&Pt(N).trim().length>60},m=N=>{const{span:G}=this;return G?N.filter(W=>{const{top:Y,bottom:le}=W.getBoundingClientRect();return le>G.from&&Y<G.to}):N};let v=m([...e.querySelectorAll("h1,h2")]).filter(N=>h(N)&&!u(N)&&!p(N));v=v.filter(N=>{const G=N.getBoundingClientRect();return!v.some(W=>{if(W===N||W.getBoundingClientRect().left>G.left-60||W.getBoundingClientRect().top>G.top+8)return!1;let Y=W;for(;Y.parentElement&&!Y.parentElement.contains(N);)Y=Y.parentElement;const le=Y.getBoundingClientRect();return Y!==W&&le.right<=G.left+4&&le.bottom>G.bottom+this.scroller.view*.6&&le.width>G.width*1.2})});const f=N=>{const G=N.closest("a");if(G&&!N.matches("h1")&&G.getBoundingClientRect().height>72&&(Pt(G).trim().length>Pt(N).trim().length+12||G.querySelector("img,video,canvas,svg")))return!0;for(let W=N.parentElement,Y=0;W&&W!==e&&Y<6;W=W.parentElement,Y++){const[le,J]=[W,W.getAttribute("class")];if(!(!W.matches("li,article")&&!N.closest("button,a"))&&[...W.parentElement?.children??[]].filter(C=>C.tagName===le.tagName&&C.getAttribute("class")===J&&C.querySelectorAll(N.tagName).length===1).length>2&&W.getBoundingClientRect().height<this.scroller.view*.7)return!0}return!1},g=N=>{if(f(N))return!0;for(let G=N.parentElement,W=0;G&&G!==e&&W<6;G=G.parentElement,W++){const Y=G.getAttribute("class"),le=[...G.parentElement?.children??[]].filter(ie=>ie.tagName===G.tagName&&ie.getAttribute("class")===Y&&ie.querySelector(N.tagName));if(le.length<2)continue;const J=G.getBoundingClientRect(),C=(ie,U)=>ie!==U&&Math.abs(ie.getBoundingClientRect().top-U.getBoundingClientRect().top)<8&&ie.getBoundingClientRect().width>0;if(N.closest("article,li,a,figure")&&le.some(ie=>C(ie,G))||le.length>2&&le.some(ie=>le.some(U=>C(ie,U)))&&le.every(ie=>ie.querySelectorAll(N.tagName).length===1)&&J.height<this.scroller.view&&(!at(ve(G).backgroundColor)||ve(G).boxShadow!=="none"||G.querySelector("img,video,canvas")))return!0;const oe=ve(G);return le.length>2&&[oe.borderLeftWidth,oe.borderTopWidth,oe.borderBottomWidth].every(ie=>parseFloat(ie)>0)&&!at(oe.borderLeftColor)&&J.height<this.scroller.view*.6}return!1},w=N=>{if(N.matches("h1"))return!1;const G=[...N.parentElement?.children??[]].find(Y=>Y.matches("h1")&&Y.getClientRects().length),W=G?N.getBoundingClientRect().top-G.getBoundingClientRect().bottom:-1;return!!G&&W>-8&&W<60},S=v.filter(N=>!g(N)),_=N=>{const G=S.filter(Y=>Y.compareDocumentPosition(N)&4).pop();let W=N;for(;W&&!W.contains(G??null);)W=W.parentElement;return!G||!W||S.every(Y=>W.contains(Y))};S.length>1?v=v.filter(N=>S.includes(N)||_(N)):v.length>7&&v.filter(f).length>=v.length-1&&(v=v.filter(N=>!f(N))),v=v.filter(N=>!w(N));const y=m([...e.querySelectorAll("h3,h4,h5,h6")]).filter(N=>h(N)&&!u(N)),x=N=>{const G=N.length<3,W=C=>C.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim()||null,Y=C=>{let oe=C.parentElement;for(;oe?.parentElement&&oe.childElementCount===1;)oe=oe.parentElement;return oe},le=new Set(N.flatMap(({at:C})=>(C?.closest("section")?Y(C.closest("section")):null)??[]));let J=[...e.querySelectorAll("section,[id]")].flatMap(C=>{const oe=C.getBoundingClientRect();if(oe.height<100||oe.width<200||v.some(he=>C.contains(he))||C.closest("nav,footer,aside,dialog,header")||!C.matches("section")&&oe.height<240)return[];const ie=[...C.querySelectorAll("*")].filter(he=>[...he.childNodes].some(pe=>pe.nodeType===3&&pe.data.trim())).map(he=>({at:he,box:he.getBoundingClientRect()})).filter(({at:he,box:pe})=>pe.height>6&&pe.width>6&&pe.left<this.scroller.width&&ve(he).visibility==="visible"),U=Math.min(...ie.map(he=>he.box.top)),b=ie.filter(he=>he.box.top<U+40).sort((he,pe)=>he.box.left-pe.box.left)[0];if(!b||U>oe.top+140)return[];const O=b.at.closest("a,button,li,label,[role=tab]");for(let he=b.at;he&&he!==C&&he.getBoundingClientRect().height<48;he=he.parentElement)W(he)&&(b.at=he);for(;b.at.parentElement!==C&&C.contains(b.at.parentElement)&&b.at.parentElement.getBoundingClientRect().height<48&&(W(b.at.parentElement)||Pt(b.at.parentElement).trim().length<=30);)b.at=b.at.parentElement;const H=W(b.at)??gi(b.at),[z,ue]=[H.trim(),l(H)];if(!ue||z.length>30||b.box.height>48||b.box.left>Math.min(...ie.map(he=>he.box.left))+60||O&&C.contains(O)&&!(O.matches("a")&&C.matches("section")))return[];const{fontWeight:fe,fontSize:V}=ve(b.at);return[{name:ue,y:s(C)-24,at:C,strong:parseInt(fe)>=600||parseFloat(V)>=18}]});return J=J.filter((C,oe)=>!J.some((ie,U)=>U<oe&&(Math.abs(ie.y-C.y)<90||ie.name===C.name&&ie.at.contains(C.at)))&&!N.some(ie=>Math.abs(ie.y-C.y)<90)),new Set(J.map(C=>C.name)).size<J.length?[]:J.length>2&&(G||J.length>=N.length-1)?J:J.filter(C=>C.strong&&C.at.matches("section")&&le.has(Y(C.at)))},E=N=>{const G=new Map;for(const Y of m([...e.querySelectorAll("p,div,span,strong,b,dt,label")])){const le=Y.textContent.trim();if(le.length<3||le.length>30||/^[\d\W]/.test(le)||[...Y.children].some(z=>!z.matches("br,svg,b,strong,i,em,span")||z.childElementCount>0)||Y.closest("nav,footer,header,aside,dialog,a,button,li,figure,pre,label[for],[aria-hidden=true]"))continue;const J=Y.getBoundingClientRect(),C=ve(Y);if(J.height<8||J.height>40||J.width<12||C.visibility!=="visible"||parseFloat(C.opacity)<.3||Y.childElementCount===1&&Y.firstElementChild.textContent.trim()===le)continue;let oe;for(let z=Y,ue=0;z&&z!==e&&ue<4;z=z.parentElement,ue++){const fe=[...z.parentElement?.children??[]],V=fe.slice(fe.indexOf(z)+1).filter(he=>he.getClientRects().length&&he.getBoundingClientRect().height>1);if(oe=V.find(he=>he.getBoundingClientRect().top>J.bottom-6),oe||V.length&&Pt(V[0]).trim().length>12||fe.indexOf(z)>0)break}if(!oe||oe.textContent.trim()==="")continue;const ie=oe.getBoundingClientRect();if(ie.height<48||ie.top<J.bottom-6||ie.top>J.bottom+80||ie.left>J.left+60)continue;const U=[...oe.querySelectorAll("*"),oe].find(z=>[...z.childNodes].some(ue=>ue.nodeType===3&&ue.data.trim())),b=U&&ve(U);if(!b||b.fontSize===C.fontSize&&b.fontWeight===C.fontWeight&&b.color===C.color&&b.textTransform===C.textTransform&&b.fontFamily===C.fontFamily)continue;const O=[C.fontSize,C.fontWeight,C.textTransform,C.color,C.fontFamily,le===le.toUpperCase()].join(),H=l(gi(Y));H&&!/\b(19|20)\d\d\b/.test(le)&&G.set(O,[...G.get(O)??[],{name:H,y:s(Y)-24,at:Y,x:J.left}])}let W=[];for(const Y of G.values()){const le=Y.sort((C,oe)=>C.y-oe.y).filter((C,oe)=>!oe||C.y-Y[oe-1].y>60);if(le.length<2||le.length>12||Y.length>le.length*1.3||new Set(le.map(C=>C.name)).size<le.length||Math.max(...le.map(C=>C.x))-Math.min(...le.map(C=>C.x))>40)continue;const J=le.slice(1).map((C,oe)=>C.y-le[oe].y).sort((C,oe)=>C-oe);J[Math.floor(J.length/2)]<110||le[le.length-1].y-le[0].y>(W.length?W[W.length-1].y-W[0].y:0)&&(W=le)}return W.filter(Y=>!N.some(le=>Math.abs(le.y-Y.y)<60)).map(({name:Y,y:le,at:J})=>({name:Y,y:le,at:J}))},M=new Map,T=N=>{const G=N.getBoundingClientRect();for(let W=N.parentElement,Y=0;W&&W!==e&&Y<5;W=W.parentElement,Y++){if(W.querySelectorAll("h1,h2").length>1)return null;const le=[...W.querySelectorAll("img,video,canvas")].map(J=>J.getBoundingClientRect()).find(J=>J.height>120&&J.width>160&&J.bottom<=G.top+8&&G.top-J.bottom<90&&J.left<G.right&&J.right>G.left);if(le&&W.getBoundingClientRect().height<this.scroller.view*1.6)return this.boxOf(le)}return null};if(!a.sections){const N=new Set,G=J=>J.pathname===Ue.doc.location.pathname&&J.hash.length>1?Ue.doc.getElementById(decodeURIComponent(J.hash.slice(1))):null;for(const J of c(G)){const C=G(J);if(!C||N.has(C)||!e.contains(C)||!C.getClientRects().length||C.getBoundingClientRect().height<4&&!C.textContent.trim()&&![...v,...e.querySelectorAll("h3,h4,section,article")].some(b=>b.getClientRects().length&&s(b)>s(C)-8&&s(b)<s(C)+240))continue;N.add(C);const oe=C.contains(e)||C.getBoundingClientRect().height>this.scroller.height*.8,ie=oe&&e.querySelector("h1"),U=oe?ie&&Pt(ie).trim().length<=18&&l(gi(ie))||"Top":l(gi(J));U&&o.push({name:U,y:s(C),at:C})}if(o.length>=3){const J=new Set([...N].map(C=>(C.matches("h1,h2")?C:C.querySelector("h1,h2"))?.tagName));for(const C of v){const oe=s(C)-24,ie=l(gi(C));ie&&J.has(C.tagName)&&![...N].some(U=>U.contains(C)||C.contains(U)||d(C,U))&&!o.some(U=>Math.abs(U.y-oe)<90)&&o.push({name:ie,y:oe,at:C})}}else{o=v.map((ie,U)=>{const b=U||!ie.matches("h1")?T(ie):null;return b&&M.set(ie,b),{name:l(gi(ie)),y:(b?.y??s(ie))-24,at:ie}}).filter(ie=>ie.name),o.length<3&&o.push(...x(o)),o.length<3&&o.push(...E(o));let J=[];const C=ie=>ie.length?ie[ie.length-1].y-ie[0].y+1:0,oe=[];for(const ie of o.length>2?[]:["H3","H4","H5","H6"]){const U=y.filter(O=>O.tagName===ie&&!(o.length?g(O):f(O))),b=[];for(const O of U.sort((H,z)=>s(H)-s(z))){const H=l(gi(O));H&&(!b.length||s(O)-24-b[b.length-1].y>60)&&b.push({name:H,y:s(O)-24,at:O})}!b.length||U.length/b.length>2||new Set(b.map(O=>O.name)).size<b.length||(o.length+oe.length<3&&oe.push(...b.filter(O=>parseFloat(ve(O.at).fontSize)>=19&&!oe.some(H=>Math.abs(H.y-O.y)<90))),C(b)>C(J)*1.3&&(J=b))}o.push(...(oe.length?oe:J).filter(ie=>!o.some(U=>Math.abs(U.y-ie.y)<90)))}const W=o.flatMap(({at:J})=>J?[J.matches("h1,h2,h3,h4,h5,h6")?J:J.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter(J=>J!==null&&!J.matches("h1"));if(W.length){const J=(O,H)=>{const[z,ue]=[O.getBoundingClientRect(),H.getBoundingClientRect()];return Math.abs(s(O)-s(H))<90&&(z.right<=ue.left+4||z.left>=ue.right-4)},C=O=>parseFloat(ve(O).fontSize)*Vt(O),oe=W.map(C).sort((O,H)=>O-H)[Math.floor(W.length/2)],ie=[...v,...y].filter(O=>!W.includes(O)&&!O.matches("h1")&&C(O)>=Math.max(20,oe*.72)&&!O.closest("li,a,button,figure,table")&&!g(O)&&!v.some(H=>H.matches("h1")&&J(H,O))).sort((O,H)=>s(O)-s(H)),U=ie.filter(O=>!ie.some(H=>H!==O&&Math.abs(s(H)-s(O))<60)),b=[...o.map(O=>O.y+24),...U.map(s),n].sort((O,H)=>O-H);for(const O of U){const H=s(O),z=l(gi(O)),ue=b.find(he=>he>H+1)??n;if(!z||ue-H<260||o.some(he=>Math.abs(he.y+24-H)<200))continue;const fe=W.filter(he=>s(he)<H).sort((he,pe)=>s(pe)-s(he))[0];let V=fe??null;for(;V?.parentElement&&!W.some(he=>he!==fe&&V.parentElement.contains(he));)V=V.parentElement;V?.contains(O)&&C(O)<oe*.95||o.push({name:z,y:H-24,at:O})}}{const J=o.length<3,C=o.flatMap(({at:oe})=>oe?[oe.closest("section")??oe]:[]);for(const oe of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const ie=oe.getBoundingClientRect(),U=oe.getAttribute("aria-labelledby"),b=l(oe.getAttribute("aria-label")??(U&&Ue.doc.getElementById(U.split(" ")[0])?.textContent)??"");if(!b||ie.height<60||ie.width<200||ve(oe).visibility!=="visible"||v.some(H=>oe.contains(H))||!J&&(ie.height<160||C.some(H=>H.contains(oe)||oe.contains(H))||oe.closest("nav,footer,aside,dialog,[role=dialog]")||!C.some(H=>H.matches("section")&&(H.parentElement===oe.parentElement||H.parentElement===oe.parentElement?.parentElement)))||oe.querySelector("section[aria-label],section[aria-labelledby]"))continue;const O=s(oe)-24;o.some(H=>Math.abs(H.y-O)<90)||o.push({name:b,y:O,at:oe})}}o.length>=3&&o.push(...x(o)),o.sort((J,C)=>J.y-C.y),o=o.filter((J,C)=>C===0||J.y-o[C-1].y>(o[C-1].at?.matches("h1")?90:60)),o=o.filter(J=>J.y>=i-40&&J.y<n);const Y=J=>(o[J+1]?.y??n)-o[J].y,le=new Map;if(o.forEach((J,C)=>{const oe=le.get(J.name);(oe===void 0||o[oe].y-i<this.scroller.view&&Y(C)>Y(oe)*1.5)&&le.set(J.name,C)}),o=o.filter((J,C)=>le.get(J.name)===C),this.staged?o=[{name:e.querySelector("h1")&&l(gi(e.querySelector("h1")))||"Top",y:i}]:this.source.name&&!(this.source.first&&this.source.last)?o=[{name:this.source.name,y:i}]:(!o.length||o[0].y-i>500||o[0].y-i>100&&!o[0].at?.matches("h1")&&!o[0].at?.querySelector("h1"))&&o.unshift({name:this.source.name??"Top",y:i}),o.length>16){const J=(o.length-1)/15;o=Array.from({length:16},(C,oe)=>o[Math.round(oe*J)])}}const A=o[0]?.at;if(!a.sections&&A?.matches("h1")&&!o.some(N=>N.name==="Top")){const N=Ue.doc.createRange();([...A.querySelectorAll("svg,img")].some(G=>{const W=G.getBoundingClientRect(),Y=Ue.doc.createTreeWalker(A,4);for(;Y.nextNode();){const le=Y.currentNode;if(!/^\p{Ll}/u.test(le.data))continue;N.setStart(le,0),N.setEnd(le,1);const J=N.getBoundingClientRect();if(Math.abs(J.left-W.right)<4&&J.top<W.bottom&&J.bottom>W.top)return!0}return!1})||/^\p{Ll}\S*\s+\S+[\s…]/u.test(o[0].name))&&(o[0].name="Top")}o.sort((N,G)=>N.y-G.y);const R=N=>!this.outside.has(N)&&N.clips.every(G=>N.y+N.h/2>G.y&&N.y+N.h/2<G.y+G.h&&N.x+N.w>G.x&&N.x<G.x+G.w),P=[...this.raw,...this.cuts.map(N=>N.op)].filter(N=>N.kind==="text"&&N.alpha>.2&&R(N)),I=new Map(this.cuts.map(N=>[N.op,N.lift])),D=(N,G)=>N.x+N.w>G.x-2&&N.x<G.x+G.w+2&&N.y+N.h/2>G.y&&N.y+N.h/2<G.y+G.h,k=N=>N.reduce((G,W)=>!G||W.y+W.h/2<G.y||W.x<G.x&&W.y<G.y+G.h/2?W:G,null),F=[...P.map(N=>({x:N.x,y:N.y,w:N.w,h:N.h,top:I.get(N)??0,solid:!1})),...this.raw.filter(N=>N.kind!=="text"&&N.kind!=="shadow"&&N.alpha>.2&&R(N)&&N.w>3&&N.h>3&&Math.max(N.w,N.h)<(N.kind==="image"?240:48)).map(N=>({x:N.x,y:N.y,w:N.w,h:N.h,top:0,solid:!1})),...this.cuts.filter(N=>N.op.kind==="image"&&!N.on&&!this.outside.has(N.op)&&(N.op.w>=48||N.op.h>=48)).map(({op:N,lift:G})=>({x:N.x,y:N.y,w:N.w,h:N.h,top:G,solid:!0})),...this.solids.filter(N=>!N.on&&!this.outside.has(N)).map(N=>({x:N.x,y:N.y,w:N.w,h:N.h,top:N.top,solid:!0})),...this.raw.filter(N=>N.kind==="fill"&&N.pane&&R(N)).map(N=>({x:N.x,y:N.y,w:N.w,h:N.h,top:0,solid:!0}))],B=new Map([...new Map(this.paged.map(N=>[Object.values(N.box).join(),N.box])).values()].map(N=>{const G=this.solids.find(Y=>!Y.on&&Y.x<N.x+8&&Y.y<N.y+8&&Y.x+Y.w>N.x+N.w-8&&Y.y+Y.h>N.y+N.h-8),W=G&&F.find(Y=>Y.solid&&Y.x===G.x&&Y.y===G.y&&Y.w===G.w)||{x:N.x,y:N.y,w:N.w,h:N.h,top:G?.top??0,solid:!0};return F.includes(W)||F.push(W),[W,N]})),K=(N,G)=>{const W=(C,oe)=>Dt(C,oe).reduce((ie,U)=>ie+U,0)>1.5;let Y=this.background,le=!1;for(const C of this.raw)C.kind!=="fill"&&C.kind!=="image"||C.alpha<.6||C.turn||C.w<60||C.h<30||C.x>N||C.x+C.w<N||C.y>G||C.y+C.h<G||C.clips.some(oe=>N<oe.x||N>oe.x+oe.w||G<oe.y||G>oe.y+oe.h)||(C.kind==="image"?le=!0:C.paint.includes("gradient(")?[Y,le]=[bn(Za.exec(C.paint)?.[0]??Y,Y),!1]:[Y,le]=[bn(C.paint,Y),le&&Dt(C.paint,"#000").join()!==Dt(C.paint,"#fff").join()]);if(!le)return W(Y,"#fff");const J=P.reduce((C,oe)=>Math.abs(oe.y+oe.h/2-G)<60&&oe.x>N-20&&(!C||oe.x<C.x)?oe:C,null);return J?.kind==="text"&&!J.paint.includes("gradient(")?!W(J.paint,Y):W(Y,"#fff")},$=N=>{const G=N.y+Math.min(N.h/2,150);let W=N;for(const Y of F)Y.x<W.x-1&&Y.y+2<G&&Y.y+Y.h-2>G&&(W=Y);return{x:W.x-(W.solid?0:10)-t/2,y:G,h:W.top/(W.solid?1:2),pale:K(W.x-14,G)}},Q=N=>N.reduce((G,W)=>!G||W.x<G.x?W:G,null),ae=(N,G)=>N.x+N.w/2>G.x-4&&N.x+N.w/2<G.x+G.w+4&&N.y+N.h/2>G.y&&N.y+N.h/2<G.y+G.h,we=(N,G=[])=>{const W=F.filter(C=>ae(C,N)&&!G.some(oe=>ae(C,oe))),Y=W.reduce((C,oe)=>!C||oe.y+oe.h/2<C.y?oe:C,null);if(!Y)return null;const le=Q(W.filter(C=>C.y<Y.y+Y.h&&C.y+C.h>Y.y)),J=W.find(C=>B.has(C))??Q(W.filter(C=>C.solid));return J&&B.has(J)?$(J):$(J&&J.x<le.x-6?J:le)},Me=new Map,Be=N=>{let G=Me.get(N);return G||Me.set(N,G=this.lies(N)),G},He=new Map,qe=(N,G)=>{let W=He.get(N);return W===void 0&&He.set(N,W=F.some(Y=>ae(Y,G))),W},re=N=>!N.getClientRects().length&&ve(N).display==="contents",ce=N=>{const G=[...N.children];return G.filter(re).length>2?G.flatMap(W=>re(W)?[...W.children]:[W]):G},Te=(N,G,W)=>{const Y=new Map,le=new Set,J=ce(N);for(const b of J){if(b.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span,dt+dd")||N.matches("pre,code")||!b.getClientRects().length)continue;const O=Be(b);if(O.h<12||O.w<60||O.y<G||O.y+O.h>W+30)continue;const H=`${b.tagName} ${N.matches("ul,ol,dl")?"":b.getAttribute("class")??""}`;if(!qe(b,O)){O.h>80&&b.textContent.trim()&&le.add(H);continue}Y.set(H,[...Y.get(H)??[],O])}const C=J.filter(b=>b.getClientRects().length),oe=C[0]?.querySelector("h2,h3,h4,h5,h6")?.tagName;if(C.length>2&&Y.size>1&&oe&&ve(N).display.includes("grid")&&C.filter(b=>b.tagName===C[0].tagName&&b.querySelectorAll(oe).length===1).length>=Math.max(3,C.length-1)){const b=[...Y.values()].flat();Y.clear(),Y.set("",b)}const ie=[...Y].filter(([,b])=>b.length===1);for(const[b,[O]]of ie){const H=ie.find(([z,[ue]])=>z!==b&&Y.has(z)&&z.split(" ")[0]===b.split(" ")[0]&&Math.abs(ue.x-O.x)<6&&Math.abs(ue.w-O.w)<6&&Math.abs(ue.h-O.h)<O.h*.3);H&&(Y.get(H[0]).push(...Y.get(b)),Y.delete(b))}const U=[];for(const[b,O]of Y){const H=[];for(const z of O.sort((ue,fe)=>ue.y-fe.y||ue.x-fe.x)){const ue=H[H.length-1];ue&&z.y<ue.y+ue.h-4?z.x<ue.x&&(H[H.length-1]=z):H.push(z)}(H.length>1||le.has(b)&&H[0].h>80)&&Math.max(...H.map(z=>z.x))-Math.min(...H.map(z=>z.x))<40&&U.push(H)}return U.length?U:J.flatMap(b=>{if(b.matches("nav,footer,dialog,aside,svg,pre")||!b.getClientRects().length&&!re(b))return[];if(re(b))return Te(b,G,W);const O=Be(b);return O.y+O.h<G||O.y>W?[]:Te(b,G,W)})},Ne=N=>!v.some(G=>s(G)>s(N)-90&&s(G)<s(N)+200&&!d(G,N)),Ee=(N,G,W)=>{const Y=Be(N);let le=N;for(;le.parentElement&&le.parentElement!==e&&e.contains(le.parentElement)&&Be(le.parentElement).x>Y.x-40;)le=le.parentElement;const J=Be(le);if(le===N||J.x<t*.16||Math.min(W,J.y+J.h)-Y.y<(W-G)*.5)return null;const C=F.filter(z=>z.x+z.w<J.x+4&&z.y<W&&z.y+z.h>G),oe=this.raw.some(z=>z.kind==="image"&&z.alpha>.5&&z.w>200&&z.h>160&&z.x+z.w<J.x+40&&z.y<W-60&&z.y+z.h>Y.y+60);if(!oe&&!C.some(z=>z.w>60||z.solid))return null;const ie=Y.y+Y.h-2,U=z=>Math.abs(z[0].x-Y.x)<t*.2,b=[...new Set([...le.querySelectorAll("p")].map(z=>z.parentElement))].map(z=>ce(z).filter(ue=>ue.matches("p")).map(Be).filter(ue=>ue.h>12&&ue.h<90&&ue.y>ie&&ue.y+ue.h<W)).filter(z=>oe&&z.length>2),O=[...Te(le,ie,W).filter(U),...b.filter(U)].sort((z,ue)=>ue.length-z.length)[0];if(!O){const z=F.filter(fe=>fe.y>=ie&&fe.y+fe.h<=W&&ae(fe,J)).sort((fe,V)=>fe.y-V.y||fe.x-V.x)[0];if(!z)return null;const ue=z.y+Math.min(z.h/2,150);return{to:[{x:z.x-(z.solid?0:10)-t/2,y:ue,h:z.top/(z.solid?1:2),pale:K(z.x-14,ue)}],x:J.x,points:!1}}const H=O.flatMap(z=>{const ue=F.filter(pe=>ae(pe,z)),fe=Q(ue.filter(pe=>pe.solid&&pe.h>z.h*.4))??Q(ue);if(!fe)return[];const V=fe.y+Math.min(fe.h/2,150),he=pe=>!C.some(_e=>_e.h<60&&_e.y-5<pe&&_e.y+_e.h+5>pe);for(let pe=0;pe<Math.max(fe.h,z.h);pe+=3)for(const _e of[V+pe,V-pe]){const X=Q(ue.filter(se=>se.y<_e&&se.y+se.h>_e));if(_e>z.y&&_e<z.y+z.h&&X&&he(_e))return[{x:X.x-(X.solid?0:10)-t/2,y:_e,h:X.top/(X.solid?1:2),pale:K(X.x-14,_e)}]}return[]});return H.length?{to:so(H),x:J.x,points:b.includes(O)}:null},Oe=(N,G)=>{const W=this.solids.filter(ie=>ie.kind!=="image"&&ie.element!==N&&ie.element.contains(N)&&ie.w<t*.6&&ie.h>90&&ie.y+ie.h<=G+30).sort((ie,U)=>ie.w*ie.h-U.w*U.h)[0];if(!W)return null;let Y=W.element;for(;Y&&Y!==e&&ve(Y).position!=="absolute";)Y=Y.parentElement;const le=F.filter(ie=>ie.x<W.x-8&&ie.y+ie.h>W.y&&ie.y<W.y+W.h);if(!Y||Y===e||!le.length)return null;const J=W.y+Math.min(W.h/2,150),C=ie=>Math.min(20,...le.map(U=>Math.max(U.y-ie,ie-U.y-U.h)));let oe=J;for(let ie=0;ie<W.h/2-12;ie+=3)for(const U of[J+ie,J-ie])U>W.y+12&&U<W.y+W.h-12&&C(U)>C(oe)+2&&(oe=U);return[{x:W.x-t/2,y:oe,h:W.top,pale:K(W.x-14,oe)}]},Qe=[...new Set([...this.held,...Ue.doc.querySelectorAll("nav,header,[role=navigation]")])].flatMap(N=>{if(!N.isConnected||N.ownerDocument!==Ue.doc||!N.getClientRects().length||N.querySelector("h1"))return[];const G=Be(N);return G.y<120&&G.h<160?[G]:[]}),Pe=(N,G,W,Y,le)=>{const J=N&&!Y&&M.get(N);if(J){const b=J.y+Math.min(J.h/2,150);return[{x:Math.max(0,J.x)-4-t/2,y:b,h:0,pale:K(J.x-14,b)}]}const C=Fe(N,G,W,Y,le),oe=Y?null:N&&(N.matches("h1,h2,h3,h4,h5,h6")?N:N.querySelector("h1,h2,h3,h4,h5,h6")),ie=oe&&Oe(oe,W);if(ie)return ie;const U=oe&&Ee(oe,G,W);return U&&(U.points||C.some(b=>b.x+t/2<U.x-20))?U.to:C},Fe=(N,G,W,Y,le)=>{const J=N&&(N.matches("h1,h2,h3,h4,h5,h6")?N:N.querySelector("h1,h2,h3,h4,h5,h6")),C=v.filter(X=>s(X)>G-30&&s(X)<W).sort((X,se)=>s(X)-s(se)),oe=J?[J]:N&&!N.contains(e)&&Ne(N)?[]:[C.find(X=>X.matches("h1")),...C].filter(X=>X!==void 0);let ie=null,U=null;for(const X of oe){const se=Be(X);if(ie=k(P.filter(xe=>D(xe,se))),ie){U=X;break}}if(J&&J!==N&&U===J&&ie&&!Y&&!gi(J).toLowerCase().startsWith(le.toLowerCase().slice(0,12))){const X=ie.y;this.raw.some(se=>se.kind==="image"&&se.h>100&&se.y>G-30&&se.y+se.h<X+10)&&(ie=null)}if(Y&&ie&&U?.matches("h1")&&(o.length>1||W-G<this.scroller.view*2))return[$({...ie,top:I.get(ie)??0,solid:!1})];const b=ie?ie.y+ie.h:G,O=Te(e,b-2,W),H=Math.max(1,Math.max(...F.filter(X=>X.y>=b-2&&X.y+X.h<=W).map(X=>X.y+X.h),b)-b);for(const X of[...O]){const[se,xe]=[X[0],X[X.length-1]];O.some(be=>be!==X&&be.every(Ve=>Ve.w<t*.3&&Ve.h<130)&&se.w>be[0].w*1.5&&be[0].x+Math.max(...be.map(Ve=>Ve.w))<=se.x+8&&be[0].y<xe.y+xe.h&&be[be.length-1].y+be[be.length-1].h>se.y)&&O.splice(O.indexOf(X),1)}for(const X of[...O]){const[se,xe]=[X[0].y,X[X.length-1].y+X[X.length-1].h];O.some(be=>be!==X&&be[0].x+be[0].w<=X[0].x+8&&Math.abs(be[0].w-X[0].w)<X[0].w*.15&&Math.min(xe,be[be.length-1].y+be[be.length-1].h)-Math.max(se,be[0].y)>(xe-se)*.5)&&O.splice(O.indexOf(X),1)}const z=X=>X[X.length-1].y+X[X.length-1].h-X[0].y,ue=Math.min(...F.filter(X=>X.y>=b-2&&X.y+X.h<=W).map(X=>X.x)),fe=X=>X.x+t/2<ue+t*.2,V=O.filter(X=>z(X)>H*.2).flatMap(X=>{const se=X.flatMap(xe=>we(xe)??[]);return se.filter(fe).length>1?se.filter(xe=>fe(xe)||xe.x+t/2<ue+t*.35):se.filter(fe)}),he=J||!N||!Ne(N)?null:O.filter(X=>z(X)>H*.2).map(X=>X.flatMap(se=>{const xe=F.some(be=>be.solid&&be.h>120&&ae(be,se))?we(se):null;return xe&&xe.x+t/2>se.x-20?[xe]:[]})).find(X=>X.length>2&&X.length>V.length);if(he)return so(he);if(!V.length){const X=O.filter(se=>se.length>2&&z(se)>H*.3&&(!ie||Math.abs(se[0].x-ie.x)<t*.06)).flat().flatMap(se=>{const xe=we(se);return xe&&xe.x+t/2>se.x-20?[xe]:[]});if(X.length>2)return so(X)}if(!V.length){const X=this.raw.find(se=>se.kind==="image"&&se.w>t*.4&&se.h>120&&se.x<t*.2&&!(se.live&&se.w>t*1.1)&&se.y>=b-2&&se.y+se.h<=W+30);if(X)return[{x:Math.max(0,X.x)-4-t/2,y:X.y+X.h/2,h:0,pale:K(X.x-14,X.y+X.h/2)}]}if(V.length){const X=O.filter(se=>z(se)>H*.2).flat();for(const se of this.raw){if(se.kind!=="image"||se.w<t*.35||se.w>t*.9||se.x<2||se.h<200||se.alpha<.5||se.x>ue+t*.2||se.y<b-2||se.y+se.h>W+30)continue;const xe=F.some(Ve=>Ve.x<se.x-2&&Ve.y<se.y+se.h&&Ve.y+Ve.h>se.y)||V.some(Ve=>Ve.y>se.y-12&&Ve.y<se.y+se.h+12),be=se.y+Math.min(se.h/2,150);!xe&&!X.some(Ve=>ae(se,Ve))&&V.push({x:se.x-4-t/2,y:be,h:0,pale:K(se.x-14,be)})}}const pe=V.length?null:F.filter(X=>X.solid&&X.w>t*.15&&X.h>90&&X.y>=b-2&&X.y+X.h<=W+30).sort((X,se)=>X.y-se.y||X.x-se.x)[0],_e=V.length?V:[pe?$(pe):we({x:0,y:b-2,w:t,h:W-b},Qe.filter(X=>X.y+X.h>b))??we({x:0,y:b-2,w:t,h:W-b})].filter(X=>X!==null);if(Y&&ie&&U?.matches("h1")&&_e.length>40)return[$({...ie,top:I.get(ie)??0,solid:!1})];if(!_e.length){const X=this.raw.filter(se=>(se.kind==="image"||se.mover)&&se.alpha>.2&&se.y>=b-30&&se.y+se.h<=W+60&&se.x<t*.6&&se.w*se.h>6e3).sort((se,xe)=>xe.w*xe.h-se.w*se.h)[0];if(X){const[se,xe]=[Math.max(0,X.x,...X.clips.filter(be=>!be.turn).map(be=>be.x)),X.y+Math.min(X.h/2,150)];return[{x:se-4-t/2,y:xe,h:0,pale:K(se-14,xe)}]}if(ie)return[$({...ie,top:I.get(ie)??0,solid:!1})]}return so(_e)},ut=[...e.querySelectorAll("footer")].filter(N=>N.getClientRects().length&&!N.closest("article,li,blockquote")&&s(N)+N.getBoundingClientRect().height>n-300).map(s).sort((N,G)=>G-N)[0]??n;return o.map(({name:N,y:G,at:W},Y)=>{const le=Y===0?i:Math.max(i,G),J=o[Y+1]?.y??n,C=Y===o.length-1&&ut>le+120&&ut<J&&!(W&&W.closest("footer"))?ut-4:J;return{name:N,x:0,y:le,w:t,h:J-le,targets:Pe(W,le,C,this.source.first&&Y===0,N)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(l,h,u,c)=>{const d=(h??"").replace(/\s+/g," ").trim();if(!d||d.length>28||n.length>=40)return;const p=l.x+l.w/2<t/2-20?-1:1,m=p<0?l.x:l.x+l.w;(p<0?m>t*.2:m<t*.8)||n.some(v=>v.side===p&&Math.abs(v.y-l.y)<40)||n.push({text:d,x:m-t/2,y:l.y,h:c,side:p,link:u})};if(i){for(const l of e.querySelectorAll(i.at)){const h=this.solidOf.get(l),u=h&&this.solids.includes(h)?h:null,c=this.links.findIndex(d=>l.contains(d.element)||d.element.contains(l));a(u??this.boxOf(l.getBoundingClientRect()),(l.querySelector(i.name)??l).textContent,c,u?.top??0)}return n}let o=0;for(const l of this.solids){if(l.kind!=="image"||l.w<140||l.w>t*.62)continue;let h=l.element.parentElement;for(let d=0;d<5&&h&&!h.querySelector("h1,h2,h3,h4,h5,h6");d++)h=h.parentElement;const u=h?.querySelectorAll("h2,h3,h4,h5,h6");if(!h||u?.length!==1)continue;const c=u[0].textContent;this.solids.filter(d=>d!==l&&d.kind==="image"&&!d.on&&h.contains(d.element)&&d.w>l.w*.6).length>1||(o++,a(l,c,l.link>=0?l.link:this.links.findIndex(d=>h.contains(d.element)),l.top))}const s=n.filter(l=>n.every(h=>h===l||h.text!==l.text));return s.length<o*.4?[]:s}}const Xu=r=>!/gradient\(|url\(/.test(r)&&!at(r)&&Dt(r,"#000").every((e,t)=>Math.abs(e-Dt(r,"#fff")[t])<.06),bn=(r,e)=>`rgb(${Dt(r,e).map(t=>Math.round(t*255)).join(", ")})`;function Hy(r,e){let t="";for(const[i,n]of[[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]])for(;r>=i;r-=i)t+=n;return e?t.toUpperCase():t}function Pt(r){const e=Ue.doc.createTreeWalker(r,4),t=Ue.doc.createRange();let i="",n=null;const a=l=>(l??"").replace(/\s+/g,""),o=[...r.querySelectorAll("[aria-hidden=true]")].filter(l=>!l.parentElement.closest("[aria-hidden=true]")).map(l=>a(l.textContent)).join(""),s=!!o&&o+o===a(r.textContent);for(;e.nextNode();){const l=e.currentNode;if(s&&l.parentElement.closest("[aria-hidden=true]"))continue;if(!l.data.trim()){i+=" ";continue}let h=!1;for(let d=l.parentElement;d&&d!==r&&!h;d=d.parentElement){const p=ve(d);h=d.matches("[role=tooltip]")||p.position==="absolute"&&(p.visibility==="hidden"||parseFloat(p.opacity)<.02)}if(h)continue;t.selectNodeContents(l);const u=t.getBoundingClientRect(),c=i.trim()&&l.parentElement.closest("a,button");c&&c!==r&&r.contains(c)&&l.parentElement.getBoundingClientRect().width<=1.5||(n&&(u.left-n.right>2||u.top>=n.bottom-2||u.left<n.right-4&&u.top>n.top+n.height*.4)&&(i+=" "),i+=l.data,n=u)}return i}function Br(r){return r.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,n]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:n,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-n}},r)}function El(r,e,t){const i=e.filter(a=>{if(a.path)return!1;const[o,s,l,h]=[t.x-a.x,t.y-a.y,a.x+a.w-t.x-t.w,a.y+a.h-t.y-t.h];return[[o,s],[l,s],[l,h],[o,h]].some(([u,c],d)=>a.r[d]>4&&u<a.r[d]*.29&&c<a.r[d]*.29)});if(!i.length)return r;const n=i.map(({x:a,y:o,w:s,h:l,r:h})=>({x:a,y:o,w:s,h:l,r:h,turn:null,paint:"#fff",fit:{size:"auto",position:"0% 0%",repeat:"repeat"}}));return[...r??[],...n]}function Vy(r){const e=r.matches("h1,h2,h3")&&r.getAttribute("aria-label")?.trim();if(!e||!r.textContent.trim())return"";const t=Ue.doc.createTreeWalker(r,4);for(;t.nextNode();)if(t.currentNode.data.trim()&&!t.currentNode.parentElement.closest("[aria-hidden=true]"))return"";return e}const Wy=r=>{const e=r.querySelector("[aria-label]")?.getAttribute("aria-label")?.trim()??"",[t,i]=[r.textContent,e].map(n=>n.replace(/\s+/g,""));return i.length>2&&t.length>=i.length*2&&t.length%i.length===0&&[...i].every(n=>t.includes(n))?e:""},gi=r=>Vy(r)||Wy(r)||Sn(Pt(r),ve(r).textTransform==="capitalize"?"capitalize":"none");function Gy(r){const[,,e=0,t=0]=r.replace(Za,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function ju(r,e){const[t,i]=[Dt(r,e),Dt(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const Xy=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",jy=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),io=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function no({x:r,y:e,w:t,h:i},[n,a,o,s]){const[l,h]=[Math.abs(n)*t+Math.abs(o)*i,Math.abs(a)*t+Math.abs(s)*i];return{x:r+(t-l)/2,y:e+(i-h)/2,w:l,h}}function qy(r,e){const t=/^(x|y|[-\d.]+ [-\d.]+ [-\d.]+) (-?[\d.]+)deg$/.exec(r.rotate),i=r.transform.startsWith("matrix3d");if(!e&&!i&&!t)return;let n=e??new DOMMatrix;if(t){const[a,o,s]=t[1]==="x"?[1,0,0]:t[1]==="y"?[0,1,0]:t[1].split(" ").map(Number);n=n.rotateAxisAngle(a,o,s,Number(t[2]))}return r.transform==="none"?n:n.multiply(new DOMMatrix(r.transform))}const $y=r=>(r.m11*r.m22-r.m12*r.m21)*(r.m11*(r.m22*r.m33-r.m23*r.m32)-r.m12*(r.m21*r.m33-r.m23*r.m31)+r.m13*(r.m21*r.m32-r.m22*r.m31))<0;function qu(r){let e=[1,0,0,1];const t=/^(x|y) /.exec(r.rotate)?.[1];if(t)e=Math.cos(parseFloat(r.rotate.slice(2))*Math.PI/180)<0?t==="x"?[1,0,0,-1]:[-1,0,0,1]:e;else if(r.rotate&&r.rotate!=="none"){const n=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(n),Math.sin(n),-Math.sin(n),Math.cos(n)]}if(r.scale&&r.scale!=="none"){const[n,a=n]=r.scale.split(" ").map(Number);e=io(e,[n,0,0,a])}const i=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(i){const n=i[2].split(",").map(Number);e=io(e,i[1]?[n[0],n[1],n[4],n[5]]:[n[0],n[1],n[2],n[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Yy(r,e){const t=at(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:r.x+t,y:r.y+t,w:r.w-t*2,h:r.h-t*2}:r}function Ky(r,e){const[t,i]=[r,e].map(l=>{const h=[];for(let u=l;u;u=u.parentElement)h.unshift(u);return h});let n=0;for(;t[n]&&t[n]===i[n];)n++;const a=l=>{let h=-.5;for(const u of l.slice(n)){const{position:c,zIndex:d}=ve(u);if(c!=="static"){if(d!=="auto")return parseInt(d,10);h=0}}return h},[o,s]=[a(t),a(i)];return o!==s?o<s:!!(r.compareDocumentPosition(e)&4)}function $u(r,e,t,i=4){let n=null;for(const a of e)a.kind==="cell"||a.top<=(n?.top??0)||Math.min(a.x+a.w,r.x+r.w)-Math.max(a.x,r.x)<i||Math.min(a.y+a.h,r.y+r.h)-Math.max(a.y,r.y)<i||r.x>a.x-i&&r.y>a.y-i&&r.x+r.w<a.x+a.w+i&&r.y+r.h<a.y+a.h+i||t(a)&&(n=a);return n}function Zy(r,e){const t=/^inset\(([^)]*)\)(?:\s+(?:border|padding|content|margin)-box)?$/.exec(r.trim());if(!t||t[1].includes("("))return null;const[i,n]=t[1].split(/\s*\bround\b\s*/),a=(w,S)=>(parseFloat(w)||0)*(w.endsWith("%")?S/100:1),o=w=>[w[0],w[1]??w[0],w[2]??w[0],w[3]??w[1]??w[0]],[s,l,h,u]=o(i.trim().split(/\s+/)),[c,d,p,m]=[a(s,e.h),a(l,e.w),a(h,e.h),a(u,e.w)],[v,f]=[Math.max(0,e.w-m-d),Math.max(0,e.h-c-p)],g=n?o(n.split("/")[0].trim().split(/\s+/)).map(w=>Math.min(a(w,e.w),v/2,f/2)):Xt;return{x:e.x+m,y:e.y+c,w:v,h:f,r:g}}function ro(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const h=r[l],u=parseFloat(h)||0;return h.includes("%")?u/100*Math.min(e.w,e.h):u}),[i,n,a,o]=t,s=Math.min(1,e.w/(i+n||1),e.w/(a+o||1),e.h/(i+o||1),e.h/(n+a||1));return t.map(l=>l*s)}function Tl(r){for(let e=r;e;e=e.parentElement){const t=ve(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const ao=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"",i=/["']wght["']\s+([\d.]+)/.exec(r.fontVariationSettings)?.[1];return`${r.fontStyle} ${t}${i?Math.round(Math.min(1e3,Math.max(1,+i))):r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},Al=r=>r.webkitTextFillColor||r.color,Sn=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function Jy(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,o=[],s=r.textDecorationColor||r.color;return at(s)?[]:(i.includes("underline")&&o.push({y:e+a,h:n,color:s}),i.includes("line-through")&&o.push({y:e-t*.28,h:n,color:s}),o)}const Rl=new WeakMap;let Ue;function zr(r){let e=Rl.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Rl.set(r,e)}Ue=e}const Qy=r=>Rl.get(r)?.metrics.clear(),Yu="[role=menu],[role=listbox],[data-radix-popper-content-wrapper]",ct=(r,e)=>r.tagName===e,En=r=>r.tagName==="svg";function oo(r){let e=Ue.metrics.get(r);if(!e){Ue.g.font=r;const t=Ue.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Ue.metrics.set(r,e)}return e}function ri(r,e,t="0px"){const{g:i}=Ue;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const Ku=new Map;function Dt(r,e="#fff"){const t=`${r} ${e}`,i=Ku.get(t);if(i)return i;const{g:n}=Ue;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),o=[a[0]/255,a[1]/255,a[2]/255];return Ku.set(t,o),o}const e_=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],t_={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function i_(r){const e=ve(r),t=s=>s.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=jt(e.fontFamily).map(t),n=[...r.textContent??""].map(s=>s.codePointAt(0));if(!n.length)return[];const a=[],o=(s,l)=>{for(const h of s){if("cssRules"in h&&o(h.cssRules,l),h.constructor.name!=="CSSFontFaceRule"||a.length>3)continue;const u=h.style,c=g=>u.getPropertyValue(g);if(!i.includes(t(c("font-family")))||/italic|oblique/.test(c("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(c("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),p=Number(e.fontWeight);if(d.length>1?p<d[0]||p>d[1]:p!==d[0])continue;const m=c("unicode-range").split(",").flatMap(g=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(g)?.slice(1).map(w=>w&&parseInt(w,16))??[]);if(m.length&&!n.some(g=>m.some((w,S)=>S%2===0&&g>=w&&g<=(m[S+1]??w))))continue;const v=/url\((["']?)(.*?)\1\)/.exec(c("src"))?.[2],f=v&&(v.startsWith("data:")?v:xl(new URL(v,l).href));f&&a.push(`@font-face{font-family:${c("font-family")};font-style:${c("font-style")||"normal"};font-weight:${c("font-weight")||"400"};src:url(${f})}`)}};for(const s of Ue.doc.styleSheets)try{o(s.cssRules,s.href??Ue.doc.baseURI)}catch{}return a}function n_(r){if(!Cl.has(r)){const e=xl(r);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));Cl.set(r,new DOMParser().parseFromString(t,"image/svg+xml"))}return Cl.get(r)}const Cl=new Map;function Zu(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((u,c)=>{const d=Ue.win.getComputedStyle(u),p=u.closest("defs,symbol")&&u.parentElement?Ue.win.getComputedStyle(u.parentElement):null,m=u.parentElement&&Ue.win.getComputedStyle(u.parentElement),v=c>0&&d.display==="none",f=v?[]:e_;n[c].removeAttribute("class"),n[c].setAttribute("style",f.map(g=>[g,d.getPropertyValue(g)]).filter(([g,w])=>w&&!(p&&/^(fill|stroke)/.test(g)&&p.getPropertyValue(g)===w&&!u.hasAttribute(g))&&(t_[g]!==w||c>0&&/^(fill|stroke)/.test(g)&&m?.getPropertyValue(g)!==w)&&!(c===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(g))&&!(g.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(g)&&!/^t(ext|span)$/i.test(u.tagName))&&!(g.startsWith("stop")&&u.tagName!=="stop")).map(([g,w])=>`${g}:${w.replace(/url\("[^"#]*#/g,'url("#')}`).join(";")),v&&/^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(u.tagName)&&n[c].setAttribute("style","display:none")}),i.forEach((u,c)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(u.tagName))return;const d=u.parentElement,p=u.getAttribute("attributeName")??"",m=d?.[p]?.animVal,v=n[i.indexOf(d)];m&&typeof m.value=="number"&&v?.setAttribute(p,String(m.value)),n[c].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),o=new Set,s=u=>{for(const c of u.querySelectorAll("use")){const[d,p]=(c.getAttribute("href")??c.getAttribute("xlink:href")??"").split("#");if(!p)continue;const m=d?n_(new URL(d,Ue.doc.baseURI).href):null;if(d&&c.setAttribute("href",`#${p}`),o.has(p)||t.querySelector(`[id="${CSS.escape(p)}"]`))continue;const v=(d&&new URL(d,Ue.doc.baseURI).pathname!==Ue.doc.location.pathname?m:Ue.doc)?.getElementById(p);if(!v)continue;o.add(p);const f=v.cloneNode(!0);a.append(f),s(f)}};s(t);for(const u of t.querySelectorAll("image")){const c=u.getAttribute("href")??u.getAttribute("xlink:href")??"";if(!c||c.startsWith("data:"))continue;const d=xl(new URL(c,Ue.doc.baseURI).href);d&&u.setAttribute("href",d)}a.childNodes.length&&t.prepend(a);const l=[...r.querySelectorAll("text,tspan")].flatMap(u=>i_(u));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/Vt(r)} ${e.h/Vt(r)}`);const h=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*h)),t.setAttribute("height",String(e.h*h)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=ve(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function so(r){const e=(n,a)=>n.filter((o,s)=>s===0||o.y-n[s-1].y>a),t=e(r.sort((n,a)=>n.y-a.y),8),i=t.slice(1).map((n,a)=>n.y-t[a].y).sort((n,a)=>n-a);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}async function Ll(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function r_(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await Ll(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function a_(r){const e=Po();if(!e)return null;try{const t=await fetch(r,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const n=i.tracks.selectedTrack?.frameCount??1,{image:a}=await i.decode({frameIndex:Math.floor((n-1)*.6)}),o=Object.assign(document.createElement("canvas"),{width:a.displayWidth,height:a.displayHeight});o.getContext("2d").drawImage(a,0,0),a.close(),i.close();const s=await new Promise(l=>o.toBlob(l));return s&&await Ll(URL.createObjectURL(s),!1)}catch{return null}}const Ju=new WeakMap,[o_,s_]=[6e6,3200];async function l_(r,e){const{naturalWidth:t,naturalHeight:i}=e;if(t*i<o_||!/^(https?|blob):/.test(r))return;const n=Math.min(1,s_/Math.max(t,i));try{const a=await fetch(r,{mode:"cors",credentials:"omit",cache:"force-cache"});a.ok&&Ju.set(e,await createImageBitmap(await a.blob(),{resizeWidth:Math.round(t*n),resizeHeight:Math.round(i*n),resizeQuality:"high"}))}catch{}}const Hr=r=>Ju.get(r)??r;class h_{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=gp(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const a=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&a.add(l.src);for(const h of(l.masks??[]).flatMap(u=>[u,...u.more??[]]))h.src&&!this.found.has(h.src)&&a.add(h.src)}if(!a.size)return void await n;let o=!0;const s=Promise.all([...a].map(l=>{let h=this.coming.get(l);return h||this.coming.set(l,h=this.fetch(l)),h.then(()=>{o||i(l)})}));await Promise.race([s,new Promise(l=>setTimeout(l,t))]),o=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await a_(e):null)??await Ll(e,t)??(t?await r_(e):null);if(i&&await x_(e,i)&&ad.add(i),i&&await l_(i.src,i),this.found.set(e,i),i&&!t&&/^https?:/.test(e)&&this.weigh(e,i),this.found.get(e))return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const n=(this.tries.get(e)??0)+1;this.tries.set(e,n),n<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(n-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}weigh(e,t){const i=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0});try{return i.drawImage(t,0,0,1,1),i.getImageData(0,0,1,1),!1}catch{return this.found.set(e,null),this.blocked.add(e.slice(0,160)),!0}}weed(e){let t=!1;for(const i of e){for(const n of[i.kind==="image"?i.src:"",...(i.masks??[]).map(a=>a.src??"")]){const a=n&&this.found.get(n);a&&this.weigh(n,a)&&(t=!0)}i.kind==="image"&&i.live&&(ho.delete(i.live),An(i.live)||(t=!0))}return t}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmClear(e){return this.filmGround(e),this.cutOut.has(e)}cutOut=new WeakSet;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...o]=[[1,1],[22,1],[1,22],[22,22]].map(([s,l])=>[...i.getImageData(s,l,1,1).data]);[a,...o].filter(s=>s[3]<128).length>1?this.cutOut.add(e):o.every(s=>s.every((l,h)=>Math.abs(l-a[h])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}rounded(e){const t=this.corners.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return 0;const n=200,a=Object.assign(document.createElement("canvas"),{width:n,height:n}).getContext("2d",{willReadFrequently:!0});let o=0;try{a.drawImage(Hr(i),0,0,n,n);const s=(h,u)=>{let c=0;for(;c<n/2&&h[(u?n-1-c:c)*4+3]<128;)c++;return c},l=[0,n-1].map(h=>a.getImageData(0,h,n,1).data).flatMap(h=>[s(h,!1),s(h,!0)]);Math.min(...l)>0&&Math.max(...l)<n/2&&Math.max(...l)-Math.min(...l)<6&&(o=Math.max(...l)/n)}catch{}return this.corners.set(e,o),o}corners=new Map;fine(e){const t=this.thin.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return!1;const n=Math.min(1,240/Math.max(i.naturalWidth||240,i.naturalHeight||240)),[a,o]=[Math.max(8,Math.round((i.naturalWidth||240)*n)),Math.max(8,Math.round((i.naturalHeight||240)*n))],s=Object.assign(document.createElement("canvas"),{width:a,height:o}).getContext("2d",{willReadFrequently:!0});let l=!1;try{s.drawImage(Hr(i),0,0,a,o);const{data:h}=s.getImageData(0,0,a,o),u=(p,m)=>p>=0&&m>=0&&p<a&&m<o&&h[(m*a+p)*4+3]>60;let[c,d]=[0,0];for(let p=0;p<o;p++)for(let m=0;m<a;m++)u(m,p)&&(c++,u(m-3,p)&&u(m+3,p)&&u(m,p-3)&&u(m,p+3)&&d++);l=c>60&&d<c*.12}catch{}return this.thin.set(e,l),l}thin=new Map;guessed=new Map;mistaken(e){const t=this.guessed.get(e);return t===void 0||!this.found.get(e)?!1:(this.guessed.delete(e),this.seeThrough(e)!==t)}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i){const l=/\.svg([?#]|$)/.test(e);return this.guessed.set(e,l),l}const n=24,a=document.createElement("canvas");a.width=a.height=n;const o=a.getContext("2d",{willReadFrequently:!0});let s=!1;try{o.drawImage(Hr(i),0,0,n,n);const{data:l}=o.getImageData(0,0,n,n),h=(c,d)=>l[(d*n+c)*4+3]<128,u=[0,n-1].flatMap(c=>[0,n-1].map(d=>[...l.slice((c*n+d)*4,(c*n+d)*4+4)]));u.every(c=>c[3]>250&&c.every((d,p)=>Math.abs(d-u[0][p])<5))&&this.grounds.set(e,[u[0][0]/255,u[0][1]/255,u[0][2]/255]),s=[h(1,1),h(n-2,1),h(1,n-2),h(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,s),s}}const Qu=/drop-shadow\((?:[^()]|\([^()]*\))*\)/g,lo=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return(r.filter.includes("drop-shadow")?[...r.filter.matchAll(Qu)].reduce((n,[a])=>Math.max(n,[...a.matchAll(/(-?[\d.]+)px/g)].reduce((o,[,s])=>o+Math.abs(Number(s))*1.5,0)),0):0)+t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},nn=(r,e)=>{const t=lo(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function Vr(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const o=r.getContext("2d",{alpha:!1});o.fillStyle=n,o.fillRect(0,0,r.width,r.height),o.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),o.translate(-e.x,-e.y),rn(o),Pl(o,i.filter(s=>nn(s,e)),t,a)}function Pl(r,e,t,i){for(let n=0;n<e.length;n++){const{group:a}=e[n];if(!a){let s=1;for(;n+s<e.length&&c_(e[n],e[n+s]);)s++;const l=s>1||!("filter"in r)?0:u_(e,n);if(s>1)ed(r,e.slice(n,n+s),t,i);else if(l>3){const h=Object.assign(document.createElement("canvas"),{width:r.canvas.width,height:r.canvas.height}).getContext("2d");rn(h),h.setTransform(r.getTransform());for(const u of e.slice(n,n+l))Tn(h,{...u,filter:""},t,i);r.save(),r.setTransform(1,0,0,1,0,0),r.filter=e[n].filter,r.drawImage(h.canvas,0,0),r.restore(),s=l}else Tn(r,e[n],t,i);n+=s-1;continue}const o=Object.assign(document.createElement("canvas"),{width:r.canvas.width,height:r.canvas.height}).getContext("2d");for(rn(o),o.setTransform(r.getTransform());e[n]?.group===a;n++)Tn(o,e[n],t,i);n--,r.save(),r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation=Il(a.blend),r.drawImage(o.canvas,0,0),r.restore()}}const c_=(r,e)=>!!r.masks?.length&&r.masks.length===e.masks?.length&&!r.blend&&!e.blend&&!e.group&&r.masks.every((t,i)=>t===e.masks[i]),u_=(r,e)=>{const{filter:t}=r[e];if(!t||/blur|drop-shadow|opacity|url/.test(t))return 0;let i=0;for(;e+i<r.length&&r[e+i].filter===t&&!r[e+i].masks?.length&&!r[e+i].blend&&!r[e+i].group;)i++;return i},Il=r=>r==="plus-lighter"?"lighter":r;function rn(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function ed(r,e,t,i){const[n]=e,a=r.getTransform(),o=e.map(w=>({one:w,by:lo(w)+1})),s=Math.min(...o.map(({one:w,by:S})=>w.x-S)),l=Math.min(...o.map(({one:w,by:S})=>w.y-S)),h=Math.max(...o.map(({one:w,by:S})=>w.x+w.w+S)),u=Math.max(...o.map(({one:w,by:S})=>w.y+w.h+S)),[c,d]=[Math.max(0,Math.floor(a.a*s+a.e)),Math.max(0,Math.floor(a.d*l+a.f))],p=Math.min(r.canvas.width,Math.ceil(a.a*h+a.e))-c,m=Math.min(r.canvas.height,Math.ceil(a.d*u+a.f))-d;if(p<=0||m<=0)return;const v=()=>{const w=Object.assign(document.createElement("canvas"),{width:p,height:m}).getContext("2d");return rn(w),w.setTransform(a.a,0,0,a.d,a.e-c,a.f-d),w},f=v();for(const w of e)Tn(f,{...w,masks:void 0,blend:""},t,i);const g=w=>{const S=v();w.turn&&Ul(S,w,w.turn),S.beginPath(),$t(S,w,w.r);const{hole:_}=w;if(_){const y={x:w.x+_.l,y:w.y+_.t,w:w.w-_.l-_.r,h:w.h-_.t-_.b};$t(S,y,w.r.map(x=>Math.max(0,x-_.t))),S.fill("evenodd")}else{S.clip();const y=w.src?i.get(w.src):null;if(w.src&&!y)return;try{Nl(S,w,y?rd(y,w):null,w.fit,t,(x,E)=>y?x.drawImage(Hr(y),E.x,E.y,E.w,E.h):id(x,w.paint,E,E))}catch{return null}}for(const y of w.more??[]){const x=g(y);if(!x)return x;S.save(),S.setTransform(1,0,0,1,0,0),S.drawImage(x.canvas,0,0),S.restore()}return S};for(const w of n.masks){const S=g(w);if(S===void 0)return;S&&(f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="destination-in",f.drawImage(S.canvas,0,0))}r.save(),r.setTransform(1,0,0,1,0,0),n.blend&&(r.globalCompositeOperation=Il(n.blend)),r.drawImage(f.canvas,c,d),r.restore()}function d_(r,e,t,i){const n=r.getTransform(),a=Number(/blur\(([\d.]+)px\)/.exec(e.filter)?.[1]??0),o=a&&!e.filter.includes("drop-shadow")?1/Math.max(1,Math.min(8,a*t/6)):1,s=lo(e)+2,l=[Math.max(-s*n.a,n.a*(e.x-s)+n.e),Math.max(-s*n.d,n.d*(e.y-s)+n.f)].map(Math.floor),h=[Math.min(r.canvas.width+s*n.a,n.a*(e.x+e.w+s)+n.e),Math.min(r.canvas.height+s*n.d,n.d*(e.y+e.h+s)+n.f)].map(Math.ceil),[u,c]=[h[0]-l[0],h[1]-l[1]];if(u<=0||c<=0)return;const d=()=>{const v=Object.assign(document.createElement("canvas"),{width:Math.ceil(u*o),height:Math.ceil(c*o)}).getContext("2d");return rn(v),v},p=d();p.setTransform(n.a*o,0,0,n.d*o,(n.e-l[0])*o,(n.f-l[1])*o),e.turn&&Ul(p,e,e.turn),nd(p,e,t*o,i);const m=d();m.filter=e.filter.replace(/(-?[\d.]+)px/g,(v,f)=>`${Number(f)*t*o}px`),m.drawImage(p.canvas,0,0),r.setTransform(1,0,0,1,0,0),r.drawImage(m.canvas,l[0],l[1],m.canvas.width/o,m.canvas.height/o)}function Tn(r,e,t,i){if(e.masks?.length)return ed(r,[e],t,i);r.save();try{for(const n of e.clips){const a=lo(e);!n.path&&!n.turn&&n.r.every(o=>!o)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(p_(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=Il(e.blend)),e.filter&&"filter"in r?d_(r,e,t,i):(e.turn&&Ul(r,e,e.turn),nd(r,e,t,i))}catch{}r.restore()}function Ul(r,e,[t,i,n,a]){const[o,s]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,o-t*o-n*s,s-i*o-a*s)}function $t(r,{x:e,y:t,w:i,h:n},a){a.every(o=>o<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(o=>Math.max(0,o)))}function p_(r){const e=new Path2D;if(r.path?f_(e,r):$t(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[o,s]=[r.x+r.w/2,r.y+r.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,n,a,o-t*o-n*s,s-i*o-a*s])),l}const St=(r,e)=>{let t=0,i=!1;for(const[,n,a,o]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const s=o==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-s:s,i=!0}return i?t:e/2};function f_(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")jt(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[o,s]=Yt(n),l=[e.x+St(o,e.w),e.y+St(s,e.h)];a?r.lineTo(...l):r.moveTo(...l)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[o,s="50%"]=Yt(a),[l,h]=[e.x+St(o,e.w),e.y+St(s,e.h)],[u,c=u]=Yt(n),d=Math.min(l-e.x,e.x+e.w-l,h-e.y,e.y+e.h-h),p=(v,f)=>!v||/closest|farthest/.test(v)?d:St(v,f),m=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(l,h,p(u,m||e.w),p(c,m||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[o,s=o,l=o,h=s]=Yt(n),u={x:e.x+St(h,e.w),y:e.y+St(o,e.h),w:0,h:0};u.w=e.x+e.w-St(s,e.w)-u.x,u.h=e.y+e.h-St(l,e.h)-u.y;const c=a?Math.min(St(Yt(a)[0],Math.min(e.w,e.h)),u.w/2,u.h/2):0;$t(r,u,[c,c,c,c])}else if(t==="shape"){let[n,a]=[e.x,e.y];jt(i.replace(/^(nonzero|evenodd)\s*,?\s*/,"")).forEach((o,s)=>{const l=Yt(o),[h,u]=s?l:["move","to",l.shift()],c=u==="by",[d,p]=[w=>(c?n:e.x)+St(w,e.w),w=>(c?a:e.y)+St(w,e.h)],m=s?l.slice(2):l,[v,f=[]]=m.join(" ").split(/\s*\bwith\b\s*/).map(Yt),g=f.join(" ").split(/\s*\/\s*/).map(Yt).filter(w=>w.length>1).map(([w,S])=>[d(w),p(S)]);if(h==="close")return r.closePath();if(h==="hline")n=d(v[0]);else if(h==="vline")a=p(v[0]);else{const w=[d(v[0]),p(v[1]??"0")];h==="move"?r.moveTo(...w):h==="curve"&&g.length>1?r.bezierCurveTo(...g[0],...g[1],...w):(h==="curve"||h==="smooth")&&g.length?r.quadraticCurveTo(...g[0],...w):r.lineTo(...w),[n,a]=w;return}r.lineTo(n,a)}),r.closePath()}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function Yt(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function m_(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const c=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*c,e.h*c]}}else{const[c,d="auto"]=Yt(t.size||"auto"),[p,m]=[c==="auto",d==="auto"];i=p?e?.w??r.w:St(c,r.w),n=m?e?.h??r.h:St(d,r.h),p&&!m&&a&&(i=n*a),m&&!p&&a&&(n=i/a)}const o=(c,d,p)=>{const m={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[c]??c;let v=0;for(const[,f,g,w]of m.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const S=w==="%"?Number(g)/100*(d-p):Number(g);v+=f.startsWith("-")?-S:S}return v},[s,l="center"]=Yt(t.position||"0% 0%"),[h,u=h]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+o(s,r.w,i),y:r.y+o(l,r.h,n),w:i,h:n,rx:h!=="no-repeat",ry:u!=="no-repeat"}}function Nl(r,e,t,i,n,a){const o=m_(e,t,i);if(o.w<.5||o.h<.5)return;if(o.x<=e.x+.5&&o.y<=e.y+.5&&o.x+o.w>=e.x+e.w-.5&&o.y+o.h>=e.y+e.h-.5||!o.rx&&!o.ry)return a(r,o);const s=document.createElement("canvas");s.width=Math.max(1,Math.min(4096,Math.round(o.w*n))),s.height=Math.max(1,Math.min(4096,Math.round(o.h*n)));const l=s.getContext("2d");rn(l),l.scale(s.width/o.w,s.height/o.h),a(l,{x:0,y:0,w:o.w,h:o.h});const h=r.createPattern(s,o.rx&&o.ry?"repeat":o.rx?"repeat-x":"repeat-y");h.setTransform(new DOMMatrix([o.w/s.width,0,0,o.h/s.height,o.x,o.y])),r.fillStyle=h,r.fillRect(e.x,e.y,e.w,e.h)}function td(r,e,{x:t,y:i,w:n,h:a}){const[,o,s,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!s)return e;const h=jt(l),u=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let c="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(h[0])||!u.test(h[0]))&&(c=h.shift()),c=c.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,p;if(s==="linear"){let S=Math.PI;const _=/(-?[\d.]+)(deg|turn|rad)/.exec(c);if(_)S=Number(_[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[_[2]];else if(c.startsWith("to ")){const[T,A,R,P]=["right","left","top","bottom"].map(F=>c.includes(F)),I=T||A,D=R||P,k=I&&D?Math.atan2(a,n):0;I&&D?S=R?T?k:-k:T?Math.PI-k:Math.PI+k:S=T?Math.PI/2:A?-Math.PI/2:R?0:Math.PI}const[y,x]=[Math.sin(S),-Math.cos(S)];p=Math.abs(n*y)+Math.abs(a*x)||1;const[E,M]=[t+n/2,i+a/2];d=T=>r.createLinearGradient(E-y*p/2,M-x*p/2,E+y*p*(T-.5),M+x*p*(T-.5))}else{const[S,_="50% 50%"]=c.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),y=A=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[A]??A,[x,E="50%"]=Yt(_).map(y),[M,T]=[t+St(x,n),i+St(E,a)];if(s==="conic"){const A=/from (-?[\d.]+)(deg|turn|rad)/.exec(c),R=A?Number(A[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[A[2]]:0;p=360,d=()=>r.createConicGradient(R-Math.PI/2,M,T)}else{const[A,R,P,I]=[M-t,t+n-M,T-i,i+a-T].map(Math.abs),D=/circle/.test(S)||/^[\d.]+px$/.test(S.trim())&&!/ellipse/.test(S);let[k,F]=[0,0];const B=S.includes("closest")?Math.min:Math.max;if(/side/.test(S))[k,F]=D?[B(A,R,P,I),B(A,R,P,I)]:[B(A,R),B(P,I)];else if(/\d/.test(S)){const[$,Q=$]=Yt(S.replace(/circle|ellipse/,""));[k,F]=[St($,n),St(Q,D?n:a)]}else{const[$,Q]=[B(A,R),B(P,I)];[k,F]=D?[Math.hypot($,Q),Math.hypot($,Q)]:[$*Math.SQRT2,Q*Math.SQRT2]}p=k||1;const K=F/(k||1);d=$=>Object.assign(r.createRadialGradient(M,T,0,M,T,Math.max(.01,p*$)),{squash:{cy:T,by:K}})}}const m=[];for(const S of h){const _=Yt(S),y=_.filter(E=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(E)).map(E=>{const M=/(-?[\d.]+)(turn|rad)/.exec(E);return M?Number(M[1])*(M[2]==="turn"?1:1/(Math.PI*2)):St(E.replace("deg","px"),p)/p}),x=_.find(E=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(E));if(x){y.length||m.push({color:x,at:null});for(const E of y)m.push({color:x,at:E})}}if(!m.length)return"transparent";m[0].at??=0,m[m.length-1].at??=1;let v=-1/0;for(const S of m)S.at!==null&&(v=S.at=Math.max(S.at,v));for(let S=1;S<m.length;S++){if(m[S].at!==null)continue;let _=S;for(;m[_].at===null;)_++;const[y,x]=[m[S-1].at,m[_].at];for(let E=S;E<_;E++)m[E].at=y+(x-y)*(E-S+1)/(_-S+1)}let f=m;if(o){const S=f[f.length-1].at-f[0].at;if(S>5e-4){const _=f;f=[];for(let y=Math.floor(-_[0].at/S)-1;y*S<=1+S&&f.length<3e3;y++)for(const x of _)f.push({color:x.color,at:x.at+y*S});f=f.filter((y,x)=>(f[x+1]?.at??1)>=0&&(f[x-1]?.at??0)<=1)}}const g=s==="conic"?1:Math.max(1,f[f.length-1].at),w=d(g);return f.forEach((S,_)=>{let{color:y}=S;if(at(y)){const x=f[_-1]&&!at(f[_-1].color)?f[_-1]:f.slice(_+1).find(E=>!at(E.color));y=x?g_(x.color):"rgba(0,0,0,0)"}w.addColorStop(Math.min(1,Math.max(0,S.at/g)),y)}),w}const g_=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function id(r,e,t,i){const n=td(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:o,by:s}=a;s<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,s,0,o-s*o),r.fillRect(i.x,o+(i.y-o)/s,i.w,i.h/s),r.restore())}function v_(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function nd(r,e,t,i){const n=v_(e,t),{x:a,y:o,w:s,h:l}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),$t(r,n,n.r),r.clip(),Nl(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(h,u)=>id(h,n.paint,u,u))):(r.fillStyle=n.paint,r.beginPath(),$t(r,n,n.r),r.fill());case"shadow":{const{spread:h,inset:u}=n,c=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(h)+40,d=Math.ceil(n.w+c*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const p=r.getTransform();r.shadowOffsetX=p.a*(n.dx+d)+p.c*n.dy,r.shadowOffsetY=p.b*(n.dx+d)+p.d*n.dy,r.fillStyle="#000";const m=new Path2D,v=M=>n.blur?M:Math.round(M*t)/t,[f,g]=[v(n.x),v(n.y)],[w,S]=[v(n.x+n.w)-f,v(n.y+n.h)-g];$t(m,{x:f,y:g,w,h:S},n.r);const _=new Path2D,y=u?-h:h,x={x:f-y-d,y:g-y,w:w+y*2,h:S+y*2};if(x.w<=0||x.h<=0)return;const E=n.r.map(M=>M>0?Math.max(0,M+y):0);return u?(r.clip(m),_.rect(x.x-c,x.y-c,x.w+c*2,x.h+c*2),$t(_,x,E),r.fill(_,"evenodd")):(m.rect(f-c,g-c,w+c*2,S+c*2),r.clip(m,"evenodd"),$t(_,x,E),r.fill(_))}case"ring":{const h=new Path2D;$t(h,n,n.r);const u=n.width;return s>u*2&&l>u*2&&$t(h,{x:a+u,y:o+u,w:s-u*2,h:l-u*2},n.r.map(c=>Math.max(0,c-u))),r.fillStyle=n.color,r.fill(h,"evenodd")}case"sides":{const[h,u,c,d]=n.sides.map(f=>f.width),[p,m]=[a+s,o+l],v=[[[a,o],[p,o],[p-u,o+h],[a+d,o+h]],[[p,o],[p,m],[p-u,m-c],[p-u,o+h]],[[p,m],[a,m],[a+d,m-c],[p-u,m-c]],[[a,m],[a,o],[a+d,o+h],[a+d,m-c]]];n.sides.forEach((f,g)=>{if(f.width){if(f.style==="dashed"||f.style==="dotted"){const w=f.width/2,S=[[a,o+w,p,o+w],[p-w,o,p-w,m],[a,m-w,p,m-w],[a+w,o,a+w,m]][g];return r.strokeStyle=f.color,r.lineWidth=f.width,r.lineCap=f.style==="dotted"&&f.width>1.5?"round":"butt",r.setLineDash(f.style==="dotted"?f.width>1.5?[.01,f.width*2]:[f.width,f.width]:[Math.max(3,f.width*2),Math.max(3,f.width*2)]),r.beginPath(),r.moveTo(S[0],S[1]),r.lineTo(S[2],S[3]),r.stroke()}if(r.fillStyle=f.color,r.beginPath(),n.round){const[w,S,_,y]=n.round.by,x=Math.min(s,l)/2,E=(K,$)=>K||$?[x*K/Math.max(K,$),x*$/Math.max(K,$)]:[x,x],[M,T,A,R]=[E(y,w),E(S,w),E(S,_),E(y,_)],P=[[a,o,a+M[0],o+M[1]],[p,o,p-T[0],o+T[1]],[p,m,p-A[0],m-A[1]],[a,m,a+R[0],m-R[1]]],[I,D]=[P[g],P[(g+1)%4]],k=new Path2D;$t(k,n,n.round.r);const F=n.round.r.map((K,$)=>({x:Math.max(0,K-[y,S,S,y][$]),y:Math.max(0,K-[w,w,_,_][$])}));s>y+S&&l>w+_&&k.roundRect(a+y,o+w,s-y-S,l-w-_,F);const B=new Path2D;return B.moveTo(I[0],I[1]),B.lineTo(D[0],D[1]),B.lineTo(D[2],D[3]),B.lineTo(I[2],I[3]),B.closePath(),r.save(),r.clip(B),r.fill(k,"evenodd"),r.restore()}v[g].forEach(([w,S],_)=>_?r.lineTo(w,S):r.moveTo(w,S)),r.fill()}});return}case"image":{const h=n.live?cp(n.live):i.get(n.src);if(!h||n.live&&!An(n.live))return;r.beginPath(),$t(r,n,n.r),r.clip();const u=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:rd(h,n);return Nl(r,n,u,n.fit,t,(c,d)=>c.drawImage(n.live?h:Hr(h),d.x,d.y,d.w,d.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?td(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),n.places)[...n.text].forEach((h,u)=>r.fillText(h,a+n.places[u],n.baseline));else if("letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let h=a;for(const u of n.text)r.fillText(u,h,n.baseline),h+=r.measureText(u).width+parseFloat(n.spacing)}for(const h of n.lines)r.fillStyle=h.color,r.fillRect(a,h.y,h.w??s,h.h)}}}const rd=(r,e)=>{const{naturalWidth:t,naturalHeight:i}=r;if(!t)return{w:e.w,h:e.h};const n=ad.has(r)?Math.min(e.w/t,e.h/i):1;return{w:t*n,h:i*n}},ad=new WeakSet;async function x_(r,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(r))return!1;const[t,...i]=r.startsWith("data:")?r.split(","):[];let n=null;try{n=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(r).then(o=>o.ok?o.text():null)}catch{n=t?i.join(","):null}const a=n&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(n)?.[0];return!!a&&/\sviewBox\s*=/.test(a)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(a)}const od=r=>ho.get(r)===!1||y_(r);function y_(r){const{currentSrc:e,crossOrigin:t}=r;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const ho=new WeakMap,sd=new WeakMap;function __(r){try{return r.captureStream(0).getTracks().forEach(e=>e.stop()),!1}catch(e){return e.name==="SecurityError"}}function An(r){const e=r.currentSrc??"";let t=sd.get(r)===e?ho.get(r):void 0;if(t===void 0){const i=document.createElement("canvas");i.width=i.height=1;const n=i.getContext("2d",{willReadFrequently:!0});try{n.drawImage(r,0,0,1,1);const[,,,a]=n.getImageData(0,0,1,1).data;if("readyState"in r&&!a)return!1;t=!0}catch{t=!1}ho.set(r,t),sd.set(r,e)}return t}function ld(r,{items:e,w:t,h:i},n,a){r.width=Math.ceil(t*n),r.height=Math.ceil(i*n);const o=r.getContext("2d");rn(o);for(const{cut:s,x:l,y:h,pad:u}of e){const{op:c}=s,d=s.box??c;o.setTransform(r.width/t,0,0,r.height/i,0,0),o.beginPath(),o.save(),o.rect(l,h,d.w+u*2,d.h+u*2),o.clip(),o.translate(l+u-d.x,h+u-d.y),Tn(o,{...c,filter:c.filter.replace(Qu,"").trim(),clips:c.clips.filter(p=>!!p.path)},n,a),o.restore()}}const w_=9,Vi=new Map,Dl=new WeakMap;let kl=()=>{};const M_=r=>{kl=r},b_=r=>Dl.get(r)??r;function S_(r){const e=Vi.get(r);if(e&&!e.refused&&e.own.src===r.currentSrc)return e.ready?e.own:r;if(e?.refused||r.readyState<2||!/^https?:/.test(r.currentSrc)||An(r)||!od(r))return r;if(e?.own.remove(),!e&&Vi.size>=w_){const n=[...Vi].find(([a])=>!a.isConnected);if(!n)return r;hd(n[0])}const t=document.createElement("video"),i={own:t,ready:!1,refused:!1,asked:performance.now()};return Object.assign(t,{crossOrigin:"anonymous",muted:!0,playsInline:!0,loop:r.loop,preload:"auto"}),t.addEventListener("loadeddata",()=>{t.currentTime=r.currentTime,r.paused||t.play().catch(()=>{})}),t.addEventListener("seeked",()=>{i.ready||(i.ready=!0,kl())}),t.addEventListener("error",()=>i.refused=!0),t.src=r.currentSrc,Vi.set(r,i),Dl.set(t,r),r}function E_(r){const e=Dl.get(r);if(!e)return;const t=Vi.get(e);t&&(t.asked=performance.now()),e.paused!==r.paused&&(e.paused?r.pause():r.play().catch(()=>{}));const i=Math.abs(r.currentTime-e.currentTime);i>.4&&i<(e.duration||0)-.4&&!r.seeking&&(r.currentTime=e.currentTime);for(const[,n]of Vi)n.ready&&!n.own.paused&&performance.now()-n.asked>3e3&&n.own.pause()}function hd(r){const e=Vi.get(r)?.own;Vi.delete(r),e&&(e.pause(),e.removeAttribute("src"),e.load())}function T_(){kl=()=>{};for(const r of[...Vi.keys()])hd(r)}const Wr=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),ai=(r,e,t)=>{const i=Wr((r-e)/(t-e));return i*i*(3-2*i)},A_=([r,e,t])=>r+e+t>1.5,cd=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},R_=(r,e,t)=>{const{a:i,b:n}=cd(r,e),a=(o,s,l,h)=>(1-t)**3*o+3*(1-t)**2*t*s+3*(1-t)*t*t*l+t**3*h;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class C_{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];hush=0;leave(){this.hush=performance.now()+700,this.picked=-1}ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,o=Math.min(2,window.devicePixelRatio||1),[s,l]=[Math.round(n.width*o),Math.round(n.height*o)];(t.width!==s||t.height!==l)&&(t.width=s,t.height=l),i.setTransform(o,0,0,o,0,0),i.clearRect(0,0,n.width,n.height);const h=ai(a,.55,1);h<=0||(this.measures(e,h),this.passed=[],this.wires(e,h),this.areas=[],n.width>=1024&&this.notes(e,h),this.parts.progress&&this.progress(e,h),this.parts.rulers&&this.rulers(e,h))}fade(e,t){return ai(e,-10,t*.08)*(1-ai(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},o){const{g:s}=this,l=e.width/2+e.gutter,h=t.project(l+25,a.y-i);this.head=h.y;const u=!this.areas.some(m=>m.note.side>0&&h.y>m.y-14&&h.y<m.y+m.h+14),c=h.x<n.width-44;this.readout+=((u&&c?1:0)-this.readout)*.16,this.inset+=((c?0:1)-this.inset)*.16,s.font=`500 ${Wr(12.5*h.scale,10,16)}px ${this.mono}`,s.textBaseline="middle";const d=.95*o*ai(h.y,-10,24)*(1-ai(h.y,n.height*.95,n.height)),p=`${Math.round(a.done*100)}%`;for(const[m,v,f]of[[this.readout,"left",h.x],[this.inset,"right",t.project(l-22,a.y-i).x]]){if(m<.01)continue;s.textAlign=v;const g=v==="right"&&A_(e.ground)?"20,20,24":"255,255,255";s.fillStyle=`rgba(${g},${d*m})`,s.fillText(p,f,h.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:o}=this,s=e.width/2+e.gutter;o.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let h=l;h<=Math.min(e.height,i+t.bottom);h+=500)for(const u of[-1,1]){const c=t.project(u*(s+25),h-i);if(this.areas.some(v=>v.note.side===u&&c.y>v.y-12&&c.y<v.y+v.h+12)||u>0&&Math.abs(c.y-this.head)<20)continue;o.font=`${Wr(11.5*c.scale,8,15)}px ${this.mono}`;const d=o.measureText(String(h)).width+4;if(u<0?c.x<d:c.x>n.width-d)continue;const p=this.dots,m=u<0?this.free(`${h}`,c.x-d,c.y-7,d,14)*(p.length&&c.x-d<p[0].x+12&&c.y>p[0].y-16&&c.y<p[p.length-1].y+16?0:1):1;o.textAlign=u<0?"right":"left",o.fillStyle=`rgba(255,255,255,${.5*m*a*this.fade(c.y,n.height)})`,o.fillText(String(h),c.x,c.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},o){const{g:s}=this;s.textBaseline="middle";for(const l of e){const h=a.shown[l.thing]??1,u=l.y-i;if(u<t.top-100||u>t.bottom+100)continue;const c=t.project(l.x,u,l.h),d=this.fade(c.y,n.height)*(1-ai(u,t.bottom*.45,t.bottom*.8));d<=.01||c.x<56||c.x>n.width-56||(s.font=`${Wr(12*c.scale,8.5,14)}px ${this.mono}`,s.textAlign=l.align<0?"right":l.align>0?"left":"center",s.fillStyle=`rgba(255,255,255,${.62*o*d*h*h})`,s.fillText(l.text,c.x,c.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:o,things:s,acting:l},h){const{g:u,dots:c}=this,d=e.sections[0]?.y??0,p=d+(i-n+t.current-d)*ai(o.done,0,.07),m=p+Math.max(0,e.height-p)*ai(o.done,.8,1);let v=0;if(e.sections.forEach((x,E)=>{x.y<=m&&(v=E)}),e.sections[this.picked]&&(v=this.picked),v!==this.active&&(this.active=v,this.onActive(v)),s.wire=[],!c.length)return;l&&this.hush&&(this.hush=Math.max(this.hush,performance.now()+60));const f=this.hush>performance.now();f||(this.hush=0),e.sections.forEach((x,E)=>{this.strength[E]=(this.strength[E]??0)+((E===v&&!f?1:0)-(this.strength[E]??0))*(f?.3:.12)});const g=-(e.width/2+e.gutter),w=performance.now(),S=1-Math.exp(-Math.min(50,w-this.last)/110);this.last=w;const _=e.sections.map(x=>({targets:this.settled(x,w,S)})).flatMap(({targets:x},E)=>x.map(M=>({target:M,i:E}))).flatMap(({target:x,i:E})=>{const M=c[E],T=this.strength[E];if(!M||T<.01)return[];const A=x.y-i;if(A<t.top||A>t.bottom)return[];const R=t.project(x.x,A,x.h),P=x.x-g>170?t.project(g,A,x.h):R,I=T*h*ai(R.y,-10,50)*(1-ai(R.y,a.height*.8,a.height*.95))*ai(P.x-M.x,16,60);return I<=.01?[]:[{dot:M,rim:P,p:R,alpha:I,lit:T,pale:x.pale}]});for(const{dot:x,rim:E,alpha:M,lit:T}of _){if(M<.05)continue;const A=Array.from({length:33},(R,P)=>R_(x,E,P/32));this.passed.push(...A),T>.4&&s.wire.push(...A)}const y=[{ink:"255,255,255"}];if(_.some(x=>x.pale)){const x=new Path2D,[E,M]=[t.top,t.bottom];for(let A=0;A<=40;A++){const R=t.project(g,E+(M-E)*A/40);x.lineTo(R.x,R.y)}x.lineTo(a.width,a.height*2),x.lineTo(a.width,-a.height);const T=new Path2D(x);T.rect(-a.width,-a.height*4,a.width*4,a.height*12),y[0].area=T,y.push({ink:"20,20,24",area:x,pale:!0},{ink:"255,255,255",area:x,pale:!1})}for(const{ink:x,area:E,pale:M}of y){u.save(),E&&u.clip(E,"evenodd"),u.lineWidth=1;for(const{dot:T,rim:A,p:R,alpha:P,lit:I,pale:D}of _){if(M!==void 0&&M!==D)continue;const{a:k,b:F}=cd(T,A);u.strokeStyle=`rgba(${x},${.55*P})`;const B=Math.hypot(R.x-T.x,R.y-T.y)*1.3;u.setLineDash(I>.985?[]:[B*I,B*2]),u.beginPath(),u.moveTo(T.x,T.y),u.bezierCurveTo(k.x,k.y,F.x,F.y,A.x,A.y),u.lineTo(R.x,R.y),u.stroke(),u.setLineDash([]),u.fillStyle=`rgba(${x},${P})`,u.beginPath(),u.arc(R.x,R.y,2.2*I,0,6.2832),u.fill()}u.restore()}}settled({name:e,targets:t},i,n){const a=this.ends.get(e);if(!t.length&&a&&i-a.since<900)return a.at;const o=a?.at.length===t.length,s=t.map((l,h)=>{const u=o?a.at[h]:void 0;if(!u||Math.abs(u.y-l.y)>700)return{...l};const c=(d,p)=>Math.abs(p-d)<.3?p:d+(p-d)*n;return{x:c(u.x,l.x),y:c(u.y,l.y),h:c(u.h,l.h),pale:l.pale}});return this.ends.set(e,{at:s,since:i}),s}free(e,t,i,n,a){const o=this.passed.some(h=>h.x>t-8&&h.x<t+n+8&&h.y>i-6&&h.y<i+a+6),s=this.room.get(e)??(o?0:1),l=s+((o?0:1)-s)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:n,hit:a},o){const{g:s}=this,l=e.width/2+e.gutter;s.textBaseline="alphabetic";for(const h of e.notes){const u=h.y-i;if(u<t.top||u>t.bottom)continue;const c=t.project(h.x,u,h.h),{side:d}=h,p=Wr(17*c.scale,11,21),m=20*c.scale,v=c.y-m,f=t.project(d*l,u).x+d*22*c.scale;s.font=`500 ${p}px ${this.sans}`;const g=s.measureText(h.text).width,w=d<0?f-g-200:n.width-24-f-g,S=o*this.fade(c.y,n.height)*ai(w,-6,14)*(d<0?this.free(`${h.text} ${h.y}`,f-g,v-p*1.7,g,p*1.7+4):1);if(S<=.01)continue;const _=a.link===h.link?1:0,y=s.createLinearGradient(f,0,f+d*(g+40),0);y.addColorStop(0,`rgba(3,3,4,${.92*S})`),y.addColorStop(.75,`rgba(3,3,4,${.92*S})`),y.addColorStop(1,"rgba(3,3,4,0)"),s.fillStyle=y,s.fillRect(d<0?f-g-40:f,v-p*1.7,g+40,p*1.7),s.strokeStyle=`rgba(255,255,255,${(.42+.4*_)*S})`,s.lineWidth=1,s.beginPath(),s.moveTo(c.x,c.y),s.lineTo(c.x+d*m,v),s.lineTo(f+d*(g+6),v),s.stroke(),s.fillStyle=`rgba(255,255,255,${S})`,s.beginPath(),s.arc(c.x,c.y,2,0,6.2832),s.fill(),s.textAlign=d<0?"right":"left",s.fillText(h.text,f,v-p*.45),this.areas.push({note:h,x:d<0?f-g:f,y:v-p*1.7,w:g,h:p*2.1})}}}class Ol{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement,this.look(t.scroller)}doc;root;inner;win;page;look(e){const{doc:t}=this,i=(e?t.querySelector(e):null)??this.find();this.inner=!!i&&i!==t.documentElement&&(i!==t.body||this.bodily()),this.root=this.inner?i:t.body}renew(e){const{root:t}=this;return!this.inner&&t!==this.doc.body?(this.look(e),!0):(this.inner?t.isConnected&&t.scrollHeight>t.clientHeight+4&&!this.buried(t):this.page.scrollHeight>this.page.clientHeight+40)?!1:(this.look(e),this.root!==t)}bodily(){const{page:e,doc:t,win:i}=this,{body:n}=t;return e.scrollHeight<=e.clientHeight+40&&n.scrollHeight>n.clientHeight+40&&/auto|scroll/.test(i.getComputedStyle(n).overflowY)&&i.getComputedStyle(e).overflowY!=="visible"}buried(e){const{left:t,right:i,top:n,bottom:a}=e.getBoundingClientRect(),[o,s]=[(Math.max(0,t)+Math.min(this.win.innerWidth,i))/2,(Math.max(0,n)+Math.min(this.win.innerHeight,a))/2],l=this.doc.elementsFromPoint(o,s).find(h=>!h.matches("curved-3d,[data-curved-3d-ignore]"));if(!l||e.contains(l)||l.contains(e))return null;for(let h=l;h&&h!==this.doc.body;h=h.parentElement)if(this.scrolls(h))return h;return null}scrolls(e){const{win:t}=this;if(e.scrollHeight<e.clientHeight+40||e.clientHeight<t.innerHeight*.6||e.clientWidth<t.innerWidth*.5||!/auto|scroll/.test(t.getComputedStyle(e).overflowY))return!1;const{left:i,right:n,top:a,bottom:o}=e.getBoundingClientRect();return a>t.innerHeight*.6||o<t.innerHeight*.4||i>t.innerWidth*.6||n<t.innerWidth*.4?!1:t.getComputedStyle(e).visibility!=="hidden"&&!e.closest("[inert],[aria-hidden=true]")}find(){const{page:e,doc:t}=this;if(e.scrollHeight>e.clientHeight+40)return null;let i=null;for(const n of t.body.querySelectorAll("*"))this.scrolls(n)&&(!i||n.scrollHeight>i.scrollHeight)&&(i=n);return i?this.buried(i)??i:this.bodily()?t.body:null}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function ud(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),sr(e)])}}const sr=r=>new Promise(e=>setTimeout(e,r));function L_(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const o=a.scrollHeight-a.clientHeight;o<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=o)}return n}class P_{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async o=>{const{at:s,name:l,open:h,settings:u={}}=typeof o=="string"?{at:o}:o,c=document.createElement("iframe");c.setAttribute("scrolling","no"),c.setAttribute("aria-hidden","true"),c.tabIndex=-1,c.dataset.curved3dPage="",c.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const d=new Promise(v=>c.addEventListener("load",v,{once:!0}));c.src=s,this.host.append(c),await Promise.race([d,sr(9e3)]);const p=c.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(s),c.remove(),null;if(await Promise.race([p.fonts.ready,sr(1500)]),await Promise.all([sr(350),ud(p,2500)]),h){const v=p.querySelector(h);v?v.click():this.missing.push(`${s} ${h}`),await sr(1400)}let m=0;for(let v=0;v<3;v++){const f=L_(p,u.content);if(f<8||m>6e3)break;m+=f,c.style.height=`${window.innerHeight+m}px`,await sr(500)}return{frame:c,more:m,name:l??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:n,...u}}}));this.joined=a.filter(o=>o!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:o,name:s,settings:l},h)=>{const u=o.contentDocument;a.push({doc:u,scroller:new Ol(u,l),settings:l,first:!1,last:h===n.length-1,name:s})}),Iy(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const dd=["top","right","bottom","left","width","height","margin-top","margin-right","margin-bottom","margin-left","padding-top","padding-right","padding-bottom","padding-left","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","overflow-x","overflow-y","color","background-color"],pd="[role=dialog],[role=alertdialog],[aria-modal=true]",I_=[[.5,.5],[.12,.5],[.88,.5],[.5,.12],[.5,.88]];class U_{constructor(e){this.host=e}host;up=new Map;before=new Map;timers=[];beat=0;get open(){return this.up.size>0}own=e=>e.attributeName==="style"&&this.up.has(e.target);expect(){"showPopover"in this.host&&(this.open||(this.before=new Map,this.before=this.over(),this.before=new Map([...this.over(),...this.before]),this.from=location.pathname),this.timers.forEach(clearTimeout),this.timers=[20,90,200,400,800,1500].map(e=>window.setTimeout(this.look,e)))}over(){const e=new Set,t=[];for(const[n,a]of I_){let o=-1;for(const s of document.elementsFromPoint(innerWidth*n,innerHeight*a).reverse()){if(s===this.host||s===document.body||s===document.documentElement)continue;let l=null,h=!1;for(let c=s;c&&c!==document.body;c=c.parentElement){if(!(c instanceof HTMLElement)||getComputedStyle(c).position!=="fixed")continue;l=c;const{width:d,height:p}=c.getBoundingClientRect();h||=d>innerWidth*.7&&p>innerHeight*.7}for(let c=l&&!this.before.has(l)?null:s;c&&c!==document.body;c=c.parentElement)c!==l&&this.pane(c)&&([l,h]=[c,!0]);if(!l||l.hasAttribute("data-curved-3d-ignore"))continue;(h||l.matches(pd)||l.querySelector(pd))&&e.add(l);const u=t.indexOf(l);u>=0?o=Math.max(o,u):t.splice(++o,0,l)}}const i=t.filter(n=>{const{opacity:a,visibility:o}=getComputedStyle(n);return o==="visible"&&parseFloat(a)>.004});return new Map(i.map(n=>[n,e.has(n)]))}pane(e){if(!(e instanceof HTMLElement))return!1;const{position:t,zIndex:i}=getComputedStyle(e);if(t!=="absolute"||!(parseInt(i,10)>0))return!1;const{width:n,height:a,left:o,top:s}=e.getBoundingClientRect();return!e.textContent.trim()&&!e.querySelector("iframe,img,video,canvas")||[...e.querySelectorAll("div,main,section")].slice(0,60).some(l=>l.scrollHeight>l.clientHeight+40&&l.clientHeight>innerHeight*.45&&/auto|scroll/.test(getComputedStyle(l).overflowY))?!1:n>innerWidth*.4&&n<innerWidth*.97&&a>innerHeight*.45&&a<innerHeight*.97&&o>-1&&s>-1&&o+n<innerWidth+1&&s+a<innerHeight+1}from="";page(e){if(location.pathname===this.from)return!1;const{width:t,height:i}=e.getBoundingClientRect();if(t<innerWidth*.98||i<innerHeight*.98)return!1;const n=a=>a.innerText?.trim().length??0;return n(document.body)-n(e)<40}look=()=>{const e=this.over();for(const i of[...this.up.keys()])(!i.isConnected||!e.has(i)||this.before.has(i)&&!e.get(i))&&this.lower(i);for(const i of[...this.up.keys()])this.page(i)&&this.lower(i);const t=[...e].filter(([i,n])=>!this.page(i)&&(!this.before.has(i)||n&&!this.before.get(i)));if(this.open||t.some(([,i])=>i))for(const[i]of t)this.up.has(i)||this.lift(i);this.open&&!this.beat&&(this.beat=window.setInterval(this.look,120)),this.open||this.rest()};rest(){clearInterval(this.beat),this.beat=0}lift(e){if(e.hasAttribute("popover")||e.matches(":modal"))return;const t=getComputedStyle(e),i=dd.map(l=>t.getPropertyValue(l)),n=e.getBoundingClientRect(),a=t.position==="absolute";e.setAttribute("popover","manual");try{e.showPopover()}catch{e.removeAttribute("popover");return}const o=[];for(const[l,h]of dd.entries())t.getPropertyValue(h)===i[l]||e.style.getPropertyValue(h)||(e.style.setProperty(h,l<6?"auto":i[l],"important"),o.push(h));const s=e.getBoundingClientRect();if(a&&Math.abs(s.left-n.left)+Math.abs(s.top-n.top)+Math.abs(s.width-n.width)+Math.abs(s.height-n.height)>2)for(const[l,h]of[["left",n.left],["top",n.top],["width",n.width],["height",n.height]])e.style.setProperty(l,`${h}px`,"important"),o.push(l);this.up.set(e,o)}lower(e){for(const t of this.up.get(e)??[])e.style.removeProperty(t);e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),this.up.delete(e)}dispose(){this.timers.forEach(clearTimeout),this.rest();for(const e of[...this.up.keys()])this.lower(e)}}const co="data-curved-hover",N_=450,D_=70,k_=900;class O_{constructor(e,t){this.changed=e,this.moved=t}changed;moved;sheet=null;bases="";known=new WeakMap;on=null;chain=[];menu=null;going=0;resting=0;until=0;looked=new WeakSet;down=null;get answering(){return performance.now()<this.until}over(e){const t=e&&e.element.ownerDocument===document?z_(e.element):[];if(this.menu)if(t.includes(this.menu.item))clearTimeout(this.going),this.going=0;else{if(this.going||=window.setTimeout(()=>{this.menu=null,this.going=0,this.over(null)},N_),!e||!this.dropOf(e.element))return;clearTimeout(this.going),this.going=0,this.menu=null}const i=this.on;if(e&&i?.element===e.element){if(Math.abs(i.x-e.x)+Math.abs(i.y-e.y)<.5)return;this.on=e,an(e.element,"move",e,null,this.down?1:0);return}if(!e&&!i)return;this.rules();const n=this.chain.filter(l=>!t.includes(l)),a=t.filter(l=>!this.chain.includes(l));[this.on,this.chain]=[e,t],ni.touched=e?performance.now():0;const o=!!this.bases&&[...n,...a].some(l=>l.matches(this.bases));for(const l of n)l.removeAttribute(co);for(const l of a)l.setAttribute(co,"");const s=this.down?1:0;if(i?.element.isConnected){an(i.element,"out",i,e?.element??document.body,s);for(const l of n)an(l,"leave",i,e?.element??document.body,s)}if(e){an(e.element,"over",e,i?.element??document.body,s);for(const h of a.toReversed())an(h,"enter",e,i?.element??document.body,s);an(e.element,"move",e,null,s);const l=this.dropOf(e.element);l&&(this.menu={item:l.parentElement,drop:l})}this.expect(),(o||this.menu)&&this.rest()}expect(e=k_){this.until=Math.max(this.until,performance.now()+e)}rest(){clearTimeout(this.resting),this.resting=window.setTimeout(()=>{this.changed(),this.resting=window.setTimeout(this.changed,260)},D_)}watch(){if(this.answering)for(const e of document.getAnimations()){if(this.looked.has(e)||!en(e))continue;this.looked.add(e);const{target:t,getComputedTiming:i}=e.effect;!t||qa(t)||i.call(e.effect).iterations===1/0||("transitionProperty"in e?[e.transitionProperty]:e.effect.getKeyframes().flatMap(n=>Object.keys(n))).some(n=>B_.test(n))&&this.moved(t)}}press(e,t){this.down=e?.element??null,e&&an(e.element,"down",e,null,1,t),this.expect()}release(e,t){const i=e??this.on,{down:n}=this;this.down=null;const a=i?.element??n;n&&a&&an(a,"up",i??{x:t.clientX,y:t.clientY},null,0,t),this.expect()}get pressing(){return this.down!==null}dropOf(e){const t=this.known.get(e);if(t!==void 0)return t?.isConnected?t:null;let i=null;for(let n=e.parentElement,a=0;n&&a<4&&!i&&!/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(n.tagName)&&!(n.getBoundingClientRect().height>120);n=n.parentElement,a++)for(const o of n.children){if(!(o instanceof HTMLElement)||o.contains(e)||!o.querySelector("a,button"))continue;const{position:s,display:l,visibility:h,opacity:u}=getComputedStyle(o);(l==="none"||h==="hidden"||parseFloat(u)<.05||o.closest(`[${co}]`))&&(s==="absolute"||s==="fixed")&&(i=o)}return this.known.set(e,i),i}rules(){if(this.sheet)return;const e=new Set,t=a=>{for(const o of jt(a)){const s=o.search(uo);if(s<0)continue;const l=o.slice(0,s).trim();(l.match(/\(/g)?.length??0)===(l.match(/\)/g)?.length??0)&&(l.match(/\[/g)?.length??0)===(l.match(/\]/g)?.length??0)&&l&&!/::|&/.test(l)&&e.add(/[\s>+~]$/.test(o.slice(0,s))?`${l} *`:l)}},i=a=>{const{cssText:o}=a;if(!uo.test(o))return"";const s=a.cssRules,{selectorText:l}=a;if(l&&uo.test(l))return t(l),o.replace(F_,`[${co}]`);if(!s?.length)return"";if(l)for(const h of s)uo.test(h.cssText)&&t((h.selectorText??"&:hover").replace(/&/g,`:is(${l})`));return`${o.slice(0,o.indexOf("{")+1)}${[...s].map(i).join(`
`)}}`};this.sheet=new CSSStyleSheet;let n="";for(const a of[...document.styleSheets,...document.adoptedStyleSheets])try{const o=[...a.cssRules].map(i).join(`
`);n+=a.media.length?`@media ${a.media.mediaText}{${o}}`:o}catch{}this.sheet.replaceSync(n),this.bases=[...e].filter(a=>{try{return document.createElement("i").matches(a),!0}catch{return!1}}).join(","),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}renew(){this.sheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.sheet),this.sheet=null,this.known=new WeakMap)}dispose(){clearTimeout(this.resting),clearTimeout(this.going),this.menu=null,this.changed=()=>{},this.over(null),clearTimeout(this.resting),this.renew()}}const uo=/(?<!\\):hover\b/,F_=/(?<!\\):hover\b/g,B_=/^(transform|translate|scale|rotate|opacity|filter|backdropFilter|clipPath|width|height|top|left|right|bottom|margin\w*|padding\w*|inset\w*|borderRadius|backgroundPosition\w*|backgroundSize|strokeDash\w*|d|gap|letterSpacing|maskPosition\w*|offsetDistance|stroke-dash\w*|clip-path|background-position\w*|background-size|max-height|max-width|maxHeight|maxWidth|backdrop-filter|margin-\w+|padding-\w+|letter-spacing|--[\w-]+)$/,z_=r=>{const e=[];for(let t=r;t&&t!==document.documentElement;t=t.parentElement)e.push(t);return e};function an(r,e,{x:t,y:i},n,a=0,o){const s=e==="enter"||e==="leave",{ctrlKey:l,metaKey:h,shiftKey:u,altKey:c}=o??{},d={bubbles:!s,cancelable:!s,composed:!0,view:window,clientX:t,clientY:i,screenX:t,screenY:i,relatedTarget:n,buttons:a,button:0,detail:e==="down"||e==="up"?1:0,ctrlKey:l,metaKey:h,shiftKey:u,altKey:c},p=e==="down"||e==="up";r.dispatchEvent(new PointerEvent(`pointer${e}`,{...d,button:p?0:-1,pointerId:1,pointerType:"mouse",isPrimary:!0,pressure:a?.5:0})),r.dispatchEvent(new MouseEvent(`mouse${e}`,d))}const H_=9,V_=60,Fl=(r,e,t=0)=>r.x<e.x+e.w+t&&r.x+r.w+t>e.x&&r.y<e.y+e.h+t&&r.y+r.h+t>e.y,po=(r,e)=>{const[t,i]=[Math.max(r.x,e.x),Math.max(r.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(r.x+r.w,e.x+e.w)-t),h:Math.max(0,Math.min(r.y+r.h,e.y+e.h)-i)}},W_=(r,e)=>{const[t,i]=[Math.min(r.x,e.x),Math.min(r.y,e.y)];return{x:t,y:i,w:Math.max(r.x+r.w,e.x+e.w)-t,h:Math.max(r.y+r.h,e.y+e.h)-i}};function fd({x:r,y:e,w:t,h:i},n){const a=Math.min(t,i)/2,[o,s,l,h]=n.map(c=>Math.min(c,a)),u=c=>+c.toFixed(1);return`M${u(r+o)} ${u(e)}H${u(r+t-s)}A${u(s)} ${u(s)} 0 0 1 ${u(r+t)} ${u(e+s)}V${u(e+i-l)}A${u(l)} ${u(l)} 0 0 1 ${u(r+t-l)} ${u(e+i)}H${u(r+h)}A${u(h)} ${u(h)} 0 0 1 ${u(r)} ${u(e+i-h)}V${u(e+o)}A${u(o)} ${u(o)} 0 0 1 ${u(r+o)} ${u(e)}Z`}function G_(r,e){if(r.kind!=="image"||r.w<(r.live?24:12)||r.h<(r.live?24:12)||r.alpha<.5||r.turn||r.blend||r.group||r.masks)return!1;const{live:t}=r;if(!t)return/^https?:/.test(r.src)&&e.has(r.src)&&!e.get(r.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!An(i)&&od(i)}function X_({ops:r,solids:e,cuts:t,width:i},n){const a=[];return r.forEach((o,s)=>{if(a.length>=V_||!G_(o,n))return;const l=po(o.clips.reduce((S,_)=>_.turn?S:po(S,_),o),{x:0,y:-1e6,w:i,h:2e6});if(l.w<12||l.h<12)return;const h=e.filter(S=>l.x>=S.x-2&&l.y>=S.y-2&&l.x+l.w<=S.x+S.w+2&&l.y+l.h<=S.y+S.h+2),u=Math.max(0,...h.map(S=>S.top)),c=[o.r,...o.clips.filter(S=>Math.abs(S.x-l.x)+Math.abs(S.y-l.y)+Math.abs(S.w-l.w)+Math.abs(S.h-l.h)<8).map(S=>S.r),...h.filter(S=>Math.abs(S.w-l.w)+Math.abs(S.h-l.h)<12).map(S=>typeof S.r=="number"?[S.r,S.r,S.r,S.r]:S.r)],d=[0,1,2,3].map(S=>Math.max(...c.map(_=>_[S]))),p=S=>Fl(S,l)&&S.w*S.h<l.w*l.h*.5,m=S=>S.kind==="fill"&&S.w>l.w*.9&&(S.paint.includes("gradient(")||!S.paint.startsWith("rgb(")),v=[...r.slice(s+1).filter(S=>S.kind!=="shadow"&&S.alpha>.1&&!S.mover&&p(S)&&!m(S)).map(S=>S.clips.reduce((_,y)=>y.turn?_:po(_,y),S)).filter(S=>S.w>1&&S.h>1),...e.filter(S=>S.top>u+.1&&p(S)),...t.filter(S=>p(S.op)).map(S=>S.op)],f=[];for(const S of v){let _=po({x:S.x-5,y:S.y-3,w:S.w+10,h:S.h+6},l);for(let y=0;y<f.length;y++)Fl(f[y],_,2)&&(_=W_(_,f[y]),f.splice(y,1),y=-1);_.w>0&&_.h>0&&f.push(_)}if(f.reduce((S,_)=>S+_.w*_.h,0)>l.w*l.h*.6)return;const g=S=>({...S,x:S.x-o.x,y:S.y-o.y}),w=[fd(g(l),d),...f.map(S=>{const _=e.some(y=>Math.abs(y.w-y.h)<4&&(typeof y.r=="number"?y.r:y.r[0])>y.w*.4&&Math.abs(y.x+y.w/2-S.x-S.w/2)<4&&Math.abs(y.y+y.h/2-S.y-S.h/2)<6&&S.w<y.w+14)?S.w/2:6;return fd(g(S),[_,_,_,_])})].join("");a.push({op:o,box:l,h:u,outline:w,key:`${o.live?o.live.currentSrc:o.src} ${Math.round(o.x)} ${Math.round(o.w)} ${Math.round(o.h)}`})}),a}class j_{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=Lp}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,n=document.createElement(i?"video":"img"),a=document.createElement("div"),o={frame:a,own:n,twin:e,seen:0,ready:!1},{size:s,position:l}=t.fit;if(n.style.objectFit=/cover|contain/.exec(s)?.[0]??(s.startsWith("100%")?"fill":"none"),n.style.objectPosition=l,i){const h=n;Object.assign(h,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),h.addEventListener("loadeddata",()=>o.ready=!0)}else n.addEventListener("load",()=>o.ready=!0),n.src=t.src;return a.append(n),this.room.append(a),o}draw({scan:e,path:t,scroll:i,open:n}){const a=performance.now(),o=Math.min(50,a-this.last);if(this.last=a,e!==this.of||a-this.looked>700){this.of=e,this.looked=a,this.twins=n>.98?X_(e,this.pictures):this.twins;const l=new Set(this.twins.map(h=>h.key));for(const[h,u]of this.prints)l.has(h)||this.drop(h,u)}let s=0;for(const l of this.twins){const{op:h,box:u,h:c,key:d}=l,p=u.y+u.h>i+t.top&&u.y<i+t.bottom;let m=this.prints.get(d);const v=!!h.live;if(v&&p&&s++,!p||v&&s>H_){m&&(m.frame.style.visibility="hidden",m.seen=0,v&&m.own.pause());continue}m||this.prints.set(d,m=this.make(l));const{style:f}=m.frame;(m.twin.outline!==l.outline||!f.clipPath)&&(f.width=`${h.w}px`,f.height=`${h.h}px`,f.clipPath=`path(evenodd, "${l.outline}")`),m.twin=l;const g=m.own;v&&!this.still&&g.paused&&g.play().catch(()=>{}),m.seen=m.ready&&n>.98?Math.min(1,m.seen+o/260):n<1?Math.max(0,m.seen-o/120):m.seen,f.opacity=(m.seen*h.alpha).toFixed(3),f.visibility=m.seen>0?"visible":"hidden";const[w,S]=[Math.max(h.y,i+t.top-60),Math.min(h.y+h.h,i+t.bottom+60)],_=(y,x)=>t.project(y-e.width/2,x-i,c);f.transform=Sh(h.w,w-h.y,S-w,[_(h.x,w),_(h.x+h.w,w),_(h.x+h.w,S),_(h.x,S)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const Bl=32,q_=r=>-10-r,md=8,$_=.15,Y_=34,K_=.17,Z_=220;function J_(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const o=-10-i[a*3+2];if(o<0)continue;const s=e[o]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,h,u]=[t[a*3],t[a*3+1],t[a*3+2]],[c,d,p,m]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],v=m>5e5,f=m!==0&&!v,g=f?Math.hypot(l-c,h-d):0,[w,S]=f?[c,d]:[l,h];s.x0=Math.min(s.x0,w-g),s.x1=Math.max(s.x1,w+g),s.y0=Math.min(s.y0,S-g),s.y1=Math.max(s.y1,S+g),s.h=Math.max(s.h,u+(v?Math.max(0,p):0))}return e}const Q_=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),fo=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},ew=240,mo=10;class tw{shown=new Float32Array(Bl).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Bl),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,o={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const h of[e.x0,e.x1])for(const u of[t-a,t+a])for(const c of[0,e.h]){const d=i.project(h,u,c);o.x0=Math.min(o.x0,d.x),o.x1=Math.max(o.x1,d.x),o.y0=Math.min(o.y0,d.y),o.y1=Math.max(o.y1,d.y)}const s=Math.min(o.x0,n.width-o.x1);let l=fo(0,n.height*K_,o.y1);for(const h of this.taken){const u=h.y1-h.y0>100?n.height*$_:Y_;l=Math.min(l,fo(md,md+u,Q_(o,h)))}return l*=n.width>=1024?fo(-30,4,s):fo(-2,10,s),{box:o,free:l}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const o=e.top-300;this.stays=this.bounds.map(s=>{const l=[];for(let u=o;u<=e.bottom+300;u+=mo){const c=this.at(s,u,e,t);l.push(c.box.y1>0&&c.box.y0<t.height?c.free:0)}let h=[0,0];for(let u=0;u<l.length;u++){let c=u;for(;l[c]>.3;)c++;c-u>h[1]-h[0]&&(h=[u,c]),u=c}if((h[1]-h[0])*mo<ew)return[0,0];for(;h[0]>0&&l[h[0]]>0&&l[h[0]-1]<=l[h[0]];)h[0]--;for(;h[1]<l.length-1&&l[h[1]]>0&&l[h[1]+1]<=l[h[1]];)h[1]++;return[o+h[0]*mo,o+h[1]*mo]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const o=this.fresh?1:1-Math.exp(-a/Z_);this.fresh=!1,this.bounds.forEach((s,l)=>{const h=(s.y0+s.y1)/2-t,[u,c]=this.stays[l];if(h<=u||h>=c){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:p}=this.at(s,h,e,i);this.boxes[l]=d;const m=this.wire.some(v=>v.x>d.x0-10&&v.x<d.x1+10&&v.y>d.y0-10&&v.y<d.y1+10);this.shown[l]=Math.min(p,this.shown[l]+((m?0:p)-this.shown[l])*o)})}}function zl(r,e){return r.setAttribute("act",new ft(new Float32Array(r.attributes.position.count).fill(-1),1)),r.userData.runs=e,r}function iw(r,e){const t=r.attributes.act;t.array.fill(-1);for(const{of:i,from:n,to:a}of r.userData.runs)t.array.fill(e(i),n,a);t.needsUpdate=!0}class gd{position=[];uv=[];shade=[];seed=[];runs=[];vertex(e,t,i,n,a,o,s,l){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(o,s),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new kt;return e.setAttribute("position",new ft(new Float32Array(this.position),3)),e.setAttribute("uv",new ft(new Float32Array(this.uv),2)),e.setAttribute("shade",new ft(new Float32Array(this.shade),2)),e.setAttribute("seed",new ft(new Float32Array(this.seed),3)),zl(e,this.runs)}}class vd{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;runs=[];thing(e,t){this.seed=[e,t,q_(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const o of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new kt;return e.setAttribute("position",new ft(new Float32Array(this.position),3)),e.setAttribute("alpha",new ft(new Float32Array(this.alpha),1)),e.setAttribute("seed",new ft(new Float32Array(this.seeds),3)),e.setAttribute("spin",new ft(new Float32Array(this.spins),4)),zl(e,this.runs)}}const nw=(r,e)=>.44+.2*e-.18*r;function rw(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let o=0;o<=i&&i;o++){const s=o/i*(Math.PI/2);t.push({y:e-e*Math.cos(s),inset:e-e*Math.sin(s)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let o=1;o<=a;o++)t.push({y:e+n*o/a,inset:0});for(let o=1;o<=i;o++){const s=o/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(s),inset:e-e*Math.cos(s)})}return t}function xd(r,e,t,i,n){const a=[t.cy,t.delay,n],o=[a[0],a[1],-1],s=rw(t,t.r),[l,h]=[r.position.length/3,e.position.length/3],u=t.x-i,c=u+t.w,{top:d,base:p}=t,m=t.x+t.w/2,v=t.y+t.h/2,f=[...s.map(({y:S,inset:_})=>[c-_,t.y+S]),...s.toReversed().map(({y:S,inset:_})=>[u+_,t.y+S])];for(let S=0;S+1<s.length;S++){const _=s[S],y=s[S+1],x=[[u+_.inset,t.y+_.y],[u+y.inset,t.y+y.y],[c-y.inset,t.y+y.y],[c-_.inset,t.y+_.y]];for(const E of[0,1,2,0,2,3])r.vertex(x[E][0],x[E][1],d,x[E][0],x[E][1],1,1,a)}for(let S=0;S<f.length;S++){const[_,y]=f[S],[x,E]=f[(S+1)%f.length],M=Math.hypot(x-_,E-y);if(M<.01)continue;const T=nw((E-y)/M,-(x-_)/M),A=I=>I+Math.sign(m-i-I)*Math.min(3,Math.abs(m-i-I)),R=I=>I+Math.sign(v-I)*Math.min(3,Math.abs(v-I)),P=[[_,y,d],[_,y,p],[x,E,p],[x,E,d]];for(const I of[0,1,2,0,2,3]){const[D,k,F]=P[I];r.vertex(D,k,F,A(D),R(k),T*(F===p?.72:1),1,F===p?o:a)}}e.seed=a;const g=t.top-t.base>5,w=(S,_)=>e.path(f.map(([y,x])=>[y,x,S]),!0,_);if(w(d,g?.42:.3),g){e.seed=o,w(p,.2),e.seed=a;for(const S of[u+t.r*.3,c-t.r*.3])e.segment([S,t.y+t.h-t.r*.3,p],[S,t.y+t.h-t.r*.3,d],.3)}r.runs.push({of:t,from:l,to:r.position.length/3}),e.runs.push({of:t,from:h,to:e.position.length/3})}const Hl=9,aw=.16,on=r=>r.box??r.op;function yd(r,e){const t=r.map(s=>({cut:s,x:0,y:0,pad:s.op.kind==="text"?Math.ceil(s.op.h*aw)+2:2})).sort((s,l)=>on(l.cut).h-on(s.cut).h),i=Math.min(e,Math.max(256,...t.map(s=>on(s.cut).w+s.pad*2+2),Math.sqrt(t.reduce((s,l)=>s+(on(l.cut).w+l.pad*2)*(on(l.cut).h+l.pad*2),0))*1.3));let[n,a,o]=[1,1,0];for(const s of t){const[l,h]=[on(s.cut).w+s.pad*2,on(s.cut).h+s.pad*2];n+l+1>i&&n>1&&([n,a,o]=[1,a+o+1,0]),[s.x,s.y]=[n,a],n+=l+1,o=Math.max(o,h)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+o+1)}}function _d(r,e,t,i){const n=[],a=[],o=[],s=[],l=[],h=[];for(let c=-1;c<Hl;c++){const d=c<0?-1:(c+1)/Hl;for(const{cut:p,x:m,y:v,pad:f}of r.items){const g=on(p),w=p.low;if(p.lift<2.6&&!w&&c>=0&&c%3!==2||w&&c>=0&&c<Hl-1)continue;const[S,_]=[g.x-f-e,g.x+g.w+f-e],y=g.h+f*2,x=Math.max(1,Math.ceil(y/22)),E=p.on?.top??0,M=t(p),T=a.length/3;for(let A=0;A<x;A++){const[R,P]=[y*A/x,y*(A+1)/x];for(const[I,D]of[[0,R],[0,P],[1,P],[0,R],[1,P],[1,R]])a.push(I?_:S,g.y-f+D,p.lift),o.push((m+(I?g.w+f*2:0))/r.w,(v+D)/r.h),s.push(p.cy,p.delay,M),l.push(E,w?c<0?-2:2:d),i&&n.push(...i(p))}h.push({of:p.op,from:T,to:a.length/3})}}const u=new kt;return u.setAttribute("position",new ft(new Float32Array(a),3)),u.setAttribute("uv",new ft(new Float32Array(o),2)),u.setAttribute("seed",new ft(new Float32Array(s),3)),u.setAttribute("slab",new ft(new Float32Array(l),2)),i&&u.setAttribute("span",new ft(new Float32Array(n),4)),zl(u,h)}const oi=121,lr=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Vl=r=>r*r*(3-2*r);class ow{table=new Float32Array(oi*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(oi);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),o=_=>t.lean*(1-Vl(lr(_)));let s=0;const l=400;for(let _=0;_<l;_++)s+=Math.sin(o((_+.5)/l))/l;const h=(n-a)/s;let u=-e.height/2*(1-n/i),c=n;const d=h/l,p=e.height*(.5-t.anchor);let m=-1,v=-1;for(let _=0;_<l*3&&v<0;_++){const y=o((_+.5)/l);u+=Math.cos(y)*d,c-=Math.sin(y)*d;const x=u*i/(i-c);m<0&&x>=p&&(m=(_+1)*d,this.rest={y:u,z:c}),x>=e.height/2&&(v=(_+1)*d)}v<0&&(v=l*3*d),this.bottom=m,this.top=m-v;const f=Math.min(this.top-160,-e.height*.7),g=Math.max(this.bottom+320,e.height*.7);this.start=f,this.step=(g-f)/(oi-1);for(let _=0;_<oi;_++)this.lean[_]=o((m-(f+_*this.step))/h);this.bend(1);const{yaw:w,pitch:S}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:w,pitch:S}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(oi-1),o=c=>{const d=c*i/a;return this.lean[c]*Vl(lr(e*1.35-d*.35))},s=Vl(lr(e)),l=Math.round(-n/i),h=l*i+n,u=o(l);t[l*3]=this.rest.y*s-Math.cos(u)*h,t[l*3+1]=this.rest.z*s+Math.sin(u)*h,t[l*3+2]=u;for(const c of[1,-1])for(let d=l+c;d>=0&&d<oi;d+=c){const p=o(d),m=(p+t[(d-c)*3+2])/2;t[d*3]=t[(d-c)*3]-Math.cos(m)*i*c,t[d*3+1]=t[(d-c)*3+1]+Math.sin(m)*i*c,t[d*3+2]=p}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(oi-2,Math.max(0,Math.floor(n))),o=n-a,s=this.table,l=s[a*3+2]+(s[a*3+5]-s[a*3+2])*lr(o),h=s[a*3]+(s[a*3+3]-s[a*3])*o+Math.sin(l)*i;let u=s[a*3+1]+(s[a*3+4]-s[a*3+1])*o+Math.cos(l)*i;const c=e*Math.cos(this.yaw)+u*Math.sin(this.yaw);u=-e*Math.sin(this.yaw)+u*Math.cos(this.yaw);const d=h*Math.cos(this.pitch)-u*Math.sin(this.pitch);u=h*Math.sin(this.pitch)+u*Math.cos(this.pitch);const p=this.distance,m=p/Math.max(1,p-u);return{x:this.view.width/2+c*m,y:this.view.height/2-d*m,scale:m}}unproject(e,t,i=0){let n=0,a=0;for(let o=0;o<3;o++){let s=this.start,l=this.start+this.step*(oi-1);for(let c=0;c<24;c++)a=(s+l)/2,this.project(n,a,i).y<t?s=a:l=a;const h=this.project(0,a,i),u=(this.project(100,a,i).x-h.x)/100;n=(e-h.x)/(u||1)}return{x:n,s:a}}}function wd(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?69+5*lr((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*lr((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Wl=6,sn=`
  #define HOVER 2.2
  #define HOVERS ${Wl}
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
`,hr=`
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
`,Gl=`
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
`,Xl=`
  flat in float vAct;
  in vec2 vNow;
  in float vThere;
`,jl=`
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
`,ql=`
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
`,sw=`
  uniform float uTime;
  uniform float uThings[${Bl}];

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
`,go=`${sn}${jl}${Gl}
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
`,Rn=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,Md=`
  // Light from above and behind: it pools where the sheet turns up towards it.
  vec3 lit(vec3 page, float lean, float pale) {
    float light = exp(-pow((lean - 0.52) / 0.36, 2.0));
    vec3 there = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    return mix(page, mix(there, page * (0.9 + 0.09 * light), pale), uOpen);
  }
`,vo=`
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
  ${Rn}${Md}${ql}${hr}${Xl}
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
`,$l=`${sn}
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
`,Yl=`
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
  ${Rn}${Md}${hr}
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
`,bd=`${sn}${jl}${Gl}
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
`,Sd=`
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
  ${Rn}${ql}${hr}${Xl}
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
`,Ed=`${sn}${sw}${jl}${Gl}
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
`,Td=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Rn}${ql}${hr}${Xl}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,xo=12,lw=26,hw=`${sn}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,cw=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${xo}];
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
    for (int i = 0; i < ${xo}; i++) {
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
`,Ad=`${sn}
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
`,Rd=`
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
  ${Rn}${hr}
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
`,uw=`${sn}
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
`,dw=`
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
  ${Rn}${hr}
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
`,pw=`${sn}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,fw=`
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
  ${Rn}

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
`,cr=Math.PI*2,Cn=(r,e)=>Array.from({length:r},(t,i)=>e(i));class mw{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,o,s=.5){const l=c=>[[e-n/2,t-a/2,c],[e+n/2,t-a/2,c],[e+n/2,t+a/2,c],[e-n/2,t+a/2,c]],[h,u]=[l(i),l(i+o)];this.poly(h,!0,s*.7),this.poly(u,!0,s),h.forEach((c,d)=>this.line(c,u[d],s))}circle(e,t,i,n,a=28,o=.5){this.poly(Array.from({length:a},(s,l)=>[e+Math.cos(l/a*6.28318)*n,t+Math.sin(l/a*6.28318)*n,i]),!0,o)}disc(e,t,i,n,a=28,o=.5){this.poly(Array.from({length:a},(s,l)=>[e+Math.cos(l/a*6.28318)*n,t,i+Math.sin(l/a*6.28318)*n]),!0,o)}label(e,t,i,n,a=0){const[o,s,l]=this.to([t,i,n]);this.labels.push({text:e,x:o,y:s,h:l,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const o of[n,a])this.line([t-4,i,o],[t+4,i,o],.35);this.label(e,t+8,i,(n+a)/2,1)}}function gw(r,e,t=5){return r.flatMap(([i,n],a)=>{const[o,s]=r[(a+r.length-1)%r.length],[l,h]=r[(a+1)%r.length],u=Math.hypot(o-i,s-n),c=Math.hypot(l-i,h-n),d=Math.min(e,u/2)/u,p=Math.min(e,c/2)/c;return Cn(t+1,m=>{const v=m/t,f=1-v;return[i+(o-i)*d*f*f+(l-i)*p*v*v,n+(s-n)*d*f*f+(h-n)*p*v*v]})})}const vw=(r,e)=>Cn(r,t=>[Math.cos((t+.5)/r*cr)*e,Math.sin((t+.5)/r*cr)*e]);function Cd(r){const e=(i,n,a)=>{for(let o=0;o<n;o++){const s=o/n*6.28318+.3;r.disc(Math.cos(s)*i,0,74+Math.sin(s)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const o=-.9+a/15*1.8;return[Math.cos(o)*i,0,74+Math.sin(o)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function Ld(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function Pd(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let o=0;o<6;o++){const s=gw(vw(4,a*(1-o*.15)),24*(1-o*.12),7);r.poly(s.map(([l,h])=>[l*i-h*n,l*n+h*i,10+e*27]),!0,o?.34-o*.035:.9)}}}function Id(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function Ud(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,o=[Math.cos(a)*n,Math.sin(a)*n,i],s=h=>[o[0]*h,o[1]*h,98+o[2]*h],l=62+7*Math.sin(t*1.7);r.line(s(30),s(l),.2),r.line(s(l),s(l+3.5),1)}r.poly(Cn(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function xw(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const o of[-1,1]){for(let s=0;s<=e.height;s+=50){const l=s%500===0?13:s%100===0?7:4;r.segment([o*(t+5),s,0],[o*(t+5+l),s,0],s%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((s,l)=>{let h=n+l*170;for(;h<a;){const u=520+(h*7+l*131)%460;r.segment([o*(t+s),h,0],[o*(t+s),Math.min(a,h+u),0],.15-l*.025),h+=u+180+h*3%160}});for(let s=n;s<a;s+=100)r.segment([o*(t+34),s,0],[o*(t+(i?400:2200)),s,0],s%500===0?.085:.04)}}function Nd(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(Cn(56,i=>{const n=i/56*cr;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function Dd(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(Cn(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function yw(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const m=document.createElementNS(i,"path");m.setAttribute("d",e),a.append(m),document.body.append(a),n=[m]}else{const m=t.querySelector(e);n=[...(m?.closest("svg")??m?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const o=[];for(const m of n.slice(0,24)){const v=m.getTotalLength();if(!v)continue;const f=Math.min(260,Math.max(24,Math.round(v/2))),g=v/f;let w=[];for(let S=0;S<=f;S++){const _=m.getPointAtLength(S*g),y=w[w.length-1];y&&Math.hypot(_.x-y[0],_.y-y[1])>g*1.6&&(o.push(w),w=[]),w.push([_.x,_.y])}o.push(w)}a.remove();const s=o.flat();if(!s.length)return;const[l,h]=[Math.min(...s.map(m=>m[0])),Math.max(...s.map(m=>m[0]))],[u,c]=[Math.min(...s.map(m=>m[1])),Math.max(...s.map(m=>m[1]))],d=112/Math.max(h-l,c-u,.001);r.swaying(.5,66);const p=11;for(let m=0;m<p;m++){const v=(m/(p-1)-.5)*40,f=m===0||m===p-1?.85:.26;for(const g of o)g.length>2&&r.poly(g.map(([w,S])=>[(w-(l+h)/2)*d,v,(c-S)*d+14]),!0,f)}}function kd(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*cr*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly(Cn(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function Od(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*cr;r.poly(Cn(150,i=>{const n=i/150*cr,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Fd=r=>{Id(r,-30,0),Id(r,44,-26)},_w={layers:Pd,burst:Ud,blossom:Cd,pixels:Ld,rings:Nd,wave:Dd,drums:Fd,helix:kd,knot:Od};function ww(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],xw(r,e,n,t);const o=new mw(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:u,at:c,side:d,from:p},m)=>{const v=e.find(c);if(!v)return void e.remarks.push(`shape "${u}": nothing matches ${c}`);const f=d==="left"||!d&&m%2===0?-1:1;o.place(f*a,v.y+Math.min(v.h/2,260),f,f>0?.3:0),u==="logo"?yw(o,p??"header svg",document):_w[u]?.(o)}),o.labels;const s=[Pd,Cd,Nd,Fd,Od],l=[Ud,Dd,kd,Ld],h=(u,c,d,p)=>{const m=e.height-160-d,v=Math.min(u.length,Math.floor(m/p)+1),f=Math.max(p,m/Math.max(1,u.length-.5));for(let g=0;g<v;g++){let w=d+g*f;for(;e.notes.some(S=>S.side===c&&w>S.y-90&&w<S.y+210)&&w<e.height;)w+=30;if(g&&w>e.height-100)break;o.place(c*a,w,c,c>0?.3:0),u[g](o)}};return h(s,1,460,t?900:720),h(l,-1,900,t?1100:860),o.labels}const Bd=1500,Mw=800,Wi=6,yo=2,zd=2,bw=4,Sw=60,Ew=40,Tw=14e5;let Hd=0;const Vd=new WeakMap,Gr=r=>Vd.get(r)??(Vd.set(r,++Hd),Hd),Aw=r=>!!r.blend||!!r.group;class Rw{constructor(e,t,i,n){this.renderer=e,this.pictures=t,this.view=i,this.quiet=n,this.films=new _p(t)}renderer;pictures;view;quiet;all=[];films;density=yo;gutter=0;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:n}=this.view();for(const a of Ri(e.ops.filter(o=>!o.mover?.again)))t.size>=Ew||a.w*a.h>i*n*1.5||!this.films.moves(a)||a.live&&!An(a.live)||t.set(a,{bare:!this.films.solid(a)});return t}build(e,t,i,n,a){const o=new Map(this.all.map(d=>[d.key,d]));this.all=[];const s=e.width/2;this.gutter=e.scene?0:e.gutter;const l=new Set(e.solids),h=new Set(e.cuts.map(d=>d.op)),u=new Map;e.ops.forEach((d,p)=>d.element&&!u.has(d.element)&&u.set(d.element,p));const c=d=>u.get(d)??1/0;e.ops.forEach((d,p)=>{const{mover:m}=d,v=(E,M)=>e.ops.slice(p+1).filter(T=>!T.mover&&!n.has(T)&&!Aw(T)&&T.alpha>.02&&!h.has(T)&&nn(T,E)&&!e.solids.some(A=>A!==M&&A.top>(M?.top??0)&&T.x>=A.x-1&&T.y>=A.y-1&&T.x+T.w<=A.x+A.w+1&&T.y+T.h<=A.y+A.h+1));if(!m){if(!n.has(d))return;const E=Br(d),M=a.get(d)??e.solids.reduce((R,P)=>P.top>(R?.top??0)&&Kl(P,E)?P:R,null),T=this.film(o,d,null,M,t,s,e.width),A=T?v(T,M):[];A.length&&this.add(o,null,M,T,A,void 0,t,s,i);return}let f=m.on;for(;f&&!l.has(f);)f=f.on;if(!m.ride&&!f&&m.box.w*m.box.h<e.width*1600){const E=$u(m.box,e.solids,M=>c(M.element)<p,1);E&&(f={...E,top:E.top+.6,link:-1})}const g=Math.max(0,m.box.x),w={...m.box,x:g,w:Math.min(e.width,m.box.x+m.box.w)-g};if(w.w<zd||w.h<zd)return;const{ride:S}=m;S&&(S.cuts=S.cuts.filter(E=>!n.has(E.op)));const _=new Set(S?.cuts.filter(E=>E.op.kind==="text").map(E=>E.op));if(this.add(o,m,f,w,m.ops.filter(E=>!n.get(E)?.bare&&!_.has(E)),m.masks,t,s,i),m.ops.forEach((E,M)=>{if(!n.has(E))return;const T=S?.solids.reduce((R,P)=>P.top>(R?.top??0)&&Kl(P,Br(E))?P:R,null)??null,A=this.film(o,E,m,T??f,t,s,e.width,T)?m.ops.slice(M+1).filter(R=>!n.has(R)&&!_.has(R)&&R.alpha>.02&&nn(R,E)):[];A.length&&this.add(o,null,T??f,w,A,m.masks,t,s,i,m,T)}),S&&e.ops.slice(p+1).some(E=>E.mover?.ride?.window===S.window))return;const y=v(w,f),x=S?e.ops.reduce((E,{mover:M})=>(M?.ride?.window===S.window?M.ride.solids:[]).reduce((T,A)=>A.top>(T?.top??0)?A:T,E),null):null;y.length&&this.add(o,null,x?{...x,link:-1}:f,w,y,void 0,t,s,i)});for(const d of o.values())this.drop(d);return this.all.flatMap(d=>d.chunks.flatMap(p=>[p.mesh,...p.up]))}add(e,t,i,n,a,o,s,l,h,u=t,c=null){if(!a.length)return;const d=t?.again,p=u&&!d?{x:Math.min(...a.map(M=>M.x)),y:Math.min(...a.map(M=>M.y)),r:Math.max(...a.map(M=>M.x+M.w)),b:Math.max(...a.map(M=>M.y+M.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};u&&!d&&([p.r,p.b]=[Math.min(p.r,p.x+14e3),Math.min(p.b,p.y+6e3)]);const m=t?.ride,v=`${m?`rides ${Gr(u.element)} ${m.solids.length} ${m.cuts.length}`:t?"on":u?`along ${Gr(u.element)}`:"over"} ${Object.values(n)} ${JSON.stringify(o??0)} ${d?`part ${Gr(t.element)}`:h(a)}`,f=e.get(v);e.delete(v);const g={key:v,mover:t,rides:u,film:null,foot:c,box:n,ops:a,chunks:[],fade:f?.fade??null,stale:f?.stale??!1,next:f?.next??0,news:f?.news??0};f&&(f.fade=null),!g.fade&&o?.length&&(g.fade=this.fade(n,o));const w={...s,uBox:{value:new nt(n.x-l,n.y,n.w,n.h)},uStand:{value:new nt(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...Wd(u,l),uFade:{value:g.fade},uFaded:{value:g.fade?1:0},uActOf:{value:-1},uNear:{value:t?3e-5:4e-5}},[S,_]=d?[1,1]:[Math.max(1,Math.ceil((p.r-p.x)/Bd)),Math.max(1,Math.ceil((p.b-p.y)/Bd))],[y,x]=[(p.r-p.x)/S,(p.b-p.y)/_],E=m?Cw(m.slides,p):Array.from({length:_*S},(M,T)=>({x:p.x+T%S*y,y:p.y+Math.floor(T/S)*x,w:y,h:x}));for(const[M,T]of E.entries()){const A=m?`${Object.values(T)} ${this.density} ${h(a.filter(B=>nn(B,Gd(T))))} ${h(m.cuts.map(B=>B.op).filter(B=>nn(B,T)))}`:"",R=f?.chunks[M]??(m?[...e.values()].flatMap(B=>B.rides?.ride?.window===m.window?B.chunks:[]).find(B=>B.key===A&&B.map):void 0),P=R?.map??null,I=R?.cuts??null;R&&(R.map=R.cuts=null);const D=new Kn({glslVersion:mn,vertexShader:Ad,fragmentShader:Rd,side:Ft,transparent:!0,depthWrite:!1,blending:Nn,blendEquation:li,blendSrc:hi,blendDst:Zt,blendSrcAlpha:hi,blendDstAlpha:Zt,uniforms:{...w,uMap:{value:P},uArea:{value:new nt(T.x-l,T.y,T.w,T.h)},uPad:{value:Wi}}}),k=new zt(jd(n,l),D);k.frustumCulled=!1,k.renderOrder=3.5+Math.min(.4,this.all.length*.002);const F={key:A,area:T,map:P,mesh:k,up:[],packed:null,cuts:I};m&&this.raise(F,t,l,E),g.chunks.push(F)}this.all.push(g)}film(e,t,i,n,a,o,s,l=null){const h=(x,E)=>{const[M,T]=[Math.max(x.x,E.x),Math.max(x.y,E.y)];return{x:M,y:T,w:Math.min(x.x+x.w,E.x+E.w)-M,h:Math.min(x.y+x.h,E.y+E.h)-T}},u=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(x=>!x.turn).reduce(h,{x:t.x,y:t.y,w:t.w,h:t.h}),c=h(i?i.box:u,i?{x:0,y:-1e6,w:s,h:2e6}:{x:-this.gutter,y:-1e6,w:s+this.gutter*2,h:2e6});if(u.w<8||u.h<8||c.w<8||c.h<8)return null;const d=`plays ${t.live?`film ${Gr(t.live)}`:t.src} ${i?Gr(i.element):""} ${Object.values(u)} ${Object.values(c)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${n?n.top:0}`,p=e.get(d);e.delete(d);const m=p?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};m.op=t;const v=i?.masks,f={key:d,mover:null,rides:i,film:m,foot:l,box:c,ops:[t],chunks:[],fade:p?.fade??null,stale:!1,next:0,news:0};p&&(p.fade=null),!f.fade&&v?.length&&(f.fade=this.fade(c,v));const g=p?.chunks[0].map??null;p&&(p.chunks[0].map=null);const w=new Kn({glslVersion:mn,vertexShader:Ad,fragmentShader:Rd,side:Ft,transparent:!0,depthWrite:!1,blending:Nn,blendEquation:li,blendSrc:hi,blendDst:Zt,blendSrcAlpha:hi,blendDstAlpha:Zt,uniforms:{...a,uBox:{value:new nt(c.x-o,c.y,c.w,c.h)},uStand:{value:new nt(n?.top??0,n?.cy??0,n?.delay??0,n?n.link:-1)},...Wd(i,o),uFade:{value:f.fade},uFaded:{value:f.fade?1:0},uActOf:{value:-1},uNear:{value:4e-5},uMap:{value:g},uArea:{value:new nt(u.x-o,u.y,u.w,u.h)},uPad:{value:0}}}),S=new zt(jd(c,o),w);S.frustumCulled=!1,S.renderOrder=3.5+Math.min(.4,this.all.length*.002);const _={key:"",area:u,map:g,mesh:S,up:[],packed:null,cuts:null};f.chunks.push(_);const y=Math.min(yo,Math.max(1,this.films.fine(t)),Math.sqrt(Tw/(u.w*u.h)));return m.paint=x=>{const E=performance.now(),M=_.map?.image??_o(u,y),T=wo(M,u);T.clearRect(u.x,u.y,u.w,u.h),Tn(T,x,y,this.pictures),_.map?_.map.needsUpdate=!0:w.uniforms.uMap.value=_.map=this.texture(M,!0),m.ready=!0;const A=performance.now()-E;m.cost=m.cost?m.cost*.7+A*.3:Math.min(A,6)},g||(m.paint(t),t.live?.tagName==="CANVAS"&&(m.ready=!1)),this.all.push(f),c}update(e,t,i){const n=[];let a=!i,o=!1;for(const s of this.all){const{box:l,mover:h,rides:u}=s,c=Math.max(0,e-l.y-l.h,l.y-t);if(c>500){if(c>4e3&&!s.film)for(const m of s.chunks)this.empty(m);for(const m of s.chunks)Xd(m,!1);continue}if(h?.again){i&&s.chunks[0].map?s.chunks[0].mesh.visible=!0:this.renew(s);continue}const d=u?.element.isConnected?$a(u):null,p=u?.ride?.slides[0]??{x:0,y:0};for(const m of s.chunks){const{area:v,mesh:f}=m,{uniforms:g}=f.material,w=g.uPlace.value;d&&(w.set(d.x,d.y,d.sx,d.sy),g.uAlpha.value=d.alpha,s.foot&&(g.uStand.value.x=Pu(s.foot,u)));const S={x:p.x+(v.x-p.x)*w.z+w.x,y:p.y+(v.y-p.y)*w.w+w.y,w:v.w*w.z,h:v.h*w.w},_=g.uAlpha.value<.004,y=E=>!(_&&!E)&&S.x<l.x+l.w+E&&S.x+S.w>l.x-E&&S.y<l.y+l.h+E&&S.y+S.h>l.y-E;if(s.film){s.stale&&s.film.time<0&&s.film.paint(s.film.op),f.visible=!!m.map&&y(0),y(0)&&!c&&n.push(s.film);continue}const x=!m.map||s.stale;x&&y(400)&&(y(0)||!o)?(o=!0,this.paint(s,m)):x&&a&&u?.slides&&(a=!1,this.paint(s,m)),Xd(m,!!m.map&&y(0))}s.stale=!1}!i&&n.length&&this.films.update(n,performance.now())}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>Sw||!Zx(t.element)))return;if(!this.flips.has(t.element)){this.flips.add(t.element);const w=[...t.element.querySelectorAll("img")].filter(S=>S.complete&&S.currentSrc).slice(0,80);w.length>1&&this.pictures.load(w.map(S=>({kind:"image",src:S.currentSrc})),0,()=>{})}const{ops:a,x:o,y:s,dx:l,dy:h}=t.again();if(a.some(w=>w.kind==="image"&&w.src&&!this.pictures.known(w.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>_u(t.element)),e.next=n+30,i.map))return _u(t.element);const{at:u}=t,c=i.mesh.material.uniforms.uPlace.value;Math.hypot(l-c.x,h-c.y)>.3&&(c.set(l,h,1,1),e.away=Math.hypot(c.x,c.y)>6?n:0);const{box:d}=e,p={x:d.x-Wi,y:d.y-Wi,w:d.w+Wi*2,h:d.h+Wi*2},m=Math.min(yo,4096/p.w,4096/p.h),v=i.map?.image??_o(p,m),f=wo(v,p);f.clearRect(p.x,p.y,p.w,p.h),f.translate(u.x-o,u.y-s),Pl(f,a,m,this.pictures),i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(v,!0),i.mesh.visible=!0;const g=performance.now();e.next=Math.max(e.next,g+(g-n)*bw-14)}flips=new WeakSet;astray(e){const t=this.all.filter(({away:i})=>i&&e-i>450);for(const i of t)i.away=0;return t.length>0}assign(e){for(const{mover:t,rides:i,ops:n,chunks:a}of this.all){const o=e((t??i)?.element??n[0]?.element);for(const{mesh:s}of a)s.material.uniforms.uActOf.value=o}}late(e){for(const t of this.all)Ri(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=Gd(t.area),n=Math.min(e.rides?.slides?this.density:yo,4096/i.w,4096/i.h),a=_o(i,n),o=wo(a,i);if(Pl(o,e.ops.filter(l=>nn(l,i)),n,this.pictures),t.map=this.texture(a),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const s=document.createElement("canvas");ld(s,t.packed,this.density,this.pictures),t.cuts=this.texture(s);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,n){const a=t.ride,{area:o,mesh:s,cuts:l}=e,h=g=>n.findIndex(w=>g.x+g.w/2<w.x+w.w&&g.y+g.h/2<w.y+w.h)===n.indexOf(o),u=a.solids.filter(h),c=a.cuts.filter(g=>h(g.op)),d=Lw(a.ground),p={...s.material.uniforms,uSolid:s.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new nt(1,0,1,0)},uCuts:{value:l}},m=g=>[g.x-i,g.y,g.x+g.w-i,g.y+g.h],v=g=>m(Lu(g)),f=(g,w,S,_,y,x={},E={},M=!1)=>{w&&g.setAttribute("span",new ft(new Float32Array(w.flat()),4));const T=new Kn({glslVersion:mn,vertexShader:S,fragmentShader:_,uniforms:{...p,...E},defines:{RIDE:""},side:Ft,...x}),A=M?new Ec(g,T):new zt(g,T);A.frustumCulled=!1,A.renderOrder=y,A.visible=!1,e.up.push(A)};if(u.length){const[g,w]=[new gd,new vd],[S,_]=[[],[]];for(const y of u){xd(g,w,y,i,y.link);const x=v(y);for(;S.length<g.position.length/3;)S.push(x);for(;_.length<w.position.length/3;)_.push(x)}f(g.geometry(),S,go,vo,3.45),f(g.geometry(),S,go,vo,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:$h,stencilRef:0,stencilZPass:qh},{uShadow:{value:1}}),f(w.geometry(),_,Ed,Td,5,{transparent:!0,depthWrite:!1},{},!0)}if(c.length){e.packed=yd(c,Math.min(2e3,3600/this.density));const g=_d(e.packed,i,w=>w.on&&w.on.link>=0?w.on.link:w.link,w=>w.on?.ride?v(w.on):m(w.op));f(g,null,bd,Sd,4,{transparent:!0,depthWrite:!1,blending:Nn,blendEquation:li,blendSrc:hi,blendDst:Zt,blendSrcAlpha:hi,blendDstAlpha:Zt})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=_o(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return Tn(wo(n,e),a,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new Ac(e);return i.generateMipmaps=!0,i.minFilter=Ui,i.magFilter=Tt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:n}of[t.mesh,...t.up])i.dispose(),n.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function Wd(r,e){const t=r?.ride?.slides[0];return{uPlace:{value:new nt(0,0,1,1)},uOrigin:{value:new Je(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const Gd=({x:r,y:e,w:t,h:i})=>({x:r-Wi,y:e-Wi,w:t+Wi*2,h:i+Wi*2});function Xd({mesh:r,up:e},t){r.visible=t;for(const i of e)i.visible=t}const Kl=(r,e)=>e.x>r.x-2&&e.y>r.y-2&&e.x+e.w<r.x+r.w+2&&e.y+e.h<r.y+r.h+2;function Cw(r,e){const t=e.b-e.y>e.r-e.x&&r.length>1&&Math.abs(r[1].x-r[0].x)<24,[i,n]=t?[e.y,e.b]:[e.x,e.r],a=r.map(s=>t?[s.y,s.y+s.h]:[s.x,s.x+s.w]).sort((s,l)=>s[0]-l[0]),o=[i];return a.forEach(([,s],l)=>{const h=a[l+1],u=o[o.length-1];h&&h[0]>=s-1&&h[1]-u>Mw&&s<n&&o.push((s+h[0])/2)}),o.push(n),o.slice(1).map((s,l)=>t?{x:e.x,y:o[l],w:e.r-e.x,h:s-o[l]}:{x:o[l],y:e.y,w:s-o[l],h:e.b-e.y})}function Lw(r){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=r,e.fillRect(0,0,1,1);const[t,i,n]=[...e.getImageData(0,0,1,1).data].map(a=>a/255);return{color:new tt().setRGB(t,i,n),light:t*.3+i*.59+n*.11}}function _o(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function wo(r,e){const t=r.getContext("2d");return rn(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function jd(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let s=0;s<t;s++){const[l,h]=[r.y+r.h*s/t,r.y+r.h*(s+1)/t];a.set([i,l,0,i,h,0,n,h,0,i,l,0,n,h,0,n,l,0],s*18)}const o=new kt;return o.setAttribute("position",new ft(a,3)),o}const Zl=4,Pw=1450,Iw=1e3,Uw=85,Nw=170,Dw=7,Jl=1600,Ql=15,kw=520,Ow=260,eh={link:-1,solid:null},Fw=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Bw=r=>1-Math.pow(1-Math.pow(r,1.35),2.6);class zw{constructor(e,t,i,n,a,o,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=o,this.acts=s,this.renderer=new jx({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=yr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new Rw(this.renderer,a,()=>this.view,o),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Je},uHover:{value:Array.from({length:Wl},()=>new Je(-7,0))},uScreen:{value:new Je(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new te},uWide:{value:0},uClean:{value:null},uCleaned:{value:0},...s.uniforms}}canvas;settings;scroller;pages;pictures;reduced;acts;scan;path;open=0;hit=eh;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new Cf;root=new br;camera=new ii;view={width:1,height:1};shared;labels=[];things=new tw;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";standing=[];prints=[];widened={from:0,at:-1e4};onAct=()=>{};dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),ud(document,1500)]),Qy(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(Ri(t.ops),Jl,this.late);const i=await Iu(Jl);return this.dead||((i||Ri(t.ops).some(n=>n.kind==="image"&&n.src&&!n.src.startsWith("data:")&&(e.seeThrough(n.src)||e.ground(n.src))))&&(t=this.pages.read(this.scroller,e)??t),await e.load(Ri(t.ops),Jl,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){const i=this.acts.all.length?90:700;let n=this.read();if(await Iu(i)){if(t())return null;n=this.read()}if(!n||this.dead)return!1;if(!e&&qd(n)===this.signature){this.scan.links=n.links,this.follow(n),this.frames=wh(n);const a=n;return this.scan.ops.forEach((o,s)=>o.element=a.ops[s]?.element),this.scan.solids.forEach((o,s)=>o.element=a.solids[s]?.element??o.element),this.enter(),!1}return await this.pictures.load(Ri(n.ops),i,this.late),this.dead?!1:(Ri(n.ops).filter(a=>a.kind==="image"&&!!a.src&&this.pictures.mistaken(a.src)).length&&!t()&&(n=this.read()??n),t()?null:(this.build(n),this.enter(),!0))}hard=0;read(){const e=performance.now(),t=this.acts.rested(()=>this.pages.read(this.scroller,this.pictures));return this.hard=performance.now()-e,t}shows(e){return this.scan.ops.some(t=>t.alpha>.02&&t.element&&e.contains(t.element))}hold(){const{left:e,width:t}=this.scan;Lt.at={left:e,width:t,view:this.scroller.width}}loosen(){return!Lt.at||Lt.at.loose?!1:(Lt.at.loose=!0,ni.at=null,!0)}enter(){const{acts:e}=this;e.all.length&&(e.clear(e.all.filter(t=>t.leaving||t.fresh&&(!t.rest||!this.shows(t.element)))),e.play(e.all.filter(t=>t.fresh),!0),this.act())}set(e){this.acts.rested(()=>{},e),this.acts.play(e.filter(t=>t.rest),!1),this.act()}act(){const{acts:e,scan:t}=this;for(const u of this.prints)this.root.remove(u),u.geometry.dispose(),u.material.dispose();this.prints=[];const i=t.width/2,{shift:n}=t.parts[0],a=(u,c)=>!!c&&u.element.contains(c),o=({rest:u})=>({x:u.l-t.left,y:u.top+n,w:u.r-u.l,h:u.b-u.top}),s=e.playing.filter(u=>e.playing.some(c=>{if(c===u||!c.element.contains(u.element))return!1;const d=o(u);return t.ops.some(p=>(p.kind==="fill"||p.kind==="image")&&!p.mover&&a(c,p.element)&&!a(u,p.element)&&p.x<=d.x+1&&p.y<=d.y+1&&p.x+p.w>=d.x+d.w-1&&p.y+p.h>=d.y+d.h-1)}));s.length&&e.clear(s);const{playing:l}=e,h=u=>{for(let c=l.length-1;c>=0;c--)if(a(l[c],u))return c;return-1};for(const u of this.standing)iw(u,c=>l.length?h(c.element):-1);this.strips.assign(h);for(const[u,c]of l.entries()){const d=o(c);let[p,m,v,f]=[d.x,d.y,d.x+d.w,d.y+d.h];for(const g of t.ops)g.mover||g.kind==="shadow"||h(g.element)!==u||([p,m]=[Math.min(p,Math.max(g.x-2,d.x-Mo)),Math.min(m,Math.max(g.y-2,d.y-Mo))],[v,f]=[Math.max(v,Math.min(g.x+g.w+2,d.x+d.w+Mo)),Math.max(f,Math.min(g.y+g.h+2,d.y+d.h+Mo))]);c.room={x:p-i,y:m,w:v-p,h:f-m}}for(const u of this.tiles){const c=l.filter(({room:v})=>v.y<u.to&&v.y+v.h>u.from);if(u.clean?.dispose(),u.clean=null,u.uniforms.uCleaned.value=c.length?1:0,u.uniforms.uClean.value=null,!c.length)continue;const d=u.doc.createElement("canvas"),p=u.ops.filter(v=>h(v.element)<0),m=!p.some(v=>!(v.kind==="fill"&&v.w>t.width*.9)&&c.some(({room:f})=>nn(v,{...f,x:f.x+i})));Vr(d,u,m?.5:this.fine(u),p,u.background,this.pictures),u.uniforms.uClean.value=u.clean=this.texture(d,!1);for(const v of c){const{x:f,y:g,w,h:S}=v.room,[_,y]=[Math.max(g,u.from),Math.min(g+S,u.to)],x=t.solids.reduce((T,A)=>A.top>(T?.top??0)&&!a(v,A.element)&&h(A.element)<0&&f+i>=A.x-2&&g>=A.y-2&&f+i+w<=A.x+A.w+2&&g+S<=A.y+A.h+2?A:T,null),E=new Kn({glslVersion:mn,vertexShader:uw,fragmentShader:dw,side:Ft,transparent:!0,depthWrite:!1,blending:Nn,blendEquation:li,blendSrc:hi,blendDst:Zt,blendSrcAlpha:hi,blendDstAlpha:Zt,uniforms:{...u.uniforms,uActOf:{value:l.indexOf(v)},uStand:{value:new nt(x?.top??0,x?.cy??0,x?.delay??0,x?x.link:-1)}}}),M=new zt(Yd(f,f+w,_,y),E);M.frustumCulled=!1,M.renderOrder=(x?3.2:.6)+l.indexOf(v)*.002,this.prints.push(M)}}this.prints.length&&this.root.add(...this.prints)}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},n)=>{const a=t[n]?.mover;if(!a)return;const{window:o,ref:s,rest:l,size:h,alone:u}=a.ride;i.element=a.element,Object.assign(i.ride,{window:o,ref:s,rest:l,size:h,alone:u})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=gl(t,e),{box:n}=e,[a,o]=[Math.max(i.x,n.x),Math.max(i.y,n.y)],[s,l]=[Math.min(i.x+i.w,n.x+n.w)-a,Math.min(i.y+i.h,n.y+n.h)-o];return s>4&&l>4?[{...t,x:a,y:o,w:s,h:l,top:Math.round(Pu(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}onShape=()=>{};carryOn=()=>{};late=e=>{this.strips.late(e),typeof e=="string"&&this.pictures.mistaken(e)&&this.onShape(),this.scan?.ops.some(t=>t.kind==="image"&&(t.src===e||t.live===e)&&t.w>this.scan.width*.9)&&this.carryOn();for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t=this.scan?.width,i={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.standing=[],this.trash=[],this.tiles=[],this.scan=e,this.signature=qd(e),this.frames=wh(e),this.resize();const{shared:n,pictures:a}=this,o=e.width/2,s=e.width+e.gutter*2;t&&t!==e.width&&this.open>.9&&!this.reduced&&(this.widened={from:t,at:performance.now()});const l={...n,uHalf:{value:o},uGutter:{value:e.gutter},uShadow:{value:0}},h=[],u=this.path.near,c=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*u),c/s),this.strips.density=this.density;const d=Gw(e),p=({from:k,to:F},B,K)=>B+K/2>=k&&B+K/2<F,m=d.map(k=>{const F=[...e.solids,...e.cuts.map(B=>B.op)].filter(B=>p(k,B.y,B.h)&&B.h<ih);return{top:Math.min(k.from,...F.map(B=>B.y-3)),end:Math.max(k.to,...F.map(B=>B.y+B.h+3))}}),v=(k,F)=>d.some((B,K)=>p(B,k,F)&&k>=m[K].top&&k+F<=m[K].end);e.solids=e.solids.filter(k=>v(k.y,k.h));const f=new Set(e.solids);e.cuts=e.cuts.filter(k=>v(k.op.y,k.op.h)&&(!k.on||f.has(k.on)));const g=new vd,w=new Map(i.tiles.map(k=>[k.key,k])),S=new Set(e.cuts.filter(k=>k.op.kind==="text"||k.over).map(k=>k.op)),_=this.strips.pick(e),y=new Map;for(const{op:k,on:F,lift:B,cy:K,delay:$,link:Q}of e.cuts)_.has(k)&&y.set(k,{...k,r:0,lift:B,base:F?.top??0,top:(F?.top??0)+B,cy:K,delay:$,link:Q,kind:"image",on:F,element:document.body});e.cuts=e.cuts.filter(k=>!y.has(k.op));const x=e.ops.flatMap((k,F)=>_.has(k)&&!y.has(k)&&k.w*k.h>2e3?[{i:F,seen:Br(k)}]:[]);if(x.length){const k=new Map(e.ops.map((F,B)=>[F,B]));for(const{i:F,seen:B}of x){const K=e.solids.reduce((ae,we)=>we.top>ae&&Kl(we,B)?we.top:ae,0),$=e.cuts.filter(ae=>ae.op.kind==="text"&&(k.get(ae.op)??-1)>F&&Fl(ae.op,B)&&(ae.on?.top??0)+ae.lift<K+.5);if(!$.length)continue;const Q=new Set($);e.cuts=e.cuts.filter(ae=>!Q.has(ae));for(const{op:ae}of $)S.delete(ae)}}for(const[k,{bare:F}]of _)(F||y.has(k))&&S.add(k);for(const[k,{from:F,to:B,background:K,doc:$}]of d.entries()){const{top:Q,end:ae}=m[k],we={x:0,y:Q-$d,w:e.width,h:ae-Q+$d*2},Me=e.ops.filter(Pe=>nn(Pe,we)&&!S.has(Pe)),Be=e.cuts.filter(Pe=>Pe.op.y+Pe.op.h/2>=F&&Pe.op.y+Pe.op.h/2<B),He=Ww(K,e),qe=He[0]*.3+He[1]*.59+He[2]*.11>.5,re={...l,uMap:{value:null},uCuts:{value:null},uGround:{value:new tt().setRGB(...He)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uClean:{value:null},uCleaned:{value:0},uDark:{value:qe?.26:.5},uTile:{value:new te(we.w,we.y,we.h)}},ce=Be.length?yd(Be,Math.min(2e3,c/this.density)):null,Te=`${F} ${B} ${we.y} ${we.h} ${e.width} ${this.density} ${K} ${th(Me)} ${Be.length}`,Ne={...we,from:F,to:B,background:K,doc:$,ops:Me,key:Te,packed:ce,uniforms:re,meshes:[],map:null,cuts:null,was:null,stale:!1,clean:null},Ee=w.get(Te);if(Ee&&!Ee.stale)[Ne.map,Ne.cuts]=[Ee.map,Ee.cuts],[Ee.map,Ee.cuts]=[null,null],this.dress(Ne);else if(!this.reduced&&this.open>.9&&!this.acts.all.length&&!Me.some(Pe=>Pe.mover)){const Pe=i.tiles.find(Fe=>Fe.map&&!Fe.was&&Fe.from===F&&Fe.to===B&&Fe.w===we.w&&Fe.y===we.y&&Fe.h===we.h&&!Fe.ops.some(ut=>ut.mover));Pe&&([Ne.was,Pe.map]=[Pe.map,null],re.uWas.value=Ne.was,re.uMix.value=0)}const Oe=(Pe,Fe,ut,N,G,W={})=>{const Y=this.mesh(Pe,Fe,ut,N,G,W);return h.push(Y),Y};Oe(Xr(o+e.gutter,F,B),$l,Yl,re,0);const Qe=new gd;for(const Pe of e.solids)Pe.y+Pe.h/2>=F&&Pe.y+Pe.h/2<B&&xd(Qe,g,Pe,o,Pe.link);if(Qe.position.length){const Pe=Qe.geometry();this.standing.push(Pe),Ne.meshes.push(Oe(Pe,go,vo,re,3)),Ne.meshes.push(Oe(Pe,go,vo,{...re,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:$h,stencilRef:0,stencilZPass:qh}))}if(ce){const Pe=_d(ce,o,Fe=>Fe.on&&Fe.on.link>=0?Fe.on.link:Fe.link);this.standing.push(Pe),Ne.meshes.push(Oe(Pe,bd,Sd,re,4,{transparent:!0,depthWrite:!1,blending:Nn,blendEquation:li,blendSrc:hi,blendDst:Zt,blendSrcAlpha:hi,blendDstAlpha:Zt}))}for(const Pe of Ne.meshes)Pe.visible=!!Ne.map;this.tiles.push(Ne)}const[E,M]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],T=k=>({...l,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new te(1,0,1)},uGround:{value:new tt().setRGB(...k)}}),A=[T(E),T(M)];h.push(this.mesh(Xr(o+e.gutter,-3200,0),$l,Yl,A[0],0)),h.push(this.mesh(Xr(o+e.gutter,e.height,e.height+3200),$l,Yl,A[1],0));const R=k=>new te(...k[0]*.3+k[1]*.59+k[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=o+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const k=e.sections.map(F=>F.y).slice(0,xo);for(;k.length<xo;)k.push(-9999);h.push(this.mesh(Xr(lw,-40,e.height+40),hw,cw,{...l,uDot:{value:R(e.ground)},uTrack:{value:this.track},uStops:{value:k},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const P=[];this.carryOn=()=>[this.edgeColor(e,0),this.edgeColor(e,e.height-1)].forEach((k,F)=>{A[F].uGround.value.setRGB(...k),P[F]&&(P[F].value=R(k))});const I=this.view.width<768;if(this.settings.stars!==!1){const k=(K,$,Q,ae,we,Me={value:R(ae)})=>{P.push(Me);const Be={value:e.width/Math.round(e.width/Q)};h.push(this.mesh(Xr(o,K,$),pw,fw,{...l,uPitch:Be,uDot:Me,...we},.5,{transparent:!0,depthWrite:!1}))},F=Math.max(1,1.2/u);k(-3200,-4,(I?6.5:9)*F,E,{uTop:this.above,uEnd:{value:-4}});const B=e.height+6;k(B,e.height+3200,(I?5:6.5)*F,M,{uTop:this.below,uEnd:{value:B},uSince:this.arrived}),this.horizon()}h.push(...this.strips.build(e,l,th,_,y)),this.labels=ww(g,e,I,this.settings.shapes),this.things.set(J_(g));const D=g.geometry();this.standing.push(D),h.push(this.mesh(D,Ed,Td,l,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...h),this.renderer.compile(this.scene,this.camera),this.root.remove(...i.objects),this.prints=this.prints.filter(k=>(k.geometry.dispose(),k.material.dispose(),!1));for(const k of i.trash)k.dispose();for(const k of i.tiles)this.strip(k),this.fade(k);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,o={},s=!1){const l=new Kn({glslVersion:mn,vertexShader:t,fragmentShader:i,uniforms:n,side:Ft,...o});this.trash.push(l,e);const h=s?new Ec(e,l):new zt(e,l);return h.frustumCulled=!1,h.renderOrder=a,h}edgeColor(e,t){const i=document.createElement("canvas"),n=t>0?e.width/24:Math.min(24,e.width/24),a=t>0?Math.max(0,t+1-n*1.5):0;if(Vr(i,{x:0,y:a,w:e.width,h:n},1/n,e.ops.filter(c=>(c.kind==="fill"||c.kind==="image"&&c.alpha>.5)&&!c.mover&&(c.w>e.width*.9||c.kind==="fill"&&c.w>e.width*.1&&c.paint===(t?e.parts.at(-1):e.parts[0]).background)&&c.y<=a+1&&c.y+c.h>=a+n-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:o}=i.getContext("2d").getImageData(0,0,i.width,1),s=c=>o.reduce((d,p,m)=>m%4===c?d+p:d,0)/i.width/255,l=[s(0),s(1),s(2)],h=Math.max(...l),u=h>.12&&h<.62&&e.ops.some(c=>c.kind==="image"&&c.w>e.width*.9&&c.y<=a+1&&c.y+c.h>=a+n-1)?.2:1;return l.map(c=>c*u)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.clean?.dispose(),e.clean=e.uniforms.uClean.value=null,e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}turned=-1e4;develop(e,t,i=!1,n=0){const{path:a,middle:o,tiles:s}=this,[l,h]=[o+a.top,o+a.bottom],u=f=>Math.max(0,l-f.to,f.from-h),c=performance.now(),d=s.filter(f=>(!f.map||f.stale)&&u(f)<=t).sort((f,g)=>u(f)-u(g));for(const f of d)if(this.paint(f),this.painted=performance.now(),this.painted-c>(n>0&&u(f)===0?n:e))break;const p=s.filter(f=>f.map),m=(this.view.width<768?26e6:72e6)/(this.density*this.density);let v=p.reduce((f,g)=>f+g.w*g.h,0);if(i&&!d.length){const f=s.filter(g=>!g.map||g.stale).sort((g,w)=>u(g)-u(w))[0];f&&v+f.w*f.h<m*.9&&(this.paint(f),this.painted=performance.now())}if(!(v<=m))for(const f of p.sort((g,w)=>u(w)-u(g))){if(v<=m||u(f)<300)break;v-=f.w*f.h,this.strip(f),this.dress(f)}}fine=e=>Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h);paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=this.fine(e);let n=e.doc.createElement("canvas");if(Vr(n,e,i,e.ops,e.background,t),e.ops.some(a=>a.kind==="image")&&__(n)&&t.weed(e.ops)&&(n=e.doc.createElement("canvas"),Vr(n,e,i,e.ops,e.background,t)),e.map=this.texture(n,!1),e.packed){const a=e.doc.createElement("canvas");ld(a,e.packed,i,t),e.cuts=this.texture(a,!0)}this.dress(e)}texture(e,t){const i=new Ac(e);return i.generateMipmaps=!0,i.minFilter=Ui,i.magFilter=Tt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=wd(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new ow(e,t);const{path:i,camera:n,shared:a}=this;this.widen(performance.now()),n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}widen(e){const{path:t,view:i,scan:n,shared:a,widened:o}=this,s=Math.min(1,(e-o.at)/kw),l=1-(1-s)**3,h=o.from+(n.width-o.from)*l,u=s<1?h:n.width;a.uWide.value!==u/2&&(a.uWide.value=u/2,t.fit(i,wd(i,u+n.gutter*2)),a.uPath.value=t.table,a.uStart.value=t.start,a.uStep.value=t.step,a.uRange.value.set(t.top,t.bottom),this.horizon())}frames=[];painted=0;moved=-1e4;drawn=0;out=()=>{};start(){const e=new Promise(t=>this.out=t);return this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick)),e}keepClear(e){this.things.keepClear(e)}close(){this.out(),this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-this.given/this.most)}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[n,a]=[t+this.scan.width/2,i+this.middle],o=this.scan.ops.find(({mover:s})=>s?.ride&&n>=s.box.x&&n<=s.box.x+s.box.w&&a>=s.box.y&&a<=s.box.y+s.box.h)?.mover.ride.window;return o&&o.scrollWidth>o.clientWidth+8&&/auto|scroll/.test(getComputedStyle(o).overflowX)?o:null}beneath(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0);return{x:t+this.scan.width/2+this.scan.left,y:i+this.middle-this.scan.parts[0].shift-this.scroller.top}}under(e){if(this.open<.9)return null;const{scan:t,path:i}=this,n=v=>{const{x:f,s:g}=i.unproject(e.x,e.y,v);return{x:f+t.width/2,y:g+this.middle}},{solid:a}=this.pick(e),o=n(a?.top??0),s=({x:v,y:f,w:g,h:w},S=o)=>S.x>=v&&S.x<=v+g&&S.y>=f&&S.y<=f+w,l=(v,f=o)=>v.alpha>.02&&!!v.element&&s(v,f)&&v.clips.every(g=>g.turn||s(g,f))&&getComputedStyle(v.element).pointerEvents!=="none";let h=null;for(let v=t.ops.length-1;v>=0&&!h;v--){const f=t.ops[v],{mover:g}=f;if(!g){l(f)&&(h=f);continue}if(!s(g.box))continue;const w=$a(g),S=g.ride?.slides[0]??{x:0,y:0},_={x:(o.x-w.x-S.x)/(w.sx||1)+S.x,y:(o.y-w.y-S.y)/(w.sy||1)+S.y};h=g.ops.toReversed().find(y=>l(y,_))??null,h&&Object.assign(o,_)}const u=h?.element;if(!h||!u?.isConnected||u.ownerDocument!==document)return null;const c=h.kind==="text"?null:u.getBoundingClientRect(),d={x:o.x+t.left,y:o.y-t.parts[0].shift-this.scroller.top},p=c&&Math.abs(c.width-h.w)<4&&Math.abs(c.height-h.h)<4?{x:c.left+o.x-h.x,y:c.top+o.y-h.y}:d,m=document.elementsFromPoint(p.x,p.y).find(v=>!v.closest("curved-3d,[data-curved-3d-ignore]"));return{element:m&&(u.contains(m)||m.contains(u)||m.parentElement?.contains(u))?m.contains(u)&&m!==u&&!m.matches("a,button")?u:m:u,...p}}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e){const{left:t,top:i,right:n,bottom:a}=e.getBoundingClientRect();if(this.scan.ops.some(l=>l.mover?.slides&&e.contains(l.mover.element)))return!1;const o=this.scroller.top+this.scan.parts[0].shift,s=({x:l,y:h,w:u,h:c})=>l+u>t-this.scan.left&&l<n-this.scan.left&&h+c>i+o&&h<a+o;return!this.scan.cuts.some(l=>s(l.op))&&![...this.scan.solids,...this.riders()].some(l=>s(l)&&!(l.w>n-t&&l.h>a-i))}pick(e){if(this.open<.9)return eh;const{scan:t,path:i}=this,n=t.width/2,a=h=>{const{x:u,s:c}=i.unproject(e.x,e.y,h);return{x:u+n,y:c+this.middle}},o=a(0),s=[...t.solids,...this.riders()].filter(h=>Math.abs(h.y+h.h/2-o.y)<h.h/2+60),l=[...new Set(s.map(h=>h.top))].sort((h,u)=>u-h);for(const h of l){const u=a(h),c=s.find(p=>p.top===h&&u.x>=p.x&&u.x<=p.x+p.w&&u.y>=p.y&&u.y<=p.y+p.h);if(!c)continue;const d=this.linkAt(u);return{link:d>=0?d:c.link,solid:c.link>=0?c:null}}return{link:this.linkAt(o),solid:null}}linkAt(e){let t=-1,i=1/0;if(this.scan.links.forEach((a,o)=>{const s=fl(a);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[o,s.w*s.h])}),t>=0)return t;let n=Dw;return this.scan.links.forEach((a,o)=>{const s=fl(a);if(s.w<=0||s.h>32||s.w>200)return;const l=Math.hypot(Math.max(s.x-e.x,0,e.x-s.x-s.w),Math.max(s.y-e.y,0,e.y-s.y-s.h));l<n&&([t,n]=[o,l])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+(this.path.lead-this.given*e)*this.open,e}get given(){return Math.min(this.path.lead,this.most*.5)}above={value:-1};below={value:1};horizon(){const{path:e,view:t,scan:i,given:n}=this;this.above.value=Math.min(-44,e.top+t.height/2+e.lead),this.below.value=Math.max(i.height+46,this.most+t.height/2+e.lead-n+e.bottom)}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now();this.acts.follow(e),this.acts.found.length&&this.onAct("new"),this.widen(t);const i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/Pw:-i/Iw;this.drawn<Zl&&++this.drawn===Zl?this.out():this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+(this.drawn<Zl?0:n))),this.open=this.wanted?Bw(this.progress):Fw(this.progress);const a=this.position(),o=this.reduced?1:1-Math.exp(-i/Uw);this.scroll+=(a-this.scroll)*o,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const s=this.middleAt();this.done+=(s-this.done)*(this.reduced?1:1-Math.exp(-i/Nw));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},h=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*h,this.lean.y+=(l.y-this.lean.y)*h,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const u=e-this.moved<140,c=Hw(this.scan),d=this.progress===1&&!c&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:e-this.turned<3e3?24:5,this.progress<1||c?0:this.view.height*(u?.6:1.4),d,e-this.turned<3e3&&!u&&!c?140:0),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.strips.astray(e)&&this.onShape(),this.pointer&&this.wanted&&(this.hit=u?eh:this.pick(this.pointer)),this.hover(i);for(const g of this.tiles)g.was&&(g.uniforms.uMix.value=Math.min(1,g.uniforms.uMix.value+i/Ow),g.uniforms.uMix.value===1&&this.fade(g));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:p}=this;p.uOpen.value=this.open,this.reduced||(p.uTime.value=(e-this.started)/1e3),this.open>.45&&(p.uSince.value=this.reduced?99:p.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const m=p.uTouch.value,v=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;v&&m.set(v.x,v.s+this.middle,m.z),m.z+=((v?1:0)-m.z)*h,p.uDone.value=this.done*this.scan.height,p.uScroll.value=this.middle,this.acts.playing.length&&this.acts.show(e,this.scan.left+this.scan.width/2,this.scan.parts[0].shift)&&this.onAct("done"),this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,acting:this.acts.playing.length>0&&this.acts.large,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const f=performance.now()-t;this.cost.frames++,this.cost.total+=f,this.cost.worst=Math.max(this.cost.worst,f),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Wl;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let o=e/1e3;o>0;o-=.008){const s=Math.min(.008,o);n.speed+=((a-n.amount)*Ql*Ql-2*Ql*n.speed)*s,n.amount+=n.speed*s}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return Vr(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,Ri(t.ops).filter(a=>!a.mover),t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const Hw=r=>r.ops.some(e=>e.mover&&Au(e.mover)),Vw=(r,e)=>r==="mover"&&e?.again?e.at:r==="ride"||r==="live"||r==="pane"||r==="slides"||r==="element"||r==="on"?void 0:r==="turn"&&e?e.map(t=>Math.round(t*100)):e,th=r=>JSON.stringify(r.filter(e=>!e.idle),Vw),qd=r=>`${r.width} ${r.height} ${r.links.length} ${th(r.ops)}`;function Ww(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const Mo=40,$d=24,ih=1100;function Gw(r){const[e,t]=[260,620],i=[...r.solids.map(o=>[o.y-3,o.y+o.h+3]),...r.cuts.map(o=>[o.op.y-3,o.op.y+o.op.h+3])].sort((o,s)=>o[0]-s[0]),n=[];for(const[o,s]of i){const l=n[n.length-1];l&&o<=l[1]?l[1]=Math.max(l[1],s):n.push([o,s])}const a=[];for(const o of r.parts){let s=o.from;for(;s<o.to;){let l=Math.min(o.to,s+t);o.to-l<120&&(l=Math.min(o.to,s+ih));const h=l<o.to&&n.find(([u,c])=>l>u&&l<c);h&&(h[0]>=s+e?l=h[0]:h[1]<=s+ih&&(l=h[1])),l=Math.min(o.to,l),a.push({from:s,to:l,background:o.background,doc:o.doc}),s=l}}return a}const Xr=(r,e,t)=>Yd(-r,r,e,t);function Yd(r,e,t,i){const n=Math.max(1,Math.ceil((i-t)/16)),a=new Float32Array(n*18);for(let s=0;s<n;s++){const l=t+(i-t)*s/n,h=t+(i-t)*(s+1)/n;a.set([r,l,0,r,h,0,e,h,0,r,l,0,e,h,0,e,l,0],s*18)}const o=new kt;return o.setAttribute("position",new ft(a,3)),o}const Xw=`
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
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${Cp}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,Kd=r=>r.kind==="text"?r.text:r.kind==="image"?r.src:r.kind,jw=420,qw=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Zd=r=>{const{x:e,y:t,width:i,height:n}=r.getBoundingClientRect();return{x:e+i/2,y:t+n/2}},Jd=new WeakMap,$w=r=>{const{transform:e,translate:t,scale:i,rotate:n,opacity:a,filter:o,clipPath:s,width:l,height:h}=getComputedStyle(r),u=[e,t,i,n,a,o,s,l,h].join(),c=Jd.get(r);return Jd.set(r,u),c!==void 0?c!==u:!!r.style?.cssText},ur=new h_;let bo=null;const nh=()=>{const{style:r}=document.documentElement,e=["scrollbar-width","scrollbar-gutter"].map(i=>[i,r.getPropertyValue(i),r.getPropertyPriority(i)]),{overflowY:t}=getComputedStyle(document.documentElement);return window.innerWidth===document.documentElement.clientWidth&&document.documentElement.getBoundingClientRect().width>=window.innerWidth-.5?()=>{}:(t!=="hidden"&&r.setProperty("scrollbar-width","none","important"),r.setProperty("scrollbar-gutter","auto","important"),()=>{for(const[i,n,a]of e)n?r.setProperty(i,n,a):r.removeProperty(i);r.length||document.documentElement.removeAttribute("style")})},Yw=()=>{const r=new CSSStyleSheet;return r.replaceSync("body,body *{view-transition-name:none!important}"),document.adoptedStyleSheets=[...document.adoptedStyleSheets,r],()=>{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==r)}},Kw=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},So=r=>(bo?.of!==r&&(bo={of:r,is:new P_(r,Kw())}),bo.is);async function Zw(r){const e=So(r);await e.open();const t=e.read(new Ol(document,r),ur);t&&await ur.load(Ri(t.ops),8e3,()=>{})}class Jw{constructor(e){this.settings=e,this.unbar=nh();const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new Ol(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(Xw),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this}),this.acts=new ry(this.host,()=>this.scroller.top,this.reduced),this.stage=new zw(this.canvas,e,this.scroller,So(e),ur,this.reduced,this.acts),this.overlay=new C_(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new j_(a(".twins"),ur,this.reduced),this.fronts=new U_(this.host),this.hovers=new O_(()=>this.again(!1,!0),this.answers),this.panes=new Pp(i,this.back.parentElement,this.reduced),document.body.append(this.host);const o=Vt(document.body);o!==1&&this.host.style.setProperty("zoom",String(1/o))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;acts;overlay;panes;fronts;hovers;twins;scroller;abort=new AbortController;observers=[];reduced=qw();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};unbar;rename=Yw();closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted||(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.twins.draw(a),this.panes.draw(a,e.frames),this.mouse(),this.root.toggleAttribute("data-hot",a.hit.link>=0||this.hand&&!!this.over||!!this.over&&!!this.panes.at(this.over))},t.onActive=a=>{this.list.querySelectorAll("button").forEach((o,s)=>s===a?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current"))},e.onAct=a=>a==="done"?this.finish():this.begin(),e.onShape=()=>this.again(!1,!0),e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),await e.start(),this.abort.signal.aborted||this.root.dataset.phase!=="loading")?!1:(this.root.dataset.phase="open",this.missed&&this.again(!0),this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.sweeps=1,this.sweep(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}hand=!1;told=null;aimed(e){const{stage:t}=this,i=t.under(e),n=t.scan.links[t.pick(e).link]?.element;return!n||n.ownerDocument!==document||i&&n.contains(i.element)?i:{element:n,...Zd(n)}}mouse(){const{hovers:e,stage:t,over:i}=this;if(this.root.dataset.phase!=="open"||this.waking||this.sweeping||this.fronts.open)return;if(e.watch(),!i||this.panes.at(i)){this.told&&e.over(null),this.told=null;return}if(performance.now()-this.moved<130||this.syncing||this.told&&this.told.x===i.x&&this.told.y===i.y&&this.told.scan===t.scan)return;this.told={...i,scan:t.scan};const n=this.aimed(i);e.over(n),this.hand=!!n&&getComputedStyle(n.element).cursor==="pointer"}answers=e=>{if(!(this.host.contains(e)||e===document.body||qa(e)||this.stage.carries(e))){if(Nr(e))return void xu(e,t=>this.stage.flat(t));Yx(e,t=>this.stage.flat(t))&&this.again(!1,!0)}};sweeping=!1;sweeps=0;sweep=async()=>{const{scroller:e,track:t}=this;if(this.sweeping||this.waking||this.sweeps<1||this.late())return;const i=window.innerHeight*.85;if(e.most<40)return;this.sweeps--,this.sweeping=!0,Ha(1500);let n=e.top,a=!1;const o=performance.now(),s=()=>new Promise(l=>requestAnimationFrame(l));await s(),await s(),e.top<n-i/3&&(n=e.top);for(let l=n>i/2?0:i,h=0;h<15;l+=i,h++){const u=e.most;if(e.to(Math.min(l,u)),this.put=e.top,this.walked=performance.now(),await s(),await s(),zu(e),this.abort.signal.aborted||this.halted>o)return;if(Math.abs(e.top-this.put)>i/3&&([n,a]=[e.top,!0]),l>=u||performance.now()-o>1200||this.went>o)break}!a&&this.root.dataset.phase==="open"&&(n=Math.min(t.scrollTop,e.most)),e.to(n),this.put=e.top,this.walked=performance.now(),await s(),this.sweeping=!1,a&&(this.jump=n,this.land())};halt(){!this.sweeping&&!this.strolling||(this.halted=performance.now(),this.sweeping=this.waking=this.strolling=!1,this.scroller.to(Math.min(this.track.scrollTop,this.scroller.most)),this.put=this.scroller.top,this.rewake())}halted=-1e4;settledIn=-1e4;async arrived(){if(this.late())return;const e=this.went;if(await this.sweep(),!(e!==this.went||this.abort.signal.aborted||this.settledIn===e)){if(this.acts.leaves||this.sweeping||this.waking)return void this.waits.push(window.setTimeout(()=>e===this.went&&void this.arrived(),900));this.settledIn=e,this.unbar(),this.unbar=nh(),this.stage.loosen()&&this.again(!1,!0)}}woken=0;walked=-1e4;strolling=!1;wake=async()=>{const{scroller:e}=this,t=performance.now();if(this.sweeping||this.late()||t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,n=e.top,a=Math.min(e.most,i*14);if(a<40)return;Ha(2e3);const o=h=>{e.to(h),this.put=e.top,this.walked=performance.now()};if(this.waking=this.strolling=!0,n>i/2&&!this.gone&&(o(0),await new Promise(h=>setTimeout(h,400)),this.halted>t))return;const s=h=>h.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(h=>{const{top:u,bottom:c,width:d,height:p}=h.getBoundingClientRect();return c>0&&u<window.innerHeight&&d>80&&p>60&&s(h)>3&&s(h)<200});for(const h of[!1,!0]){if(h&&l.filter(c=>!c.isConnected||s(c)<2).length<2)break;this.waking=!h;let u=h?i:Math.max(i,this.gone);for(;u<a+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.moved>t||this.pressed>t||performance.now()-t>(h?9e3:1500));u+=i){if(o(Math.min(u,a)),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),this.halted>t)return;if(zu(e),!!h){if(await new Promise(c=>setTimeout(c,320)),this.halted>t)return;if(this.moved>t||this.pressed>t)break;this.stage.glance(),this.again(!1,!0)}}h||(this.gone=u<a+i?u:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),(this.pressed<t||Math.abs(e.top-this.put)<1)&&o(this.moved>t||this.pressed>t?Math.min(this.track.scrollTop,e.most):n);for(const h of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0),!(h<1e3||this.sweeping||!this.strolling)&&(this.strolling=!1,performance.now()-this.moved>300&&this.sync())},h))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),clearTimeout(this.naming),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),T_(),this.panes.dispose(),this.fronts.dispose(),this.hovers.dispose(),this.stage.dispose(),this.acts.dispose(),Lt.at=ni.at=null,this.host.remove(),this.unbar(),this.rename(),bo?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,o)=>{const s=document.createElement("li");return s.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',s.querySelector(".name").textContent=a,s.querySelector("button").addEventListener("click",()=>this.goTo(o)),o===this.overlay.active&&s.firstElementChild.setAttribute("aria-current","true"),s}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};led=-1e4;gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;missed=!1;again=(e=!1,t=!1,i=0)=>{if(this.ready&&this.root.dataset.phase==="loading"&&(this.missed=!0),!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const n=performance.now(),a=n+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-n):e?140:350*2**this.busy));this.timer&&this.due<=a&&!e||(clearTimeout(this.timer),this.due=a,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&(this.coming||this.acts.busy)&&this.kept<50)return this.kept++,this.again(e,t,90);if(this.kept=0,this.sweeping||this.waking&&this.stage.scan?.scene)return this.again(e,t,40);if(!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const o=performance.now()-this.moved,s=jw+(this.stage.hard>200?Math.min(1500,this.stage.hard*1.5):0),l=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<s;if(l()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,s-o),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1,this.renew();const h=performance.now(),u=this.stage.refresh(e,l);this.watch?.takeRecords();const c=await u;if(c===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-h,this.busy=c&&!e&&!t?Math.min(5,this.busy+1):0,c&&this.arrange(),this.land(),c&&performance.now()-this.went<(this.settledIn===this.went?5e3:2e4)&&this.arrived()},a-n))};begin(){const{acts:e,stage:t}=this;if(this.sweeping)return;if(this.waking||this.root.dataset.phase!=="open")return e.clear(e.found);const i=e.found.filter(n=>t.shows(n.element));i.length&&t.set(i),e.found.length&&!e.leaves&&this.arrive()}renew(){const e=this.scroller.root;this.scroller.renew(this.settings.scroller)&&(this.grown?.unobserve(e),this.grown?.observe(this.scroller.root))}coming=!1;async arrive(){if(this.coming)return;this.coming=!0,clearTimeout(this.timer),this.timer=0,this.changed=!1,this.renew();const e=this.stage.refresh();this.watch?.takeRecords();const t=await e;this.lastRead=performance.now(),this.coming=!1,t&&this.arrange(),this.land(),performance.now()-this.went<(this.settledIn===this.went?5e3:2e4)&&this.arrived()}finish(){if(this.acts.all.some(e=>e.leaving))return void this.arrive();this.acts.clear(),this.stage.act(),this.again(!1,!0)}jump=-1;land(){this.jump<0||(this.track.scrollTo({top:this.jump,behavior:"instant"}),this.jump=-1)}went=-1e4;moveOn(){if(this.address===location.href)return;const[e,t]=[new URL(this.address),location];if(this.address=location.href,e.pathname===t.pathname&&e.search===t.search)return;this.went=this.stage.turned=performance.now(),this.busy=this.named=0,this.stage.hold(),this.hovers.renew(),this.acts.wake(3e3),this.overlay.leave(),this.sweeps=3;const i=this.stage.scan.ops.flatMap(n=>n.kind==="text"&&n.element&&n.text.trim().length>2&&!n.element.closest("nav,header,footer")?[[n.element,n.text.trim()]]:[]);this.old=i.length>5?i.slice(0,60):null,this.rewake()}old=null;late(){const{old:e}=this;if(!e)return!1;const t=performance.now();return t-this.went<3e4&&e.filter(([i,n])=>i.isConnected&&i.textContent.includes(n)).length>e.length*.7?!0:(this.old=null,t-this.went>300&&(this.went=this.stage.turned=t,this.sweeps=3,this.rewake()),!1)}settle(e){if(qa(e)||this.stage.carries(e))return!1;const t=xu(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"&&this.named<3&&e.closest("h1,h2")&&(clearTimeout(this.naming),this.naming=window.setTimeout(()=>{this.named++,this.again(!0,!0)},900)),t==="known"}naming=0;named=0;answer(e=!1){Ha(1500),this.acts.wake(),this.pressed=performance.now(),ni.touched=0,this.waking=this.strolling=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),e||this.again(!1,!0);const{scan:t}=this.stage,i=new Set(t.ops.map(Kd));this.waits.push(window.setTimeout(()=>{const n=this.scroller.top+this.stage.scan.parts[0].shift;(this.stage.scan===t?[]:this.stage.scan.ops.filter(a=>!a.mover&&!i.has(Kd(a))&&(a.y>n+window.innerHeight||a.y+a.h<n))).length>3&&this.rewake()},1100));for(const n of e?[900,1600]:[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),n))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&Au(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&Cu(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}kept=0;held=0;watch;grown;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:o}=this.abort;n.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,Ha(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync();const R=t.scan?.known;if(R&&(R.from>0&&n.scrollTop<R.from+innerHeight*6||n.scrollTop>R.to-innerHeight*8))return this.again(!1,!0);(this.changed||document.getAnimations().some(P=>P.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now(),this.led+450-performance.now()))},{signal:o,passive:!0}),window.addEventListener("scroll",R=>{if(R.target!==(a.inner?a.root:document))return;const P=performance.now()-this.pressed,I=!this.sweeping&&(a.top<1&&this.put>40?P<4e3:P<700&&Math.abs(a.top-this.put)>40);if(this.fronts.open||Math.abs(a.top-this.put)<1||!I&&(this.sweeping||this.strolling||performance.now()-this.walked<500))return;this.put=-1;const D=performance.now(),k=Math.abs(a.top-Math.min(n.scrollTop,a.most));if(!(k<=1||D-this.hands<300)){if(this.led=D,this.moveOn(),D-this.went<1200){if(this.acts.leaves)return n.scrollTo({top:a.top,behavior:"instant"});this.jump=a.top,this.waits.push(window.setTimeout(()=>this.land(),1500));return}k>140&&(this.gliding=D+900),n.scrollTo({top:a.top,behavior:D<this.gliding&&!this.reduced?"smooth":"instant"})}},{signal:o,capture:!0,passive:!0});const s=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const R of["wheel","touchmove"])e.addEventListener(R,s,{signal:o,passive:!0});const l=R=>({x:R.clientX,y:R.clientY});let h=null,u=0;const c=(R,P)=>{const I=h??t.scrolls(P);I&&(h||I.style.setProperty("scroll-snap-type","none"),h=I,I.scrollBy({left:R,behavior:"instant"}),clearTimeout(u),u=window.setTimeout(()=>{h=null,I.style.removeProperty("scroll-snap-type")},180))},d=(R,P,I)=>{if(this.scroller.most>=4||this.fronts.open)return;const{x:D,y:k}=t.beneath(l(R)),F=document.elementsFromPoint(D,k).find(K=>!this.host.contains(K))??document.body;let B=F;for(;B&&!(B.scrollHeight>B.clientHeight+4&&/auto|scroll/.test(getComputedStyle(B).overflowY));)B=B.parentElement;F.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,composed:!0,deltaX:P,deltaY:I,clientX:D,clientY:k,view:window}))&&B&&B!==document.documentElement&&B!==document.body&&B.scrollBy({top:I,behavior:"instant"})};e.addEventListener("wheel",R=>{Math.abs(R.deltaX)>Math.abs(R.deltaY)*1.2&&c(R.deltaX,l(R)),d(R,R.deltaX,R.deltaY)},{signal:o,passive:!0});let p=null;e.addEventListener("touchstart",({touches:[R]})=>p={x:R.clientX,y:R.clientY,sideways:!1},{signal:o,passive:!0}),e.addEventListener("touchmove",({touches:[R]})=>{if(!p)return;const[P,I]=[R.clientX-p.x,R.clientY-p.y];!p.sideways&&Math.abs(P)<Math.max(8,Math.abs(I)*1.5)||(c(-P,{x:p.x,y:p.y}),p={x:R.clientX,y:R.clientY,sideways:!0})},{signal:o,passive:!0}),n.addEventListener("pointerdown",s,{signal:o});let m=0,v=0;window.addEventListener("keydown",()=>this.fronts.expect(),{signal:o,capture:!0}),window.addEventListener("keydown",R=>{const P=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(R.key)&&(R.key!==" "||P)||(s(),R.ctrlKey||R.metaKey||R.altKey||R.defaultPrevented))return;R.preventDefault();const I=n.scrollHeight-n.clientHeight,D=n.clientHeight*.875,k=R.timeStamp-v<400?m:n.scrollTop,F={ArrowUp:-40,ArrowDown:40,PageUp:-D,PageDown:D," ":R.shiftKey?-D:D,Home:-I,End:I}[R.key];m=Math.max(0,Math.min(I,k+(R.key==="Home"||R.key==="End"?F*2:F))),v=R.timeStamp,n.scrollTo({top:m,behavior:this.reduced?"instant":"smooth"})},{signal:o,capture:!0});const f=R=>R.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",R=>{if(R.pointerType!=="mouse")return;this.stirred=performance.now();const P=l(R),I=i.noteAt(P);this.over=f(R)?null:P,t.setPointer(f(R)||I?null:P),I?t.point(I.link):f(R)&&t.point(-1)},{signal:o}),e.addEventListener("pointerdown",R=>{if(this.holding=null,R.pointerType!=="mouse"||R.button!==0||f(R)||this.root.dataset.phase!=="open"||this.fronts.open)return;const P=l(R);if(this.panes.at(P)||i.noteAt(P))return;const I=t.pick(P).link,D=t.scan.links[I];if(D&&(D.field||D.element.ownerDocument!==document))return;const k=this.aimed(P);k&&(this.halt(),this.holding={index:I,on:k,x:P.x,y:P.y},this.fronts.expect(),this.hovers.press(k,R))},{signal:o}),window.addEventListener("pointerup",R=>{this.hovers.pressing&&this.hovers.release(t.under(l(R)),R)},{signal:o,capture:!0}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:o});for(const R of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(R,P=>P.stopPropagation(),{signal:o,passive:!0});for(const R of["click","auxclick"])e.addEventListener(R,P=>{if(f(P)||R==="auxclick"&&P.button!==1)return;const I=l(P),D=R==="click"&&this.panes.at(I);if(D)return this.panes.bring(D);const{holding:k}=this;if(this.holding=null,k&&R==="click"&&Math.hypot(k.x-I.x,k.y-I.y)>6)return this.answer();this.heard=!!k,this.press(k?.index??i.noteAt(I)?.link??t.pick(I).link,P,k?.on??t.under(I)),this.heard=!1},{signal:o});document.addEventListener("click",()=>this.acts.wake(),{signal:o,capture:!0}),document.addEventListener("focusin",R=>{if(this.host.contains(R.target))return;t.setPointer(null);const P=t.scan.links.findIndex(D=>D.element===R.target);t.point(P);const I=t.scan.links[P]&&fl(t.scan.links[P]);I?.w&&n.scrollTo({top:I.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:o});const g=R=>{R.key!=="Escape"||R.defaultPrevented||this.fronts.open||(this.panes.inFront?this.panes.release():this.close())};this.host.addEventListener("keydown",g,{signal:o}),window.addEventListener("keydown",R=>R.target!==this.host&&g(R),{signal:o});const w=new ResizeObserver(()=>{const R=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(R===S)return;const P=!S;S=R;const I=`${e.clientWidth} ${e.clientHeight}`;!P&&I!==_&&this.panes.dispose(),_=I,So(this.settings).resize(),P||this.again(!0)});let S="",_="";w.observe(e),w.observe(document.body),a.inner?w.observe(a.root):w.observe(document.documentElement),this.grown=w;const y=new MutationObserver(R=>{if(this.moveOn(),this.late(),this.root.dataset.phase==="open"&&!this.waking)for(const I of R)this.host.contains(I.target)||this.fronts.own(I)||(this.hovers.answering&&I.type==="attributes"&&I.target.nodeType===1&&/^(style|class|data-state)$/.test(I.attributeName)&&!this.follows.has(I.target)&&$w(I.target)&&this.answers(I.target),I.addedNodes.length?this.acts.enter(I.addedNodes):I.attributeName==="style"&&!this.follows.has(I.target)&&this.acts.note(I.target));const P=R.filter(I=>this.panes.own(I)||this.fronts.own(I)?!1:I.attributeName!=="style"||I.target===document.documentElement?!0:this.host.contains(I.target)||hp(I.target)||Hi.has(I.target)?!1:Nr(I.target)?!0:this.follows.has(I.target)?!1:(ly(I.target)&&this.again(!1,!0),!hy(I.target))).filter(I=>{const D=I.target.nodeType===1?I.target:I.target.parentElement;return!D||this.host.contains(D)||D===document.documentElement||D===document.body?!0:!this.settle(I.type==="childList"?D.firstElementChild??D:D)});P.some(I=>!this.host.contains(I.target)&&!I.target.closest?.("[data-curved-3d-ignore]"))&&this.again(!1,performance.now()-this.went<1200&&P.some(I=>I.type==="childList"))});this.watch=y;const x=()=>{y.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),y.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})};x();let{body:E}=document;const M=new MutationObserver(()=>{if(document.body===E||!document.body)return;w.unobserve(E),{body:E}=document;const{scrollTop:R}=n;E.append(this.host),y.disconnect(),x(),w.observe(E),this.unbar=nh(),a.renew(this.settings.scroller),this.moveOn(),this.acts.enter(E.childNodes),n.scrollTo({top:this.went>performance.now()-200?a.top:R,behavior:"instant"}),n.focus({preventScroll:!0}),this.again(!1,!0)});M.observe(document.documentElement,{childList:!0}),this.observers.push(M);const T=new WeakMap,A=window.setInterval(()=>{for(const R of this.stage.scan?.ops??[]){if(R.kind!=="image"||R.live?.tagName!=="CANVAS"||R.turn||!R.live.isConnected)continue;const P=R.live.getBoundingClientRect().width,I=T.get(R.live)??{was:P,times:0};T.set(R.live,I),!(Math.abs(I.was-P)<4||I.times>3)&&(Object.assign(I,{was:P,times:I.times+1}),this.again(!1,!0))}cy()&&this.again(!1,!0);for(const R of document.getAnimations()){const{effect:P}=R,{target:I,pseudoElement:D}=P??{};en(R)&&I&&!D&&!this.host.contains(I)&&P.getComputedTiming().iterations!==1/0&&this.settle(I)}},300);for(const R of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])document.addEventListener(R,P=>{this.host.contains(P.target)||Nr(P.target)||(this.acts.wake(200),!(P instanceof TransitionEvent&&this.follows.has(P.target)&&/transform|translate|scale|opacity/.test(P.propertyName))&&(P instanceof TransitionEvent&&!/transform|translate|height|opacity|display|filter/.test(P.propertyName)||this.again(!1,!0)))},{signal:o,passive:!0});document.addEventListener("scroll",R=>{const P=R.target;P.nodeType===1&&P!==a.root&&!this.host.contains(P)&&vy(P)&&this.again(!1,!0)},{signal:o,capture:!0,passive:!0}),document.addEventListener("transitionrun",R=>{const P=R.target;R.propertyName==="opacity"&&!this.host.contains(P)&&xy(P)&&this.again(!1,!0)},{signal:o,capture:!0,passive:!0}),document.addEventListener("load",R=>{const{currentSrc:P}=R.target;P&&ur.retry(P)},{signal:o,capture:!0}),M_(()=>this.again(!1,!0)),document.addEventListener("playing",R=>{!this.host.contains(R.target)&&!Ri(t.scan.ops).some(P=>P.kind==="image"&&!!P.live&&b_(P.live)===R.target)&&this.again(!1,!0)},{signal:o,capture:!0}),this.observers.push(w,y,{disconnect:()=>clearInterval(A)})}press(e,t,i=null){this.halt(),this.hands=0;const n=this.stage.scan.links[e];if(!n)return t.type==="click"&&this.tap(i?.element??document.body,t,i),this.answer();const{element:a,field:o}=n;if(o&&a.ownerDocument===document){this.close(),this.closed.then(()=>a.focus());return}const{ctrlKey:s,metaKey:l,shiftKey:h,altKey:u,button:c}=t;if(a.ownerDocument!==document){const p=a.closest("a[href]");if(!p)return a.click(),this.answer();const m=document.createElement("a");return m.href=p.href,m.target=p.target,m.rel=p.rel,document.body.append(m),m.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:s,metaKey:l,shiftKey:h,altKey:u,button:c})),m.remove()}this.tap(i&&a.contains(i.element)?i.element:a,t,i&&a.contains(i.element)?i:null);const d=a.closest("a[href]");this.answer(!!d&&d.origin===location.origin&&d.pathname!==location.pathname)}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:o},s=null){this.fronts.expect(),this.hovers.expect();const{x:l,y:h}=s??Zd(e),u={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:o,clientX:l,clientY:h};if(this.heard)return void e.dispatchEvent(new MouseEvent("click",u));const c={...u,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...c,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...u,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",c)),e.dispatchEvent(new MouseEvent("mouseup",u)),e.dispatchEvent(new MouseEvent("click",u))}holding=null;heard=!1;report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const o of t.solids)n[o.kind]=(n[o.kind]??0)+1;const a=So(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(o=>({name:o.name,at:Math.round(o.y),lines:o.targets.map(s=>[Math.round(s.x),Math.round(s.y)])})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...ur.blocked]},notes:[...new Set(t.remarks),...a.map(o=>`page not opened: ${o}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{Jw as View,Zw as warm};
