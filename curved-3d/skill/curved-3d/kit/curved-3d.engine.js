/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const An=new WeakMap,rn=new WeakSet,mo=new WeakMap,$d=9e3,Yd=r=>performance.now()-(mo.get(r)??-1e6)<$d,Kd=r=>[r,...r.children].some(e=>rn.has(e)),Zd=r=>{const e=go.get(r);return An.get(r)??(e&&hr(r)?e:r)},Qd=420,Jd=6e3,ep=[90,700,1600,3200];let Ri=null;function nh(r,e){if(e.every((i,n)=>n%4!==3||i===0))return!0;if(r.tagName!=="CANVAS"||!e.every((i,n)=>i===(n%4===3?255:0)))return!1;const t=r;try{return t.getContext("2d")?!1:!(t.getContext("webgl2")??t.getContext("webgl"))?.getContextAttributes()?.preserveDrawingBuffer}catch{return!1}}function hr(r){Ri??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Ri.clearRect(0,0,24,24);try{return Ri.drawImage(r,0,0,24,24),nh(r,Ri.getImageData(0,0,24,24).data)}catch{return!1}}const go=new WeakMap;function tp(r,e){const t=r.width*r.height;if(!t||An.has(r)||rn.has(r))return r;const i=go.get(r);if(!e)return i&&hr(r)?i:r;if(t>4e6||hr(r))return r;const n=i&&i.width===r.width&&i.height===r.height?i:Object.assign(document.createElement("canvas"),{width:r.width,height:r.height}),a=n.getContext("2d");return a.clearRect(0,0,n.width,n.height),a.drawImage(r,0,0),go.set(r,n),r}const rh=new WeakMap;function ip(r,e){if(!r.width||!r.height||!r.isConnected)return!1;Ri??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Ri.clearRect(0,0,24,24);let t;try{Ri.drawImage(r,0,0,24,24),{data:t}=Ri.getImageData(0,0,24,24)}catch{return Ri=null,!1}if(nh(r,t))return!1;const i=String.fromCharCode(...t);if(rh.get(r)===i&&!e)return!1;rh.set(r,i);const n=An.get(r)??(rn.has(r)||mo.has(r)?document.createElement("canvas"):null);if(n){(n.width!==r.width||n.height!==r.height)&&([n.width,n.height]=[r.width,r.height]);const a=n.getContext("2d");a.clearRect(0,0,n.width,n.height),a.drawImage(r,0,0),An.set(r,n)}return!0}function np(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||An.has(t)||rn.has(t)||Yd(t))return;rn.add(t);const i=t;return!i.width||!i.height||!hr(i)?void rn.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let o=!1;const s=[i,i.parentElement].filter(g=>g!==null),l=s.map(g=>g.getAttribute("style")),h=()=>s.forEach((g,m)=>l[m]===null?g.removeAttribute("style"):g.setAttribute("style",l[m])),u=()=>{o||(o=!0,rn.delete(i),p.disconnect(),h(),n())};let c=!0;const d=()=>{if(o||hr(i))return;const g=document.createElement("canvas");[g.width,g.height]=[i.width,i.height],g.getContext("2d").drawImage(i,0,0),An.set(i,g),c||e(i),u()},p=new a.ResizeObserver(()=>{d(),a.requestAnimationFrame(d)});s.forEach(g=>p.observe(g));const f=()=>{o||a.requestAnimationFrame(()=>{d(),setTimeout(f)})};f();const x=()=>{if(!o){a.dispatchEvent(new a.Event("resize"));for(const g of s)g!==i&&(g.style.width=`${g.getBoundingClientRect().width-1}px`);setTimeout(()=>!o&&h(),90)}};for(const g of ep)setTimeout(x,g);setTimeout(()=>{c=!1,n()},Qd),setTimeout(()=>{o||mo.set(i,performance.now()),u()},Jd)})}))}const ah=33,rp=300,oh=4,vo=8,ap=24e6,xo=()=>window.ImageDecoder;class op{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>ap)throw new Error;const n=this.decoder=new(xo())({data:i,type:"image/gif"});if(await Promise.all([n.tracks.ready,n.completed]),this.count=n.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:n}=this;n.width!==i.displayWidth&&([n.width,n.height]=[i.displayWidth,i.displayHeight]);const a=n.getContext("2d");a.clearRect(0,0,n.width,n.height),a.drawImage(i,0,0);const o=(i.duration??0)/1e3;this.due=performance.now()+(o>10?o:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class sp{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.group||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||ir(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!xo()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),n=[];for(const a of e.filter(o=>o.next<=t).sort((o,s)=>o.next-s.next)){if(performance.now()-i>oh)break;const{op:o}=a;if(!o.live){let l=this.reels.get(o.src);l||this.reels.set(o.src,l=new op(o.src)),l.dead?a.next=1/0:l.turn(t)&&(a.time=t,a.paint({...o,src:"",live:l.canvas}),a.next=t+a.cost*vo);continue}if(o.live.tagName==="CANVAS"){n.push(a);continue}const s=o.live;o_(s),a.next=t+Math.max(ah,a.cost*vo),!(s.readyState<2||a.ready&&s.currentTime===a.time)&&(a.time=s.currentTime,a.paint(o))}!n.length||this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const a=performance.now();for(const o of n){if(performance.now()-a>oh)break;const s=performance.now(),l=ip(o.op.live,!o.ready);o.rest=l?0:o.rest+1,o.next=s+(o.rest>6?rp:Math.max(ah,o.cost*vo)),l&&o.paint(o.op)}})))}}const Vr=new WeakMap,sh=(r,e)=>{const[t,i]=[r.x+r.w/2,r.y+r.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},Wr=(r,e)=>Math.abs(r.w-e.w)<8&&Math.abs(r.h-e.h)<8,lp=(r,e)=>{const[t,i]=[Math.max(r.y,...r.clips.map(o=>o.y)),Math.max(r.x,...r.clips.map(o=>o.x))],[n,a]=[Math.min(r.y+r.h,...r.clips.map(o=>o.y+o.h)),Math.min(r.x+r.w,...r.clips.map(o=>o.x+o.w))];return n-t>e.h*1.6||a-i>e.w*1.6},hp=(r,e)=>{const t=r.mover?.element??r.element;return!t||e.contains(t)||t.contains(e)},cp=(r,e)=>sh(r,e)&&!lp(r,e)&&!Wr(r,e)&&r.clips.every(t=>t.x<r.x+r.w&&t.x+t.w>r.x&&t.y<Math.min(r.y+r.h,e.y+e.h)&&t.y+t.h>Math.max(r.y,e.y));function lh(r,e,t){if(!e&&!t)return r;const i=a=>({...a,x:a.x+e,y:a.y+t}),n={...i(r),clips:r.clips.map(i),masks:r.masks?.map(i)};return n.kind==="text"&&(n.over&&=i(n.over),n.baseline+=t,n.lines=n.lines.map(a=>({...a,y:a.y+t}))),n}function up(r){const e=r.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=m=>{for(;m;m=m.on)if(m===t)return!0;return!1},n=r.ops.filter(m=>cp(m,t)&&hp(m,t.element)),a=r.solids.filter(m=>m!==t&&i(m)),o=r.cuts.filter(m=>i(m.on)),s=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:n.flatMap(m=>m.mover?.again?m.mover.ops:m.mover?[]:[m]),solids:a,cuts:o,bare:0}),l=Vr.get(t.element),h=performance.now(),u=n.reduce((m,v)=>m+(v.mover?v.mover.ops.length:1),0)+a.length+o.length;if(u&&(!l||!Wr(l,t)||u>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){Vr.set(t.element,s());continue}if(!l||!Wr(l,t))continue;const c=t.element.getBoundingClientRect();if(!(c.bottom>0&&c.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(h-(l.bare||=h)>1200){u?Vr.set(t.element,s()):Vr.delete(t.element);continue}if(u){const[m,v,S]=[new Set(n),new Set(a),new Set(o)];r.ops=r.ops.filter(_=>!m.has(_)),r.solids=r.solids.filter(_=>!v.has(_)),r.cuts=r.cuts.filter(_=>!S.has(_))}const[d,p]=[t.x-l.x,t.y-l.y],f=new Map;for(const m of l.solids)f.set(m,{...m,x:m.x+d,y:m.y+p,cy:m.cy+p,link:t.link});for(const m of f.values())m&&(m.on=f.get(m.on)??t);let x=-1;r.ops.forEach((m,v)=>{sh(m,t)&&Wr(m,t)&&(x=v)});const g=new Map(l.ops.map(m=>[m,lh(m,d,p)]));r.ops.splice(x+1||r.ops.length,0,...g.values()),r.solids.push(...f.values()),r.cuts.push(...l.cuts.map(m=>({...m,op:g.get(m.op)??lh(m.op,d,p),cy:m.cy+p,link:t.link,on:f.get(m.on)??t})))}}const Ht=r=>r?.currentCSSZoom||1;function be(r,e){const t=r.ownerDocument.defaultView.getComputedStyle(r,e),i=Ht(r);if(i===1||r.ownerSVGElement)return t;const n=a=>a.includes("px")?a.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(o,s)=>`${parseFloat(s)*i}px`):a;return new Proxy(t,{get:(a,o)=>{const s=Reflect.get(a,o,a);return typeof s=="string"?n(s):o==="getPropertyValue"?l=>n(a.getPropertyValue(l)):typeof s=="function"?s.bind(a):s}})}const hh=({ops:r,solids:e})=>r.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(n=>t.x>=n.x-1&&t.y>=n.y-1&&t.x+t.w<=n.x+n.w+1&&t.y+t.h<=n.y+n.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(n=>n.top))}]}),Gr=new WeakMap,Xr=new WeakSet,dp=r=>Gr.get(r),pp=r=>Xr.has(r),fp=(r,{w:e,h:t})=>r.ownerDocument===document&&"showPopover"in r&&!r.hasAttribute("popover")&&e>=160&&t>=90,mp=r=>1-(1-r)**3,ch=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},uh=r=>1-ch(-.05,.17,r)*(1+(.78-1)*ch(.72,1.05,r)),gp=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${uh(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,vp=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${(1-uh(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function dh(r,e,t,[i,n,a,o]){const[s,l,h,u]=[n.x-a.x,o.x-a.x,n.y-a.y,o.y-a.y],[c,d]=[i.x-n.x+a.x-o.x,i.y-n.y+a.y-o.y],p=s*u-l*h||1e-9,f=(c*u-l*d)/p,x=(s*d-c*h)/p,[g,m,v]=[(n.x-i.x+f*n.x)/r,(n.y-i.y+f*n.y)/r,f/r],[S,_,w]=[(o.x-i.x+x*o.x)/t,(o.y-i.y+x*o.y)/t,x/t];return`matrix3d(${[g,m,0,v,S,_,0,w,0,0,1,0,i.x-S*e,i.y-_*e,0,1-w*e].map(b=>b.toFixed(9)).join(",")})`}class xp{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(Xr.has(e.target)||Gr.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>Gr.has(i))}set(e,t,i){const{style:n}=e.frame,a=e.ours.get(t);a?a.mine=i:e.ours.set(t,{value:n.getPropertyValue(t),priority:n.getPropertyPriority(t),mine:i}),n.setProperty(t,i,"important"),e.ours.get(t).mine=n.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[n,a]=[e.offsetWidth,e.offsetHeight],o=document.createElement("div");for(const u of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])o.style.setProperty(u,i.getPropertyValue(u));Object.assign(o.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${n}px`,height:`${a}px`,maxWidth:"100%",pointerEvents:"none"}),o.setAttribute("aria-hidden","true");const s=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(u=>[u,i.getPropertyValue(u)]),l={frame:e,place:o,box:t,w:n,h:a,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};Gr.set(o,e),Xr.add(e);for(const[u,c]of s)c&&this.set(l,u,c);const h={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${n}px`,height:`${a}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[u,c]of Object.entries(h))this.set(l,u,c);e.after(o),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:n,ours:a,watch:o}=e;o.disconnect(),n.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[s,{value:l,priority:h,mine:u}]of a)t.style.getPropertyValue(s)!==u||!t.style.getPropertyPriority(s)||(l?t.style.setProperty(s,l,h):t.style.removeProperty(s));i.remove(),Xr.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:n,seen:a}]of this.panes)if(!(a<.5||n.length<4)&&n.every((o,s)=>(n[(s+1)%4].x-o.x)*(t-o.y)-(n[(s+1)%4].y-o.y)*(e-o.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const n=this.fit(i,t);i.h*n>t.height-88&&this.set(i,"height",`${(t.height-88)/n}px`)}fit({w:e,h:t},i){const n=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(n,(i.height-150)/t),i.width<768?n:Math.min(n,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:n,view:a},o){const s=performance.now(),l=Math.min(50,s-this.last);if(this.last=s,!o.length&&!this.panes.size)return;const h=new Map(o.map(u=>[u.frame,u]));for(const u of[...this.panes.values()])(!u.frame.isConnected||!u.place.isConnected||!h.has(u.frame))&&(this.front===u&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(u));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[u,{box:c,h:d}]of h){n===1&&!this.panes.has(u)&&u.isConnected&&this.lift(u,c);const p=this.panes.get(u);if(!p)continue;p.box=c;const f=this.front===p,x=Math.max(c.y,i+t.top-60),g=Math.min(c.y+c.h,i+t.bottom+60),m=g-x>8,v=f||m&&n>.98?1:0;if(p.seen=this.reduced?v:v>p.seen?Math.min(1,p.seen+l/260):n<1?Math.max(0,p.seen-l/120):v,this.set(p,"opacity",p.seen.toFixed(3)),this.set(p,"visibility",p.seen>0?"visible":"hidden"),p.veil.style.visibility=p.seen>0&&!f?"visible":"hidden",!m&&!f)continue;const[S,_]=m?[x,g]:[c.y,c.y+c.h],w=(T,I)=>t.project(T-e.width/2,I-i,d);let b=[w(c.x,S),w(c.x+c.w,S),w(c.x+c.w,_),w(c.x,_)];const[E,y]=[(S-c.y)/c.h*p.h,(_-S)/c.h*p.h];if(f){const T=this.fit(p,a),[I,A]=[(a.width-p.w*T)/2,Math.max(72,(a.height-p.h*T)/2+22)],D=[[0,E],[p.w,E],[p.w,E+y],[0,E+y]],L=mp(this.near);b=b.map((C,k)=>({x:C.x+(I+D[k][0]*T-C.x)*L,y:C.y+(A+D[k][1]*T-C.y)*L}))}p.quad=b,this.set(p,"transform",dh(p.w,E,y,b)),p.veil.style.clipPath=`polygon(${b.map(T=>`${T.x.toFixed(1)}px ${T.y.toFixed(1)}px`).join(",")})`,p.veil.style.opacity=p.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const yo="186",yp=0,ph=1,_p=2,jr=1,wp=2,cr=3,an=0,Nt=1,Ot=2,Ai=0,ur=1,fh=2,mh=3,gh=4,Cn=5,ri=100,Mp=101,bp=102,Sp=103,Ep=104,Tp=200,ai=201,Rp=202,Ap=203,vh=204,$t=205,Cp=206,Pp=207,Dp=208,Ip=209,Lp=210,Up=211,Np=212,Op=213,kp=214,_o=0,wo=1,Mo=2,dr=3,bo=4,So=5,Eo=6,To=7,xh=0,Fp=1,Bp=2,vi=0,yh=1,_h=2,wh=3,Mh=4,bh=5,Sh=6,Eh=7,Th=300,on=301,Pn=302,Ro=303,Ao=304,qr=306,Co=1e3,Ci=1001,Po=1002,bt=1003,zp=1004,$r=1005,St=1006,Do=1007,Pi=1008,Yt=1009,Rh=1010,Ah=1011,pr=1012,Io=1013,xi=1014,oi=1015,yi=1016,Lo=1017,Uo=1018,fr=1020,Ch=35902,Ph=35899,Dh=1021,Ih=1022,Kt=1023,Di=1026,sn=1027,Lh=1028,No=1029,ln=1030,Oo=1031,ko=1033,Yr=33776,Kr=33777,Zr=33778,Qr=33779,Fo=35840,Bo=35841,zo=35842,Ho=35843,Vo=36196,Wo=37492,Go=37496,Xo=37488,jo=37489,Jr=37490,qo=37491,$o=37808,Yo=37809,Ko=37810,Zo=37811,Qo=37812,Jo=37813,es=37814,ts=37815,is=37816,ns=37817,rs=37818,as=37819,os=37820,ss=37821,ls=36492,hs=36494,cs=36495,us=36283,ds=36284,ea=36285,ps=36286,Hp=3200,Uh=0,Vp=1,Xi="",Zt="srgb",mr="srgb-linear",ta="linear",ot="srgb",fs=7680,Nh=7682,Oh=514,Wp=519,Gp=512,Xp=513,jp=514,ms=515,qp=516,$p=517,gs=518,Yp=519,Kp=35044,hn="300 es",_i=2e3,ia=2001;function Zp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function na(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Qp(){const r=na("canvas");return r.style.display="block",r}const kh={};function Fh(...r){const e="THREE."+r.shift();console.log(e,...r)}function Bh(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ge(...r){r=Bh(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function nt(...r){r=Bh(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Dn(...r){const e=r.join(" ");e in kh||(kh[e]=!0,Ge(...r))}function Jp(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const ef={[_o]:wo,[Mo]:Eo,[bo]:To,[dr]:So,[wo]:_o,[Eo]:Mo,[To]:bo,[So]:dr};class cn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,o=n.length;a<o;a++)n[a].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vs=Math.PI/180,xs=180/Math.PI;function gr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[r&255]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Qe(r,e,t){return Math.max(e,Math.min(t,r))}function tf(r,e){return(r%e+e)%e}function ys(r,e,t){return(1-t)*r+t*e}function vr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function kt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class et{static{et.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*n+e.x,this.y=a*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class In{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,o,s){let l=i[n+0],h=i[n+1],u=i[n+2],c=i[n+3],d=a[o+0],p=a[o+1],f=a[o+2],x=a[o+3];if(c!==x||l!==d||h!==p||u!==f){let g=l*d+h*p+u*f+c*x;g<0&&(d=-d,p=-p,f=-f,x=-x,g=-g);let m=1-s;if(g<.9995){const v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,s=Math.sin(s*v)/S,l=l*m+d*s,h=h*m+p*s,u=u*m+f*s,c=c*m+x*s}else{l=l*m+d*s,h=h*m+p*s,u=u*m+f*s,c=c*m+x*s;const v=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=v,h*=v,u*=v,c*=v}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,n,a,o){const s=i[n],l=i[n+1],h=i[n+2],u=i[n+3],c=a[o],d=a[o+1],p=a[o+2],f=a[o+3];return e[t]=s*f+u*c+l*p-h*d,e[t+1]=l*f+u*d+h*c-s*p,e[t+2]=h*f+u*p+s*d-l*c,e[t+3]=u*f-s*c-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,o=e._order,s=Math.cos,l=Math.sin,h=s(i/2),u=s(n/2),c=s(a/2),d=l(i/2),p=l(n/2),f=l(a/2);switch(o){case"XYZ":this._x=d*u*c+h*p*f,this._y=h*p*c-d*u*f,this._z=h*u*f+d*p*c,this._w=h*u*c-d*p*f;break;case"YXZ":this._x=d*u*c+h*p*f,this._y=h*p*c-d*u*f,this._z=h*u*f-d*p*c,this._w=h*u*c+d*p*f;break;case"ZXY":this._x=d*u*c-h*p*f,this._y=h*p*c+d*u*f,this._z=h*u*f+d*p*c,this._w=h*u*c-d*p*f;break;case"ZYX":this._x=d*u*c-h*p*f,this._y=h*p*c+d*u*f,this._z=h*u*f-d*p*c,this._w=h*u*c+d*p*f;break;case"YZX":this._x=d*u*c+h*p*f,this._y=h*p*c+d*u*f,this._z=h*u*f-d*p*c,this._w=h*u*c-d*p*f;break;case"XZY":this._x=d*u*c-h*p*f,this._y=h*p*c-d*u*f,this._z=h*u*f+d*p*c,this._w=h*u*c+d*p*f;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],o=t[1],s=t[5],l=t[9],h=t[2],u=t[6],c=t[10],d=i+s+c;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-h)*p,this._z=(o-n)*p}else if(i>s&&i>c){const p=2*Math.sqrt(1+i-s-c);this._w=(u-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(a+h)/p}else if(s>c){const p=2*Math.sqrt(1+s-i-c);this._w=(a-h)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+c-i-s);this._w=(o-n)/p,this._x=(a+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,o=e._w,s=t._x,l=t._y,h=t._z,u=t._w;return this._x=i*u+o*s+n*h-a*l,this._y=n*u+o*l+a*s-i*h,this._z=a*u+o*h+i*l-n*s,this._w=o*u-i*s-n*l-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,o=e._w,s=this.dot(e);s<0&&(i=-i,n=-n,a=-a,o=-o,s=-s);let l=1-t;if(s<.9995){const h=Math.acos(s),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{static{te.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*o,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,o=e.y,s=e.z,l=e.w,h=2*(o*n-s*i),u=2*(s*t-a*n),c=2*(a*i-o*t);return this.x=t+l*h+o*c-s*u,this.y=i+l*u+s*h-a*c,this.z=n+l*c+a*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,o=t.x,s=t.y,l=t.z;return this.x=n*l-a*s,this.y=a*o-i*l,this.z=i*s-n*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _s.copy(this).projectOnVector(e),this.sub(_s)}reflect(e){return this.sub(_s.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _s=new te,zh=new In;class $e{static{$e.prototype.isMatrix3=!0}constructor(e,t,i,n,a,o,s,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,o,s,l,h)}set(e,t,i,n,a,o,s,l,h){const u=this.elements;return u[0]=e,u[1]=n,u[2]=s,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,o=i[0],s=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],p=i[5],f=i[8],x=n[0],g=n[3],m=n[6],v=n[1],S=n[4],_=n[7],w=n[2],b=n[5],E=n[8];return a[0]=o*x+s*v+l*w,a[3]=o*g+s*S+l*b,a[6]=o*m+s*_+l*E,a[1]=h*x+u*v+c*w,a[4]=h*g+u*S+c*b,a[7]=h*m+u*_+c*E,a[2]=d*x+p*v+f*w,a[5]=d*g+p*S+f*b,a[8]=d*m+p*_+f*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8];return t*o*u-t*s*h-i*a*u+i*s*l+n*a*h-n*o*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8],c=u*o-s*h,d=s*l-u*a,p=h*a-o*l,f=t*c+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/f;return e[0]=c*x,e[1]=(n*h-u*i)*x,e[2]=(s*i-n*o)*x,e[3]=d*x,e[4]=(u*t-n*l)*x,e[5]=(n*a-s*t)*x,e[6]=p*x,e[7]=(i*l-h*t)*x,e[8]=(o*t-i*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,o,s){const l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*o+h*s)+o+e,-n*h,n*l,-n*(-h*o+l*s)+s+t,0,0,1),this}scale(e,t){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ws.makeScale(e,t)),this}rotate(e){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ws.makeRotation(-e)),this}translate(e,t){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ws=new $e,Hh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nf(){const r={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(n,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===ot&&(n.r=Ii(n.r),n.g=Ii(n.g),n.b=Ii(n.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?ta:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,o){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return Dn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return Dn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[mr]:{primaries:e,whitePoint:i,transfer:ta,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),r}const Je=nf();function Ii(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ln(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Un;class rf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Un===void 0&&(Un=na("canvas")),Un.width=e.width,Un.height=e.height;const n=Un.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Un}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=na("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let o=0;o<a.length;o++)a[o]=Ii(a[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let af=0;class Ms{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let o=0,s=n.length;o<s;o++)n[o].isDataTexture?a.push(bs(n[o].image)):a.push(bs(n[o]))}else a=bs(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function bs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?rf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let of=0;const Ss=new te;class Pt extends cn{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=Ci,n=Ci,a=St,o=Pi,s=Kt,l=Yt,h=Pt.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=gr(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=s,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ss).x}get height(){return this.source.getSize(Ss).y}get depth(){return this.source.getSize(Ss).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Co:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Co:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null,Pt.DEFAULT_MAPPING=Th,Pt.DEFAULT_ANISOTROPY=1;class rt{static{rt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const o=e.elements,s=o[0],l=o[4],h=o[8],u=o[1],c=o[5],d=o[9],p=o[2],f=o[6],x=o[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(d-f)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(d+f)<.1&&Math.abs(s+c+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(s+1)/2,v=(c+1)/2,S=(x+1)/2,_=(l+u)/4,w=(h+p)/4,b=(d+f)/4;return m>v&&m>S?m<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(m),n=_/i,a=w/i):v>S?v<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(v),i=_/n,a=b/n):S<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(S),i=w/a,n=b/a),this.set(i,n,a,t),this}let g=Math.sqrt((f-d)*(f-d)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(g)<.001&&(g=1),this.x=(f-d)/g,this.y=(h-p)/g,this.z=(u-l)/g,this.w=Math.acos((s+c+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sf extends cn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new Pt(n),o=i.count;for(let s=0;s<o;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends sf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Wh extends Pt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends Pt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class gt{static{gt.prototype.isMatrix4=!0}constructor(e,t,i,n,a,o,s,l,h,u,c,d,p,f,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,o,s,l,h,u,c,d,p,f,x,g)}set(e,t,i,n,a,o,s,l,h,u,c,d,p,f,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=a,m[5]=o,m[9]=s,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=d,m[3]=p,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/Nn.setFromMatrixColumn(e,0).length(),a=1/Nn.setFromMatrixColumn(e,1).length(),o=1/Nn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(n),h=Math.sin(n),u=Math.cos(a),c=Math.sin(a);if(e.order==="XYZ"){const d=o*u,p=o*c,f=s*u,x=s*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=p+f*h,t[5]=d-x*h,t[9]=-s*l,t[2]=x-d*h,t[6]=f+p*h,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*c,f=h*u,x=h*c;t[0]=d+x*s,t[4]=f*s-p,t[8]=o*h,t[1]=o*c,t[5]=o*u,t[9]=-s,t[2]=p*s-f,t[6]=x+d*s,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*c,f=h*u,x=h*c;t[0]=d-x*s,t[4]=-o*c,t[8]=f+p*s,t[1]=p+f*s,t[5]=o*u,t[9]=x-d*s,t[2]=-o*h,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*c,f=s*u,x=s*c;t[0]=l*u,t[4]=f*h-p,t[8]=d*h+x,t[1]=l*c,t[5]=x*h+d,t[9]=p*h-f,t[2]=-h,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*h,f=s*l,x=s*h;t[0]=l*u,t[4]=x-d*c,t[8]=f*c+p,t[1]=c,t[5]=o*u,t[9]=-s*u,t[2]=-h*u,t[6]=p*c+f,t[10]=d-x*c}else if(e.order==="XZY"){const d=o*l,p=o*h,f=s*l,x=s*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=d*c+x,t[5]=o*u,t[9]=p*c-f,t[2]=f*c-p,t[6]=s*u,t[10]=x*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,cf)}lookAt(e,t,i){const n=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),ji.crossVectors(i,Vt),ji.lengthSq()===0&&(Math.abs(i.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),ji.crossVectors(i,Vt)),ji.normalize(),ra.crossVectors(Vt,ji),n[0]=ji.x,n[4]=ra.x,n[8]=Vt.x,n[1]=ji.y,n[5]=ra.y,n[9]=Vt.y,n[2]=ji.z,n[6]=ra.z,n[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,o=i[0],s=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],p=i[13],f=i[2],x=i[6],g=i[10],m=i[14],v=i[3],S=i[7],_=i[11],w=i[15],b=n[0],E=n[4],y=n[8],T=n[12],I=n[1],A=n[5],D=n[9],L=n[13],C=n[2],k=n[6],H=n[10],B=n[14],J=n[3],q=n[7],ee=n[11],ae=n[15];return a[0]=o*b+s*I+l*C+h*J,a[4]=o*E+s*A+l*k+h*q,a[8]=o*y+s*D+l*H+h*ee,a[12]=o*T+s*L+l*B+h*ae,a[1]=u*b+c*I+d*C+p*J,a[5]=u*E+c*A+d*k+p*q,a[9]=u*y+c*D+d*H+p*ee,a[13]=u*T+c*L+d*B+p*ae,a[2]=f*b+x*I+g*C+m*J,a[6]=f*E+x*A+g*k+m*q,a[10]=f*y+x*D+g*H+m*ee,a[14]=f*T+x*L+g*B+m*ae,a[3]=v*b+S*I+_*C+w*J,a[7]=v*E+S*A+_*k+w*q,a[11]=v*y+S*D+_*H+w*ee,a[15]=v*T+S*L+_*B+w*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],o=e[1],s=e[5],l=e[9],h=e[13],u=e[2],c=e[6],d=e[10],p=e[14],f=e[3],x=e[7],g=e[11],m=e[15],v=l*p-h*d,S=s*p-h*c,_=s*d-l*c,w=o*p-h*u,b=o*d-l*u,E=o*c-s*u;return t*(x*v-g*S+m*_)-i*(f*v-g*w+m*b)+n*(f*S-x*w+m*E)-a*(f*_-x*b+g*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],o=e[5],s=e[9],l=e[2],h=e[6],u=e[10];return t*(o*u-s*h)-i*(a*u-s*l)+n*(a*h-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8],c=e[9],d=e[10],p=e[11],f=e[12],x=e[13],g=e[14],m=e[15],v=t*s-i*o,S=t*l-n*o,_=t*h-a*o,w=i*l-n*s,b=i*h-a*s,E=n*h-a*l,y=u*x-c*f,T=u*g-d*f,I=u*m-p*f,A=c*g-d*x,D=c*m-p*x,L=d*m-p*g,C=v*L-S*D+_*A+w*I-b*T+E*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/C;return e[0]=(s*L-l*D+h*A)*k,e[1]=(n*D-i*L-a*A)*k,e[2]=(x*E-g*b+m*w)*k,e[3]=(d*b-c*E-p*w)*k,e[4]=(l*I-o*L-h*T)*k,e[5]=(t*L-n*I+a*T)*k,e[6]=(g*_-f*E-m*S)*k,e[7]=(u*E-d*_+p*S)*k,e[8]=(o*D-s*I+h*y)*k,e[9]=(i*I-t*D-a*y)*k,e[10]=(f*b-x*_+m*v)*k,e[11]=(c*_-u*b-p*v)*k,e[12]=(s*T-o*A-l*y)*k,e[13]=(t*A-i*T+n*y)*k,e[14]=(x*S-f*w-g*v)*k,e[15]=(u*w-c*S+d*v)*k,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,o=e.x,s=e.y,l=e.z,h=a*o,u=a*s;return this.set(h*o+i,h*s-n*l,h*l+n*s,0,h*s+n*l,u*s+i,u*l-n*o,0,h*l-n*s,u*l+n*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,o){return this.set(1,i,a,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,o=t._y,s=t._z,l=t._w,h=a+a,u=o+o,c=s+s,d=a*h,p=a*u,f=a*c,x=o*u,g=o*c,m=s*c,v=l*h,S=l*u,_=l*c,w=i.x,b=i.y,E=i.z;return n[0]=(1-(x+m))*w,n[1]=(p+_)*w,n[2]=(f-S)*w,n[3]=0,n[4]=(p-_)*b,n[5]=(1-(d+m))*b,n[6]=(g+v)*b,n[7]=0,n[8]=(f+S)*E,n[9]=(g-v)*E,n[10]=(1-(d+x))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let o=Nn.set(n[0],n[1],n[2]).length();const s=Nn.set(n[4],n[5],n[6]).length(),l=Nn.set(n[8],n[9],n[10]).length();a<0&&(o=-o),li.copy(this);const h=1/o,u=1/s,c=1/l;return li.elements[0]*=h,li.elements[1]*=h,li.elements[2]*=h,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=c,li.elements[9]*=c,li.elements[10]*=c,t.setFromRotationMatrix(li),i.x=o,i.y=s,i.z=l,this}makePerspective(e,t,i,n,a,o,s=_i,l=!1){const h=this.elements,u=2*a/(t-e),c=2*a/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n);let f,x;if(l)f=a/(o-a),x=o*a/(o-a);else if(s===_i)f=-(o+a)/(o-a),x=-2*o*a/(o-a);else if(s===ia)f=-o/(o-a),x=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,n,a,o,s=_i,l=!1){const h=this.elements,u=2/(t-e),c=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n);let f,x;if(l)f=1/(o-a),x=o/(o-a);else if(s===_i)f=-2/(o-a),x=-(o+a)/(o-a);else if(s===ia)f=-1/(o-a),x=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Nn=new te,li=new gt,hf=new te(0,0,0),cf=new te(1,1,1),ji=new te,ra=new te,Vt=new te,Gh=new gt,Xh=new In;class En{constructor(e=0,t=0,i=0,n=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],o=n[4],s=n[8],l=n[1],h=n[5],u=n[9],c=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,a)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uf=0;const qh=new te,On=new In,Li=new gt,aa=new te,xr=new te,df=new te,pf=new In,$h=new te(1,0,0),Yh=new te(0,1,0),Kh=new te(0,0,1),Zh={type:"added"},ff={type:"removed"},kn={type:"childadded",child:null},Es={type:"childremoved",child:null};class zt extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new te,t=new En,i=new In,n=new te(1,1,1);function a(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new gt},normalMatrix:{value:new $e}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.multiply(On),this}rotateOnWorldAxis(e,t){return On.setFromAxisAngle(e,t),this.quaternion.premultiply(On),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return qh.copy(e).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?aa.copy(e):aa.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(xr,aa,this.up):Li.lookAt(aa,xr,this.up),this.quaternion.setFromRotationMatrix(Li),n&&(Li.extractRotation(n.matrixWorld),On.setFromRotationMatrix(Li),this.quaternion.premultiply(On.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),kn.child=e,this.dispatchEvent(kn),kn.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ff),Es.child=e,this.dispatchEvent(Es),Es.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let o=0,s=a.length;o<s;o++)a[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const c=l[h];a(e.shapes,c)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,h=this.material.length;l<h;l++)s.push(a(e.materials,this.material[l]));n.material=s}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];n.animations.push(a(e.animations,l))}}if(t){const s=o(e.geometries),l=o(e.materials),h=o(e.textures),u=o(e.images),c=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function o(s){const l=[];for(const h in s){const u=s[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zt.DEFAULT_UP=new te(0,1,0),zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class yr extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mf={type:"move"};class Ts{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,o=null;const s=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),p=.02,f=.005;h.inputState.pinching&&d>p+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(mf)))}return s!==null&&(s.visible=n!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new yr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Rs(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Je.workingColorSpace){if(e=tf(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=Rs(o,a,e+1/3),this.g=Rs(o,a,e),this.b=Rs(o,a,e-1/3)}return Je.colorSpaceToWorking(this,n),this}setStyle(e,t=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=n[1],s=n[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Qh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Je.workingToColorSpace(At.copy(this),e),Math.round(Qe(At.r*255,0,255))*65536+Math.round(Qe(At.g*255,0,255))*256+Math.round(Qe(At.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(At.copy(this),t);const i=At.r,n=At.g,a=At.b,o=Math.max(i,n,a),s=Math.min(i,n,a);let l,h;const u=(s+o)/2;if(s===o)l=0,h=0;else{const c=o-s;switch(h=u<=.5?c/(o+s):c/(2-o-s),o){case i:l=(n-a)/c+(n<a?6:0);break;case n:l=(a-i)/c+2;break;case a:l=(i-n)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Zt){Je.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,n=At.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(oa);const i=ys(qi.h,oa.h,t),n=ys(qi.s,oa.s,t),a=ys(qi.l,oa.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new it;it.NAMES=Qh;class gf extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const hi=new te,Ui=new te,As=new te,Ni=new te,Fn=new te,Bn=new te,Jh=new te,Cs=new te,Ps=new te,Ds=new te,Is=new rt,Ls=new rt,Us=new rt;class fi{constructor(e=new te,t=new te,i=new te){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),hi.subVectors(e,t),n.cross(hi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){hi.subVectors(n,t),Ui.subVectors(i,t),As.subVectors(e,t);const o=hi.dot(hi),s=hi.dot(Ui),l=hi.dot(As),h=Ui.dot(Ui),u=Ui.dot(As),c=o*h-s*s;if(c===0)return a.set(0,0,0),null;const d=1/c,p=(h*l-s*u)*d,f=(o*u-s*l)*d;return a.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,n,a,o,s,l){return this.getBarycoord(e,t,i,n,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(s,Ni.z),l)}static getInterpolatedAttribute(e,t,i,n,a,o){return Is.setScalar(0),Ls.setScalar(0),Us.setScalar(0),Is.fromBufferAttribute(e,t),Ls.fromBufferAttribute(e,i),Us.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Is,a.x),o.addScaledVector(Ls,a.y),o.addScaledVector(Us,a.z),o}static isFrontFacing(e,t,i,n){return hi.subVectors(i,t),Ui.subVectors(e,t),hi.cross(Ui).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),hi.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return fi.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let o,s;Fn.subVectors(n,i),Bn.subVectors(a,i),Cs.subVectors(e,i);const l=Fn.dot(Cs),h=Bn.dot(Cs);if(l<=0&&h<=0)return t.copy(i);Ps.subVectors(e,n);const u=Fn.dot(Ps),c=Bn.dot(Ps);if(u>=0&&c<=u)return t.copy(n);const d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Fn,o);Ds.subVectors(e,a);const p=Fn.dot(Ds),f=Bn.dot(Ds);if(f>=0&&p<=f)return t.copy(a);const x=p*h-l*f;if(x<=0&&h>=0&&f<=0)return s=h/(h-f),t.copy(i).addScaledVector(Bn,s);const g=u*f-p*c;if(g<=0&&c-u>=0&&p-f>=0)return Jh.subVectors(a,n),s=(c-u)/(c-u+(p-f)),t.copy(n).addScaledVector(Jh,s);const m=1/(g+x+d);return o=x*m,s=d*m,t.copy(i).addScaledVector(Fn,o).addScaledVector(Bn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _r{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=a.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(a,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}const n=e.children;for(let a=0,o=n.length;a<o;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),la.subVectors(this.max,wr),zn.subVectors(e.a,wr),Hn.subVectors(e.b,wr),Vn.subVectors(e.c,wr),$i.subVectors(Hn,zn),Yi.subVectors(Vn,Hn),un.subVectors(zn,Vn);let t=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-un.z,un.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,un.z,0,-un.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-un.y,un.x,0];return!Ns(t,zn,Hn,Vn,la)||(t=[1,0,0,0,1,0,0,0,1],!Ns(t,zn,Hn,Vn,la))?!1:(ha.crossVectors($i,Yi),t=[ha.x,ha.y,ha.z],Ns(t,zn,Hn,Vn,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new te,new te,new te,new te,new te,new te,new te,new te],ci=new te,sa=new _r,zn=new te,Hn=new te,Vn=new te,$i=new te,Yi=new te,un=new te,wr=new te,la=new te,ha=new te,dn=new te;function Ns(r,e,t,i,n){for(let a=0,o=r.length-3;a<=o;a+=3){dn.fromArray(r,a);const s=n.x*Math.abs(dn.x)+n.y*Math.abs(dn.y)+n.z*Math.abs(dn.z),l=e.dot(dn),h=t.dot(dn),u=i.dot(dn);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>s)return!1}return!0}const yt=new te,ca=new et;let vf=0;class ft extends cn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kp,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),n=kt(n,this.array),a=kt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class ec extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class tc extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ui extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}const xf=new _r,Mr=new te,Os=new te;class ua{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xf.setFromPoints(e).getCenter(i);let n=0;for(let a=0,o=e.length;a<o;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Mr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Os)),this.expandByPoint(Mr.copy(e.center).sub(Os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let yf=0;const Qt=new gt,ks=new zt,Wn=new te,Wt=new _r,br=new _r,Et=new te;class Ut extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zp(e)?tc:ec)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new $e().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,i){return Qt.makeTranslation(e,t,i),this.applyMatrix4(Qt),this}scale(e,t,i){return Qt.makeScale(e,t,i),this.applyMatrix4(Qt),this}lookAt(e){return ks.lookAt(e),ks.updateMatrix(),this.applyMatrix4(ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ui(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];Wt.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const i=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const s=t[a];br.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(Wt.min,br.min),Wt.expandByPoint(Et),Et.addVectors(Wt.max,br.max),Wt.expandByPoint(Et)):(Wt.expandByPoint(br.min),Wt.expandByPoint(br.max))}Wt.getCenter(i);let n=0;for(let a=0,o=e.count;a<o;a++)Et.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(Et));if(t)for(let a=0,o=t.length;a<o;a++){const s=t[a],l=this.morphTargetsRelative;for(let h=0,u=s.count;h<u;h++)Et.fromBufferAttribute(s,h),l&&(Wn.fromBufferAttribute(e,h),Et.add(Wn)),n=Math.max(n,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ft(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const s=[],l=[];for(let y=0;y<i.count;y++)s[y]=new te,l[y]=new te;const h=new te,u=new te,c=new te,d=new et,p=new et,f=new et,x=new te,g=new te;function m(y,T,I){h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,T),c.fromBufferAttribute(i,I),d.fromBufferAttribute(a,y),p.fromBufferAttribute(a,T),f.fromBufferAttribute(a,I),u.sub(h),c.sub(h),p.sub(d),f.sub(d);const A=1/(p.x*f.y-f.x*p.y);isFinite(A)&&(x.copy(u).multiplyScalar(f.y).addScaledVector(c,-p.y).multiplyScalar(A),g.copy(c).multiplyScalar(p.x).addScaledVector(u,-f.x).multiplyScalar(A),s[y].add(x),s[T].add(x),s[I].add(x),l[y].add(g),l[T].add(g),l[I].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,T=v.length;y<T;++y){const I=v[y],A=I.start,D=I.count;for(let L=A,C=A+D;L<C;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new te,_=new te,w=new te,b=new te;function E(y){w.fromBufferAttribute(n,y),b.copy(w);const T=s[y];S.copy(T),S.sub(w.multiplyScalar(w.dot(T))).normalize(),_.crossVectors(b,T);const I=_.dot(l[y])<0?-1:1;o.setXYZW(y,S.x,S.y,S.z,I)}for(let y=0,T=v.length;y<T;++y){const I=v[y],A=I.start,D=I.count;for(let L=A,C=A+D;L<C;L+=3)E(e.getX(L+0)),E(e.getX(L+1)),E(e.getX(L+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const n=new te,a=new te,o=new te,s=new te,l=new te,h=new te,u=new te,c=new te;if(e)for(let d=0,p=e.count;d<p;d+=3){const f=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,f),a.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,a),c.subVectors(n,a),u.cross(c),s.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),s.add(u),l.add(u),h.add(u),i.setXYZ(f,s.x,s.y,s.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,a),c.subVectors(n,a),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(s,l){const h=s.array,u=s.itemSize,c=s.normalized,d=new h.constructor(l.length*u);let p=0,f=0;for(let x=0,g=l.length;x<g;x++){s.isInterleavedBufferAttribute?p=l[x]*s.data.stride+s.offset:p=l[x]*u;for(let m=0;m<u;m++)d[f++]=h[p++]}return new ft(d,u,c)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,i=this.index.array,n=this.attributes;for(const s in n){const l=n[s],h=e(l,i);t.setAttribute(s,h)}const a=this.morphAttributes;for(const s in a){const l=[],h=a[s];for(let u=0,c=h.length;u<c;u++){const d=h[u],p=e(d,i);l.push(p)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,l=o.length;s<l;s++){const h=o[s];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const n={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){const p=h[c];u.push(p.toJSON(e.data))}u.length>0&&(n[l]=u,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const h in n){const u=n[h];this.setAttribute(h,u.clone(t))}const a=e.morphAttributes;for(const h in a){const u=[],c=a[h];for(let d=0,p=c.length;d<p;d++)u.push(c[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,u=o.length;h<u;h++){const c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fs=new te,_f=new te,wf=new $e;class Ki{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Fs.subVectors(i,t).cross(_f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Fs),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||wf.getNormalMatrix(e),n=this.coplanarPoint(Fs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Mf=0;class Sr extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=ur,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=$t,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const o=[];for(const s in a){const l=a[s];delete l.metadata,o.push(l)}return o}if(t){const a=n(e.textures),o=n(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ki=new te,Bs=new te,da=new te,pa=new te;class ic{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Bs.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(Bs);const a=e.distanceTo(t)*.5,o=-this.direction.dot(da),s=pa.dot(this.direction),l=-pa.dot(da),h=pa.lengthSq(),u=Math.abs(1-o*o);let c,d,p,f;if(u>0)if(c=o*l-s,d=o*s-l,f=a*u,c>=0)if(d>=-f)if(d<=f){const x=1/u;c*=x,d*=x,p=c*(c+o*d+2*s)+d*(o*c+d+2*l)+h}else d=a,c=Math.max(0,-(o*d+s)),p=-c*c+d*(d+2*l)+h;else d=-a,c=Math.max(0,-(o*d+s)),p=-c*c+d*(d+2*l)+h;else d<=-f?(c=Math.max(0,-(-o*a+s)),d=c>0?-a:Math.min(Math.max(-a,-l),a),p=-c*c+d*(d+2*l)+h):d<=f?(c=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+h):(c=Math.max(0,-(o*a+s)),d=c>0?a:Math.min(Math.max(-a,-l),a),p=-c*c+d*(d+2*l)+h);else d=o>0?-a:a,c=Math.max(0,-(o*d+s)),p=-c*c+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(Bs).addScaledVector(da,d),p}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);const i=ki.dot(this.direction),n=ki.dot(ki)-i*i,a=e.radius*e.radius;if(n>a)return null;const o=Math.sqrt(a-n),s=i-o,l=i+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,o,s,l;const h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,n=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,n=(e.min.x-d.x)*h),u>=0?(a=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||a>n||((a>i||isNaN(i))&&(i=a),(o<n||isNaN(n))&&(n=o),c>=0?(s=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||s>n)||((s>i||i!==i)&&(i=s),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,n,a){const o=this.origin,s=this.direction,l=s.x,h=s.y,u=s.z,c=e.x-o.x,d=e.y-o.y,p=e.z-o.z,f=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=i.x-o.x,v=i.y-o.y,S=i.z-o.z,_=Math.abs(l),w=Math.abs(h),b=Math.abs(u);let E,y,T,I,A,D,L,C,k,H,B,J;if(_>=w&&_>=b?(T=l,D=c,k=f,J=m,l>=0?(E=h,y=u,I=d,A=p,L=x,C=g,H=v,B=S):(E=u,y=h,I=p,A=d,L=g,C=x,H=S,B=v)):w>=b?(T=h,D=d,k=x,J=v,h>=0?(E=u,y=l,I=p,A=c,L=g,C=f,H=S,B=m):(E=l,y=u,I=c,A=p,L=f,C=g,H=m,B=S)):(T=u,D=p,k=g,J=S,u>=0?(E=l,y=h,I=c,A=d,L=f,C=x,H=m,B=v):(E=h,y=l,I=d,A=c,L=x,C=f,H=v,B=m)),T===0)return null;const q=E/T,ee=y/T,ae=1/T,Ae=I-q*D,Se=A-ee*D,Ve=L-q*k,ze=C-ee*k,Xe=H-q*J,re=B-ee*J,se=Xe*ze-re*Ve,we=Ae*re-Se*Xe,P=Ve*Se-ze*Ae;if(n){if(se<0||we<0||P<0)return null}else if((se<0||we<0||P<0)&&(se>0||we>0||P>0))return null;const F=se+we+P;if(F===0)return null;const V=ae*(se*D+we*k+P*J);return(F>0?V<0:V>0)?null:this.at(V/F,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nc extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rc=new gt,pn=new ic,fa=new ua,ac=new te,ma=new te,ga=new te,va=new te,zs=new te,xa=new te,oc=new te,ya=new te;class Ft extends zt{constructor(e=new Ut,t=new nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const s=this.morphTargetInfluences;if(a&&s){xa.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const u=s[l],c=a[l];u!==0&&(zs.fromBufferAttribute(c,e),o?xa.addScaledVector(zs,u):xa.addScaledVector(zs.sub(t),u))}t.add(xa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(a),pn.copy(e.ray).recast(e.near),!(fa.containsPoint(pn.origin)===!1&&(pn.intersectSphere(fa,ac)===null||pn.origin.distanceToSquared(ac)>(e.far-e.near)**2))&&(rc.copy(a).invert(),pn.copy(e.ray).applyMatrix4(rc),!(i.boundingBox!==null&&pn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pn)))}_computeIntersections(e,t,i){let n;const a=this.geometry,o=this.material,s=a.index,l=a.attributes.position,h=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,d=a.groups,p=a.drawRange;if(s!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){const g=d[f],m=o[g.materialIndex],v=Math.max(g.start,p.start),S=Math.min(s.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,w=S;_<w;_+=3){const b=s.getX(_),E=s.getX(_+1),y=s.getX(_+2);n=_a(this,m,e,i,h,u,c,b,E,y),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const f=Math.max(0,p.start),x=Math.min(s.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){const v=s.getX(g),S=s.getX(g+1),_=s.getX(g+2);n=_a(this,o,e,i,h,u,c,v,S,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){const g=d[f],m=o[g.materialIndex],v=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,w=S;_<w;_+=3){const b=_,E=_+1,y=_+2;n=_a(this,m,e,i,h,u,c,b,E,y),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){const v=g,S=g+1,_=g+2;n=_a(this,o,e,i,h,u,c,v,S,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}}function bf(r,e,t,i,n,a,o,s){let l;if(e.side===Nt?l=i.intersectTriangle(o,a,n,!0,s):l=i.intersectTriangle(n,a,o,e.side===an,s),l===null)return null;ya.copy(s),ya.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(ya);return h<t.near||h>t.far?null:{distance:h,point:ya.clone(),object:r}}function _a(r,e,t,i,n,a,o,s,l,h){r.getVertexPosition(s,ma),r.getVertexPosition(l,ga),r.getVertexPosition(h,va);const u=bf(r,e,t,i,ma,ga,va,oc);if(u){const c=new te;fi.getBarycoord(oc,ma,ga,va,c),n&&(u.uv=fi.getInterpolatedAttribute(n,s,l,h,c,new et)),a&&(u.uv1=fi.getInterpolatedAttribute(a,s,l,h,c,new et)),o&&(u.normal=fi.getInterpolatedAttribute(o,s,l,h,c,new te),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:s,b:l,c:h,normal:new te,materialIndex:0};fi.getNormal(ma,ga,va,d.normal),u.face=d,u.barycoord=c}return u}class sc extends Pt{constructor(e=null,t=1,i=1,n,a,o,s,l,h=bt,u=bt,c,d){super(null,o,s,l,h,u,n,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fn=new ua,Sf=new et(.5,.5),wa=new te;class lc{constructor(e=new Ki,t=new Ki,i=new Ki,n=new Ki,a=new Ki,o=new Ki){this.planes=[e,t,i,n,a,o]}set(e,t,i,n,a,o){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(n),s[4].copy(a),s[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){const n=this.planes,a=e.elements,o=a[0],s=a[1],l=a[2],h=a[3],u=a[4],c=a[5],d=a[6],p=a[7],f=a[8],x=a[9],g=a[10],m=a[11],v=a[12],S=a[13],_=a[14],w=a[15];if(n[0].setComponents(h-o,p-u,m-f,w-v).normalize(),n[1].setComponents(h+o,p+u,m+f,w+v).normalize(),n[2].setComponents(h+s,p+c,m+x,w+S).normalize(),n[3].setComponents(h-s,p-c,m-x,w-S).normalize(),i)n[4].setComponents(l,d,g,_).normalize(),n[5].setComponents(h-l,p-d,m-g,w-_).normalize();else if(n[4].setComponents(h-l,p-d,m-g,w-_).normalize(),t===_i)n[5].setComponents(h+l,p+d,m+g,w+_).normalize();else if(t===ia)n[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fn)}intersectsSprite(e){fn.center.set(0,0,0);const t=Sf.distanceTo(e.center);return fn.radius=.7071067811865476+t,fn.applyMatrix4(e.matrixWorld),this.intersectsSphere(fn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(wa.x=n.normal.x>0?e.max.x:e.min.x,wa.y=n.normal.y>0?e.max.y:e.min.y,wa.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ef extends Sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ma=new te,ba=new te,hc=new gt,Er=new ic,Sa=new ua,Hs=new te,cc=new te;class Tf extends zt{constructor(e=new Ut,t=new Ef){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)Ma.fromBufferAttribute(t,n-1),ba.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ma.distanceTo(ba);e.setAttribute("lineDistance",new ui(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(n),Sa.radius+=a,e.ray.intersectsSphere(Sa)===!1)return;hc.copy(n).invert(),Er.copy(e.ray).applyMatrix4(hc);const s=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,h=this.isLineSegments?2:1,u=i.index,c=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let f=d,x=p-1;f<x;f+=h){const g=u.getX(f),m=u.getX(f+1),v=Ea(this,e,Er,l,g,m,f);v&&t.push(v)}if(this.isLineLoop){const f=u.getX(p-1),x=u.getX(d),g=Ea(this,e,Er,l,f,x,p-1);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=d,x=p-1;f<x;f+=h){const g=Ea(this,e,Er,l,f,f+1,f);g&&t.push(g)}if(this.isLineLoop){const f=Ea(this,e,Er,l,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}}function Ea(r,e,t,i,n,a,o){const s=r.geometry.attributes.position;if(Ma.fromBufferAttribute(s,n),ba.fromBufferAttribute(s,a),t.distanceSqToSegment(Ma,ba,Hs,cc)>i)return;Hs.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Hs);if(!(l<e.near||l>e.far))return{distance:l,point:cc.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const uc=new te,dc=new te;class pc extends Tf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)uc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+uc.distanceTo(dc);e.setAttribute("lineDistance",new ui(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fc extends Pt{constructor(e=[],t=on,i,n,a,o,s,l,h,u){super(e,t,i,n,a,o,s,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mc extends Pt{constructor(e,t,i,n,a,o,s,l,h){super(e,t,i,n,a,o,s,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tr extends Pt{constructor(e,t,i=xi,n,a,o,s=bt,l=bt,h,u=Di,c=1){if(u!==Di&&u!==sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,n,a,o,s,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Rf extends Tr{constructor(e,t=xi,i=on,n,a,o=bt,s=bt,l,h=Di){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,n,a,o,s,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gc extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Br extends Ut{constructor(e=1,t=1,i=1,n=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:o};const s=this;n=Math.floor(n),a=Math.floor(a),o=Math.floor(o);const l=[],h=[],u=[],c=[];let d=0,p=0;f("z","y","x",-1,-1,i,t,e,o,a,0),f("z","y","x",1,-1,i,t,-e,o,a,1),f("x","z","y",1,1,e,i,t,n,o,2),f("x","z","y",1,-1,e,i,-t,n,o,3),f("x","y","z",1,-1,e,t,i,n,a,4),f("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new ui(h,3)),this.setAttribute("normal",new ui(u,3)),this.setAttribute("uv",new ui(c,2));function f(x,g,m,v,S,_,w,b,E,y,T){const I=_/E,A=w/y,D=_/2,L=w/2,C=b/2,k=E+1,H=y+1;let B=0,J=0;const q=new te;for(let ee=0;ee<H;ee++){const ae=ee*A-L;for(let Ae=0;Ae<k;Ae++){const Se=Ae*I-D;q[x]=Se*v,q[g]=ae*S,q[m]=C,h.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=b>0?1:-1,u.push(q.x,q.y,q.z),c.push(Ae/E),c.push(1-ee/y),B+=1}}for(let ee=0;ee<y;ee++)for(let ae=0;ae<E;ae++){const Ae=d+ae+k*ee,Se=d+ae+k*(ee+1),Ve=d+(ae+1)+k*(ee+1),ze=d+(ae+1)+k*ee;l.push(Ae,Se,ze),l.push(Se,Ve,ze),J+=6}s.addGroup(p,J,T),p+=J,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class uo extends Ut{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,o=t/2,s=Math.floor(i),l=Math.floor(n),h=s+1,u=l+1,c=e/s,d=t/l,p=[],f=[],x=[],g=[];for(let m=0;m<u;m++){const v=m*d-o;for(let S=0;S<h;S++){const _=S*c-a;f.push(_,-v,0),x.push(0,0,1),g.push(S/s),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<s;v++){const S=v+h*m,_=v+h*(m+1),w=v+1+h*(m+1),b=v+1+h*m;p.push(S,_,b),p.push(_,w,b)}this.setIndex(p),this.setAttribute("position",new ui(f,3)),this.setAttribute("normal",new ui(x,3)),this.setAttribute("uv",new ui(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.width,e.height,e.widthSegments,e.heightSegments)}}function Gn(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(vc(n))n.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(vc(n[0])){const a=[];for(let o=0,s=n.length;o<s;o++)a[o]=n[o].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function It(r){const e={};for(let t=0;t<r.length;t++){const i=Gn(r[t]);for(const n in i)e[n]=i[n]}return e}function vc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Af(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function xc(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const Cf={clone:Gn,merge:It};var Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gn(e.uniforms),this.uniformsGroups=Af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(n.value);break;case"v2":this.uniforms[i].value=new et().fromArray(n.value);break;case"v3":this.uniforms[i].value=new te().fromArray(n.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(n.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Xn extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class If extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lf extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ta=new te,Ra=new In,Mi=new te;class yc extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Ra,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ra,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ta,Ra,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ra,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new te,_c=new et,wc=new et;class Jt extends yc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,_c,wc),t.subVectors(wc,_c)}setViewOffset(e,t,i,n,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vs*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;a+=o.offsetX*n/l,t-=o.offsetY*i/h,n*=o.width/l,i*=o.height/h}const s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Mc extends yc{constructor(e=-1,t=1,i=1,n=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,o=i+e,s=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,o=a+h*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const jn=-90,qn=1;class Uf extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Jt(jn,qn,e,t);n.layers=this.layers,this.add(n);const a=new Jt(jn,qn,e,t);a.layers=this.layers,this.add(a);const o=new Jt(jn,qn,e,t);o.layers=this.layers,this.add(o);const s=new Jt(jn,qn,e,t);s.layers=this.layers,this.add(s);const l=new Jt(jn,qn,e,t);l.layers=this.layers,this.add(l);const h=new Jt(jn,qn,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,o,s,l]=t;for(const h of t)this.remove(h);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,s,l,h,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}}class Nf extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class zd{static{zd.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function bc(r,e,t,i){const n=Of(i);switch(t){case Dh:return r*e;case Lh:return r*e/n.components*n.byteLength;case No:return r*e/n.components*n.byteLength;case ln:return r*e*2/n.components*n.byteLength;case Oo:return r*e*2/n.components*n.byteLength;case Ih:return r*e*3/n.components*n.byteLength;case Kt:return r*e*4/n.components*n.byteLength;case ko:return r*e*4/n.components*n.byteLength;case Yr:case Kr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Qr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Ho:return Math.max(r,16)*Math.max(e,8)/4;case Fo:case zo:return Math.max(r,8)*Math.max(e,8)/2;case Vo:case Wo:case Xo:case jo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Go:case Jr:case qo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case es:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ts:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case is:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ns:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case rs:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case as:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case os:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ss:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ls:case hs:case cs:return Math.ceil(r/4)*Math.ceil(e/4)*16;case us:case ds:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ea:case ps:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Of(r){switch(r){case Yt:case Rh:return{byteLength:1,components:1};case pr:case Ah:case yi:return{byteLength:2,components:1};case Lo:case Uo:return{byteLength:2,components:4};case xi:case Io:case oi:return{byteLength:4,components:1};case Ch:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yo}})),typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yo);function Sc(){let r=null,e=!1,t=null,i=null;function n(a,o){i=r.requestAnimationFrame(n),t(a,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function kf(r){const e=new WeakMap;function t(s,l){const h=s.array,u=s.usage,c=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,u),s.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)s.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:c}}function i(s,l,h){const u=l.array,c=l.updateRanges;if(r.bindBuffer(h,s),c.length===0)r.bufferSubData(h,0,u);else{c.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<c.length;p++){const f=c[d],x=c[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,c[d]=x)}c.length=d+1;for(let p=0,f=c.length;p<f;p++){const x=c[p];r.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=e.get(s);l&&(r.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const h=e.get(s);if(h===void 0)e.set(s,t(s,l));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,s,l),h.version=s.version}}return{get:n,remove:a,update:o}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Om=`uniform sampler2D dfgLUT;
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
}`,km=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,u0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Ff,alphahash_pars_fragment:Bf,alphamap_fragment:zf,alphamap_pars_fragment:Hf,alphatest_fragment:Vf,alphatest_pars_fragment:Wf,aomap_fragment:Gf,aomap_pars_fragment:Xf,batching_pars_vertex:jf,batching_vertex:qf,begin_vertex:$f,beginnormal_vertex:Yf,bsdfs:Kf,iridescence_fragment:Zf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:tm,clipping_planes_vertex:im,color_fragment:nm,color_pars_fragment:rm,color_pars_vertex:am,color_vertex:om,common:sm,cube_uv_reflection_fragment:lm,defaultnormal_vertex:hm,displacementmap_pars_vertex:cm,displacementmap_vertex:um,emissivemap_fragment:dm,emissivemap_pars_fragment:pm,colorspace_fragment:fm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:vm,envmap_pars_fragment:xm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Pm,envmap_vertex:_m,fog_vertex:wm,fog_pars_vertex:Mm,fog_fragment:bm,fog_pars_fragment:Sm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Tm,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Am,lights_pars_begin:Cm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Im,lights_phong_fragment:Lm,lights_phong_pars_fragment:Um,lights_physical_fragment:Nm,lights_physical_pars_fragment:Om,lights_fragment_begin:km,lights_fragment_maps:Fm,lights_fragment_end:Bm,lightprobes_pars_fragment:zm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Gm,map_fragment:Xm,map_pars_fragment:jm,map_particle_fragment:qm,map_particle_pars_fragment:$m,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Km,morphinstance_vertex:Zm,morphcolor_vertex:Qm,morphnormal_vertex:Jm,morphtarget_pars_vertex:eg,morphtarget_vertex:tg,normal_fragment_begin:ig,normal_fragment_maps:ng,normal_pars_fragment:rg,normal_pars_vertex:ag,normal_vertex:og,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:fg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:vg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:wg,shadowmap_vertex:Mg,shadowmask_pars_fragment:bg,skinbase_vertex:Sg,skinning_pars_vertex:Eg,skinning_vertex:Tg,skinnormal_vertex:Rg,specularmap_fragment:Ag,specularmap_pars_fragment:Cg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Dg,transmission_fragment:Ig,transmission_pars_fragment:Lg,uv_pars_fragment:Ug,uv_pars_vertex:Ng,uv_vertex:Og,worldpos_vertex:kg,background_vert:Fg,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:Hg,cube_vert:Vg,cube_frag:Wg,depth_vert:Gg,depth_frag:Xg,distance_vert:jg,distance_frag:qg,equirect_vert:$g,equirect_frag:Yg,linedashed_vert:Kg,linedashed_frag:Zg,meshbasic_vert:Qg,meshbasic_frag:Jg,meshlambert_vert:e0,meshlambert_frag:t0,meshmatcap_vert:i0,meshmatcap_frag:n0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:s0,meshphysical_vert:l0,meshphysical_frag:h0,meshtoon_vert:c0,meshtoon_frag:u0,points_vert:d0,points_frag:p0,shadow_vert:f0,shadow_frag:m0,sprite_vert:g0,sprite_frag:v0},Ee={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new te},probesMax:{value:new te},probesResolution:{value:new te}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},bi={basic:{uniforms:It([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:It([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:It([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:It([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:It([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:It([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:It([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:It([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:It([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:It([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:It([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:It([Ee.common,Ee.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:It([Ee.lights,Ee.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};bi.physical={uniforms:It([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Aa={r:0,b:0,g:0},x0=new gt,Ec=new $e;Ec.set(-1,0,0,0,1,0,0,0,1);function y0(r,e,t,i,n,a){const o=new it(0);let s=n===!0?0:1,l,h,u=null,c=0,d=null;function p(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const _=v.backgroundBlurriness>0;S=e.get(S,_)}return S}function f(v){let S=!1;const _=p(v);_===null?g(o,s):_&&_.isColor&&(g(_,1),S=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,S){const _=p(S);_&&(_.isCubeTexture||_.mapping===qr)?(h===void 0&&(h=new Ft(new Br(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Gn(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ec),h.material.toneMapped=Je.getTransfer(_.colorSpace)!==ot,(u!==_||c!==_.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,c=_.version,d=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ft(new uo(2,2),new wi({name:"BackgroundMaterial",uniforms:Gn(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==ot,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||c!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,c=_.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Aa,xc(r)),t.buffers.color.setClear(Aa.r,Aa.g,Aa.b,S,a)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),s=S,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(v){s=v,g(o,s)},render:f,addToRenderList:x,dispose:m}}function _0(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let a=n,o=!1;function s(A,D,L,C,k){let H=!1;const B=c(A,C,L,D);a!==B&&(a=B,h(a.object)),H=p(A,C,L,k),H&&f(A,C,L,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(A,D,L,C),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function h(A){return r.bindVertexArray(A)}function u(A){return r.deleteVertexArray(A)}function c(A,D,L,C){const k=C.wireframe===!0;let H=i[D.id];H===void 0&&(H={},i[D.id]=H);const B=A.isInstancedMesh===!0?A.id:0;let J=H[B];J===void 0&&(J={},H[B]=J);let q=J[L.id];q===void 0&&(q={},J[L.id]=q);let ee=q[k];return ee===void 0&&(ee=d(l()),q[k]=ee),ee}function d(A){const D=[],L=[],C=[];for(let k=0;k<t;k++)D[k]=0,L[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:C,object:A,attributes:{},index:null}}function p(A,D,L,C){const k=a.attributes,H=D.attributes;let B=0;const J=L.getAttributes();for(const q in J)if(J[q].location>=0){const ee=k[q];let ae=H[q];if(ae===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor)),ee===void 0||ee.attribute!==ae||ae&&ee.data!==ae.data)return!0;B++}return a.attributesNum!==B||a.index!==C}function f(A,D,L,C){const k={},H=D.attributes;let B=0;const J=L.getAttributes();for(const q in J)if(J[q].location>=0){let ee=H[q];ee===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(ee=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(ee=A.instanceColor));const ae={};ae.attribute=ee,ee&&ee.data&&(ae.data=ee.data),k[q]=ae,B++}a.attributes=k,a.attributesNum=B,a.index=C}function x(){const A=a.newAttributes;for(let D=0,L=A.length;D<L;D++)A[D]=0}function g(A){m(A,0)}function m(A,D){const L=a.newAttributes,C=a.enabledAttributes,k=a.attributeDivisors;L[A]=1,C[A]===0&&(r.enableVertexAttribArray(A),C[A]=1),k[A]!==D&&(r.vertexAttribDivisor(A,D),k[A]=D)}function v(){const A=a.newAttributes,D=a.enabledAttributes;for(let L=0,C=D.length;L<C;L++)D[L]!==A[L]&&(r.disableVertexAttribArray(L),D[L]=0)}function S(A,D,L,C,k,H,B){B===!0?r.vertexAttribIPointer(A,D,L,k,H):r.vertexAttribPointer(A,D,L,C,k,H)}function _(A,D,L,C){x();const k=C.attributes,H=L.getAttributes(),B=D.defaultAttributeValues;for(const J in H){const q=H[J];if(q.location>=0){let ee=k[J];if(ee===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(ee=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(ee=A.instanceColor)),ee!==void 0){const ae=ee.normalized,Ae=ee.itemSize,Se=e.get(ee);if(Se===void 0)continue;const Ve=Se.buffer,ze=Se.type,Xe=Se.bytesPerElement,re=ze===r.INT||ze===r.UNSIGNED_INT||ee.gpuType===Io;if(ee.isInterleavedBufferAttribute){const se=ee.data,we=se.stride,P=ee.offset;if(se.isInstancedInterleavedBuffer){for(let F=0;F<q.locationSize;F++)m(q.location+F,se.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let F=0;F<q.locationSize;F++)g(q.location+F);r.bindBuffer(r.ARRAY_BUFFER,Ve);for(let F=0;F<q.locationSize;F++)S(q.location+F,Ae/q.locationSize,ze,ae,we*Xe,(P+Ae/q.locationSize*F)*Xe,re)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<q.locationSize;se++)m(q.location+se,ee.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let se=0;se<q.locationSize;se++)g(q.location+se);r.bindBuffer(r.ARRAY_BUFFER,Ve);for(let se=0;se<q.locationSize;se++)S(q.location+se,Ae/q.locationSize,ze,ae,Ae*Xe,Ae/q.locationSize*se*Xe,re)}}else if(B!==void 0){const ae=B[J];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(q.location,ae);break;case 3:r.vertexAttrib3fv(q.location,ae);break;case 4:r.vertexAttrib4fv(q.location,ae);break;default:r.vertexAttrib1fv(q.location,ae)}}}}v()}function w(){T();for(const A in i){const D=i[A];for(const L in D){const C=D[L];for(const k in C){const H=C[k];for(const B in H)u(H[B].object),delete H[B];delete C[k]}}delete i[A]}}function b(A){if(i[A.id]===void 0)return;const D=i[A.id];for(const L in D){const C=D[L];for(const k in C){const H=C[k];for(const B in H)u(H[B].object),delete H[B];delete C[k]}}delete i[A.id]}function E(A){for(const D in i){const L=i[D];for(const C in L){const k=L[C];if(k[A.id]===void 0)continue;const H=k[A.id];for(const B in H)u(H[B].object),delete H[B];delete k[A.id]}}}function y(A){for(const D in i){const L=i[D],C=A.isInstancedMesh===!0?A.id:0,k=L[C];if(k!==void 0){for(const H in k){const B=k[H];for(const J in B)u(B[J].object),delete B[J];delete k[H]}delete L[C],Object.keys(L).length===0&&delete i[D]}}}function T(){I(),o=!0,a!==n&&(a=n,h(a.object))}function I(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:T,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function w0(r,e,t){let i;function n(l){i=l}function a(l,h){r.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function s(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];t.update(c,i,1)}this.setMode=n,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function M0(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(E){return!(E!==Kt&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){const y=E===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Yt&&E!==oi&&!y&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=l(h);u!==h&&(Ge("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:b}}function b0(r){const e=this;let t=null,i=0,n=!1,a=!1;const o=new Ki,s=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const p=c.length!==0||d||i!==0||n;return n=d,i=c.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,d){t=u(c,d,0)},this.setState=function(c,d,p){const f=c.clippingPlanes,x=c.clipIntersection,g=c.clipShadows,m=r.get(c);if(!n||f===null||f.length===0||a&&!g)a?u(null):h();else{const v=a?0:i,S=v*4;let _=m.clippingState||null;l.value=_,_=u(f,d,S,p);for(let w=0;w!==S;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,d,p,f){const x=c!==null?c.length:0;let g=null;if(x!==0){if(g=l.value,f!==!0||g===null){const m=p+x*4,v=d.matrixWorldInverse;s.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,_=p;S!==x;++S,_+=4)o.copy(c[S]).applyMatrix4(v,s),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const $n=4,S0=6,E0=20,T0=256,Rr=new Mc,Tc=new it;let Vs=null,Ws=0,Gs=0,Xs=!1;const R0=new te,mn=new te;class Rc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:o=256,position:s=R0}=a;Vs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),Gs=this._renderer.getActiveMipmapLevel(),Xs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vs,Ws,Gs),this._renderer.xr.enabled=Xs,e.scissorTest=!1,Yn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===on||e.mapping===Pn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),Gs=this._renderer.getActiveMipmapLevel(),Xs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:yi,format:Kt,colorSpace:mr,depthBuffer:!1},n=Ac(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ac(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=A0(a)),this._blurMaterial=P0(a,e,t),this._ggxMaterial=C0(a,e,t)}return n}_compileMaterial(e){const t=new Ft(new Ut,e);this._renderer.compile(t,Rr)}_sceneToCubeUV(e,t,i,n,a){const o=new Jt(90,1,t,i),s=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,c=h.toneMapping;h.getClearColor(Tc),h.toneMapping=vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ft(new Br,new nc({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,p=d.material;let f=!1;const x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,f=!0):(p.color.copy(Tc),f=!0);for(let g=0;g<6;g++){const m=g%3;m===0?(o.up.set(0,s[g],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x+l[g],a.y,a.z)):m===1?(o.up.set(0,0,s[g]),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y+l[g],a.z)):(o.up.set(0,s[g],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y,a.z+l[g]));const v=this._cubeSize;Yn(n,m*v,g>2?v:0,v,v),h.setRenderTarget(n),f&&h.render(d,o),h.render(e,o)}h.toneMapping=c,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===on||e.mapping===Pn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());const a=n?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const s=a.uniforms;s.envMap.value=e;const l=this._cubeSize;Yn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Rr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,s=this._lodMeshes[i];s.material=o;const l=o.uniforms,h=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),c=Math.sqrt(h*h-u*u),d=h*1.25,p=c*d,{_lodMax:f}=this,x=this._sizeLods[i],g=3*x*(i>f-$n?i-f+$n:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=f-t,Yn(a,g,m,3*x,2*x),n.setRenderTarget(a),n.render(s,Rr),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=f-i,Yn(e,g,m,3*x,2*x),n.setRenderTarget(e),n.render(s,Rr)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,o=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,o),this._blurPass(a,e,i,i,o)}_blurPass(e,t,i,n,a){const o=this._renderer,s=this._blurMaterial,l=this._lodMeshes[n];l.material=s;const h=s.uniforms;h.envMap.value=e.texture,h.sigma.value=a,h.mipInt.value=this._lodMax-i;const u=this._sizeLods[n],c=3*u*(n>this._lodMax-$n?n-this._lodMax+$n:0),d=4*(this._cubeSize-u);Yn(t,c,d,3*u,2*u),o.setRenderTarget(t),o.render(l,Rr)}}function A0(r){const e=[],t=[];let i=r;const n=r-$n+1+S0;for(let a=0;a<n;a++){const o=Math.pow(2,i);e.push(o);const s=1/(o-2),l=-s,h=1+s,u=[l,l,h,l,h,h,l,l,h,h,l,h],c=6,d=6,p=3,f=new Float32Array(p*d*c),x=new Float32Array(p*d*c);for(let m=0;m<c;m++){const v=m%3*2/3-1,S=m>2?0:-1,_=[v,S,0,v+2/3,S,0,v+2/3,S+1,0,v,S,0,v+2/3,S+1,0,v,S+1,0];f.set(_,p*d*m);for(let w=0;w<d;w++){const b=u[w*2]*2-1,E=u[w*2+1]*2-1;m===0?mn.set(1,E,b):m===1?mn.set(-b,1,-E):m===2?mn.set(-b,E,1):m===3?mn.set(-1,E,-b):m===4?mn.set(-b,-1,E):mn.set(b,E,-1),mn.toArray(x,(m*d+w)*p)}}const g=new Ut;g.setAttribute("position",new ft(f,p)),g.setAttribute("outputDirection",new ft(x,p)),t.push(new Ft(g,null)),i>$n&&i--}return{lodMeshes:t,sizeLods:e}}function Ac(r,e,t){const i=new si(r,e,t);return i.texture.mapping=qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yn(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function C0(r,e,t){return new wi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:T0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ca(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function P0(r,e,t){return new wi({name:"SphericalGaussianBlur",defines:{SAMPLES:E0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ca(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Cc(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ca(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Pc(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ca(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ca(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Dc extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new fc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Br(5,5,5),a=new wi({name:"CubemapFromEquirect",uniforms:Gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:Ai});a.uniforms.tEquirect.value=t;const o=new Ft(n,a),s=t.minFilter;return t.minFilter===Pi&&(t.minFilter=St),new Uf(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(a)}}function D0(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?o(d):a(d)}function a(d){if(d&&d.isTexture){const p=d.mapping;if(p===Ro||p===Ao)if(e.has(d)){const f=e.get(d).texture;return s(f,d.mapping)}else{const f=d.image;if(f&&f.height>0){const x=new Dc(f.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",h),s(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const p=d.mapping,f=p===Ro||p===Ao,x=p===on||p===Pn;if(f||x){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Rc(r)),g=f?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return f&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Rc(r)),g=f?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function s(d,p){return p===Ro?d.mapping=on:p===Ao&&(d.mapping=Pn),d}function l(d){let p=0;const f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function h(d){const p=d.target;p.removeEventListener("dispose",h);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function c(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:c}}function I0(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Dn("WebGLRenderer: "+i+" extension not supported."),n}}}function L0(r,e,t,i){const n={},a=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const f in d.attributes)e.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete n[d.id];const p=a.get(d);p&&(e.remove(p),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(c,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,t.memory.geometries++),d}function l(c){const d=c.attributes;for(const p in d)e.update(d[p],r.ARRAY_BUFFER)}function h(c){const d=[],p=c.index,f=c.attributes.position;let x=0;if(f===void 0)return;if(p!==null){const v=p.array;x=p.version;for(let S=0,_=v.length;S<_;S+=3){const w=v[S+0],b=v[S+1],E=v[S+2];d.push(w,b,b,E,E,w)}}else{const v=f.array;x=f.version;for(let S=0,_=v.length/3-1;S<_;S+=3){const w=S+0,b=S+1,E=S+2;d.push(w,b,b,E,E,w)}}const g=new(f.count>=65535?tc:ec)(d,1);g.version=x;const m=a.get(c);m&&e.remove(m),a.set(c,g)}function u(c){const d=a.get(c);if(d){const p=c.index;p!==null&&d.version<p.version&&h(c)}else h(c);return a.get(c)}return{get:s,update:l,getWireframeAttribute:u}}function U0(r,e,t){let i;function n(c){i=c}let a,o;function s(c){a=c.type,o=c.bytesPerElement}function l(c,d){r.drawElements(i,d,a,c*o),t.update(d,i,1)}function h(c,d,p){p!==0&&(r.drawElementsInstanced(i,d,a,c*o,p),t.update(d,i,p))}function u(c,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,c,0,p);let f=0;for(let x=0;x<p;x++)f+=d[x];t.update(f,i,1)}this.setMode=n,this.setIndex=s,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function N0(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=s*(a/3);break;case r.LINES:t.lines+=s*(a/2);break;case r.LINE_STRIP:t.lines+=s*(a-1);break;case r.LINE_LOOP:t.lines+=s*a;break;case r.POINTS:t.points+=s*a;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function O0(r,e,t){const i=new WeakMap,n=new rt;function a(o,s,l){const h=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=u!==void 0?u.length:0;let d=i.get(s);if(d===void 0||d.count!==c){let p=function(){y.dispose(),i.delete(s),s.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();const f=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],v=s.morphAttributes.normal||[],S=s.morphAttributes.color||[];let _=0;f===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let w=s.attributes.position.count*_,b=1;w>e.maxTextureSize&&(b=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const E=new Float32Array(w*b*4*c),y=new Wh(E,w,b,c);y.type=oi,y.needsUpdate=!0;const T=_*4;for(let I=0;I<c;I++){const A=m[I],D=v[I],L=S[I],C=w*b*4*I;for(let k=0;k<A.count;k++){const H=k*T;f===!0&&(n.fromBufferAttribute(A,k),E[C+H+0]=n.x,E[C+H+1]=n.y,E[C+H+2]=n.z,E[C+H+3]=0),x===!0&&(n.fromBufferAttribute(D,k),E[C+H+4]=n.x,E[C+H+5]=n.y,E[C+H+6]=n.z,E[C+H+7]=0),g===!0&&(n.fromBufferAttribute(L,k),E[C+H+8]=n.x,E[C+H+9]=n.y,E[C+H+10]=n.z,E[C+H+11]=L.itemSize===4?n.w:1)}}d={count:c,texture:y,size:new et(w,b)},i.set(s,d),s.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<h.length;x++)p+=h[x];const f=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",f),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:a}}function k0(r,e,t,i,n){let a=new WeakMap;function o(h){const u=n.render.frame,c=h.geometry,d=e.get(h,c);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==u&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),a.set(h,u))),h.isSkinnedMesh){const p=h.skeleton;a.get(p)!==u&&(p.update(),a.set(p,u))}return d}function s(){a=new WeakMap}function l(h){const u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:s}}const F0={[yh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function B0(r,e,t,i,n,a){const o=new si(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let s=null,l=null;const h=new Ut;h.setAttribute("position",new ui([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ui([0,2,0,0,2,0],2));const u=new Xn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ft(h,u),d=new Mc(-1,1,1,-1,0,1);let p=null,f=null,x=!1,g,m=null,v=[],S=!1;this.setSize=function(_,w){o.setSize(_,w),s!==null&&s.setSize(_,w),l!==null&&l.setSize(_,w);for(let b=0;b<v.length;b++){const E=v[b];E.setSize&&E.setSize(_,w)}},this.setEffects=function(_){v=_,S=v.length>0&&v[0].isRenderPass===!0;const w=o.width,b=o.height;v.length>0&&s===null&&(s=new si(w,b,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new si(w,b,{type:yi,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<v.length;E++){const y=v[E];y.setSize&&y.setSize(w,b)}},this.begin=function(_,w){if(x||_.toneMapping===vi&&v.length===0)return!1;if(m=w,w!==null){const b=w.width,E=w.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return S===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(_,w){_.toneMapping=g,x=!0;let b=o,E=s;for(let y=0;y<v.length;y++){const T=v[y];T.enabled!==!1&&(T.render(_,E,b,w),T.needsSwap!==!1&&(b=E,E=E===s?l:s))}if(p!==_.outputColorSpace||f!==_.toneMapping){p=_.outputColorSpace,f=_.toneMapping,u.defines={},Je.getTransfer(p)===ot&&(u.defines.SRGB_TRANSFER="");const y=F0[f];y&&(u.defines[y]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(m),_.render(c,d),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Ic=new Pt,js=new Tr(1,1),Lc=new Wh,Uc=new lf,Nc=new fc,Oc=[],kc=[],Fc=new Float32Array(16),Bc=new Float32Array(9),zc=new Float32Array(4);function Kn(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=Oc[n];if(a===void 0&&(a=new Float32Array(n),Oc[n]=a),e!==0){i.toArray(a,0);for(let o=1,s=0;o!==e;++o)s+=t,r[o].toArray(a,s)}return a}function wt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Mt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Pa(r,e){let t=kc[e];t===void 0&&(t=new Int32Array(e),kc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function z0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function H0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2fv(this.addr,e),Mt(t,e)}}function V0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;r.uniform3fv(this.addr,e),Mt(t,e)}}function W0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4fv(this.addr,e),Mt(t,e)}}function G0(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;zc.set(i),r.uniformMatrix2fv(this.addr,!1,zc),Mt(t,i)}}function X0(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;Bc.set(i),r.uniformMatrix3fv(this.addr,!1,Bc),Mt(t,i)}}function j0(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(wt(t,i))return;Fc.set(i),r.uniformMatrix4fv(this.addr,!1,Fc),Mt(t,i)}}function q0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function $0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2iv(this.addr,e),Mt(t,e)}}function Y0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;r.uniform3iv(this.addr,e),Mt(t,e)}}function K0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4iv(this.addr,e),Mt(t,e)}}function Z0(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Q0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;r.uniform2uiv(this.addr,e),Mt(t,e)}}function J0(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;r.uniform3uiv(this.addr,e),Mt(t,e)}}function ev(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;r.uniform4uiv(this.addr,e),Mt(t,e)}}function tv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(js.compareFunction=t.isReversedDepthBuffer()?gs:ms,a=js):a=Ic,t.setTexture2D(e||a,n)}function iv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Uc,n)}function nv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Nc,n)}function rv(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Lc,n)}function av(r){switch(r){case 5126:return z0;case 35664:return H0;case 35665:return V0;case 35666:return W0;case 35674:return G0;case 35675:return X0;case 35676:return j0;case 5124:case 35670:return q0;case 35667:case 35671:return $0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return Z0;case 36294:return Q0;case 36295:return J0;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return rv}}function ov(r,e){r.uniform1fv(this.addr,e)}function sv(r,e){const t=Kn(e,this.size,2);r.uniform2fv(this.addr,t)}function lv(r,e){const t=Kn(e,this.size,3);r.uniform3fv(this.addr,t)}function hv(r,e){const t=Kn(e,this.size,4);r.uniform4fv(this.addr,t)}function cv(r,e){const t=Kn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function uv(r,e){const t=Kn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function dv(r,e){const t=Kn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function pv(r,e){r.uniform1iv(this.addr,e)}function fv(r,e){r.uniform2iv(this.addr,e)}function mv(r,e){r.uniform3iv(this.addr,e)}function gv(r,e){r.uniform4iv(this.addr,e)}function vv(r,e){r.uniform1uiv(this.addr,e)}function xv(r,e){r.uniform2uiv(this.addr,e)}function yv(r,e){r.uniform3uiv(this.addr,e)}function _v(r,e){r.uniform4uiv(this.addr,e)}function wv(r,e,t){const i=this.cache,n=e.length,a=Pa(t,n);wt(i,a)||(r.uniform1iv(this.addr,a),Mt(i,a));let o;this.type===r.SAMPLER_2D_SHADOW?o=js:o=Ic;for(let s=0;s!==n;++s)t.setTexture2D(e[s]||o,a[s])}function Mv(r,e,t){const i=this.cache,n=e.length,a=Pa(t,n);wt(i,a)||(r.uniform1iv(this.addr,a),Mt(i,a));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||Uc,a[o])}function bv(r,e,t){const i=this.cache,n=e.length,a=Pa(t,n);wt(i,a)||(r.uniform1iv(this.addr,a),Mt(i,a));for(let o=0;o!==n;++o)t.setTextureCube(e[o]||Nc,a[o])}function Sv(r,e,t){const i=this.cache,n=e.length,a=Pa(t,n);wt(i,a)||(r.uniform1iv(this.addr,a),Mt(i,a));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Lc,a[o])}function Ev(r){switch(r){case 5126:return ov;case 35664:return sv;case 35665:return lv;case 35666:return hv;case 35674:return cv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return fv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return vv;case 36294:return xv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Sv}}class Tv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=av(t.type)}}class Rv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ev(t.type)}}class Av{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,o=n.length;a!==o;++a){const s=n[a];s.setValue(e,t[s.id],i)}}}const qs=/(\w+)(\])?(\[|\.)?/g;function Hc(r,e){r.seq.push(e),r.map[e.id]=e}function Cv(r,e,t){const i=r.name,n=i.length;for(qs.lastIndex=0;;){const a=qs.exec(i),o=qs.lastIndex;let s=a[1];const l=a[2]==="]",h=a[3];if(l&&(s=s|0),h===void 0||h==="["&&o+2===n){Hc(t,h===void 0?new Tv(s,r,e):new Rv(s,r,e));break}else{let u=t.map[s];u===void 0&&(u=new Av(s),Hc(t,u)),t=u}}}class Da{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=e.getActiveUniform(t,o),l=e.getUniformLocation(t,s.name);Cv(s,l,this)}const n=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):a.push(o);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,o=t.length;a!==o;++a){const s=t[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const o=e[n];o.id in t&&i.push(o)}return i}}function Vc(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const Pv=37297;let Dv=0;function Iv(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=n;o<a;o++){const s=o+1;i.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const Wc=new $e;function Lv(r){Je._getMatrix(Wc,Je.workingColorSpace,r);const e=`mat3( ${Wc.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(r)){case ta:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Gc(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Iv(r.getShaderSource(e),o)}else return n}function Uv(r,e){const t=Lv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Nv={[yh]:"Linear",[_h]:"Reinhard",[wh]:"Cineon",[Mh]:"ACESFilmic",[Sh]:"AgX",[Eh]:"Neutral",[bh]:"Custom"};function Ov(r,e){const t=Nv[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ia=new te;function kv(){Je.getLuminanceCoefficients(Ia);const r=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Bv(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zv(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),o=a.name;let s=1;a.type===r.FLOAT_MAT2&&(s=2),a.type===r.FLOAT_MAT3&&(s=3),a.type===r.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:r.getAttribLocation(e,o),locationSize:s}}return t}function Ar(r){return r!==""}function Xc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $s(r){return r.replace(Hv,Wv)}const Vv=new Map;function Wv(r,e){let t=Ke[e];if(t===void 0){const i=Vv.get(e);if(i!==void 0)t=Ke[i],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return $s(t)}const Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(r){return r.replace(Gv,Xv)}function Xv(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function $c(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const jv={[jr]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function qv(r){return jv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $v={[on]:"ENVMAP_TYPE_CUBE",[Pn]:"ENVMAP_TYPE_CUBE",[qr]:"ENVMAP_TYPE_CUBE_UV"};function Yv(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":$v[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const Kv={[Pn]:"ENVMAP_MODE_REFRACTION"};function Zv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Kv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qv={[xh]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function Jv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Qv[r.combine]||"ENVMAP_BLENDING_NONE"}function ex(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function tx(r,e,t,i){const n=r.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const l=qv(t),h=Yv(t),u=Zv(t),c=Jv(t),d=ex(t),p=Fv(t),f=Bv(a),x=n.createProgram();let g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ar).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ar).join(`
`),m.length>0&&(m+=`
`)):(g=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),m=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==vi?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Uv("linearToOutputTexel",t.outputColorSpace),kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ar).join(`
`)),o=$s(o),o=Xc(o,t),o=jc(o,t),s=$s(s),s=Xc(s,t),s=jc(s,t),o=qc(o),s=qc(s),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===hn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=v+g+o,_=v+m+s,w=Vc(n,n.VERTEX_SHADER,S),b=Vc(n,n.FRAGMENT_SHADER,_);n.attachShader(x,w),n.attachShader(x,b),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function E(A){if(r.debug.checkShaderErrors){const D=n.getProgramInfoLog(x)||"",L=n.getShaderInfoLog(w)||"",C=n.getShaderInfoLog(b)||"",k=D.trim(),H=L.trim(),B=C.trim();let J=!0,q=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(J=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,w,b);else{const ee=Gc(n,w,"vertex"),ae=Gc(n,b,"fragment");nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+ee+`
`+ae)}else k!==""?Ge("WebGLProgram: Program Info Log:",k):(H===""||B==="")&&(q=!1);q&&(A.diagnostics={runnable:J,programLog:k,vertexShader:{log:H,prefix:g},fragmentShader:{log:B,prefix:m}})}n.deleteShader(w),n.deleteShader(b),y=new Da(n,x),T=zv(n,x)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(x,Pv)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}let ix=0;class nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new rx(e),t.set(e,i)),i}}class rx{constructor(e){this.id=ix++,this.code=e,this.usedTimes=0}}function ax(r){return r===ln||r===Jr||r===ea}function ox(r,e,t,i,n,a){const o=new jh,s=new nx,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,T,I,A,D,L){const C=A.fog,k=D.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,J=e.get(y.envMap||H,B),q=J&&J.mapping===qr?J.image.height:null,ee=p[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&Ge("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ae=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ae=ae!==void 0?ae.length:0;let Se=0;k.morphAttributes.position!==void 0&&(Se=1),k.morphAttributes.normal!==void 0&&(Se=2),k.morphAttributes.color!==void 0&&(Se=3);let Ve,ze,Xe,re;if(ee){const _t=bi[ee];Ve=_t.vertexShader,ze=_t.fragmentShader}else{Ve=y.vertexShader,ze=y.fragmentShader;const _t=s.getVertexShaderStage(y),at=s.getFragmentShaderStage(y);s.update(y,_t,at),Xe=_t.id,re=at.id}const se=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),P=D.isInstancedMesh===!0,F=D.isBatchedMesh===!0,V=!!y.map,$=!!y.matcap,oe=!!J,K=!!y.aoMap,Y=!!y.lightMap,ne=!!y.bumpMap&&y.wireframe===!1,ce=!!y.normalMap,ve=!!y.displacementMap,de=!!y.emissiveMap,ue=!!y.metalnessMap,xe=!!y.roughnessMap,N=y.anisotropy>0,ke=y.clearcoat>0,Oe=y.dispersion>0,U=y.retroreflectivity>0,M=y.iridescence>0,G=y.sheen>0,O=y.transmission>0,z=N&&!!y.anisotropyMap,he=ke&&!!y.clearcoatMap,fe=ke&&!!y.clearcoatNormalMap,W=ke&&!!y.clearcoatRoughnessMap,_e=M&&!!y.iridescenceMap,Me=M&&!!y.iridescenceThicknessMap,Le=G&&!!y.sheenColorMap,me=G&&!!y.sheenRoughnessMap,je=!!y.specularMap,Be=!!y.specularColorMap,qe=!!y.specularIntensityMap,Ye=O&&!!y.transmissionMap,j=O&&!!y.thicknessMap,le=!!y.gradientMap,ge=!!y.alphaMap,Re=y.alphaTest>0,De=!!y.alphaHash,pe=!!y.extensions;let He=vi;y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(He=r.toneMapping);const Ce={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:Ve,fragmentShader:ze,defines:y.defines,customVertexShaderID:Xe,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:F,batchingColor:F&&D._colorsTexture!==null,instancing:P,instancingColor:P&&D.instanceColor!==null,instancingMorph:P&&D.morphTexture!==null,outputColorSpace:se===null?r.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:V,matcap:$,envMap:oe,envMapMode:oe&&J.mapping,envMapCubeUVHeight:q,aoMap:K,lightMap:Y,bumpMap:ne,normalMap:ce,displacementMap:ve,emissiveMap:de,normalMapObjectSpace:ce&&y.normalMapType===Vp,normalMapTangentSpace:ce&&y.normalMapType===Uh,packedNormalMap:ce&&y.normalMapType===Uh&&ax(y.normalMap.format),metalnessMap:ue,roughnessMap:xe,anisotropy:N,anisotropyMap:z,clearcoat:ke,clearcoatMap:he,clearcoatNormalMap:fe,clearcoatRoughnessMap:W,dispersion:Oe,retroreflection:U,iridescence:M,iridescenceMap:_e,iridescenceThicknessMap:Me,sheen:G,sheenColorMap:Le,sheenRoughnessMap:me,specularMap:je,specularColorMap:Be,specularIntensityMap:qe,transmission:O,transmissionMap:Ye,thicknessMap:j,gradientMap:le,opaque:y.transparent===!1&&y.blending===ur&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:Re,alphaHash:De,combine:y.combine,mapUv:V&&f(y.map.channel),aoMapUv:K&&f(y.aoMap.channel),lightMapUv:Y&&f(y.lightMap.channel),bumpMapUv:ne&&f(y.bumpMap.channel),normalMapUv:ce&&f(y.normalMap.channel),displacementMapUv:ve&&f(y.displacementMap.channel),emissiveMapUv:de&&f(y.emissiveMap.channel),metalnessMapUv:ue&&f(y.metalnessMap.channel),roughnessMapUv:xe&&f(y.roughnessMap.channel),anisotropyMapUv:z&&f(y.anisotropyMap.channel),clearcoatMapUv:he&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:fe&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(y.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:me&&f(y.sheenRoughnessMap.channel),specularMapUv:je&&f(y.specularMap.channel),specularColorMapUv:Be&&f(y.specularColorMap.channel),specularIntensityMapUv:qe&&f(y.specularIntensityMap.channel),transmissionMapUv:Ye&&f(y.transmissionMap.channel),thicknessMapUv:j&&f(y.thicknessMap.channel),alphaMapUv:ge&&f(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ce||N),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(V||ge),fog:!!C,useFog:y.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:we,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:He,decodeVideoTexture:V&&y.map.isVideoTexture===!0&&Je.getTransfer(y.map.colorSpace)===ot,decodeVideoTextureEmissive:de&&y.emissiveMap.isVideoTexture===!0&&Je.getTransfer(y.emissiveMap.colorSpace)===ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ot,flipSided:y.side===Nt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:pe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&y.extensions.multiDraw===!0||F)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function g(y){const T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)T.push(I),T.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(T,y),v(T,y),T.push(r.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function v(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){const T=p[y.type];let I;if(T){const A=bi[T];I=Cf.clone(A.uniforms)}else I=y.uniforms;return I}function _(y,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new tx(r,T,y,n),h.push(I),u.set(T,I)),I}function w(y){if(--y.usedTimes===0){const T=h.indexOf(y);h[T]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function b(y){s.remove(y)}function E(){s.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:S,acquireProgram:_,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:E}}function sx(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let s=r.get(o);return s===void 0&&(s={},r.set(o,s)),s}function i(o){r.delete(o)}function n(o,s,l){r.get(o)[s]=l}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function lx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Yc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Kc(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function s(d,p,f,x,g,m){let v=r[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},r[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,p,f,x,g,m,v){v.reversedDepth===!0&&(g=-g);const S=s(d,p,f,x,g,m);f.transmission>0?i.push(S):f.transparent===!0?n.push(S):t.push(S)}function h(d,p,f,x,g,m){const v=s(d,p,f,x,g,m);f.transmission>0?i.unshift(v):f.transparent===!0?n.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||lx),i.length>1&&i.sort(p||Yc),n.length>1&&n.sort(p||Yc)}function c(){for(let d=e,p=r.length;d<p;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:l,unshift:h,finish:c,sort:u}}function hx(){let r=new WeakMap;function e(i,n){const a=r.get(i);let o;return a===void 0?(o=new Kc,r.set(i,[o])):n>=a.length?(o=new Kc,a.push(o)):o=a[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function cx(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new te,color:new it};break;case"SpotLight":t={position:new te,direction:new te,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new te,halfWidth:new te,halfHeight:new te};break}return r[e.id]=t,t}}}function ux(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let dx=0;function px(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function fx(r){const e=new cx,t=ux(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new te);const n=new te,a=new gt,o=new gt;function s(h){let u=0,c=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,f=0,x=0,g=0,m=0,v=0,S=0,_=0,w=0,b=0,E=0,y=0,T=0,I=0;h.sort(px);for(let D=0,L=h.length;D<L;D++){const C=h[D],k=C.color,H=C.intensity,B=C.distance;let J=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ln?J=C.shadow.map.texture:J=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=k.r*H,c+=k.g*H,d+=k.b*H;else if(C.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(C.sh.coefficients[q],H);I++}else if(C.isSunLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const ee=C.shadow,ae=t.get(C);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[f]=ae,i.sunShadowMap[f]=J;const Ae=ee.getViewportCount();for(let Se=0;Se<Ae;Se++)i.sunShadowMatrix[x+Se]=ee.getMatrix(Se),i.sunShadowCascade[x+Se]=ee._cascadeData[Se];x+=Ae,f++}i.sun[p]=q,p++}else if(C.isDirectionalLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const ee=C.shadow,ae=t.get(C);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,i.directionalShadow[g]=ae,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=C.shadow.matrix,w++}i.directional[g]=q,g++}else if(C.isSpotLight){const q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(k).multiplyScalar(H),q.distance=B,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,i.spot[v]=q;const ee=C.shadow;if(C.map&&(i.spotLightMap[y]=C.map,y++,ee.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[v]=ee.matrix,C.castShadow){const ae=t.get(C);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,i.spotShadow[v]=ae,i.spotShadowMap[v]=J,E++}v++}else if(C.isRectAreaLight){const q=e.get(C);q.color.copy(k).multiplyScalar(H),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),i.rectArea[S]=q,S++}else if(C.isPointLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){const ee=C.shadow,ae=t.get(C);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,ae.shadowCameraNear=ee.camera.near,ae.shadowCameraFar=ee.camera.far,i.pointShadow[m]=ae,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=C.shadow.matrix,b++}i.point[m]=q,m++}else if(C.isHemisphereLight){const q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(H),q.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[_]=q,_++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;const A=i.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==_||A.numSunShadows!==f||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==E||A.numSpotMaps!==y||A.numLightProbes!==I)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=E,i.spotShadowMap.length=E,i.spotLightMatrix.length=E+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,A.sunLength=p,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=_,A.numSunShadows=f,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=E,A.numSpotMaps=y,A.numLightProbes=I,i.version=dx++)}function l(h,u){let c=0,d=0,p=0,f=0,x=0,g=0;const m=u.matrixWorldInverse;for(let v=0,S=h.length;v<S;v++){const _=h[v];if(_.isSunLight){const w=i.sun[c];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),c++}else if(_.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),d++}else if(_.isSpotLight){const w=i.spot[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),o.identity(),a.copy(_.matrixWorld),a.premultiply(m),o.extractRotation(a),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:s,setupView:l,state:i}}function Zc(r){const e=new fx(r),t=[],i=[],n=[];function a(d){c.camera=d,t.length=0,i.length=0,n.length=0}function o(d){t.push(d)}function s(d){i.push(d)}function l(d){n.push(d)}function h(){e.setup(t)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:l}}function mx(r){let e=new WeakMap;function t(n,a=0){const o=e.get(n);let s;return o===void 0?(s=new Zc(r),e.set(n,[s])):a>=o.length?(s=new Zc(r),o.push(s)):s=o[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}const gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,xx=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],yx=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],Qc=new gt,Cr=new te,Ys=new te;function _x(r,e,t){let i=new lc;const n=new et,a=new et,o=new rt,s=new If,l=new Lf,h={},u=t.maxTextureSize,c={[an]:Nt,[Nt]:an,[Ot]:Ot},d=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:gx,fragmentShader:vx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const f=new Ut;f.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ft(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let m=this.type;this.render=function(b,E,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===wp&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);const T=r.getRenderTarget(),I=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=m!==this.type;L&&E.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=b.length;C<k;C++){const H=b[C],B=H.shadow;if(B===void 0){Ge("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const J=B.getFrameExtents();n.multiply(J),a.copy(B.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/J.x),n.x=a.x*J.x,B.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/J.y),n.y=a.y*J.y,B.mapSize.y=a.y));const q=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===cr){if(H.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new si(n.x,n.y,{format:ln,type:yi,minFilter:St,magFilter:St,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Tr(n.x,n.y,oi),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Di,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt}else H.isPointLight?(B.map=new Dc(n.x),B.map.depthTexture=new Rf(n.x,xi)):(B.map=new si(n.x,n.y),B.map.depthTexture=new Tr(n.x,n.y,xi)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Di,this.type===jr?(B.map.depthTexture.compareFunction=q?gs:ms,B.map.depthTexture.minFilter=St,B.map.depthTexture.magFilter=St):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,y);for(let ae=0;ae<ee;ae++){const Ae=B.getCamera(ae);if(H.isPointLight){const Se=B.camera,Ve=B.matrix,ze=H.distance||Se.far;ze!==Se.far&&(Se.far=ze,Se.updateProjectionMatrix()),Cr.setFromMatrixPosition(H.matrixWorld),Se.position.copy(Cr),Ys.copy(Se.position),Ys.add(xx[ae]),Se.up.copy(yx[ae]),Se.lookAt(Ys),Se.updateMatrixWorld(),Ve.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Qc.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Qc,Se.coordinateSystem,Se.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,ae),r.clear();else{ae===0&&(r.setRenderTarget(B.map),r.clear());const Se=B.getViewport(ae);o.set(a.x*Se.x,a.y*Se.y,a.x*Se.z,a.y*Se.w),D.viewport(o)}i=B.getFrustum(ae),_(E,y,Ae,H,this.type)}B.isPointLightShadow!==!0&&this.type===cr&&v(B,y),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(T,I,A)};function v(b,E){const y=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new si(n.x,n.y,{format:ln,type:yi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,y,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,y,p,x,null)}function S(b,E,y,T){let I=null;const A=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)I=A;else if(I=y.isPointLight===!0?l:s,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const D=I.uuid,L=E.uuid;let C=h[D];C===void 0&&(C={},h[D]=C);let k=C[L];k===void 0&&(k=I.clone(),C[L]=k,E.addEventListener("dispose",w)),I=k}if(I.visible=E.visible,I.wireframe=E.wireframe,T===cr?I.side=E.shadowSide!==null?E.shadowSide:E.side:I.side=E.shadowSide!==null?E.shadowSide:c[E.side],I.alphaMap=E.alphaMap,I.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,I.map=E.map,I.clipShadows=E.clipShadows,I.clippingPlanes=E.clippingPlanes,I.clipIntersection=E.clipIntersection,I.displacementMap=E.displacementMap,I.displacementScale=E.displacementScale,I.displacementBias=E.displacementBias,I.wireframeLinewidth=E.wireframeLinewidth,I.linewidth=E.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const D=r.properties.get(I);D.light=y}return I}function _(b,E,y,T,I){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===cr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);const D=e.update(b),L=b.material;if(Array.isArray(L)){const C=D.groups;for(let k=0,H=C.length;k<H;k++){const B=C[k],J=L[B.materialIndex];if(J&&J.visible){const q=S(b,J,T,I);b.onBeforeShadow(r,b,E,y,D,q,B),r.renderBufferDirect(y,null,D,q,b,B),b.onAfterShadow(r,b,E,y,D,q,B)}}}else if(L.visible){const C=S(b,L,T,I);b.onBeforeShadow(r,b,E,y,D,C,null),r.renderBufferDirect(y,null,D,C,b,null),b.onAfterShadow(r,b,E,y,D,C,null)}}const A=b.children;for(let D=0,L=A.length;D<L;D++)_(A[D],E,y,T,I)}function w(b){b.target.removeEventListener("dispose",w);for(const E in h){const y=h[E],T=b.target.uuid;T in y&&(y[T].dispose(),delete y[T])}}}function wx(r,e){function t(){let j=!1;const le=new rt;let ge=null;const Re=new rt(0,0,0,0);return{setMask:function(De){ge!==De&&!j&&(r.colorMask(De,De,De,De),ge=De)},setLocked:function(De){j=De},setClear:function(De,pe,He,Ce,_t){_t===!0&&(De*=Ce,pe*=Ce,He*=Ce),le.set(De,pe,He,Ce),Re.equals(le)===!1&&(r.clearColor(De,pe,He,Ce),Re.copy(le))},reset:function(){j=!1,ge=null,Re.set(-1,0,0,0)}}}function i(){let j=!1,le=!1,ge=null,Re=null,De=null;return{setReversed:function(pe){if(le!==pe){const He=e.get("EXT_clip_control");pe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),le=pe;const Ce=De;De=null,this.setClear(Ce)}},getReversed:function(){return le},setTest:function(pe){pe?se(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(pe){ge!==pe&&!j&&(r.depthMask(pe),ge=pe)},setFunc:function(pe){if(le&&(pe=ef[pe]),Re!==pe){switch(pe){case _o:r.depthFunc(r.NEVER);break;case wo:r.depthFunc(r.ALWAYS);break;case Mo:r.depthFunc(r.LESS);break;case dr:r.depthFunc(r.LEQUAL);break;case bo:r.depthFunc(r.EQUAL);break;case So:r.depthFunc(r.GEQUAL);break;case Eo:r.depthFunc(r.GREATER);break;case To:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=pe}},setLocked:function(pe){j=pe},setClear:function(pe){De!==pe&&(De=pe,le&&(pe=1-pe),r.clearDepth(pe))},reset:function(){j=!1,ge=null,Re=null,De=null,le=!1}}}function n(){let j=!1,le=null,ge=null,Re=null,De=null,pe=null,He=null,Ce=null,_t=null;return{setTest:function(at){j||(at?se(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(at){le!==at&&!j&&(r.stencilMask(at),le=at)},setFunc:function(at,ni,mi){(ge!==at||Re!==ni||De!==mi)&&(r.stencilFunc(at,ni,mi),ge=at,Re=ni,De=mi)},setOp:function(at,ni,mi){(pe!==at||He!==ni||Ce!==mi)&&(r.stencilOp(at,ni,mi),pe=at,He=ni,Ce=mi)},setLocked:function(at){j=at},setClear:function(at){_t!==at&&(r.clearStencil(at),_t=at)},reset:function(){j=!1,le=null,ge=null,Re=null,De=null,pe=null,He=null,Ce=null,_t=null}}}const a=new t,o=new i,s=new n,l=new WeakMap,h=new WeakMap;let u={},c={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,v=null,S=null,_=null,w=null,b=null,E=null,y=new it(0,0,0),T=0,I=!1,A=null,D=null,L=null,C=null,k=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,J=0;const q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=J>=2);let ee=null,ae={};const Ae=r.getParameter(r.SCISSOR_BOX),Se=r.getParameter(r.VIEWPORT),Ve=new rt().fromArray(Ae),ze=new rt().fromArray(Se);function Xe(j,le,ge,Re){const De=new Uint8Array(4),pe=r.createTexture();r.bindTexture(j,pe),r.texParameteri(j,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(j,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<ge;He++)j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,Re,0,r.RGBA,r.UNSIGNED_BYTE,De):r.texImage2D(le+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,De);return pe}const re={};re[r.TEXTURE_2D]=Xe(r.TEXTURE_2D,r.TEXTURE_2D,1),re[r.TEXTURE_CUBE_MAP]=Xe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[r.TEXTURE_2D_ARRAY]=Xe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),re[r.TEXTURE_3D]=Xe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(r.DEPTH_TEST),o.setFunc(dr),ne(!1),ce(ph),se(r.CULL_FACE),K(Ai);function se(j){u[j]!==!0&&(r.enable(j),u[j]=!0)}function we(j){u[j]!==!1&&(r.disable(j),u[j]=!1)}function P(j,le){return d[j]!==le?(r.bindFramebuffer(j,le),d[j]=le,j===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=le),j===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=le),!0):!1}function F(j,le){let ge=f,Re=!1;if(j){ge=p.get(le),ge===void 0&&(ge=[],p.set(le,ge));const De=j.textures;if(ge.length!==De.length||ge[0]!==r.COLOR_ATTACHMENT0){for(let pe=0,He=De.length;pe<He;pe++)ge[pe]=r.COLOR_ATTACHMENT0+pe;ge.length=De.length,Re=!0}}else ge[0]!==r.BACK&&(ge[0]=r.BACK,Re=!0);Re&&r.drawBuffers(ge)}function V(j){return x!==j?(r.useProgram(j),x=j,!0):!1}const $={[ri]:r.FUNC_ADD,[Mp]:r.FUNC_SUBTRACT,[bp]:r.FUNC_REVERSE_SUBTRACT};$[Sp]=r.MIN,$[Ep]=r.MAX;const oe={[Tp]:r.ZERO,[ai]:r.ONE,[Rp]:r.SRC_COLOR,[vh]:r.SRC_ALPHA,[Lp]:r.SRC_ALPHA_SATURATE,[Dp]:r.DST_COLOR,[Cp]:r.DST_ALPHA,[Ap]:r.ONE_MINUS_SRC_COLOR,[$t]:r.ONE_MINUS_SRC_ALPHA,[Ip]:r.ONE_MINUS_DST_COLOR,[Pp]:r.ONE_MINUS_DST_ALPHA,[Up]:r.CONSTANT_COLOR,[Np]:r.ONE_MINUS_CONSTANT_COLOR,[Op]:r.CONSTANT_ALPHA,[kp]:r.ONE_MINUS_CONSTANT_ALPHA};function K(j,le,ge,Re,De,pe,He,Ce,_t,at){if(j===Ai){g===!0&&(we(r.BLEND),g=!1);return}if(g===!1&&(se(r.BLEND),g=!0),j!==Cn){if(j!==m||at!==I){if((v!==ri||w!==ri)&&(r.blendEquation(r.FUNC_ADD),v=ri,w=ri),at)switch(j){case ur:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fh:r.blendFunc(r.ONE,r.ONE);break;case mh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:nt("WebGLState: Invalid blending: ",j);break}else switch(j){case ur:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case mh:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",j);break}S=null,_=null,b=null,E=null,y.set(0,0,0),T=0,m=j,I=at}return}De=De||le,pe=pe||ge,He=He||Re,(le!==v||De!==w)&&(r.blendEquationSeparate($[le],$[De]),v=le,w=De),(ge!==S||Re!==_||pe!==b||He!==E)&&(r.blendFuncSeparate(oe[ge],oe[Re],oe[pe],oe[He]),S=ge,_=Re,b=pe,E=He),(Ce.equals(y)===!1||_t!==T)&&(r.blendColor(Ce.r,Ce.g,Ce.b,_t),y.copy(Ce),T=_t),m=j,I=!1}function Y(j,le){j.side===Ot?we(r.CULL_FACE):se(r.CULL_FACE);let ge=j.side===Nt;le&&(ge=!ge),ne(ge),j.blending===ur&&j.transparent===!1?K(Ai):K(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),a.setMask(j.colorWrite);const Re=j.stencilWrite;s.setTest(Re),Re&&(s.setMask(j.stencilWriteMask),s.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),s.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),de(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?se(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function ne(j){A!==j&&(j?r.frontFace(r.CW):r.frontFace(r.CCW),A=j)}function ce(j){j!==yp?(se(r.CULL_FACE),j!==D&&(j===ph?r.cullFace(r.BACK):j===_p?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),D=j}function ve(j){j!==L&&(B&&r.lineWidth(j),L=j)}function de(j,le,ge){j?(se(r.POLYGON_OFFSET_FILL),(C!==le||k!==ge)&&(C=le,k=ge,o.getReversed()&&(le=-le),r.polygonOffset(le,ge))):we(r.POLYGON_OFFSET_FILL)}function ue(j){j?se(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function xe(j){j===void 0&&(j=r.TEXTURE0+H-1),ee!==j&&(r.activeTexture(j),ee=j)}function N(j,le,ge){ge===void 0&&(ee===null?ge=r.TEXTURE0+H-1:ge=ee);let Re=ae[ge];Re===void 0&&(Re={type:void 0,texture:void 0},ae[ge]=Re),(Re.type!==j||Re.texture!==le)&&(ee!==ge&&(r.activeTexture(ge),ee=ge),r.bindTexture(j,le||re[j]),Re.type=j,Re.texture=le)}function ke(){const j=ae[ee];j!==void 0&&j.type!==void 0&&(r.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Oe(){try{r.compressedTexImage2D(...arguments)}catch(j){nt("WebGLState:",j)}}function U(){try{r.compressedTexImage3D(...arguments)}catch(j){nt("WebGLState:",j)}}function M(){try{r.texSubImage2D(...arguments)}catch(j){nt("WebGLState:",j)}}function G(){try{r.texSubImage3D(...arguments)}catch(j){nt("WebGLState:",j)}}function O(){try{r.compressedTexSubImage2D(...arguments)}catch(j){nt("WebGLState:",j)}}function z(){try{r.compressedTexSubImage3D(...arguments)}catch(j){nt("WebGLState:",j)}}function he(){try{r.texStorage2D(...arguments)}catch(j){nt("WebGLState:",j)}}function fe(){try{r.texStorage3D(...arguments)}catch(j){nt("WebGLState:",j)}}function W(){try{r.texImage2D(...arguments)}catch(j){nt("WebGLState:",j)}}function _e(){try{r.texImage3D(...arguments)}catch(j){nt("WebGLState:",j)}}function Me(j){return c[j]!==void 0?c[j]:r.getParameter(j)}function Le(j,le){c[j]!==le&&(r.pixelStorei(j,le),c[j]=le)}function me(j){Ve.equals(j)===!1&&(r.scissor(j.x,j.y,j.z,j.w),Ve.copy(j))}function je(j){ze.equals(j)===!1&&(r.viewport(j.x,j.y,j.z,j.w),ze.copy(j))}function Be(j,le){let ge=h.get(le);ge===void 0&&(ge=new WeakMap,h.set(le,ge));let Re=ge.get(j);Re===void 0&&(Re=r.getUniformBlockIndex(le,j.name),ge.set(j,Re))}function qe(j,le){const ge=h.get(le).get(j);l.get(le)!==ge&&(r.uniformBlockBinding(le,ge,j.__bindingPointIndex),l.set(le,ge))}function Ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},c={},ee=null,ae={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,v=null,S=null,_=null,w=null,b=null,E=null,y=new it(0,0,0),T=0,I=!1,A=null,D=null,L=null,C=null,k=null,Ve.set(0,0,r.canvas.width,r.canvas.height),ze.set(0,0,r.canvas.width,r.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:we,bindFramebuffer:P,drawBuffers:F,useProgram:V,setBlending:K,setMaterial:Y,setFlipSided:ne,setCullFace:ce,setLineWidth:ve,setPolygonOffset:de,setScissorTest:ue,activeTexture:xe,bindTexture:N,unbindTexture:ke,compressedTexImage2D:Oe,compressedTexImage3D:U,texImage2D:W,texImage3D:_e,pixelStorei:Le,getParameter:Me,updateUBOMapping:Be,uniformBlockBinding:qe,texStorage2D:he,texStorage3D:fe,texSubImage2D:M,texSubImage3D:G,compressedTexSubImage2D:O,compressedTexSubImage3D:z,scissor:me,viewport:je,reset:Ye}}function Mx(r,e,t,i,n,a,o){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,u=new WeakMap,c=new Set;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,M){return f?new OffscreenCanvas(U,M):na("canvas")}function g(U,M,G){let O=1;const z=Oe(U);if((z.width>G||z.height>G)&&(O=G/Math.max(z.width,z.height)),O<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const he=Math.floor(O*z.width),fe=Math.floor(O*z.height);d===void 0&&(d=x(he,fe));const W=M?x(he,fe):d;return W.width=he,W.height=fe,W.getContext("2d").drawImage(U,0,0,he,fe),Ge("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+he+"x"+fe+")."),W}else return"data"in U&&Ge("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),U;return U}function m(U){return U.generateMipmaps}function v(U){r.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(U,M,G,O,z,he=!1){if(U!==null){if(r[U]!==void 0)return r[U];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let fe;O&&(fe=e.get("EXT_texture_norm16"),fe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=M;if(M===r.RED&&(G===r.FLOAT&&(W=r.R32F),G===r.HALF_FLOAT&&(W=r.R16F),G===r.UNSIGNED_BYTE&&(W=r.R8),G===r.UNSIGNED_SHORT&&fe&&(W=fe.R16_EXT),G===r.SHORT&&fe&&(W=fe.R16_SNORM_EXT)),M===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.R8UI),G===r.UNSIGNED_SHORT&&(W=r.R16UI),G===r.UNSIGNED_INT&&(W=r.R32UI),G===r.BYTE&&(W=r.R8I),G===r.SHORT&&(W=r.R16I),G===r.INT&&(W=r.R32I)),M===r.RG&&(G===r.FLOAT&&(W=r.RG32F),G===r.HALF_FLOAT&&(W=r.RG16F),G===r.UNSIGNED_BYTE&&(W=r.RG8),G===r.UNSIGNED_SHORT&&fe&&(W=fe.RG16_EXT),G===r.SHORT&&fe&&(W=fe.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RG8UI),G===r.UNSIGNED_SHORT&&(W=r.RG16UI),G===r.UNSIGNED_INT&&(W=r.RG32UI),G===r.BYTE&&(W=r.RG8I),G===r.SHORT&&(W=r.RG16I),G===r.INT&&(W=r.RG32I)),M===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGB8UI),G===r.UNSIGNED_SHORT&&(W=r.RGB16UI),G===r.UNSIGNED_INT&&(W=r.RGB32UI),G===r.BYTE&&(W=r.RGB8I),G===r.SHORT&&(W=r.RGB16I),G===r.INT&&(W=r.RGB32I)),M===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(W=r.RGBA16UI),G===r.UNSIGNED_INT&&(W=r.RGBA32UI),G===r.BYTE&&(W=r.RGBA8I),G===r.SHORT&&(W=r.RGBA16I),G===r.INT&&(W=r.RGBA32I)),M===r.RGB&&(G===r.UNSIGNED_SHORT&&fe&&(W=fe.RGB16_EXT),G===r.SHORT&&fe&&(W=fe.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(W=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(W=r.R11F_G11F_B10F)),M===r.RGBA){const _e=he?ta:Je.getTransfer(z);G===r.FLOAT&&(W=r.RGBA32F),G===r.HALF_FLOAT&&(W=r.RGBA16F),G===r.UNSIGNED_BYTE&&(W=_e===ot?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&fe&&(W=fe.RGBA16_EXT),G===r.SHORT&&fe&&(W=fe.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return(W===r.R16F||W===r.R32F||W===r.RG16F||W===r.RG32F||W===r.RGBA16F||W===r.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function w(U,M){let G;return U?M===null||M===xi||M===fr?G=r.DEPTH24_STENCIL8:M===oi?G=r.DEPTH32F_STENCIL8:M===pr&&(G=r.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xi||M===fr?G=r.DEPTH_COMPONENT24:M===oi?G=r.DEPTH_COMPONENT32F:M===pr&&(G=r.DEPTH_COMPONENT16),G}function b(U,M){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==bt&&U.minFilter!==St?Math.log2(Math.max(M.width,M.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?M.mipmaps.length:1}function E(U){const M=U.target;M.removeEventListener("dispose",E),T(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&c.delete(M)}function y(U){const M=U.target;M.removeEventListener("dispose",y),A(M)}function T(U){const M=i.get(U);if(M.__webglInit===void 0)return;const G=U.source,O=p.get(G);if(O){const z=O[M.__cacheKey];z.usedTimes--,z.usedTimes===0&&I(U),Object.keys(O).length===0&&p.delete(G)}i.remove(U)}function I(U){const M=i.get(U);r.deleteTexture(M.__webglTexture);const G=U.source,O=p.get(G);delete O[M.__cacheKey],o.memory.textures--}function A(U){const M=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(M.__webglFramebuffer[O]))for(let z=0;z<M.__webglFramebuffer[O].length;z++)r.deleteFramebuffer(M.__webglFramebuffer[O][z]);else r.deleteFramebuffer(M.__webglFramebuffer[O]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[O])}else{if(Array.isArray(M.__webglFramebuffer))for(let O=0;O<M.__webglFramebuffer.length;O++)r.deleteFramebuffer(M.__webglFramebuffer[O]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let O=0;O<M.__webglColorRenderbuffer.length;O++)M.__webglColorRenderbuffer[O]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[O]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=U.textures;for(let O=0,z=G.length;O<z;O++){const he=i.get(G[O]);he.__webglTexture&&(r.deleteTexture(he.__webglTexture),o.memory.textures--),i.remove(G[O])}i.remove(U)}let D=0;function L(){D=0}function C(){return D}function k(U){D=U}function H(){const U=D;return U>=n.maxTextures&&Ge("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+n.maxTextures),D+=1,U}function B(U){const M=[];return M.push(U.wrapS),M.push(U.wrapT),M.push(U.wrapR||0),M.push(U.magFilter),M.push(U.minFilter),M.push(U.anisotropy),M.push(U.internalFormat),M.push(U.format),M.push(U.type),M.push(U.generateMipmaps),M.push(U.premultiplyAlpha),M.push(U.flipY),M.push(U.unpackAlignment),M.push(U.colorSpace),M.join()}function J(U,M){const G=i.get(U);if(U.isVideoTexture&&N(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){const O=U.image;if(O===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{we(G,U,M);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+M)}function q(U,M){const G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){we(G,U,M);return}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+M)}function ee(U,M){const G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){we(G,U,M);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+M)}function ae(U,M){const G=i.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&G.__version!==U.version){P(G,U,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+M)}const Ae={[Co]:r.REPEAT,[Ci]:r.CLAMP_TO_EDGE,[Po]:r.MIRRORED_REPEAT},Se={[bt]:r.NEAREST,[zp]:r.NEAREST_MIPMAP_NEAREST,[$r]:r.NEAREST_MIPMAP_LINEAR,[St]:r.LINEAR,[Do]:r.LINEAR_MIPMAP_NEAREST,[Pi]:r.LINEAR_MIPMAP_LINEAR},Ve={[Gp]:r.NEVER,[Yp]:r.ALWAYS,[Xp]:r.LESS,[ms]:r.LEQUAL,[jp]:r.EQUAL,[gs]:r.GEQUAL,[qp]:r.GREATER,[$p]:r.NOTEQUAL};function ze(U,M){if(M.type===oi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===St||M.magFilter===Do||M.magFilter===$r||M.magFilter===Pi||M.minFilter===St||M.minFilter===Do||M.minFilter===$r||M.minFilter===Pi)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,Ae[M.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,Ae[M.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,Ae[M.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,Se[M.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,Se[M.minFilter]),M.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,Ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bt||M.minFilter!==$r&&M.minFilter!==Pi||M.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(U,M){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,M.addEventListener("dispose",E));const O=M.source;let z=p.get(O);z===void 0&&(z={},p.set(O,z));const he=B(M);if(he!==U.__cacheKey){z[he]===void 0&&(z[he]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),z[he].usedTimes++;const fe=z[U.__cacheKey];fe!==void 0&&(z[U.__cacheKey].usedTimes--,fe.usedTimes===0&&I(M)),U.__cacheKey=he,U.__webglTexture=z[he].texture}return G}function re(U,M,G){return Math.floor(Math.floor(U/G)/M)}function se(U,M,G,O){const z=U.updateRanges;if(z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,G,O,M.data);else{z.sort((Me,Le)=>Me.start-Le.start);let he=0;for(let Me=1;Me<z.length;Me++){const Le=z[he],me=z[Me],je=Le.start+Le.count,Be=re(me.start,M.width,4),qe=re(Le.start,M.width,4);me.start<=je+1&&Be===qe&&re(me.start+me.count-1,M.width,4)===Be?Le.count=Math.max(Le.count,me.start+me.count-Le.start):(++he,z[he]=me)}z.length=he+1;const fe=t.getParameter(r.UNPACK_ROW_LENGTH),W=t.getParameter(r.UNPACK_SKIP_PIXELS),_e=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let Me=0,Le=z.length;Me<Le;Me++){const me=z[Me],je=Math.floor(me.start/4),Be=Math.ceil(me.count/4),qe=je%M.width,Ye=Math.floor(je/M.width),j=Be;t.pixelStorei(r.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(r.TEXTURE_2D,0,qe,Ye,j,1,G,O,M.data)}U.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,fe),t.pixelStorei(r.UNPACK_SKIP_PIXELS,W),t.pixelStorei(r.UNPACK_SKIP_ROWS,_e)}}function we(U,M,G){let O=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(O=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(O=r.TEXTURE_3D);const z=Xe(U,M),he=M.source;t.bindTexture(O,U.__webglTexture,r.TEXTURE0+G);const fe=i.get(he);if(he.version!==fe.__version||z===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){const le=Je.getPrimaries(Je.workingColorSpace),ge=M.colorSpace===Xi?null:Je.getPrimaries(M.colorSpace),Re=M.colorSpace===Xi||le===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let W=g(M.image,!1,n.maxTextureSize);W=ke(M,W);const _e=a.convert(M.format,M.colorSpace),Me=a.convert(M.type);let Le=_(M.internalFormat,_e,Me,M.normalized,M.colorSpace,M.isVideoTexture);ze(O,M);let me;const je=M.mipmaps,Be=M.isVideoTexture!==!0,qe=fe.__version===void 0||z===!0,Ye=he.dataReady,j=b(M,W);if(M.isDepthTexture)Le=w(M.format===sn,M.type),qe&&(Be?t.texStorage2D(r.TEXTURE_2D,1,Le,W.width,W.height):t.texImage2D(r.TEXTURE_2D,0,Le,W.width,W.height,0,_e,Me,null));else if(M.isDataTexture)if(je.length>0){Be&&qe&&t.texStorage2D(r.TEXTURE_2D,j,Le,je[0].width,je[0].height);for(let le=0,ge=je.length;le<ge;le++)me=je[le],Be?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,me.width,me.height,_e,Me,me.data):t.texImage2D(r.TEXTURE_2D,le,Le,me.width,me.height,0,_e,Me,me.data);M.generateMipmaps=!1}else Be?(qe&&t.texStorage2D(r.TEXTURE_2D,j,Le,W.width,W.height),Ye&&se(M,W,_e,Me)):t.texImage2D(r.TEXTURE_2D,0,Le,W.width,W.height,0,_e,Me,W.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Be&&qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,j,Le,je[0].width,je[0].height,W.depth);for(let le=0,ge=je.length;le<ge;le++)if(me=je[le],M.format!==Kt)if(_e!==null)if(Be){if(Ye)if(M.layerUpdates.size>0){const Re=bc(me.width,me.height,M.format,M.type);for(const De of M.layerUpdates){const pe=me.data.subarray(De*Re/me.data.BYTES_PER_ELEMENT,(De+1)*Re/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,De,me.width,me.height,1,_e,pe)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,me.width,me.height,W.depth,_e,me.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,le,Le,me.width,me.height,W.depth,0,me.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?Ye&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,me.width,me.height,W.depth,_e,Me,me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,le,Le,me.width,me.height,W.depth,0,_e,Me,me.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Be&&qe&&t.texStorage2D(r.TEXTURE_2D,j,Le,je[0].width,je[0].height);for(let le=0,ge=je.length;le<ge;le++)me=je[le],M.format!==Kt?_e!==null?Be?Ye&&t.compressedTexSubImage2D(r.TEXTURE_2D,le,0,0,me.width,me.height,_e,me.data):t.compressedTexImage2D(r.TEXTURE_2D,le,Le,me.width,me.height,0,me.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,me.width,me.height,_e,Me,me.data):t.texImage2D(r.TEXTURE_2D,le,Le,me.width,me.height,0,_e,Me,me.data)}else if(M.isDataArrayTexture)if(Be){if(qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,j,Le,W.width,W.height,W.depth),Ye)if(M.layerUpdates.size>0){const le=bc(W.width,W.height,M.format,M.type);for(const ge of M.layerUpdates){const Re=W.data.subarray(ge*le/W.data.BYTES_PER_ELEMENT,(ge+1)*le/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ge,W.width,W.height,1,_e,Me,Re)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,_e,Me,W.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Le,W.width,W.height,W.depth,0,_e,Me,W.data);else if(M.isData3DTexture)Be?(qe&&t.texStorage3D(r.TEXTURE_3D,j,Le,W.width,W.height,W.depth),Ye&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,_e,Me,W.data)):t.texImage3D(r.TEXTURE_3D,0,Le,W.width,W.height,W.depth,0,_e,Me,W.data);else if(M.isFramebufferTexture){if(qe)if(Be)t.texStorage2D(r.TEXTURE_2D,j,Le,W.width,W.height);else{let le=W.width,ge=W.height;for(let Re=0;Re<j;Re++)t.texImage2D(r.TEXTURE_2D,Re,Le,le,ge,0,_e,Me,null),le>>=1,ge>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in r){const le=r.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),W.parentNode!==le){le.appendChild(W),c.add(M),le.onpaint=ge=>{const Re=ge.changedElements;for(const De of c)Re.includes(De.image)&&(De.needsUpdate=!0)},le.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,W);else{const ge=r.RGBA,Re=r.RGBA,De=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ge,Re,De,W)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(je.length>0){if(Be&&qe){const le=Oe(je[0]);t.texStorage2D(r.TEXTURE_2D,j,Le,le.width,le.height)}for(let le=0,ge=je.length;le<ge;le++)me=je[le],Be?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,_e,Me,me):t.texImage2D(r.TEXTURE_2D,le,Le,_e,Me,me);M.generateMipmaps=!1}else if(Be){if(qe){const le=Oe(W);t.texStorage2D(r.TEXTURE_2D,j,Le,le.width,le.height)}Ye&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,Me,W)}else t.texImage2D(r.TEXTURE_2D,0,Le,_e,Me,W);m(M)&&v(O),fe.__version=he.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function P(U,M,G){if(M.image.length!==6)return;const O=Xe(U,M),z=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+G);const he=i.get(z);if(z.version!==he.__version||O===!0){t.activeTexture(r.TEXTURE0+G);const fe=Je.getPrimaries(Je.workingColorSpace),W=M.colorSpace===Xi?null:Je.getPrimaries(M.colorSpace),_e=M.colorSpace===Xi||fe===W?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Me=M.isCompressedTexture||M.image[0].isCompressedTexture,Le=M.image[0]&&M.image[0].isDataTexture,me=[];for(let pe=0;pe<6;pe++)!Me&&!Le?me[pe]=g(M.image[pe],!0,n.maxCubemapSize):me[pe]=Le?M.image[pe].image:M.image[pe],me[pe]=ke(M,me[pe]);const je=me[0],Be=a.convert(M.format,M.colorSpace),qe=a.convert(M.type),Ye=_(M.internalFormat,Be,qe,M.normalized,M.colorSpace),j=M.isVideoTexture!==!0,le=he.__version===void 0||O===!0,ge=z.dataReady;let Re=b(M,je);ze(r.TEXTURE_CUBE_MAP,M);let De;if(Me){j&&le&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,Ye,je.width,je.height);for(let pe=0;pe<6;pe++){De=me[pe].mipmaps;for(let He=0;He<De.length;He++){const Ce=De[He];M.format!==Kt?Be!==null?j?ge&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,Ce.width,Ce.height,Be,Ce.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,Ye,Ce.width,Ce.height,0,Ce.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,Ce.width,Ce.height,Be,qe,Ce.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,Ye,Ce.width,Ce.height,0,Be,qe,Ce.data)}}}else{if(De=M.mipmaps,j&&le){De.length>0&&Re++;const pe=Oe(me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,Ye,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Le){j?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,me[pe].width,me[pe].height,Be,qe,me[pe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ye,me[pe].width,me[pe].height,0,Be,qe,me[pe].data);for(let He=0;He<De.length;He++){const Ce=De[He].image[pe].image;j?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,Ce.width,Ce.height,Be,qe,Ce.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,Ye,Ce.width,Ce.height,0,Be,qe,Ce.data)}}else{j?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be,qe,me[pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ye,Be,qe,me[pe]);for(let He=0;He<De.length;He++){const Ce=De[He];j?ge&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,Be,qe,Ce.image[pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,Ye,Be,qe,Ce.image[pe])}}}m(M)&&v(r.TEXTURE_CUBE_MAP),he.__version=z.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function F(U,M,G,O,z,he){const fe=a.convert(G.format,G.colorSpace),W=a.convert(G.type),_e=_(G.internalFormat,fe,W,G.normalized,G.colorSpace),Me=i.get(M),Le=i.get(G);if(Le.__renderTarget=M,!Me.__hasExternalTextures){const me=Math.max(1,M.width>>he),je=Math.max(1,M.height>>he);z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?t.texImage3D(z,he,_e,me,je,M.depth,0,fe,W,null):t.texImage2D(z,he,_e,me,je,0,fe,W,null)}t.bindFramebuffer(r.FRAMEBUFFER,U),xe(M)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,O,z,Le.__webglTexture,0,ue(M)):(z===r.TEXTURE_2D||z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,O,z,Le.__webglTexture,he),t.bindFramebuffer(r.FRAMEBUFFER,null)}function V(U,M,G){if(r.bindRenderbuffer(r.RENDERBUFFER,U),M.depthBuffer){const O=M.depthTexture,z=O&&O.isDepthTexture?O.type:null,he=w(M.stencilBuffer,z),fe=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xe(M)?s.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue(M),he,M.width,M.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue(M),he,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,he,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,U)}else{const O=M.textures;for(let z=0;z<O.length;z++){const he=O[z],fe=a.convert(he.format,he.colorSpace),W=a.convert(he.type),_e=_(he.internalFormat,fe,W,he.normalized,he.colorSpace);xe(M)?s.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue(M),_e,M.width,M.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue(M),_e,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,_e,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function $(U,M,G){const O=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,U),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(M.depthTexture);if(z.__renderTarget=M,(!z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O){if(z.__webglInit===void 0&&(z.__webglInit=!0,M.depthTexture.addEventListener("dispose",E)),z.__webglTexture===void 0){z.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture),ze(r.TEXTURE_CUBE_MAP,M.depthTexture);const Me=a.convert(M.depthTexture.format),Le=a.convert(M.depthTexture.type);let me;M.depthTexture.format===Di?me=r.DEPTH_COMPONENT24:M.depthTexture.format===sn&&(me=r.DEPTH24_STENCIL8);for(let je=0;je<6;je++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,me,M.width,M.height,0,Me,Le,null)}}else J(M.depthTexture,0);const he=z.__webglTexture,fe=ue(M),W=O?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,_e=M.depthTexture.format===sn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===Di)xe(M)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,W,he,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,_e,W,he,0);else if(M.depthTexture.format===sn)xe(M)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,W,he,0,fe):r.framebufferTexture2D(r.FRAMEBUFFER,_e,W,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(U){const M=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==U.depthTexture){const O=U.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),O){const z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,O.removeEventListener("dispose",z)};O.addEventListener("dispose",z),M.__depthDisposeCallback=z}M.__boundDepthTexture=O}if(U.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let O=0;O<6;O++)$(M.__webglFramebuffer[O],U,O);else{const O=U.texture.mipmaps;O&&O.length>0?$(M.__webglFramebuffer[0],U,0):$(M.__webglFramebuffer,U,0)}else if(G){M.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[O]),M.__webglDepthbuffer[O]===void 0)M.__webglDepthbuffer[O]=r.createRenderbuffer(),V(M.__webglDepthbuffer[O],U,!1);else{const z=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[O];r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,z,r.RENDERBUFFER,he)}}else{const O=U.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),V(M.__webglDepthbuffer,U,!1);else{const z=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,he),r.framebufferRenderbuffer(r.FRAMEBUFFER,z,r.RENDERBUFFER,he)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(U,M,G){const O=i.get(U);M!==void 0&&F(O.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&oe(U)}function Y(U){const M=U.texture,G=i.get(U),O=i.get(M);U.addEventListener("dispose",y);const z=U.textures,he=U.isWebGLCubeRenderTarget===!0,fe=z.length>1;if(fe||(O.__webglTexture===void 0&&(O.__webglTexture=r.createTexture()),O.__version=M.version,o.memory.textures++),he){G.__webglFramebuffer=[];for(let W=0;W<6;W++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[W]=[];for(let _e=0;_e<M.mipmaps.length;_e++)G.__webglFramebuffer[W][_e]=r.createFramebuffer()}else G.__webglFramebuffer[W]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let W=0;W<M.mipmaps.length;W++)G.__webglFramebuffer[W]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(fe)for(let W=0,_e=z.length;W<_e;W++){const Me=i.get(z[W]);Me.__webglTexture===void 0&&(Me.__webglTexture=r.createTexture(),o.memory.textures++)}if(U.samples>0&&xe(U)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let W=0;W<z.length;W++){const _e=z[W];G.__webglColorRenderbuffer[W]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[W]);const Me=a.convert(_e.format,_e.colorSpace),Le=a.convert(_e.type),me=_(_e.internalFormat,Me,Le,_e.normalized,_e.colorSpace,U.isXRRenderTarget===!0),je=ue(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,je,me,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,G.__webglColorRenderbuffer[W])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),V(G.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(he){t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture),ze(r.TEXTURE_CUBE_MAP,M);for(let W=0;W<6;W++)if(M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)F(G.__webglFramebuffer[W][_e],U,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,_e);else F(G.__webglFramebuffer[W],U,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);m(M)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let W=0,_e=z.length;W<_e;W++){const Me=z[W],Le=i.get(Me);let me=r.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(me=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(me,Le.__webglTexture),ze(me,Me),F(G.__webglFramebuffer,U,Me,r.COLOR_ATTACHMENT0+W,me,0),m(Me)&&v(me)}t.unbindTexture()}else{let W=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(W=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(W,O.__webglTexture),ze(W,M),M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)F(G.__webglFramebuffer[_e],U,M,r.COLOR_ATTACHMENT0,W,_e);else F(G.__webglFramebuffer,U,M,r.COLOR_ATTACHMENT0,W,0);m(M)&&v(W),t.unbindTexture()}U.depthBuffer&&oe(U)}function ne(U){const M=U.textures;for(let G=0,O=M.length;G<O;G++){const z=M[G];if(m(z)){const he=S(U),fe=i.get(z).__webglTexture;t.bindTexture(he,fe),v(he),t.unbindTexture()}}}const ce=[],ve=[];function de(U){if(U.samples>0){if(xe(U)===!1){const M=U.textures,G=U.width,O=U.height;let z=r.COLOR_BUFFER_BIT;const he=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=i.get(U),W=M.length>1;if(W)for(let Me=0;Me<M.length;Me++)t.bindFramebuffer(r.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,fe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);const _e=U.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(z|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(z|=r.STENCIL_BUFFER_BIT)),W){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,fe.__webglColorRenderbuffer[Me]);const Le=i.get(M[Me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Le,0)}r.blitFramebuffer(0,0,G,O,0,0,G,O,z,r.NEAREST),l===!0&&(ce.length=0,ve.length=0,ce.push(r.COLOR_ATTACHMENT0+Me),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&(ce.push(he),ve.push(he),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ve)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),W)for(let Me=0;Me<M.length;Me++){t.bindFramebuffer(r.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,fe.__webglColorRenderbuffer[Me]);const Le=i.get(M[Me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,fe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,Le,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const M=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function ue(U){return Math.min(n.maxSamples,U.samples)}function xe(U){const M=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function N(U){const M=o.render.frame;u.get(U)!==M&&(u.set(U,M),U.update())}function ke(U,M){const G=U.colorSpace,O=U.format,z=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==mr&&G!==Xi&&(Je.getTransfer(G)===ot?(O!==Kt||z!==Yt)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),M}function Oe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=L,this.getTextureUnits=C,this.setTextureUnits=k,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=ae,this.rebindTextures=K,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=F,this.useMultisampledRTT=xe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function bx(r,e){function t(i,n=Xi){let a;const o=Je.getTransfer(n);if(i===Yt)return r.UNSIGNED_BYTE;if(i===Lo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Uo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rh)return r.BYTE;if(i===Ah)return r.SHORT;if(i===pr)return r.UNSIGNED_SHORT;if(i===Io)return r.INT;if(i===xi)return r.UNSIGNED_INT;if(i===oi)return r.FLOAT;if(i===yi)return r.HALF_FLOAT;if(i===Dh)return r.ALPHA;if(i===Ih)return r.RGB;if(i===Kt)return r.RGBA;if(i===Di)return r.DEPTH_COMPONENT;if(i===sn)return r.DEPTH_STENCIL;if(i===Lh)return r.RED;if(i===No)return r.RED_INTEGER;if(i===ln)return r.RG;if(i===Oo)return r.RG_INTEGER;if(i===ko)return r.RGBA_INTEGER;if(i===Yr||i===Kr||i===Zr||i===Qr)if(o===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Yr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Yr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===Bo||i===zo||i===Ho)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ho)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vo||i===Wo||i===Go||i===Xo||i===jo||i===Jr||i===qo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Vo||i===Wo)return o===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Go)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xo)return a.COMPRESSED_R11_EAC;if(i===jo)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return a.COMPRESSED_RG11_EAC;if(i===qo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$o||i===Yo||i===Ko||i===Zo||i===Qo||i===Jo||i===es||i===ts||i===is||i===ns||i===rs||i===as||i===os||i===ss)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===$o)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ko)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zo)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qo)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jo)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===es)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ts)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===is)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ns)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rs)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===as)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===os)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ss)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ls||i===hs||i===cs)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ls)return o===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hs)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cs)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===us||i===ds||i===ea||i===ps)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===us)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ds)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ps)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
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

}`;class Tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wi({vertexShader:Sx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new uo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rx extends cn{constructor(e,t){super();const i=this;let n=null,a=1,o=null,s="local-floor",l=1,h=null,u=null,c=null,d=null,p=null,f=null;const x=typeof XRWebGLBinding<"u",g=new Tx,m={},v=t.getContextAttributes();let S=null,_=null;const w=[],b=[],E=new et;let y=null,T=null;const I=new Jt;I.viewport=new rt;const A=new Jt;A.viewport=new rt;const D=[I,A],L=new Nf;let C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let se=w[re];return se===void 0&&(se=new Ts,w[re]=se),se.getTargetRaySpace()},this.getControllerGrip=function(re){let se=w[re];return se===void 0&&(se=new Ts,w[re]=se),se.getGripSpace()},this.getHand=function(re){let se=w[re];return se===void 0&&(se=new Ts,w[re]=se),se.getHandSpace()};function H(re){const se=b.indexOf(re.inputSource);if(se===-1)return;const we=w[se];we!==void 0&&(we.update(re.inputSource,re.frame,h||o),we.dispatchEvent({type:re.type,data:re.inputSource}))}function B(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",J);for(let re=0;re<w.length;re++){const se=b[re];se!==null&&(b[re]=null,w[re].disconnect(se))}C=null,k=null,g.reset();for(const re in m)delete m[re];if(e.setRenderTarget(S),p=null,d=null,c=null,n=null,_=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),T!==null){const re=T.camera;re.fov=T.fov,re.zoom=T.zoom,re.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){a=re,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){s=re,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(n,t)),c},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(re){if(n=re,n!==null){if(S=e.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",B),n.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,we=null,P=null;v.depth&&(P=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?sn:Di,we=v.stencil?fr:xi);const F={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(F),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new si(d.textureWidth,d.textureHeight,{format:Kt,type:Yt,depthTexture:new Tr(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new si(p.framebufferWidth,p.framebufferHeight,{format:Kt,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await n.requestReferenceSpace(s),Xe.setContext(n),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(re){for(let se=0;se<re.removed.length;se++){const we=re.removed[se],P=b.indexOf(we);P>=0&&(b[P]=null,w[P].disconnect(we))}for(let se=0;se<re.added.length;se++){const we=re.added[se];let P=b.indexOf(we);if(P===-1){for(let V=0;V<w.length;V++)if(V>=b.length){b.push(we),P=V;break}else if(b[V]===null){b[V]=we,P=V;break}if(P===-1)break}const F=w[P];F&&F.connect(we)}}const q=new te,ee=new te;function ae(re,se,we){q.setFromMatrixPosition(se.matrixWorld),ee.setFromMatrixPosition(we.matrixWorld);const P=q.distanceTo(ee),F=se.projectionMatrix.elements,V=we.projectionMatrix.elements,$=F[14]/(F[10]-1),oe=F[14]/(F[10]+1),K=(F[9]+1)/F[5],Y=(F[9]-1)/F[5],ne=(F[8]-1)/F[0],ce=(V[8]+1)/V[0],ve=$*ne,de=$*ce,ue=P/(-ne+ce),xe=ue*-ne;if(se.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(xe),re.translateZ(ue),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),F[10]===-1)re.projectionMatrix.copy(se.projectionMatrix),re.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const N=$+ue,ke=oe+ue,Oe=ve-xe,U=de+(P-xe),M=K*oe/ke*N,G=Y*oe/ke*N;re.projectionMatrix.makePerspective(Oe,U,M,G,N,ke),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function Ae(re,se){se===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(se.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(n===null)return;let se=re.near,we=re.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(we=g.depthFar)),L.near=A.near=I.near=se,L.far=A.far=I.far=we,(C!==L.near||k!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,k=L.far),L.layers.mask=re.layers.mask|6,I.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;const P=re.parent,F=L.cameras;Ae(L,P);for(let V=0;V<F.length;V++)Ae(F[V],P);F.length===2?ae(L,I,A):L.projectionMatrix.copy(I.projectionMatrix),T===null&&re.isPerspectiveCamera&&(T={camera:re,fov:re.fov,zoom:re.zoom}),Se(re,L,P)};function Se(re,se,we){we===null?re.matrix.copy(se.matrixWorld):(re.matrix.copy(we.matrixWorld),re.matrix.invert(),re.matrix.multiply(se.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(se.projectionMatrix),re.projectionMatrixInverse.copy(se.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=xs*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(re){return m[re]};let Ve=null;function ze(re,se){if(u=se.getViewerPose(h||o),f=se,u!==null){const we=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let P=!1;we.length!==L.cameras.length&&(L.cameras.length=0,P=!0);for(let V=0;V<we.length;V++){const $=we[V];let oe=null;if(p!==null)oe=p.getViewport($);else{const Y=c.getViewSubImage(d,$);oe=Y.viewport,V===0&&(e.setRenderTargetTextures(_,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(_))}let K=D[V];K===void 0&&(K=new Jt,K.layers.enable(V),K.viewport=new rt,D[V]=K),K.matrix.fromArray($.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray($.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(oe.x,oe.y,oe.width,oe.height),V===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),P===!0&&L.cameras.push(K)}const F=n.enabledFeatures;if(F&&F.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){c=i.getBinding();const V=c.getDepthInformation(we[0]);V&&V.isValid&&V.texture&&g.init(V,n.renderState)}if(F&&F.includes("camera-access")&&x){e.state.unbindTexture(),c=i.getBinding();for(let V=0;V<we.length;V++){const $=we[V].camera;if($){let oe=m[$];oe||(oe=new gc,m[$]=oe);const K=c.getCameraImage($);oe.sourceTexture=K}}}}for(let we=0;we<w.length;we++){const P=b[we],F=w[we];P!==null&&F!==void 0&&F.update(P,se,h||o)}Ve&&Ve(re,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),f=null}const Xe=new Sc;Xe.setAnimationLoop(ze),this.setAnimationLoop=function(re){Ve=re},this.dispose=function(){}}}const Ax=new gt,Jc=new $e;Jc.set(-1,0,0,0,1,0,0,0,1);function Cx(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,xc(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),c(g,m)):m.isMeshPhongMaterial?(a(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(a(g,m),f(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),x(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?l(g,m,v,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=e.get(m),S=v.envMap,_=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jc),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function c(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Px(r,e,t,i){let n={},a={},o=[];const s=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){const b=w.program;i.uniformBlockBinding(_,b)}function h(_,w){let b=n[_.id];b===void 0&&(g(_),b=u(_),n[_.id]=b,_.addEventListener("dispose",v));const E=w.program;i.updateUBOMapping(_,E);const y=e.render.frame;a[_.id]!==y&&(d(_),a[_.id]=y)}function u(_){const w=c();_.__bindingPointIndex=w;const b=r.createBuffer(),E=_.__size,y=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,E,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,b),b}function c(){for(let _=0;_<s;_++)if(o.indexOf(_)===-1)return o.push(_),_;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const w=n[_.id],b=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let y=0,T=b.length;y<T;y++){const I=b[y];if(Array.isArray(I))for(let A=0,D=I.length;A<D;A++)p(I[A],y,A,E);else p(I,y,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(_,w,b,E){if(x(_,w,b,E)===!0){const y=_.__offset,T=_.value;if(Array.isArray(T)){let I=0;for(let A=0;A<T.length;A++){const D=T[A],L=m(D);f(D,_.__data,I),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(I+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(T,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,y,_.__data)}}function f(_,w,b){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,b)}function x(_,w,b,E){const y=_.value,T=w+"_"+b;if(E[T]===void 0)return typeof y=="number"||typeof y=="boolean"?E[T]=y:ArrayBuffer.isView(y)?E[T]=y.slice():E[T]=y.clone(),!0;{const I=E[T];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return E[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function g(_){const w=_.uniforms;let b=0;const E=16;for(let T=0,I=w.length;T<I;T++){const A=Array.isArray(w[T])?w[T]:[w[T]];for(let D=0,L=A.length;D<L;D++){const C=A[D],k=Array.isArray(C.value)?C.value:[C.value];for(let H=0,B=k.length;H<B;H++){const J=k[H],q=m(J),ee=b%E,ae=ee%q.boundary,Ae=ee+ae;b+=ae,Ae!==0&&E-Ae<q.storage&&(b+=E-Ae),C.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=b,b+=q.storage}}}const y=b%E;return y>0&&(b+=E-y),_.__size=b,_.__cache={},this}function m(_){const w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),w}function v(_){const w=_.target;w.removeEventListener("dispose",v);const b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),r.deleteBuffer(n[w.id]),delete n[w.id],delete a[w.id]}function S(){for(const _ in n)r.deleteBuffer(n[_]);o=[],n={},a={}}return{bind:l,update:h,dispose:S}}const Dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function Ix(){return Si===null&&(Si=new sc(Dx,16,16,ln,yi),Si.name="DFG_LUT",Si.minFilter=St,Si.magFilter=St,Si.wrapS=Ci,Si.wrapT=Ci,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class Lx{constructor(e={}){const{canvas:t=Qp(),context:i=null,depth:n=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Yt}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const x=p,g=new Set([ko,Oo,No]),m=new Set([Yt,xi,pr,fr,Lo,Uo]),v=new Uint32Array(4),S=new Int32Array(4),_=new te;let w=null,b=null;const E=[],y=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let A=!1,D=null,L=null,C=null,k=null;this._outputColorSpace=Zt;let H=0,B=0,J=null,q=-1,ee=null;const ae=new rt,Ae=new rt;let Se=null;const Ve=new it(0);let ze=0,Xe=t.width,re=t.height,se=1,we=null,P=null;const F=new rt(0,0,Xe,re),V=new rt(0,0,Xe,re);let $=!1;const oe=new lc;let K=!1,Y=!1;const ne=new gt,ce=new te,ve=new rt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function xe(){return J===null?se:1}let N=i;function ke(R,X){return t.getContext(R,X)}let Oe,U,M,G,O,z,he,fe,W,_e,Me,Le,me,je,Be,qe,Ye,j,le,ge,Re,De,pe;try{const R={alpha:!0,depth:n,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yo}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",ni,!1),N===null){const X="webgl2";if(N=ke(X,R),N===null)throw ke(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(R){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ni,!1),nt("WebGLRenderer: "+R.message),R}function He(){Oe=new I0(N),Oe.init(),Re=new bx(N,Oe),U=new M0(N,Oe,e,Re),M=new wx(N,Oe),U.reversedDepthBuffer&&d&&M.buffers.depth.setReversed(!0),L=N.createFramebuffer(),C=N.createFramebuffer(),k=N.createFramebuffer(),G=new N0(N),O=new sx,z=new Mx(N,Oe,M,O,U,Re,G),he=new D0(I),fe=new kf(N),De=new _0(N,fe),W=new L0(N,fe,G,De),_e=new k0(N,W,fe,De,G),j=new O0(N,U,z),Be=new b0(O),Me=new ox(I,he,Oe,U,De,Be),Le=new Cx(I,O),me=new hx,je=new mx(Oe),Ye=new y0(I,he,M,_e,f,l),qe=new _x(I,_e,U),pe=new Px(N,G,U,M),le=new w0(N,Oe,G),ge=new U0(N,Oe,G),G.programs=Me.programs,I.capabilities=U,I.extensions=Oe,I.properties=O,I.renderLists=me,I.shadowMap=qe,I.state=M,I.info=G}x!==Yt&&(T=new B0(x,t.width,t.height,s,n,a));const Ce=new Rx(I,N);this.xr=Ce,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=Oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R!==void 0&&(se=R,this.setSize(Xe,re,!1))},this.getSize=function(R){return R.set(Xe,re)},this.setSize=function(R,X,ie=!0){if(Ce.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=R,re=X,t.width=Math.floor(R*se),t.height=Math.floor(X*se),ie===!0&&(t.style.width=R+"px",t.style.height=X+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(Xe*se,re*se).floor()},this.setDrawingBufferSize=function(R,X,ie){Xe=R,re=X,se=ie,t.width=Math.floor(R*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(x===Yt){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ae)},this.getViewport=function(R){return R.copy(F)},this.setViewport=function(R,X,ie,Q){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,X,ie,Q),M.viewport(ae.copy(F).multiplyScalar(se).round())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,X,ie,Q){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,X,ie,Q),M.scissor(Ae.copy(V).multiplyScalar(se).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(R){M.setScissorTest($=R)},this.setOpaqueSort=function(R){we=R},this.setTransparentSort=function(R){P=R},this.getClearColor=function(R){return R.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,ie=!0){let Q=0;if(R){let Z=!1;if(J!==null){const ye=J.texture.format;Z=g.has(ye)}if(Z){const ye=J.texture.type,Te=m.has(ye),Pe=Ye.getClearColor(),Ie=Ye.getClearAlpha(),We=Pe.r,Ze=Pe.g,tt=Pe.b;Te?(v[0]=We,v[1]=Ze,v[2]=tt,v[3]=Ie,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=We,S[1]=Ze,S[2]=tt,S[3]=Ie,N.clearBufferiv(N.COLOR,0,S))}else Q|=N.COLOR_BUFFER_BIT}X&&(Q|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ni,!1),Ye.dispose(),me.dispose(),je.dispose(),O.dispose(),he.dispose(),_e.dispose(),De.dispose(),pe.dispose(),Me.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",$l),Ce.removeEventListener("sessionend",Yl),tn.stop()};function _t(R){R.preventDefault(),Fh("WebGLRenderer: Context Lost."),A=!0}function at(){Fh("WebGLRenderer: Context Restored."),A=!1;const R=G.autoReset,X=qe.enabled,ie=qe.autoUpdate,Q=qe.needsUpdate,Z=qe.type;He(),G.autoReset=R,qe.enabled=X,qe.autoUpdate=ie,qe.needsUpdate=Q,qe.type=Z}function ni(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function mi(R){const X=R.target;X.removeEventListener("dispose",mi),Hd(X)}function Hd(R){Vd(R),O.remove(R)}function Vd(R){const X=O.get(R).programs;X!==void 0&&(X.forEach(function(ie){Me.releaseProgram(ie)}),R.isShaderMaterial&&Me.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ie,Q,Z,ye){X===null&&(X=de);const Te=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Pe=Xd(R,X,ie,Q,Z);M.setMaterial(Q,Te);let Ie=ie.index,We=1;if(Q.wireframe===!0){if(Ie=W.getWireframeAttribute(ie),Ie===void 0)return;We=2}const Ze=ie.drawRange,tt=ie.attributes.position;let Fe=Ze.start*We,st=(Ze.start+Ze.count)*We;ye!==null&&(Fe=Math.max(Fe,ye.start*We),st=Math.min(st,(ye.start+ye.count)*We)),Ie!==null?(Fe=Math.max(Fe,0),st=Math.min(st,Ie.count)):tt!=null&&(Fe=Math.max(Fe,0),st=Math.min(st,tt.count));const xt=st-Fe;if(xt<0||xt===1/0)return;De.setup(Z,Q,Pe,ie,Ie);let dt,pt=le;if(Ie!==null&&(dt=fe.get(Ie),pt=ge,pt.setIndex(dt)),Z.isMesh)Q.wireframe===!0?(M.setLineWidth(Q.wireframeLinewidth*xe()),pt.setMode(N.LINES)):pt.setMode(N.TRIANGLES);else if(Z.isLine){let mt=Q.linewidth;mt===void 0&&(mt=1),M.setLineWidth(mt*xe()),Z.isLineSegments?pt.setMode(N.LINES):Z.isLineLoop?pt.setMode(N.LINE_LOOP):pt.setMode(N.LINE_STRIP)}else Z.isPoints?pt.setMode(N.POINTS):Z.isSprite&&pt.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const mt=Z._multiDrawStarts,Ue=Z._multiDrawCounts,Dt=Z._multiDrawCount,nn=Ie?fe.get(Ie).bytesPerElement:1,qt=O.get(Q).currentProgram.getUniforms();for(let gi=0;gi<Dt;gi++)qt.setValue(N,"_gl_DrawID",gi),pt.render(mt[gi]/nn,Ue[gi])}else if(Z.isInstancedMesh)pt.renderInstances(Fe,xt,Z.count);else if(ie.isInstancedBufferGeometry){const mt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ue=Math.min(ie.instanceCount,mt);pt.renderInstances(Fe,xt,Ue)}else pt.render(Fe,xt)};function ql(R,X,ie,Q){D!==null&&R.isNodeMaterial&&D.setObject(Q,R),K===!0&&Be.setState(R,ie,!1),R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=Nt,R.needsUpdate=!0,Hr(R,X,Q),R.side=an,R.needsUpdate=!0,Hr(R,X,Q),R.side=Ot):Hr(R,X,Q)}this.compile=function(R,X,ie=null){ie===null&&(ie=R),D!==null&&D.renderStart(R,X,ie),b=je.get(ie),b.init(X),y.push(b),ie.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),R!==ie&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Y=this.localClippingEnabled,K=Be.init(this.clippingPlanes,Y),K===!0&&Be.setGlobalState(this.clippingPlanes,X),D!==null&&qe.render(b.state.shadowsArray,ie,X);const Q=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const ye=Z.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){const Pe=ye[Te];ql(Pe,ie,X,Z),Q.add(Pe)}else ql(ye,ie,X,Z),Q.add(ye)}),b=y.pop(),D!==null&&D.renderEnd(),Q},this.compileAsync=function(R,X,ie=null){const Q=this.compile(R,X,ie);return new Promise(Z=>{function ye(){if(Q.forEach(function(Te){const Pe=O.get(Te).currentProgram;(Pe===void 0||Pe.isReady())&&Q.delete(Te)}),Q.size===0){Z(R);return}setTimeout(ye,10)}Oe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let po=null;function Wd(R){po&&po(R)}function $l(){tn.stop()}function Yl(){tn.start()}const tn=new Sc;tn.setAnimationLoop(Wd),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(R){po=R,Ce.setAnimationLoop(R),R===null?tn.stop():tn.start()},Ce.addEventListener("sessionstart",$l),Ce.addEventListener("sessionend",Yl),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(R,X);const ie=Ce.enabled===!0&&Ce.isPresenting===!0,Q=T!==null&&(J===null||ie)&&T.begin(I,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(X),X=Ce.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,X,J),b=je.get(R,y.length),b.init(X),b.state.textureUnits=z.getTextureUnits(),y.push(b),ne.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),oe.setFromProjectionMatrix(ne,_i,X.reversedDepth),Y=this.localClippingEnabled,K=Be.init(this.clippingPlanes,Y),w=me.get(R,E.length),w.init(),E.push(w),Ce.enabled===!0&&Ce.isPresenting===!0){const ye=I.xr.getDepthSensingMesh();ye!==null&&fo(ye,X,-1/0,I.sortObjects)}fo(R,X,0,I.sortObjects),w.finish(),D!==null&&D.updateLights(b.state.lightsArray),I.sortObjects===!0&&w.sort(we,P),ue=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,ue&&Ye.addToRenderList(w,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),K===!0&&Be.beginShadows();const Z=b.state.shadowsArray;if(qe.render(Z,R,X),K===!0&&Be.endShadows(),(Q&&T.hasRenderPass())===!1){const ye=w.opaque,Te=w.transmissive;if(b.setupLights(),X.isArrayCamera){const Pe=X.cameras;if(Te.length>0)for(let Ie=0,We=Pe.length;Ie<We;Ie++){const Ze=Pe[Ie];Zl(ye,Te,R,Ze)}ue&&Ye.render(R);for(let Ie=0,We=Pe.length;Ie<We;Ie++){const Ze=Pe[Ie];Kl(w,R,Ze,Ze.viewport)}}else Te.length>0&&Zl(ye,Te,R,X),ue&&Ye.render(R),Kl(w,R,X)}J!==null&&B===0&&(z.updateMultisampleRenderTarget(J),z.updateRenderTargetMipmap(J)),Q&&T.end(I),R.isScene===!0&&R.onAfterRender(I,R,X),De.resetDefaultState(),q=-1,ee=null,y.pop(),y.length>0?(b=y[y.length-1],z.setTextureUnits(b.state.textureUnits),K===!0&&Be.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,E.pop(),E.length>0?w=E[E.length-1]:w=null,D!==null&&D.renderEnd()};function fo(R,X,ie,Q){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLightProbeGrid)b.pushLightProbeGrid(R);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(oe)){Q&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const ye=_e.update(R),Te=R.material;Te.visible&&w.push(R,ye,Te,ie,ve.z,null,X)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(oe))){const ye=_e.update(R),Te=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ve.copy(ye.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Te)){const Pe=ye.groups;for(let Ie=0,We=Pe.length;Ie<We;Ie++){const Ze=Pe[Ie],tt=Te[Ze.materialIndex];tt&&tt.visible&&w.push(R,ye,tt,ie,ve.z,Ze,X)}}else Te.visible&&w.push(R,ye,Te,ie,ve.z,null,X)}}const Z=R.children;for(let ye=0,Te=Z.length;ye<Te;ye++)fo(Z[ye],X,ie,Q)}function Kl(R,X,ie,Q){const{opaque:Z,transmissive:ye,transparent:Te}=R;b.setupLightsView(ie),K===!0&&Be.setGlobalState(I.clippingPlanes,ie),Q&&M.viewport(ae.copy(Q)),Z.length>0&&zr(Z,X,ie),ye.length>0&&zr(ye,X,ie),Te.length>0&&zr(Te,X,ie),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Zl(R,X,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){const tt=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new si(1,1,{generateMipmaps:!0,type:tt?yi:Yt,minFilter:Pi,samples:Math.max(4,U.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const Z=b.state.transmissionRenderTarget[Q.id],ye=Q.viewport||ae;Z.setSize(ye.z*I.transmissionResolutionScale,ye.w*I.transmissionResolutionScale);const Te=I.getRenderTarget(),Pe=I.getActiveCubeFace(),Ie=I.getActiveMipmapLevel();I.setRenderTarget(Z),I.getClearColor(Ve),ze=I.getClearAlpha(),ze<1&&I.setClearColor(16777215,.5),I.clear(),ue&&Ye.render(ie);const We=I.toneMapping;I.toneMapping=vi;const Ze=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),K===!0&&Be.setGlobalState(I.clippingPlanes,Q),zr(R,ie,Q),z.updateMultisampleRenderTarget(Z),z.updateRenderTargetMipmap(Z),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Fe=0,st=X.length;Fe<st;Fe++){const xt=X[Fe],{object:dt,geometry:pt,material:mt,group:Ue}=xt;if(mt.side===Ot&&dt.layers.test(Q.layers)){const Dt=mt.side;mt.side=Nt,mt.needsUpdate=!0,Ql(dt,ie,Q,pt,mt,Ue),mt.side=Dt,mt.needsUpdate=!0,tt=!0}}tt===!0&&(z.updateMultisampleRenderTarget(Z),z.updateRenderTargetMipmap(Z))}I.setRenderTarget(Te,Pe,Ie),I.setClearColor(Ve,ze),Ze!==void 0&&(Q.viewport=Ze),I.toneMapping=We}function zr(R,X,ie){const Q=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,ye=R.length;Z<ye;Z++){const Te=R[Z],{object:Pe,geometry:Ie,group:We}=Te;let Ze=Te.material;Ze.allowOverride===!0&&Q!==null&&(Ze=Q),Pe.layers.test(ie.layers)&&Ql(Pe,X,ie,Ie,Ze,We)}}function Ql(R,X,ie,Q,Z,ye){D!==null&&Z.isNodeMaterial&&D.setObject(R,Z),R.onBeforeRender(I,X,ie,Q,Z,ye),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(I,X,ie,Q,R,ye),Z.transparent===!0&&Z.side===Ot&&Z.forceSinglePass===!1?(Z.side=Nt,Z.needsUpdate=!0,I.renderBufferDirect(ie,X,Q,Z,R,ye),Z.side=an,Z.needsUpdate=!0,I.renderBufferDirect(ie,X,Q,Z,R,ye),Z.side=Ot):I.renderBufferDirect(ie,X,Q,Z,R,ye),R.onAfterRender(I,X,ie,Q,Z,ye)}function Hr(R,X,ie){X.isScene!==!0&&(X=de);const Q=O.get(R),Z=b.state.lights,ye=b.state.shadowsArray,Te=Z.state.version,Pe=Me.getParameters(R,Z.state,ye,X,ie,b.state.lightProbeGridArray),Ie=Me.getProgramCacheKey(Pe);let We=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;const Ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=he.get(R.envMap||Q.environment,Ze),Q.envMapRotation=Q.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",mi),We=new Map,Q.programs=We);let tt=We.get(Ie);if(tt!==void 0){if(Q.currentProgram===tt&&Q.lightsStateVersion===Te)return eh(R,Pe),tt}else Pe.uniforms=Me.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,ie,Pe),R.onBeforeCompile(Pe,I),tt=Me.acquireProgram(Pe,Ie),We.set(Ie,tt),Q.uniforms=Pe.uniforms;const Fe=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=Be.uniform),eh(R,Pe),Q.needsLights=qd(R),Q.lightsStateVersion=Te,Q.needsLights&&(Fe.ambientLightColor.value=Z.state.ambient,Fe.lightProbe.value=Z.state.probe,Fe.sunLights.value=Z.state.sun,Fe.sunLightShadows.value=Z.state.sunShadow,Fe.directionalLights.value=Z.state.directional,Fe.directionalLightShadows.value=Z.state.directionalShadow,Fe.spotLights.value=Z.state.spot,Fe.spotLightShadows.value=Z.state.spotShadow,Fe.rectAreaLights.value=Z.state.rectArea,Fe.ltc_1.value=Z.state.rectAreaLTC1,Fe.ltc_2.value=Z.state.rectAreaLTC2,Fe.pointLights.value=Z.state.point,Fe.pointLightShadows.value=Z.state.pointShadow,Fe.hemisphereLights.value=Z.state.hemi,Fe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Fe.sunShadowCascade.value=Z.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Z.state.spotLightMatrix,Fe.spotLightMap.value=Z.state.spotLightMap,Fe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.lightProbeGrid=b.state.lightProbeGridArray.length>0,Q.currentProgram=tt,Q.uniformsList=null,tt}function Jl(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Da.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function eh(R,X){const ie=O.get(R);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function Gd(R,X){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;_.setFromMatrixPosition(X.matrixWorld);for(let ie=0,Q=R.length;ie<Q;ie++){const Z=R[ie];if(Z.texture!==null&&Z.boundingBox.containsPoint(_))return Z}return null}function Xd(R,X,ie,Q,Z){X.isScene!==!0&&(X=de),z.resetTextureUnits();const ye=X.fog,Te=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,Pe=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Je.workingColorSpace,Ie=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,We=he.get(Q.envMap||Te,Ie),Ze=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,tt=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Fe=!!ie.morphAttributes.position,st=!!ie.morphAttributes.normal,xt=!!ie.morphAttributes.color;let dt=vi;Q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(dt=I.toneMapping);const pt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,mt=pt!==void 0?pt.length:0,Ue=O.get(Q),Dt=b.state.lights;if(K===!0&&(Y===!0||R!==ee)){const ht=R===ee&&Q.id===q;Be.setState(Q,R,ht)}let nn=!1;Q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Dt.state.version||Ue.outputColorSpace!==Pe||Z.isBatchedMesh&&Ue.batching===!1||!Z.isBatchedMesh&&Ue.batching===!0||Z.isBatchedMesh&&Ue.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ue.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ue.instancing===!1||!Z.isInstancedMesh&&Ue.instancing===!0||Z.isSkinnedMesh&&Ue.skinning===!1||!Z.isSkinnedMesh&&Ue.skinning===!0||Z.isInstancedMesh&&Ue.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ue.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ue.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ue.instancingMorph===!1&&Z.morphTexture!==null||Ue.envMap!==We||Q.fog===!0&&Ue.fog!==ye||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Be.numPlanes||Ue.numIntersection!==Be.numIntersection)||Ue.vertexAlphas!==Ze||Ue.vertexTangents!==tt||Ue.morphTargets!==Fe||Ue.morphNormals!==st||Ue.morphColors!==xt||Ue.toneMapping!==dt||Ue.morphTargetsCount!==mt||!!Ue.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(nn=!0):(nn=!0,Ue.__version=Q.version);let qt=Ue.currentProgram;nn===!0&&(qt=Hr(Q,X,Z),D&&Q.isNodeMaterial&&D.onUpdateProgram(Q,qt,Ue));let gi=!1,Wi=!1,Tn=!1;const lt=qt.getUniforms(),vt=Ue.uniforms;if(M.useProgram(qt.program)&&(gi=!0,Wi=!0,Tn=!0),Q.id!==q&&(q=Q.id,Wi=!0),Ue.needsLights){const ht=Gd(b.state.lightProbeGridArray,Z);Ue.lightProbeGrid!==ht&&(Ue.lightProbeGrid=ht,Wi=!0)}if(gi||ee!==R){M.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),lt.setValue(N,"projectionMatrix",R.projectionMatrix),lt.setValue(N,"viewMatrix",R.matrixWorldInverse);const ht=lt.map.cameraPosition;ht!==void 0&&ht.setValue(N,ce.setFromMatrixPosition(R.matrixWorld)),U.logarithmicDepthBuffer&&lt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&lt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),ee!==R&&(ee=R,Wi=!0,Tn=!0)}if(Ue.needsLights&&(Dt.state.sunShadowMap.length>0&&lt.setValue(N,"sunShadowMap",Dt.state.sunShadowMap,z),Dt.state.directionalShadowMap.length>0&&lt.setValue(N,"directionalShadowMap",Dt.state.directionalShadowMap,z),Dt.state.spotShadowMap.length>0&&lt.setValue(N,"spotShadowMap",Dt.state.spotShadowMap,z),Dt.state.pointShadowMap.length>0&&lt.setValue(N,"pointShadowMap",Dt.state.pointShadowMap,z)),Z.isSkinnedMesh){lt.setOptional(N,Z,"bindMatrix"),lt.setOptional(N,Z,"bindMatrixInverse");const ht=Z.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),lt.setValue(N,"boneTexture",ht.boneTexture,z))}Z.isBatchedMesh&&(lt.setOptional(N,Z,"batchingTexture"),lt.setValue(N,"batchingTexture",Z._matricesTexture,z),lt.setOptional(N,Z,"batchingIdTexture"),lt.setValue(N,"batchingIdTexture",Z._indirectTexture,z),lt.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&lt.setValue(N,"batchingColorTexture",Z._colorsTexture,z));const Gi=ie.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&j.update(Z,ie,qt),(Wi||Ue.receiveShadow!==Z.receiveShadow)&&(Ue.receiveShadow=Z.receiveShadow,lt.setValue(N,"receiveShadow",Z.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(vt.envMapIntensity.value=X.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=Ix()),Wi){if(lt.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ue.needsLights&&jd(vt,Tn),ye&&Q.fog===!0&&Le.refreshFogUniforms(vt,ye),Le.refreshMaterialUniforms(vt,Q,se,re,b.state.transmissionRenderTarget[R.id]),Ue.needsLights&&Ue.lightProbeGrid){const ht=Ue.lightProbeGrid;vt.probesSH.value=ht.texture,vt.probesMin.value.copy(ht.boundingBox.min),vt.probesMax.value.copy(ht.boundingBox.max),vt.probesResolution.value.copy(ht.resolution)}Da.upload(N,Jl(Ue),vt,z)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Da.upload(N,Jl(Ue),vt,z),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&lt.setValue(N,"center",Z.center),lt.setValue(N,"modelViewMatrix",Z.modelViewMatrix),lt.setValue(N,"normalMatrix",Z.normalMatrix),lt.setValue(N,"modelMatrix",Z.matrixWorld),Q.uniformsGroups!==void 0){const ht=Q.uniformsGroups;for(let lr=0,Rn=ht.length;lr<Rn;lr++){const ih=ht[lr];pe.update(ih,qt),pe.bind(ih,qt)}}return qt}function jd(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function qd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,X,ie){const Q=O.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),O.get(R.texture).__webglTexture=X,O.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){const ie=O.get(R);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,ie=0){J=R,H=X,B=ie;let Q=null,Z=!1,ye=!1;if(R){const Te=O.get(R);if(Te.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(N.FRAMEBUFFER,Te.__webglFramebuffer),ae.copy(R.viewport),Ae.copy(R.scissor),Se=R.scissorTest,M.viewport(ae),M.scissor(Ae),M.setScissorTest(Se),q=-1;return}else if(Te.__webglFramebuffer===void 0)z.setupRenderTarget(R);else if(Te.__hasExternalTextures)z.rebindTextures(R,O.get(R.texture).__webglTexture,O.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const We=R.depthTexture;if(Te.__boundDepthTexture!==We){if(We!==null&&O.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(R)}}const Pe=R.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ye=!0);const Ie=O.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ie[X])?Q=Ie[X][ie]:Q=Ie[X],Z=!0):R.samples>0&&z.useMultisampledRTT(R)===!1?Q=O.get(R).__webglMultisampledFramebuffer:Array.isArray(Ie)?Q=Ie[ie]:Q=Ie,ae.copy(R.viewport),Ae.copy(R.scissor),Se=R.scissorTest}else ae.copy(F).multiplyScalar(se).floor(),Ae.copy(V).multiplyScalar(se).floor(),Se=$;if(ie!==0&&(Q=L),M.bindFramebuffer(N.FRAMEBUFFER,Q)&&M.drawBuffers(R,Q),M.viewport(ae),M.scissor(Ae),M.setScissorTest(Se),Z){const Te=O.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Te.__webglTexture,ie)}else if(ye){const Te=X;for(let Pe=0;Pe<R.textures.length;Pe++){const Ie=O.get(R.textures[Pe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Pe,Ie.__webglTexture,ie,Te)}}else if(R!==null&&ie!==0){const Te=O.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,ie)}q=-1};function th(R){const X=O.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=U.textureFormatReadable(R.format),X.__typeReadable=U.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,ie,Q,Z,ye,Te,Pe=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=O.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie){M.bindFramebuffer(N.FRAMEBUFFER,Ie);try{const We=R.textures[Pe],Ze=We.format,tt=We.type;R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe);const Fe=th(We);if(Fe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-Q&&ie>=0&&ie<=R.height-Z&&N.readPixels(X,ie,Q,Z,Re.convert(Ze),Re.convert(tt),ye)}finally{const We=J!==null?O.get(J).__webglFramebuffer:null;M.bindFramebuffer(N.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,X,ie,Q,Z,ye,Te,Pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=O.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie)if(X>=0&&X<=R.width-Q&&ie>=0&&ie<=R.height-Z){M.bindFramebuffer(N.FRAMEBUFFER,Ie);const We=R.textures[Pe],Ze=We.format,tt=We.type;R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe);const Fe=th(We);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.bufferData(N.PIXEL_PACK_BUFFER,ye.byteLength,N.STREAM_READ),N.readPixels(X,ie,Q,Z,Re.convert(Ze),Re.convert(tt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const xt=J!==null?O.get(J).__webglFramebuffer:null;M.bindFramebuffer(N.FRAMEBUFFER,xt);const dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Jp(N,dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ye),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(st),N.deleteSync(dt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,ie=0){const Q=Math.pow(2,-ie),Z=Math.floor(R.image.width*Q),ye=Math.floor(R.image.height*Q),Te=X!==null?X.x:0,Pe=X!==null?X.y:0;z.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,ie,0,0,Te,Pe,Z,ye),M.unbindTexture()},this.copyTextureToTexture=function(R,X,ie=null,Q=null,Z=0,ye=0){let Te,Pe,Ie,We,Ze,tt,Fe,st,xt;const dt=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(ie!==null)Te=ie.max.x-ie.min.x,Pe=ie.max.y-ie.min.y,Ie=ie.isBox3?ie.max.z-ie.min.z:1,We=ie.min.x,Ze=ie.min.y,tt=ie.isBox3?ie.min.z:0;else{const vt=Math.pow(2,-Z);Te=Math.floor(dt.width*vt),Pe=Math.floor(dt.height*vt),R.isDataArrayTexture?Ie=dt.depth:R.isData3DTexture?Ie=Math.floor(dt.depth*vt):Ie=1,We=0,Ze=0,tt=0}Q!==null?(Fe=Q.x,st=Q.y,xt=Q.z):(Fe=0,st=0,xt=0);const pt=Re.convert(X.format),mt=Re.convert(X.type);let Ue;X.isData3DTexture?(z.setTexture3D(X,0),Ue=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(z.setTexture2DArray(X,0),Ue=N.TEXTURE_2D_ARRAY):(z.setTexture2D(X,0),Ue=N.TEXTURE_2D),M.activeTexture(N.TEXTURE0),M.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),M.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),M.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const Dt=M.getParameter(N.UNPACK_ROW_LENGTH),nn=M.getParameter(N.UNPACK_IMAGE_HEIGHT),qt=M.getParameter(N.UNPACK_SKIP_PIXELS),gi=M.getParameter(N.UNPACK_SKIP_ROWS),Wi=M.getParameter(N.UNPACK_SKIP_IMAGES);M.pixelStorei(N.UNPACK_ROW_LENGTH,dt.width),M.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt.height),M.pixelStorei(N.UNPACK_SKIP_PIXELS,We),M.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),M.pixelStorei(N.UNPACK_SKIP_IMAGES,tt);const Tn=R.isDataArrayTexture||R.isData3DTexture,lt=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){const vt=O.get(R),Gi=O.get(X),ht=O.get(vt.__renderTarget),lr=O.get(Gi.__renderTarget);M.bindFramebuffer(N.READ_FRAMEBUFFER,ht.__webglFramebuffer),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,lr.__webglFramebuffer);for(let Rn=0;Rn<Ie;Rn++)Tn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,O.get(R).__webglTexture,Z,tt+Rn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,O.get(X).__webglTexture,ye,xt+Rn)),N.blitFramebuffer(We,Ze,Te,Pe,Fe,st,Te,Pe,N.DEPTH_BUFFER_BIT,N.NEAREST);M.bindFramebuffer(N.READ_FRAMEBUFFER,null),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||O.has(R)){const vt=O.get(R),Gi=O.get(X);M.bindFramebuffer(N.READ_FRAMEBUFFER,C),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let ht=0;ht<Ie;ht++)Tn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,Z,tt+ht):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,Z),lt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gi.__webglTexture,ye,xt+ht):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gi.__webglTexture,ye),Z!==0?N.blitFramebuffer(We,Ze,Te,Pe,Fe,st,Te,Pe,N.COLOR_BUFFER_BIT,N.NEAREST):lt?N.copyTexSubImage3D(Ue,ye,Fe,st,xt+ht,We,Ze,Te,Pe):N.copyTexSubImage2D(Ue,ye,Fe,st,We,Ze,Te,Pe);M.bindFramebuffer(N.READ_FRAMEBUFFER,null),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else lt?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ue,ye,Fe,st,xt,Te,Pe,Ie,pt,mt,dt.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,ye,Fe,st,xt,Te,Pe,Ie,pt,dt.data):N.texSubImage3D(Ue,ye,Fe,st,xt,Te,Pe,Ie,pt,mt,dt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ye,Fe,st,Te,Pe,pt,mt,dt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ye,Fe,st,dt.width,dt.height,pt,dt.data):N.texSubImage2D(N.TEXTURE_2D,ye,Fe,st,Te,Pe,pt,mt,dt);M.pixelStorei(N.UNPACK_ROW_LENGTH,Dt),M.pixelStorei(N.UNPACK_IMAGE_HEIGHT,nn),M.pixelStorei(N.UNPACK_SKIP_PIXELS,qt),M.pixelStorei(N.UNPACK_SKIP_ROWS,gi),M.pixelStorei(N.UNPACK_SKIP_IMAGES,Wi),ye===0&&X.generateMipmaps&&N.generateMipmap(Ue),M.unbindTexture()},this.initRenderTarget=function(R){O.get(R).__webglFramebuffer===void 0&&z.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?z.setTextureCube(R,0):R.isData3DTexture?z.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?z.setTexture2DArray(R,0):z.setTexture2D(R,0),M.unbindTexture()},this.resetState=function(){H=0,B=0,J=null,M.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const Ct=new Map,eu=new WeakMap,Ks=new WeakSet,Ux=8,tu=260,iu=2e4;let Zs=0;const La=r=>Zs=Math.max(Zs,performance.now()+r),nu=(r,e)=>r.width>=4&&r.height>=4&&r.height<=420&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Nx(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||Ks.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!nu(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const a=n.getBoundingClientRect(),{backgroundColor:o,borderTopWidth:s,boxShadow:l}=e.getComputedStyle(n);if(!nu(a,e)||a.height>i.height*1.25+8||l!=="none"||s!=="0px"||!/transparent|, 0\)$/.test(o))break;[t,i]=[n,a]}return t}const Ua=r=>{for(let e=r;e&&Ct.size;e=e.parentElement)if(Ct.has(e))return e;return null},Ox=r=>Ct.has(r);function kx(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Ua(r);if(i){const l=Ct.get(i),{width:h,height:u}=i.getBoundingClientRect();return Math.abs(h-l.w)<1.5&&Math.abs(u-l.h)<1.5?(t-l.last>tu&&l.bursts++,Object.assign(l,{dirty:!0,last:t}),"known"):(Ct.delete(i),Ks.add(i),"found")}if(t<Zs)return null;const n=Nx(r);if(!n)return null;const{width:a,height:o}=n.getBoundingClientRect(),s=eu.get(n);if(!s)return eu.set(n,{since:t,last:t,bursts:1,w:a,h:o}),null;if(Math.abs(s.w-a)>1.5||Math.abs(s.h-o)>1.5)return s.bursts>1&&Ks.add(n),Object.assign(s,{w:a,h:o,last:t}),null;if(t-s.last>tu&&Object.assign(s,{bursts:s.bursts+1,since:t}),s.last=t,s.bursts<2&&!(t-s.since>200&&e(n)))return null;if(Ct.size>=Ux){const[l]=[...Ct].sort((h,u)=>h[1].last-u[1].last)[0];if(t-Ct.get(l).last<iu/2)return null;Ct.delete(l)}for(const l of Ct.keys())n.contains(l)&&Ct.delete(l);return Ct.set(n,{dirty:!0,w:a,h:o,last:t,bursts:s.bursts}),"found"}function Fx(){for(const[r,{last:e,bursts:t}]of Ct)(!r.isConnected||t<3&&performance.now()-e>iu)&&Ct.delete(r)}function Bx(r){const e=Ct.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(gn)}const ru=r=>{const e=Ct.get(r);e&&(e.dirty=!0)},Pr=64,zx=130,Hx=650,au=4e3,ou=900,Vx=.25,Fi=new Set,Na=new Set,Wx=.01,su=["transform","translate","scale","rotate","opacity","filter"],Gx=/^(transform|translate|scale|rotate|opacity)$/,lu=r=>su.some(e=>r.getPropertyValue(e)),Xx=({style:r})=>`${r.transform}|${r.translate}|${r.scale}|${r.opacity}`;class jx{constructor(e,t,i){this.host=e,this.top=t,this.quiet=i,this.texture.minFilter=this.texture.magFilter=bt,this.texture.generateMipmaps=!1}host;top;quiet;all=[];awake=0;latest=0;looked=0;shown=0;usual=16;seen=new WeakMap;habits=new WeakSet;texture=new sc(new Float32Array(Pr*4*4),Pr,4,Kt,oi);uniforms={uActs:{value:this.texture},uActing:{value:0}};playing=[];wake(e=1500){this.awake=Math.max(this.awake,performance.now()+e),e>1e3&&(this.latest=this.awake+4e3)}get busy(){return this.playing.length>0}get leaves(){return this.playing.some(e=>e.leaving&&e.element.isConnected)}get large(){return this.all.some(({rest:e,shots:t})=>{const i=e??t[0];return(i.r-i.l)*(i.b-i.top)>innerWidth*innerHeight*.2})}note(e){if(this.quiet||!(e instanceof HTMLElement))return;const t=performance.now(),i=Xx(e),n=this.seen.get(e);if(n?.key===i)return;const a=n&&t-n.at<220?n.times+1:0,o=(n?.alone??0)+(a===1&&t>this.awake?1:0);this.seen.set(e,{key:i,at:t,times:a,alone:o}),o>1&&this.habits.add(e),a>0&&t<this.awake&&this.add(e)}enter(e){const t=performance.now();if(!(this.quiet||t>this.awake)){this.awake=Math.max(this.awake,Math.min(this.latest,t+1200));for(const i of e)if(!(!(i instanceof HTMLElement)||i===this.host||!i.isConnected))for(const n of[i,...i.querySelectorAll("[style]")]){if(!(n instanceof HTMLElement)||!lu(n.style))continue;const{opacity:a,transform:o,translate:s}=getComputedStyle(n),l=o!=="none"||s!=="none";(parseFloat(a)<.6||l&&(n.style.willChange||qx(n)))&&this.add(n)}}}add(e){if(this.all.length>=Pr||Fi.has(e)||this.habits.has(e)||!this.fits(e))return;const t={element:e,shots:[],last:Qs(),rest:null,room:null,clip:null,late:!1,delay:0,doubt:null,doubts:0,leaving:!1,done:!1,stays:!1,fresh:!0},i=this.shot(e);i&&(t.shots.push(i),this.all.push(t),Fi.add(e),this.found.push(t))}found=[];fits(e){if(e.closest('[aria-hidden="true"]')||this.host.contains(e)||e===document.body||e===document.documentElement||pu(e)||Ua(e))return!1;const{width:t,height:i,top:n,bottom:a}=e.getBoundingClientRect();if(t*i<40||a<-innerHeight||n>innerHeight*4)return!1;const o=be(e);if(o.display==="inline"||o.display==="contents"||tl(e,o))return!1;for(let s=e;s&&s!==document.body;s=s.parentElement){const{position:l,overflowX:h}=s===e?o:getComputedStyle(s);if(l==="fixed"||l==="sticky"||s!==e&&h!=="visible"&&s.clientWidth<innerWidth*.95&&e.scrollWidth>s.clientWidth*1.3)return!1}return!0}shot(e){if(!e.isConnected)return null;const t=e.getBoundingClientRect();if(!t.width&&!t.height)return null;const i=this.top();let n=1;for(let a=e;a&&a!==document.body;a=a.parentElement){const{opacity:o}=getComputedStyle(a);o!=="1"&&(n*=parseFloat(o))}return{t:Qs(),l:t.left,r:t.right,top:t.top+i,b:t.bottom+i,alpha:n}}follow(e){const t=this.looked;if(this.looked=e,e<this.awake)for(const i of document.getAnimations()){const{target:n,pseudoElement:a}=i.effect??{};if(!(n instanceof HTMLElement)||a||Fi.has(n)||!gn(i))continue;const{iterations:o,endTime:s}=i.effect.getComputedTiming();o===1/0||Number(s)>au||Number(s)<60||i.effect.getKeyframes().some(l=>Object.keys(l).some(h=>Gx.test(h)))&&this.add(n)}for(const i of this.all){const n=i.shots[i.shots.length-1],a=this.shot(i.element);if(!a){i.leaving=!0;continue}const o=a.alpha-n.alpha,s=i.shots.length>1?n.alpha-i.shots[i.shots.length-2].alpha:0;if(Math.abs(o)>.3&&o*s<0&&(i.doubt||i.last>t-1)&&!(i.doubts>3&&e-i.doubt.t>300)){i.doubts++,i.doubt??=a;continue}i.doubt=null,i.doubts=0,Math.abs(a.l-n.l)+Math.abs(a.r-n.r)+Math.abs(a.top-n.top)+Math.abs(a.b-n.b)>.05||Math.abs(a.alpha-n.alpha)>.002?(t-n.t>40&&i.shots.length>1&&i.shots.push({...n,t}),i.shots.push(a),i.last=e,i.done=i.stays=!1,i.fresh||(a.alpha<n.alpha?i.leaving||=a.alpha<i.shots[0].alpha*.6:i.leaving&&a.alpha>n.alpha+.01&&this.found.push(Object.assign(i,{leaving:!1,done:!1,stays:!1,fresh:!0,shots:[n,a],rest:null})))):i.shots.length===1&&(n.t=e),i.shots.length>400&&i.shots.splice(1,100)}}at(e,t){const{shots:i,rest:n,element:a}=e,o=i[i.length-1],s=t-e.delay;if(i.length>1&&s<o.t){let h=i.length-1;for(;h>0&&i[h-1].t>s;)h--;const[u,c]=[i[Math.max(0,h-1)],i[h]];return u===c||c.t-u.t<.1?c:$x(u,c,Math.max(0,Math.min(1,(s-u.t)/(c.t-u.t))))}if(e.leaving)return o;const l=Yx(o,n);return l&&i.length>1&&t-e.last>zx?null:(t-Math.max(...this.all.map(h=>h.last))<Hx||a.isConnected&&a.getAnimations().some(gn))&&t-i[0].t<au+e.delay?o:(l||this.habits.add(a),e.stays=!l,null)}show(e,t,i){const{playing:n}=this,a=this.texture.image.data;let o=!1;const s=e-this.shown,l=Math.max(0,s-Math.max(34,this.usual*1.6));if(s<400&&(this.usual+=(s-this.usual)*.15),this.shown=e,!l)for(const h of n)h.late&&h.shots.length>2&&(h.delay=Math.max(0,h.delay-s*Vx));if(l&&l<1e3)for(const h of n)h.late&&!h.done&&(h.delay=Math.min(ou,h.delay+l)),h.last=Math.min(e,h.last+l);return n.forEach((h,u)=>{const c=h.rest,d=h.done?null:this.at(h,e);d||(h.done=!0);const p=(m,...v)=>a.set(v,(m*Pr+u)*4),f=d??(h.stays?h.shots[h.shots.length-1]:c),x=h.room;p(0,x.x,x.y,x.x+x.w,x.y+x.h),p(1,(f.l+f.r-c.l-c.r)/2,(f.top+f.b-c.top-c.b)/2,(f.r-f.l)/Math.max(.01,c.r-c.l),(f.b-f.top)/Math.max(.01,c.b-c.top));const{clip:g}=h;g?p(2,g.x-t,g.y+i,g.x+g.w-t,g.y+g.h+i):p(2,-1e6,-1e6,1e6,1e6),p(3,c.alpha>.01?Math.min(1,f.alpha/c.alpha):f.alpha,(c.l+c.r)/2-t,(c.top+c.b)/2+i,0)}),n.length&&n.every(h=>h.done||h.leaving&&(!h.element.isConnected||e-h.last>400))&&(o=!0),this.uniforms.uActing.value=n.length,this.texture.needsUpdate=n.length>0,o}play(e,t){const i=Qs();for(const n of e)n.fresh=!1,n.delay=t?Math.min(ou,Math.max(0,i-n.shots[0].t)):0,n.late=t;this.playing=[...this.playing.filter(n=>!e.includes(n)),...e].sort((n,a)=>n.element.compareDocumentPosition(a.element)&Node.DOCUMENT_POSITION_PRECEDING?1:-1).slice(0,Pr),this.found=this.found.filter(n=>!e.includes(n))}clear(e=this.all){const t=new Set(e);for(const{element:i}of t)Fi.delete(i),Na.delete(i);this.all=this.all.filter(i=>!t.has(i)),this.found=this.found.filter(i=>!t.has(i)),this.playing=this.playing.filter(i=>!t.has(i)),this.playing.length||(this.uniforms.uActing.value=0)}rested(e,t=null){if(!this.all.length)return e();const i=!!t,n=t?this.all.filter(o=>t.some(s=>o.element.contains(s.element))):this.all,a=[];if(!t){Na.clear();for(const{element:o,leaving:s}of this.all)s&&Na.add(o)}for(const{element:o}of n){if(!o.isConnected)continue;const s=o.getAnimations().filter(c=>{const d=c.effect?.getComputedTiming();return d&&d.iterations!==1/0&&gn(c)});for(const c of s){const d=c.currentTime;c.currentTime=i?0:Number(c.effect.getComputedTiming().endTime)-Wx,a.push(()=>c.currentTime=d)}if(s.some(c=>"transitionProperty"in c)||!lu(o.style))continue;const l=o.getAttribute("style"),{style:h}=o,u=[["transition","none"]];for(const c of su)h.getPropertyValue(c)&&u.push([c,c==="opacity"?"1":"none"]);for(const[c,d]of u)h.setProperty(c,d,"important");a.push(()=>{const c=()=>l===null?o.removeAttribute("style"):o.setAttribute("style",l);c(),h.setProperty("transition","none","important"),o.getBoundingClientRect(),c()})}try{const o=e();for(const s of t??this.all)s.rest||(s.rest=this.shot(s.element),s.clip=this.clipOf(s.element));return o}finally{for(const o of a)o()}}clipOf(e){let t=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){const{overflowX:n,overflowY:a}=getComputedStyle(i);if(n==="visible"&&a==="visible")continue;const o=i.getBoundingClientRect();if(o.width>innerWidth*.97)continue;const s=t??{l:-1e6,t:-1e6,r:1e6,b:1e6},l=this.top();n!=="visible"&&([s.l,s.r]=[Math.max(s.l,o.left),Math.min(s.r,o.right)]),a!=="visible"&&([s.t,s.b]=[Math.max(s.t,o.top+l),Math.min(s.b,o.bottom+l)]),t=s}return t&&{x:t.l,y:t.t,w:t.r-t.l,h:t.b-t.t}}dispose(){this.clear(),this.texture.dispose()}}const qx=r=>{const{left:e,right:t}=r.getBoundingClientRect();return e>=innerWidth*.98||t<=innerWidth*.02},Qs=()=>Number(document.timeline.currentTime??performance.now()),$x=(r,e,t)=>({t:r.t+(e.t-r.t)*t,l:r.l+(e.l-r.l)*t,r:r.r+(e.r-r.r)*t,top:r.top+(e.top-r.top)*t,b:r.b+(e.b-r.b)*t,alpha:r.alpha+(e.alpha-r.alpha)*t}),Yx=(r,e)=>Math.abs(r.l-e.l)+Math.abs(r.r-e.r)+Math.abs(r.top-e.top)+Math.abs(r.b-e.b)<1.5&&Math.abs(r.alpha-e.alpha)<.02,Js=14,hu=r=>r.ownerDocument.defaultView;function Zn(r){const{transform:e,translate:t}=hu(r).getComputedStyle(r),i=Ht(r),n={x:0,y:0};if(e&&e!=="none"){const a=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!a)return null;const o=a[2].split(",").map(Number),[s,l,h,u,c,d]=a[1]?[o[0],o[1],o[4],o[5],o[12],o[13]]:o;if(Math.abs(s-1)>.001||Math.abs(u-1)>.001||Math.abs(l)>.001||Math.abs(h)>.001)return null;[n.x,n.y]=[c*i,d*i]}if(t&&t!=="none"){const{offsetWidth:a=0,offsetHeight:o=0}=r,[s,l="0"]=t.split(" "),h=(u,c)=>i*(parseFloat(u)||0)*(u.endsWith("%")?c/100:1);n.x+=h(s,a),n.y+=h(l,o)}return n}const Qi=new Map,el=new WeakMap,cu=500;function Kx(r){const{transform:e,translate:t,opacity:i,filter:n,scale:a}=r.style??{},o=`${e} ${t}`,s=`${i} ${n} ${a}`,l=performance.now(),h=el.get(r);if(h?.at===o&&h.look===s)return!1;if(!h||l-h.since>cu||h.look!==s)return Qi.delete(r),el.set(r,{at:o,look:s,since:l,times:1,looked:h&&h.look!==s?l:h?.looked??0}),!1;if(Object.assign(h,{at:o,since:l,times:h.times+1}),h.times<4||l-h.looked<600)return!1;const u=!Qi.has(r);return Qi.set(r,l),u}const Zx=r=>Qi.has(r)||(el.get(r)?.times??0)>1;function Qx(){let r=!1;for(const[e,t]of Qi)performance.now()-t<cu&&e.isConnected||(Qi.delete(e),r=!0);return r}const gn=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),uu=r=>fu(r)||Jx(r),Jx=({element:r,slides:e})=>!!e&&r.isConnected&&(Qi.has(r)||r.getAnimations().some(gn));function ey(r){const e=new Set,t=new Set,i=new Map;for(const n of r.getAnimations?.()??[]){const a=n.effect;if(!gn(n)||!a?.target||a.pseudoElement||Fi.has(a.target))continue;const o=a.getKeyframes();if("transitionProperty"in n){for(const[c,d]of Object.entries(o[o.length-1]??{}))/color$|^boxShadow$/i.test(c)&&i.set(a.target,{...i.get(a.target),[c]:String(d)});const u=parseFloat(String(o[o.length-1]?.opacity??""));(u<.02||u>.98)&&i.set(a.target,{...i.get(a.target),opacity:String(u)})}const s=o.some(u=>"transform"in u||"translate"in u),l=!o.some(u=>"scale"in u||"rotate"in u||/scale|rotate|skew/.test(String(u.transform??""))),h=a.getComputedTiming().iterations===1/0;s&&l&&(h||"transitionProperty"in n)?e.add(a.target):h&&t.add(a.target)}for(const n of Qi.keys())n.ownerDocument===r&&!Fi.has(n)&&e.add(n);return{slides:e,idle:t,ends:i}}function tl(r,e){if(e.transform==="none"&&e.translate==="none")return null;const t=hu(r);let i=r.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const n=i.getBoundingClientRect();if(n.width<160||n.height<60||n.height>t.innerHeight*.95&&n.width>t.innerWidth*.95)return null;const a=l=>l.width>n.width*.8&&l.width<n.width*1.1&&l.height<n.height*1.1,o=l=>{const[h,u]=[Math.max(...l.map(c=>c.right))-Math.min(...l.map(c=>c.left)),Math.max(...l.map(c=>c.bottom))-Math.min(...l.map(c=>c.top))];return h>n.width*1.7||u>n.height*1.7&&l.every(c=>c.height>n.height*.8)},s=l=>[...l.children].filter(h=>h.getClientRects().length&&h.getBoundingClientRect().height>20);for(const[l,h]of[[r,!0],[r.parentElement,!1]]){const u=s(l);if(u.length<2||u.length>(h?24:8)||!h&&!u.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const c=u.map(d=>d.getBoundingClientRect());if(c.every(a)&&o(c))return{window:i,slides:u}}return null}const Bi=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function il(r){if(!r.mover)return r;const{box:e,ride:t}=r.mover;if(t){const o=al(r,r.mover),[s,l]=[Math.max(e.x,o.x),Math.max(e.y,o.y)];return{x:s,y:l,w:Math.max(0,Math.min(e.x+e.w,o.x+o.w)-s),h:Math.max(0,Math.min(e.y+e.h,o.y+o.h)-l)}}const i=Zn(r.mover.element)??{x:0,y:0},[n,a]=[Math.max(e.x,r.x+i.x),Math.max(e.y,r.y+i.y)];return{x:n,y:a,w:Math.max(0,Math.min(e.x+e.w,r.x+i.x+r.w)-n),h:Math.max(0,Math.min(e.y+e.h,r.y+i.y+r.h)-a)}}const ty=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,iy=48,ny=24,ry=4e3,Oa=new WeakSet,nl=new WeakSet,Ei=new Set,du=3,ka=r=>r.ownerDocument.defaultView,Qn=r=>ka(r).getComputedStyle(r),Fa=r=>!!r&&ty.test(`${r.getAttribute("class")??""} ${r.getAttribute("aria-roledescription")??""} ${r.getAttribute("data-slot")??""} ${r.tagName}`),Ba=r=>[...r.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function ay(r){return nl.has(r)||Oa.has(r)?!1:(nl.add(r),!0)}function oy(r){const e=r.parentElement;if(!e||Ei.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=r.getBoundingClientRect();if(t.width<200||t.height<120||t.height>ka(r).innerHeight*1.1)return!1;const i=[...e.children].filter(n=>{const a=n.getBoundingClientRect();return Math.abs(a.left-t.left)<40&&Math.abs(a.top-t.top)<40&&Math.abs(a.width-t.width)<24&&Math.abs(a.height-t.height)<24});for(const n of Ei)n.isConnected||Ei.delete(n);return i.length<2||i.length<Ba(e).length||Ei.size>=du||!i.every(n=>n.querySelector("img,video,picture")||n.matches("img,video,picture")||n.textContent.trim())||e.querySelector("iframe,canvas")?!1:(Ei.add(e),!0)}function sy(r){const e=r.childElementCount;if(e<2||e>12||Ei.size>=du)return!1;const t=Ba(r);if(t.length<2||t.some(o=>o.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>ka(r).innerHeight*1.1||!t.every(o=>{const s=o.getBoundingClientRect();return Math.abs(s.left-i.left)<2&&Math.abs(s.top-i.top)<2&&Math.abs(s.width-i.width)<2&&Math.abs(s.height-i.height)<2}))return!1;const n=t.map(o=>parseFloat(Qn(o).opacity));if(n.filter(o=>o>.98).length!==1||n.filter(o=>o<.02).length!==t.length-1)return!1;const a=t.map(o=>o.matches("img,video,picture")||!!o.querySelector("img,video,picture"));return a.some(o=>o!==a[0])||!a[0]&&!t.every(o=>o.textContent.trim())||r.querySelector("iframe,canvas")?!1:(Ei.add(r),!0)}function pu(r){for(let e=r;e;e=e.parentElement)if(Oa.has(e)||Ei.has(e))return!0;return!1}function ly(r,e,t){if(Ei.has(r)||sy(r)){const v=Ba(r);if(v.length>1)return{window:r,row:r,slides:v,down:!1,native:!1,alone:!0}}const[i,n]=[e.overflowX,e.overflowY].map(v=>v!=="visible");if(!i&&!n||r.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:a,clientHeight:o,scrollWidth:s,scrollHeight:l}=r;if(a<120||o<40)return null;const h=r.getBoundingClientRect(),u=ka(r);if(h.height>u.innerHeight*1.2)return null;const c=/auto|scroll/.test(e.overflowX)&&s>a+8,d=!c&&/auto|scroll/.test(e.overflowY)&&l>o+8&&nl.has(r),p=c||d,f=p||Oa.has(r),[x,g]=[h.width,h.height];let m=r;for(let v=0;v<6;v++){const S=Ba(m),_=S.filter(H=>Qn(H).position!=="absolute"),w=_.length?_:S;if(!w.length)return null;const b=w.map(H=>H.getBoundingClientRect()),[E,y]=[Math.min(...b.map(H=>H.left)),Math.max(...b.map(H=>H.right))],[T,I]=[Math.min(...b.map(H=>H.top)),Math.max(...b.map(H=>H.bottom))],A=b.filter(H=>Math.min(H.bottom,b[0].bottom)-Math.max(H.top,b[0].top)>Math.min(H.height,b[0].height)*.5).length>w.length*.8,D=b.filter(H=>Math.abs(H.left-b[0].left)<24).length>w.length*.8,L=w.length>1&&A&&i&&y-E>x+8,C=w.length>1&&!L&&D&&n&&I-T>g+8;if((L||C)&&(!p||L===c)){if(w.length>iy||b.some(q=>q.width<40||q.height<24))return null;const H=b.every(q=>L?q.width>x*.8:q.height>g*.8);if(!f){if(m.getAnimations().some(Ve=>Ve.effect?.getComputedTiming().iterations===1/0)||H||C&&!H)return null;const q=[m,...w],ee=q.some(Ve=>t.has(Ve)),ae=ee&&q.some(Ve=>Ve.getAnimations().length);if(ee&&!ae)return null;const Ae=q.some(Ve=>{const ze=Zn(Ve);return!ze||Math.abs(ze.x)+Math.abs(ze.y)>1}),Se=Fa(r)||Fa(m)||Fa(r.parentElement)||Fa(r.closest("[aria-roledescription]"))||/transform/.test(Qn(m).willChange);if(!ae&&!Ae&&!Se)return null}if(r.querySelector("iframe")||tl(m,Qn(m)))return null;const B=w.map(q=>{const ee=Qn(q);return`${ee.transform} ${ee.translate} ${ee.scale} ${ee.rotate} ${ee.opacity}`}),J=!p&&w.length<=ny&&B.some(q=>q!==B[0]);return Oa.add(r),{window:r,row:m,slides:w,down:!L,native:p,alone:J}}const[k]=[...w].sort((H,B)=>B.scrollWidth*B.scrollHeight-H.scrollWidth*H.scrollHeight);if(w.length>1&&k.getBoundingClientRect().height<(I-T)*.7)return null;m=k}return null}function hy(r){if(Zn(r))return()=>{};const{style:e}=r,t=r.getAttribute("style");for(const[i,n]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,n,"important");return()=>{t===null?r.removeAttribute("style"):r.setAttribute("style",t),e.setProperty("transition","none","important"),r.getBoundingClientRect(),t===null?r.removeAttribute("style"):r.setAttribute("style",t)}}function cy({window:r,native:e,down:t,slides:i},n){const[a,o]=[r.getBoundingClientRect(),n.getBoundingClientRect()],s={x:o.left-a.left,y:o.top-a.top};if(Ei.has(r))return s;if(!e)return t?{x:s.x,y:0}:{x:0,y:s.y};const l=Ht(r);return{x:s.x+r.scrollLeft*l,y:s.y+r.scrollTop*l}}const uy={x:0,y:0,sx:1,sy:1,alpha:1};function rl(r){const{ride:e}=r;if(!e)return{...uy,...r.element.isConnected&&Zn(r.element)};const t=performance.now(),{live:i,window:n,ref:a,rest:o,size:s}=e;if(t-i.at<3||!a.isConnected)return i;const[l,h]=[n.getBoundingClientRect(),a.getBoundingClientRect()];if(i.at=t,!h.width||!h.height)return i.alpha=0,i;const u={x:h.left-l.left-o.x,y:h.top-l.top-o.y,sx:1,sy:1,alpha:1};if(e.alone){const[c,d]=[h.width/s.w,h.height/s.h];Math.abs(c-1)>.004&&(u.sx=c),Math.abs(d-1)>.004&&(u.sy=d);const{opacity:p,visibility:f}=Qn(a);u.alpha=f==="visible"?parseFloat(p):0}return(Math.abs(u.x-i.x)+Math.abs(u.y-i.y)>.2||Math.abs(u.alpha-i.alpha)>.01||Math.abs(u.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,u)}const fu=({ride:r})=>!!r&&performance.now()-r.moved<170&&performance.now()-r.began<ry;function al({x:r,y:e,w:t,h:i},n){const a=rl(n),o=n.ride?.slides[0]??{x:0,y:0};return{x:o.x+(r-o.x)*a.sx+a.x,y:o.y+(e-o.y)*a.sy+a.y,w:t*a.sx,h:i*a.sy}}const ol=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)};function mu(r){let e=r;for(;e.on?.ride;)e=e.on;return e}function dy(r,e){const t=al(mu(r),e),{box:i}=e,[n,a]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:o,alpha:s}=rl(e);return ol(.6,.95,Math.max(0,n)*Math.max(0,a)/(t.w*t.h||1))*ol(.9,.995,o)*ol(.6,.98,s)}const gu=(r,e)=>{const t=e.on?.top??0;return t+(r.top-t)*dy(r,e)},za=new Map,Ha=new Set;function sl(r){if(!za.has(r)){za.set(r,null);const e=py(r).then(t=>{za.set(r,t)},()=>{});Ha.add(e),e.finally(()=>Ha.delete(e))}return za.get(r)}async function vu(r){return Ha.size?(await Promise.race([Promise.all(Ha),new Promise(e=>setTimeout(e,r))]),!0):!1}async function py(r){const e=await fetch(r,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,n)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=n,a.readAsDataURL(t)})}const fy="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class my{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const o of i.querySelectorAll(n))this.raised.set(o,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",o=i>=34&&[...e.childNodes].some(s=>s.nodeType===3&&s.data.trim().length>1);return!n&&!(a&&i>=15||o)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches(fy)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const o=this.guess(e,t,i,n,a);if(!o||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let s=0;for(let l=a;l;l=l.on)s++;return s>2?null:[o[0],o[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:o},s){const{w:l,h}=i,u=n||a||o,c=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(h>640||c||l<10||h<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||h<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,h)*.4||t.borderTopLeftRadius==="50%"?7:s?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?u?["field",3]:null:!u||t.display==="inline"?null:d&&h<=84&&l<=460?["button",h<26?3:5]:h<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:l<=96&&h<=96?Math.abs(l-h)<16?["tile",4]:null:l>=90&&h>=40?l/h>24?null:["card",s?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const ll=60,di=[0,0,0,0],vn="dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]",gy="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",vy='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',hl="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",ct=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function pi(r){const e=[];let t=0,i=0,n="";for(let a=0;a<r.length;a++){const o=r[a];o==="\\"?a++:n?n=o===n?"":n:o==='"'||o==="'"?n=o:o==="("?t++:o===")"?t--:o===","&&!t&&(e.push(r.slice(i,a).trim()),i=a+1)}return e.push(r.slice(i).trim()),e}const Va=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,Wa=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function xu(r,e){const t=r&&(r.on?Ne.doc.querySelector(r.on):Ne.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),Ne.doc.adoptedStyleSheets=[...Ne.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),be(t).color,Ne.doc.adoptedStyleSheets=Ne.doc.adoptedStyleSheets.filter(a=>a!==n)}}const Bt={at:null};function xy(r,e,t){const i=Math.min(...r.map(c=>c.reach.from)),n=Math.max(...r.map(c=>c.reach.to)),a=r.some(c=>c.anchor()),o=Math.abs(i+n-e)/2,s=!a&&o<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(s-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(s-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(s-i,n-s)+40)*2)),h=Math.round(a?s-l/2:Math.min(e-l,Math.max(0,s-l/2)));if(a||Bt.at?.view!==e)return{left:h,width:l};if(Bt.at.loose&&l<Bt.at.width*.94)return{left:h,width:l};if(!a&&o<e*.12){const c=Math.max(l/2,e/2-Bt.at.left,Bt.at.left+Bt.at.width-e/2);return{left:Math.round(e/2-c),width:Math.round(c*2)}}const u=Math.min(h,Bt.at.left);return{left:u,width:Math.max(h+l,Bt.at.left+Bt.at.width)-u}}function yy(r,e){const t=[],i=new Map;Fx();for(const p of r){Ur(p.doc);const{dark:f}=p.settings,x=ey(p.doc),g=xu(f,()=>{const m=p.first?My(p.scroller):null,v=_y(p.scroller).filter(_=>_!==m?.hung),S=Ru(v,m,p.scroller);try{const _=new jl(p,e,x);return i.set(_,v),_.lane=m,_.collect()?_:null}finally{S()}});if(g)t.push(g);else if(p.first)return null}const n=r[0].scroller.width,{left:a,width:o}=xy(t,n,r[0].settings.width);let s=0;const l=t.map(p=>{Ur(p.source.doc);const f=Ru(i.get(p),p.lane,p.source.scroller);try{const x=p.finish(o,a,s);return s=x.to,x}finally{f()}}),h=p=>l.flatMap(f=>f[p]),u=[];for(const p of l){const f=u.length;u.push(...p.links);const x=p.ops.flatMap(({mover:g})=>g?.ride?[...g.ride.solids,...g.ride.cuts]:[]);for(const g of[...p.solids,...p.cuts,...p.notes,...x])g.link>=0&&(g.link+=f)}const c={ops:h("ops"),solids:h("solids"),cuts:h("cuts")};up(c);let d=h("sections");for(;d.length>16;)d=d.filter((p,f)=>f%3!==2);return{left:a+t[0].anchor(),width:o,height:s,gutter:n>=768?24:8,parts:l.map(({from:p,to:f,background:x,doc:g,shift:m})=>({from:p,to:f,background:x,doc:g,shift:m})),background:l[0].background,ground:l[0].ground,...c,links:u,sections:d,notes:h("notes"),find:p=>{for(const f of l){const x=f.find(p);if(x)return x}return null},remarks:h("remarks"),scene:l.some(p=>p.scene),known:l[0].known}}const yu=new WeakMap;function _u({root:r}){const e=r.getElementsByTagName("*"),t=yu.get(r);if(t&&t.of===e.length&&performance.now()-t.at<(t.of>6e3?8e3:40))return t.found;const{defaultView:i}=r.ownerDocument,n=[...e].filter(a=>/sticky|fixed/.test(i.getComputedStyle(a).position));return yu.set(r,{of:e.length,at:performance.now(),found:n}),n}let Ga=[];function _y(r){Ga=[];const e=r.top<1;return _u(r).filter(t=>{const i=be(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")&&!(wy(t,r)&&Ga.push(t))})}function wy(r,e){const t=r.getBoundingClientRect();if(t.height<e.view*.7||t.width<e.width*.6)return!1;const i=r.parentElement.getBoundingClientRect().height;return i<t.height+e.view*1.2?!1:[...r.parentElement.children].filter(n=>n!==r&&!/absolute|fixed/.test(be(n).position)).reduce((n,a)=>n+a.getBoundingClientRect().height,t.height)<i*.6}const cl=new Set,Dr=new WeakMap;let wu=0;const Ir=new Set,Jn=new WeakMap;let er=null;const Mu=new WeakMap,bu=72;function My(r){const{width:e,view:t}=r;if(r.inner)return null;const{documentElement:i,body:n}=r.root.ownerDocument,a=r.most<t*.3&&i.scrollWidth>e*1.8&&![i,n].some(s=>/hidden|clip/.test(be(s).overflowX));if(!a&&r.most<t*1.2)return null;const o=Mu.get(r.root);if(o&&o.hung.isConnected&&o.panels.every(s=>s.isConnected))return o;for(const s of a?[n]:_u(r)){const{position:l}=be(s);if(!a&&l!=="fixed"&&l!=="sticky")continue;const h=[...s.querySelectorAll("div,section,article,li,a,main,figure")].flatMap(_=>{const w=_.getBoundingClientRect();return w.width<e*.3||w.height<t*(a?.15:.4)||w.width>e*1.02||w.height>t*1.02||wn(_)?[]:[{one:_,box:w,left:Math.round(w.left)}]}),u=(_,w)=>Math.abs(_.width-w.width)<=w.width*.1&&Math.abs(_.height-w.height)<=w.height*.1&&Math.abs(_.top-w.top)<=4,c=_=>new Set(h.filter(({box:w})=>u(w,_)).map(({left:w})=>w)).size;let[d,p]=[null,0];for(const{box:_}of h.slice(0,40))c(_)>p&&([d,p]=[_,c(_)]);if(!d||p<3)continue;const f=h.filter(({box:_})=>u(_,d)),x=new Map;for(const{one:_,left:w}of f)!x.has(w)&&!f.some(b=>b.left!==w&&_.contains(b.one))&&x.set(w,_);const g=[...x].sort(([_],[w])=>_-w).map(([,_])=>_);if(g.length<3)continue;const m=g.slice(1).map((_,w)=>_.getBoundingClientRect().left-g[w].getBoundingClientRect().left);if(m.some(_=>_<d.width*.9||_>d.width*1.6)||Math.max(...m)*g.length<e*1.8)continue;const v=(r.root.textContent??"").length-(s.textContent??"").length;if(l==="fixed"&&v>(s.textContent??"").length+400||l==="sticky"&&(s.parentElement?.getBoundingClientRect().height??0)<r.height*.7)continue;const S={hung:s,panels:g,to:0};return Mu.set(r.root,S),S}return null}function by(r,e){const t=[],i=r.panels[0].getBoundingClientRect().width/(r.panels[0].offsetWidth*Ht(r.panels[0])||1),n=r.panels[0].offsetWidth*Ht(r.panels[0])<=e.width*1.02,a=n?1:i||1;if(n&&Math.abs(i-1)>.002&&i>.05){const l=r.hung.getAttribute("style");r.hung.style.setProperty("scale",String(1/i),"important"),t.push(()=>l===null?r.hung.removeAttribute("style"):r.hung.setAttribute("style",l))}const o=r.panels[0].getBoundingClientRect();let s=Math.max(bu,Math.min(o.top,160));return r.panels.forEach(l=>{const h=l.getAttribute("style");l.style.setProperty("translate","none","important");const u=l.getBoundingClientRect(),c=Math.max(0,...[...l.children].map(d=>d.getBoundingClientRect()).filter(d=>d.width).map(d=>u.top-d.top));s+=c,l.style.setProperty("translate",`${((e.width-u.width)/2-u.left)/a}px ${(s-e.top-u.top)/a}px`,"important"),s+=u.height+bu,t.push(()=>h===null?l.removeAttribute("style"):l.setAttribute("style",h))}),r.to=s,()=>t.forEach(l=>l())}function Sy(r){const e=[];for(const t of r){cl.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{cl.clear(),e.forEach(t=>t())}}const Su=new WeakMap;function Ey(r){const e=Lr.get(r.root.ownerDocument);if(!e?.isConnected)return null;const t=[e,...e.querySelectorAll("*")].slice(0,600);for(let o=e.parentElement;o;o=o.parentElement)t.push(o);if(r.top<8)return void Su.set(e,new Map(t.map(o=>[o,o.getAttribute("style")])));const i=Su.get(e);if(!i)return null;const n=(o,s)=>s===null?o.removeAttribute("style"):o.setAttribute("style",s),a=t.flatMap(o=>{const s=o.getAttribute("style");return i.has(o)&&i.get(o)!==s?[[o,s]]:[]});for(const[o]of a)n(o,i.get(o));return()=>a.forEach(([o,s])=>n(o,s))}function Eu(r){for(const t of Ir)t.isConnected||Ir.delete(t);const e=r.root.ownerDocument.getAnimations().flatMap(({timeline:t,effect:i})=>t&&!(t instanceof DocumentTimeline)&&i?.target||[]);for(const t of new Set([...Ir,...e,...r.root.querySelectorAll('[style*="opacity"]')])){const{top:i,bottom:n,height:a}=t.getBoundingClientRect(),{opacity:o,position:s}=getComputedStyle(t);Jn.has(t)?parseFloat(o)>.001&&Jn.set(t,1/0):s==="absolute"&&parseFloat(o)<.001&&a>1&&i>=0&&n<=r.view&&Jn.set(t,performance.now()),a>4&&n>0&&i<r.view&&parseFloat(getComputedStyle(t).opacity)>=.95&&Dr.set(t,++wu)}for(const t of new Set([...e,...r.root.querySelectorAll('[style*="translate"],[style*="matrix"]')])){const i=t.getBoundingClientRect();if(i.height<40||i.width<40||i.bottom<-r.view||i.top>r.view*2)continue;const n=Tu(t,i);n!==null&&n>=(ul.get(t)?.shown??.6)&&ul.set(t,{shown:n,x:i.left,y:i.top+r.top})}}const ul=new WeakMap;function Tu(r,e){for(let t=r.parentElement,i=0;t&&i<5&&t!==t.ownerDocument.body;t=t.parentElement,i++){if(!/hidden|clip/.test(be(t).overflowY))continue;const n=t.getBoundingClientRect();return n.height<40?null:Math.max(0,Math.min(e.bottom,n.bottom)-Math.max(e.top,n.top))/Math.min(e.height,n.height)}return null}function Ru(r,e,t){const i=Sy(r),n=e&&by(e,t),a=Ey(t),o=Ty(t);return er=e,()=>{er=null,o?.(),a?.(),n?.(),i()}}const Xa=40,Au=new WeakSet,dl=new Set;function Ty(r){if(r.top<8)return null;const e=i=>getComputedStyle(i).visibility==="hidden"||parseFloat(getComputedStyle(i).opacity)<.95,t=[...dl].filter(i=>i.isConnected&&r.root.ownerDocument===i.ownerDocument||(dl.delete(i),!1)).filter(e).map(i=>{const n=i.getAttribute("style");i.style.setProperty("transition","none","important");const a=i.getAttribute("style");return i.style.setProperty("opacity","1","important"),i.style.setProperty("visibility","visible","important"),()=>{i.setAttribute("style",a),getComputedStyle(i).opacity,n===null?i.removeAttribute("style"):i.setAttribute("style",n)}});return()=>t.forEach(i=>i())}const xn=new WeakMap;class Gt{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const Ry=6,ja={most:110,kept:84,titleMost:52,titleKept:36},Cu=new WeakMap;function Pu(r){const e=r.root.ownerDocument,t=Cu.get(e);if(t!==void 0&&(!t||t.isConnected))return t;let i=null;if(!r.inner&&r.most>200){const n=s=>s.matches("script,style,template,noscript")?0:s.childElementCount?[...s.children].reduce((l,h)=>l+n(h),0):s.textContent.trim().length,a=n(e.body);let o=[...e.body.children];for(let s=0;s<6&&a>80&&!i&&o.length;s++)o=o.filter(l=>n(l)>a*.7),i=o.find(l=>{const{width:h,height:u,top:c}=l.getBoundingClientRect();return be(l).position==="fixed"&&h>r.width*.95&&u>r.view*.9&&Math.abs(c)<8&&!l.matches(vn)})??null,o=o.flatMap(l=>[...l.children]);i&&![...i.querySelectorAll("*")].slice(0,800).some(s=>s.getBoundingClientRect().top>r.view*1.2)&&(i=null)}return Cu.set(e,i),i}const Lr=new WeakMap;class jl{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new my(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Gt(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,n=null){if(this.mover||i.turn||this.movers>=Js||t.position==="fixed")return!1;const a=Zn(e),o=e.getBoundingClientRect();if(!a||o.width<24||o.height<8)return!1;const s=(t.position==="absolute"?i.held:i.clips).filter(x=>!x.turn),[l,h]=[Math.max(-1e4,...s.map(x=>x.x)),Math.max(-1e4,...s.map(x=>x.y))],u={x:l,y:h,w:Math.min(1e6,...s.map(x=>x.x+x.w))-l,h:Math.min(1e6,...s.map(x=>x.y+x.h))-h};if(u.w<8||u.h<8)return!1;const c={element:e,box:u,masks:i.masks,ops:[],on:i.solid};n&&(c.slides=n.slides,this.paged.push(c),this.plates.has(n.window)||this.plates.set(n.window,this.plate(n.slides,u,i)),c.on=this.plates.get(n.window)??i.solid);const d=new Gt(0);if(this.mover=c,this.slid=a,this.place(e,t,this.boxOf(o),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},c.ops=d.flat([]).filter(x=>x.alpha>.02),this.tidy(c.ops),!c.ops.length)return!0;if(u.h>this.scroller.view*1.6){const[x,g]=[Math.min(...c.ops.map(v=>v.y)),Math.max(...c.ops.map(v=>v.y+v.h))],m=Math.max(u.y,x+a.y-160);[u.h,u.y]=[Math.min(u.y+u.h,g+a.y+160)-m,m]}this.movers++;const p=parseInt(t.zIndex),f=new Gt(Number.isNaN(p)?0:p);return(f.z<0?i.context.under:i.context.over).push(f),f.flow.push({...this.common(u,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:di,mover:c}),!0}tidy(e){const t=n=>Math.round(n*64)/64,i=new Set;for(const n of e)for(const a of[n,...n.clips,...n.masks??[],...n.kind==="text"?[...n.lines,n.over]:[]])if(!(!a||i.has(a))){i.add(a);for(const o of["x","y","w","h","baseline"])typeof a[o]=="number"&&(a[o]=t(a[o]))}}rows=new Map;alone=null;ride(e,t,i,n){const a=i.clips.filter(g=>!g.turn),o=this.boxOf(n.window.getBoundingClientRect()),[s,l]=[Math.max(o.x,...a.map(g=>g.x)),Math.max(o.y,...a.map(g=>g.y))],h={x:s,y:l,w:Math.min(o.x+o.w,...a.map(g=>g.x+g.w))-s,h:Math.min(o.y+o.h,...a.map(g=>g.y+g.h))-l};if(this.mover||i.turn||this.movers>=Js||h.w<40||h.h<24)return!1;this.movers++;const{window:u,slides:c,alone:d}=n,p=this.slot(c,h),f=(g,m,v)=>{const S=d?hy(g):()=>{},[_,w]=[u.getBoundingClientRect(),g.getBoundingClientRect()],b=cy(n,g),E=new Gt(0),y={element:d?g:e,box:{...h},masks:i.masks,ops:[],on:i.solid,slides:m};this.mover=y,this.slid={x:w.left-_.left-b.x,y:w.top-_.top-b.y},y.ride={window:u,ref:g,rest:b,alone:d,size:{w:w.width,h:w.height},slides:m.map(L=>this.boxOf(L.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[T,I,A]=[this.solids.length,this.cuts.length,this.links.length];v({...i,clips:[],held:[],masks:void 0,context:E,layer:E}),this.mover=null,this.slid={x:0,y:0},S();for(const L of[...this.solids.slice(T),...this.cuts.slice(I)])L.ride=y;y.ops=E.flat([]).filter(L=>L.alpha>.02);const D=new Set([...y.ride.slides,...this.solids.slice(T),...this.links.slice(A)]);for(const L of D)for(const C of["x","y","w","h"])L[C]=Math.round(L[C]*64)/64;return this.tidy(y.ops),y.ops.length?(this.paged.push({...y,element:e,slides:c,box:d?p:y.ride.slides[0]}),y):null},x=g=>{g&&i.layer.flow.push({...this.common(g.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:di,mover:g})};if(!d)x(f(c[0],c,g=>this.inside(e,t,g)));else{const g=c.map(m=>({mover:f(m,[m],v=>{this.alone=m,this.walk(m,v),this.alone=null}),z:parseInt(be(m).zIndex)||0}));for(const{mover:m}of g.sort((v,S)=>v.z-S.z))x(m)}return!0}slot(e,t){const i=e.map(h=>{const u=this.boxOf(h.getBoundingClientRect()),[c,d]=[Math.max(u.x,t.x),Math.max(u.y,t.y)],p={x:c,y:d,w:Math.max(0,Math.min(u.x+u.w,t.x+t.w)-c),h:Math.max(0,Math.min(u.y+u.h,t.y+t.h)-d)};return{seen:p,much:p.w*p.h*parseFloat(be(h).opacity)}}),n=Math.max(...i.map(h=>h.much)),{x:a,y:o,w:s,h:l}=i.find(h=>h.much>n*.9).seen;return{x:Math.round(a),y:Math.round(o),w:s,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const n=e[0].getBoundingClientRect(),a=p=>{for(let f=p;f;){const[x,g]=[f.getBoundingClientRect(),be(f)];if(x.width<n.width*.85||x.height<t.h*.8)return null;const m=this.surface(g,i.behind);if(m.filled||m.lined||m.shadow)return f;const v=[...f.children].filter(S=>S.getClientRects().length);f=v.length===1?v[0]:void 0}return null},o=e.map(a);if(!o[0])return null;const s=p=>{if(!p)return"";const f=be(p),{width:x,height:g}=p.getBoundingClientRect();return[Math.round(x),Math.round(g),f.backgroundColor,f.backgroundImage,f.border,f.borderRadius,f.boxShadow,f.opacity].join("|")};if(o.some(p=>s(p)!==s(o[0])))return null;const[l,h]=[be(o[0]),o[0].getBoundingClientRect()],u={x:t.x+h.left-n.left,y:t.y+h.top-n.top,w:h.width,h:h.height},[c,d]=[{...i},$a(l,u)];this.raise(o[0],l,u,d,c,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,u,d,c,o[0]);for(const p of o)this.faces.add(p);return c.solid===i.solid?null:c.solid}lies(e){const t=this.boxOf(e.getBoundingClientRect());this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(o=>o.element.contains(e)),n=i?.slides.find(o=>o.contains(e));if(!i||!n)return t;const a=this.boxOf(n.getBoundingClientRect());return i.ride?.alone&&a.w&&([t.w,t.h]=[t.w/a.w*i.box.w,t.h/a.h*i.box.h]),{...t,x:i.box.x+t.x-a.x,y:i.box.y+t.y-a.y}}beats(e){if(this.mover||this.movers>=Ry||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=Js||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const a=Math.min(40,10+n.h*.5),o=[...t.position==="absolute"?i.held:i.clips].filter(S=>!S.turn),[s,l]=[Math.max(n.x-a,...o.map(S=>S.x)),Math.max(n.y-a,...o.map(S=>S.y))],h={x:s,y:l,w:Math.min(n.x+n.w+a,...o.map(S=>S.x+S.w))-s,h:Math.min(n.y+n.h+a,...o.map(S=>S.y+S.h))-l};if(h.w<4||h.h<4)return!1;const{source:u,pictures:c,moving:d}=this,p={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let f=null;const x={element:e,box:h,at:{...n},masks:i.masks,ops:[],on:i.solid,again:()=>(Ur(u.doc),f??=new jl(u,c,d),xu(u.settings.dark,()=>f.part(e,p)))},g=new Gt(0);this.mover=x,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:g,layer:g},{...i,context:g,layer:g},t.position!=="static",t.position==="absolute"),this.mover=null,x.ops=g.flat([]),this.movers++;const m=parseInt(t.zIndex),v=new Gt(Number.isNaN(m)?0:m);return(v.z<0?i.context.under:i.context.over).push(v),v.flow.push({...this.common(h,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:di,mover:x}),!0}drawing(e,t){if(!this.drawn)return ku(e,t);const i=`${be(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const a=ku(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=be(e),n=this.boxOf(e.getBoundingClientRect()),a=new Gt(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...n},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",i.position==="absolute"),{ops:a.flat([]).filter(o=>o.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const{view:e}=this.scroller;this.scroller.height>e*ll&&this.source.first&&this.source.last&&(this.span={from:-e*ll*.3,to:e*ll*.5});const t={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,t),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(t),this.raw=this.page.flat([]),this.reach=this.across(),this.menus.length&&this.lay(),this.hangs.length&&this.hang();const{width:i,height:n}=this.scroller;for(const o of this.raw)o.kind!=="fill"||o.paint.includes("gradient(")||o.masks||o.alpha<1||o.turn||o.element&&(Fi.has(o.element)||be(o.element).position==="fixed")||o.w<i*.97||o.h<n*.92||o.clips.some(s=>s.h<n*.92)||(this.background=yn(o.paint,this.background));const a=this.raw.filter(o=>o.kind==="fill"&&!o.paint.includes("gradient(")&&Du(o.paint)&&!o.masks&&o.alpha===1&&!o.turn&&!o.mover&&o.h>n*.92&&o.w>120&&o.w<i*.97);for(const{paint:o}of a)a.filter(s=>s.paint===o).reduce((s,l)=>s+l.w,0)>i*.96&&(this.background=o);return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==Ne.doc.body;i=i.parentElement)for(const n of i.parentElement.children){const a=n.getBoundingClientRect();n===i||a.height<8||a.top>=60||(a.height<180&&a.width>200?(this.offset.y=this.tucked(n,a),this.walk(n,e),this.offset.y=0):a.height>this.scroller.view*.9&&this.behind(n,a,e))}this.offset.y=t}behind(e,t,i){const{scroller:n}=this,a=t.width>120&&t.width<n.width*.4,o=t.width>n.width*.97;if(!a&&!(o&&!e.matches(vn)&&this.free()))return;const s=new Gt(o?-1:0);(o?i.context.under:i.context.over).push(s),this.pinned=!0;const l=this.solids.length;this.walk(e,{...i,context:s,layer:s}),this.pinned=!1;for(const u of[...s.flat([]),...this.solids.slice(l)])this.outside.add(u);if(o){const u=Math.round(n.view*.3),c=s.flat([]).at(-1),d=Lt(this.background).map(p=>Math.round(p*255)).join(" ");c&&s.over.push(Object.assign(new Gt(1e9),{flow:[{...c,kind:"fill",x:0,y:n.view-u,w:n.width,h:u+1,clips:[],masks:void 0,alpha:1,turn:null,filter:"",blend:"",r:di,mover:void 0,paint:`linear-gradient(rgb(${d} / 0), rgb(${d}))`}]}))}const h=!/fixed|absolute/.test(be(e).position);if(a&&h)for(const u of s.flat([]))u.kind==="fill"&&u.h>n.view*.9&&u.x<t.left+2&&u.w>t.width-2&&(u.h=Math.max(u.h,n.height))}held=[];outside=new Set;free(){const{scroller:e}=this;return!this.page.flat([]).some(t=>t.alpha>.2&&t.y<e.view*.6&&t.y+t.h>100&&t.w>40&&t.h>8&&t.kind!=="shadow"&&!(t.kind==="fill"&&(ct(t.paint)||/gradient\(.*[, /]0\)/.test(t.paint))))}span=null;lane=null;banner=[];row=new Set;bar(e,t){const i=this.raw.filter(c=>c.kind!=="shadow"&&c.alpha>.1&&c.y>=t&&c.y+c.h<t+130&&c.w<this.scroller.width*.5).filter(c=>c.kind==="text"||c.kind==="image"||c.kind==="ring"),n=[i.filter(c=>c.x<8),i.filter(c=>c.x+c.w>e-8)].map((c,d)=>{if(!c.some(g=>d?g.x+g.w>e+2:g.x<-2))return null;const p=new Set(c);for(const g of p)for(const m of i)Math.max(g.x-m.x-m.w,m.x-g.x-g.w)<48&&m.y<g.y+g.h&&m.y+m.h>g.y&&p.add(m);const f=[...p],x={x:Math.min(...f.map(g=>g.x)),y:Math.min(...f.map(g=>g.y)),w:0,h:0};return x.w=Math.max(...f.map(g=>g.x+g.w))-x.x,x.h=Math.max(...f.map(g=>g.y+g.h))-x.y,{box:x,by:d?e-28-x.x-x.w:28-x.x,group:p}}),[a,o]=n;if(!a&&!o)return;const s=i.filter(c=>!a?.group.has(c)&&!o?.group.has(c)&&c.x<e&&c.x+c.w>0),l=n.filter(c=>c!==null),[h,u]=[a?28+a.box.w+20:0,o?e-28-o.box.w-20:e];if(!(h>u||s.some(c=>l.some(({box:d})=>c.y<d.y+d.h&&c.y+c.h>d.y)&&(c.x<h-20||c.x+c.w>u+20))))for(const{box:c,by:d}of l){const p=new Set,f=x=>x.x>c.x-26&&x.x+x.w<c.x+c.w+26&&x.y>c.y-26&&x.y+x.h<c.y+c.h+26;this.each(this.raw,x=>{f(x)&&p.add(x)},x=>x);for(const x of p)x.x+=d}}finish(e,t,i){const{settings:n,scroller:a,scope:o,source:s}=this,l=this.boxOf(o.getBoundingClientRect());let h=Math.round(o===a.root?this.lane?.to??a.height:l.y+l.h),u=s.first||o===a.root?0:l.y;const c=s.first&&!s.last&&a.most<4;if(!s.first||!s.last){const w=this.raw.filter(y=>y.alpha>.1&&(y.kind==="text"||y.kind==="ring"||y.kind==="image"&&y.h<a.view*.9)),[b,E]=[Math.min(...w.map(y=>y.y)),Math.max(...w.map(y=>y.y+y.h))];(!s.first||c)&&Number.isFinite(b)&&(u=Math.max(u,b-72)),Number.isFinite(E)&&(h=Math.min(h,Math.round(E+(s.last?48:72))))}const d=i-Math.round(u);this.shift(this.raw,Math.round(t+this.anchor()),d),h+=this.extra;let p=s.first&&!c?h+d:this.fold(i,h+d);const f=this.banner.filter(w=>w.w>e&&this.scenery(w)).map(w=>({...w}));for(const w of this.banner){if(w.w<=e)continue;const b=(e-24)/w.w;if(f.some(y=>Math.abs(y.y-w.y)<40&&Math.abs(y.h-w.h)<80)){w.x=(e-w.w)/2;continue}const E=w.y+w.h;Object.assign(w,{x:12,w:w.w*b,h:w.h*b}),s.last&&E>p-40&&!this.raw.some(y=>y!==w&&y.alpha>.1&&(y.kind==="text"||y.kind==="image")&&y.y+y.h>w.y+w.h)&&(p=Math.round(Math.max(w.y+w.h+24,p-(E-w.y-w.h))))}s.first&&a.width>=768&&this.bar(e,i);const[x,g]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],m=this.raw.filter(w=>a.width>=768&&w.kind!=="fill"&&w.w<220&&w.h<220&&!this.row.has(w)&&(w.x+w.w<=x+1||w.x>=g-1)),v=new Set(m.filter(w=>w.x<-2||w.x+w.w>e+2)),S=[...v];for(const w of v)for(const b of m)Math.max(w.x-b.x-b.w,b.x-w.x-w.w)<30&&Math.max(w.y-b.y-b.h,b.y-w.y-w.h)<24&&v.add(b);if(v.size>S.length*2)for(const w of[...v])S.includes(w)||v.delete(w);const _=this.raw.filter(w=>w.x<e&&w.x+w.w>0&&w.y<p&&w.y+w.h>i&&!v.has(w));if(this.cuts=this.cuts.filter(w=>!v.has(w.op)),!s.first||!s.last){const w={x:-10,y:i,w:e+20,h:p-i,r:di,turn:null};for(const b of _)(b.y<i||b.y+b.h>p)&&(b.clips=[...b.clips,w])}return this.under(),this.level(e,i,p),{from:i,to:p,shift:d,doc:s.doc,background:this.background,ground:Lt(this.background),ops:_,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(o,e,i,p),notes:n.names===!1?[]:this.notes(o,e),find:w=>{const b=s.doc.querySelector(w),E=b&&this.boxOf(b.getBoundingClientRect());return E&&E.w>0?E:null},remarks:this.remarks,scene:this.staged||Ga.length>0,known:this.span&&{from:a.top+this.span.from,to:a.top+this.span.to}}}scenery(e){const t=e.live&&ir(e.live)?e.live:this.pictures.get(e.src);if(!t)return!e.live&&!!e.src&&!/svg/.test(e.src.slice(0,60))&&!/\.svg/.test(e.src);const i=24,n=Object.assign(document.createElement("canvas"),{width:i,height:i}).getContext("2d",{willReadFrequently:!0});try{n.drawImage(t,0,0,i,i);const{data:a}=n.getImageData(0,0,i,i);let o=0;for(let l=3;l<a.length;l+=4)a[l]>90&&o++;const s=Array.from({length:i},(l,h)=>[h*i,h*i+i-1]).flat().filter(l=>a[l*4+3]>90).length;return o>i*i*.55||o>i*i*.4&&s>i}catch{return!1}}ground(e){for(let i=e;i;i=i.parentElement){const n=be(i).backgroundColor;if(!ct(n))return n}const t=be(Ne.doc.body).backgroundColor;return ct(t)?be(Ne.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen||this.staged)return{from:0,to:e};let t=[];for(const v of this.raw){if(v.alpha<.25||v.w>e*.9||v.y+v.h<=0||v.kind==="image"&&v.live?.tagName==="CANVAS"&&!v.live.hasAttribute("width")&&v.live.width===300&&v.live.height===150||v.kind!=="text"&&v.kind!=="image"&&v.kind!=="ring"&&!v.mover)continue;const S=v.turn?Lu(v,v.turn):v;let[_,w]=[S.x,S.x+S.w];for(const E of v.clips.map(y=>y.turn?Lu(y,y.turn):y))[_,w]=[Math.max(_,E.x),Math.min(w,E.x+E.w)];if(w-_<2)continue;const b=v.kind==="ring"||v.clips.some(E=>this.frames.has(E))?0:Math.min(v.h,400)*(w-_);t.push({from:_,to:w,y:v.y,much:b,text:v.kind==="text",op:v,off:v.h>24&&(v.mover?.ride?v.mover.ride.slides.some(E=>E.x+E.w>e+8):!v.mover&&v.x+v.w>e+8)&&w>e-2})}if(!t.length)return{from:0,to:e};if(this.scroller.most<4&&this.source.last&&this.raw.some(v=>(v.kind==="image"||v.mover)&&v.alpha>.4&&v.w>e*.6&&v.h>this.scroller.view*.6))return{from:0,to:e};const i=t.filter(v=>v.op.alpha>.4&&v.op.h>6);if(this.scroller.most<4&&this.source.last&&i.some(v=>v.from<e*.12)&&i.some(v=>v.to>e*.88))return{from:0,to:e};const n=this.source.last&&this.source.first&&this.scroller.most<this.scroller.view*.3?0:.02,a=(v,S)=>{let _=0;const w=v.reduce((E,y)=>E+y.much,0),b=[...v].sort((E,y)=>S(E)-S(y));return S(b.find(E=>(_+=E.much)>w*n)??b[0])},o=t.filter(v=>v.off);let s=null;if(o.length){const v=E=>o.some(y=>E.y+E.op.h>y.y-4&&E.y<y.y+y.op.h+4),S=t.filter(E=>!v(E)),_=S.filter(E=>E.text&&E.from<Math.min(...o.map(y=>y.from))-110),[w,b]=_.length?[a(_,E=>E.from),-a(_,E=>-E.to)]:[0,e];if(_.length>3&&Math.abs(w+b-e)/2<e*.1){const E=I=>(I.from>b||I.to<w)&&o.some(A=>I.y>A.y&&I.y<A.y+A.op.h+260);this.row=new Set(t.filter(I=>v(I)||E(I)).map(I=>I.op)),t=S.filter(I=>!E(I));const y=Math.min(...o.map(I=>I.op.mover?.ride?Math.max(0,...I.op.mover.ride.slides.slice(0,1).map(A=>A.x)):I.from)),T=w-y;y>40&&T>60&&T<(b-w)*.4&&(s=[y-24,b+T+24])}}const l=t.filter(v=>v.text),h=l.length?-a(l,v=>-v.to)-a(l,v=>v.from):e;this.banner=this.raw.filter(v=>v.kind==="image"&&v.y>this.scroller.height-this.scroller.view&&v.w>h*1.35&&Math.abs(v.x+v.w/2-e/2)<20);for(const v of this.banner){const S=t.findIndex(_=>!_.text&&_.y===v.y&&_.to-_.from>h);S>=0&&t.splice(S,1)}let[u,c]=[a(t,v=>v.from),-a(t,v=>-v.to)];const d=[];let p=null;for(const v of[...t].sort((S,_)=>S.y-_.y||S.from-_.from))v.text?p&&Math.abs(v.y-p.y)<2&&v.from>=p.to-4&&v.from-p.to<p.h*.6?p.to=Math.max(p.to,v.to):d.push(p={from:v.from,to:v.to,y:v.y,h:v.op.h}):d.push(v);for(let v=0;v<3;v++)for(const S of d)S.from<u&&S.to>u+20&&(u=S.from),S.to>c&&S.from<c-20&&(c=S.to);for(const v of t)v.text&&v.op.h>90&&v.op.alpha>.5&&v.to<e+2&&v.from>-2&&([u,c]=[Math.min(u,v.from-24),Math.max(c,v.to+24)]);s&&([u,c]=[Math.min(u,s[0]),Math.max(c,s[1])]);const[f,x]=[u,c],g=v=>v<160||v>this.scroller.height-160?e*.06:4;for(const v of t)v.from<u&&v.from>f-g(v.y)&&(u=v.from),v.to>c&&v.to<x+g(v.y)&&(c=v.to);for(const v of this.raw)v.kind!=="fill"||v.alpha<.5||v.w<160||v.h<160||v.w>e*.5||v.x>=u&&v.x+v.w<=c||v.paint.includes("gradient(")||yn(v.paint,this.background)===yn(this.background,this.background)||t.filter(S=>S.text&&S.from>=v.x&&S.to<=v.x+v.w&&S.y>=v.y&&S.y<=v.y+v.h).length>3&&([u,c]=[Math.min(u,v.x),Math.max(c,v.x+v.w)]);c-u<e*.98&&this.banner.push(...this.raw.filter(v=>v.kind==="image"&&!!v.live&&!this.banner.includes(v)&&v.live.tagName==="CANVAS"&&v.w>e*.95&&v.h<this.scroller.view*.9&&v.y+v.h>this.scroller.height-160&&!l.some(S=>S.y>v.y&&S.y<v.y+v.h)));const m=this.anchor();return{from:Math.max(0,u)-m,to:Math.min(e,c)-m}}stays(e){if(e===this.scroller.root||e===Pu(this.scroller))return!0;if(!this.source.first||this.scroller.most>=4&&!this.staged)return!1;if(this.source.last&&this.onScreen)return!0;const t=i=>i.matches(vn)&&!(i.matches("[aria-live],[role=status]")&&i.textContent.trim()&&!i.matches("[class*=toast i]"))&&be(i).display!=="none";return!t(e)&&![...e.children].some(t)}get onScreen(){return this.wholly()}get staged(){return this.scene??=(()=>{const{scroller:e}=this;if(e.inner||e.most<e.view||!this.source.last)return!1;const t=Ne.doc.createTreeWalker(this.scope,1,n=>be(n).position==="fixed"||be(n).display==="none"?2:1);let i=0;for(let n=t.nextNode(),a=0;n;n=t.nextNode()){if((n.matches("img,video,canvas,svg,iframe")||[...n.childNodes].some(o=>o.nodeType===3&&o.data.trim()))&&!n.matches("script,style,noscript,template")){const{width:o,height:s}=n.getBoundingClientRect();if(o>4&&s>4&&++i>4)return!1}if(++a>4e3)return!1}return[...this.scope.querySelectorAll("*")].some(n=>{if(be(n).position!=="fixed")return!1;const{width:a,height:o}=n.getBoundingClientRect(),s=l=>{const h=l.getBoundingClientRect();return h.width>40&&h.height>8&&(h.left>e.width*2||h.right<-e.width||h.top>e.view*2||h.bottom<-e.view)};return a>e.width*.9&&o>e.view*.9&&!!n.textContent.trim()&&![...n.querySelectorAll("*")].slice(0,600).some(s)})})()}scene;wholly(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(be(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=o=>{!o||n.has(o)||(n.add(o),t(o))};for(const o of e.flatMap(s=>s.mover?[s,...s.mover.ops]:[s]))if(a(o),o.mover&&(a(o.mover.box),a(o.mover.at??null),o.mover.masks?.forEach(a),o.mover.ride?.slides.forEach(a)),o.clips.forEach(a),o.masks?.forEach(a),o.kind==="text"){a(o.over),o.baseline=i(o.baseline);for(const s of o.lines)s.y=i(s.y)}this.solids.forEach(a),this.links.forEach(a);for(const{box:o}of this.paged)a(o);for(const o of this.cuts)a(o.op),o.cy=o.op.y+o.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(l=>l.lift>=3).map(l=>l.op)),n=this.raw.filter(l=>l.alpha>.1&&l.y<t&&l.y+l.h>e&&(l.kind==="text"||l.h<this.scroller.view*.5||l.kind==="image"&&l.w<this.scroller.width*.9)).map(l=>({top:l.y,bottom:l.y+l.h,title:i.has(l)})).sort((l,h)=>l.top-h.top),a=[];let o=e,s=!1;for(const l of n){const[h,u]=s?[ja.titleMost,ja.titleKept]:[ja.most,ja.kept];l.top-o>h&&a.push({at:o+u/2,by:l.top-o-u}),l.bottom>o&&([o,s]=[l.bottom,l.title])}return a.length?(this.folded=l=>a.reduce((h,{at:u,by:c})=>h-Math.min(c,Math.max(0,l-u)),l),this.each(this.raw,l=>{const h=this.folded(l.y);l.h=this.folded(l.y+l.h)-h,l.y=h},this.folded),this.folded(t)):t}folded=e=>e;under(){const e=new Map(this.raw.map((o,s)=>[o,s])),t=this.raw.filter(o=>o.kind==="fill"&&!o.mover&&o.w*o.h>4e3&&o.alpha>.9&&!o.turn&&Du(o.paint));if(!t.length)return;const i=(o,s,l,h)=>t.some(u=>{if(e.get(u)<=s||h&&(!u.element||h.contains(u.element)))return!1;let[c,d,p,f]=[u.x,u.y,u.x+u.w,u.y+u.h];for(const m of u.clips)[c,d,p,f]=[Math.max(c,m.x),Math.max(d,m.y),Math.min(p,m.x+m.w),Math.min(f,m.y+m.h)];const x=Math.min(p,o.x+o.w)-Math.max(c,o.x),g=Math.min(f,o.y+o.h)-Math.max(d,o.y);return x>0&&g>0&&x*g>o.w*o.h*l});this.cuts=this.cuts.filter(o=>o.ride||!i(o.op,e.get(o.op)??1/0,.4));const n=new Map;this.raw.forEach((o,s)=>o.element&&!n.has(o.element)&&n.set(o.element,s));const a=new Map(this.solids.map(o=>[o,null]));for(const o of n.keys()){const s=this.solidOf.get(o);s&&a.get(s)===null&&a.set(s,o)}this.solids=this.solids.filter(o=>{const s=a.get(o);return o.ride||!s||!i(o,n.get(s),.85,s)})}level(e,t,i){const n=c=>!!c.ride||c.x>=-1&&c.x+c.w<=e+1&&c.y>=t-1&&c.y+c.h<=i+1;this.links=this.links.map(c=>c.y+c.h>t&&c.y<i?c:{...c,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),o=this.solids.filter(c=>c.kind==="cell"),[s,l]=[Math.min(...o.map(c=>c.lift)),Math.max(...o.map(c=>c.lift))];for(const c of this.solids)c.kind==="cell"&&(c.lift=l-s<.02?0:this.pieces.cell((c.lift-s)/(l-s),c.w)),c.lift*=a;for(const c of this.cuts)c.lift*=a;this.solids=this.solids.filter(c=>c.lift>.3&&n(c));const h=new Set(this.solids),u=c=>{for(;c&&!h.has(c);)c=c.on;return c};for(const c of this.solids){const d=c.on=u(c.on);c.base=d?.top??0,c.top=Math.round((c.base+c.lift)*4)/4,c.cy=d?.cy??c.y+c.h/2,c.delay=d?.delay??c.x/e*.8}this.cuts=this.cuts.filter(c=>c.ride||n(c.op));for(const c of this.cuts)c.on=u(c.on),c.on?Object.assign(c,{cy:c.on.cy,delay:c.on.delay}):c.delay=c.op.x/e*1.1;for(const c of[...this.solids,...this.cuts]){if(!c.ride)continue;const{box:d,ride:p}=c.ride;c.cy=c.ride.on?.cy??d.y+d.h/2,c.delay=c.ride.on?.delay??Math.min(.5,c.delay),"op"in c?p.cuts.push(c):p.solids.push(c)}this.solids=this.solids.filter(c=>!c.ride),this.cuts=this.cuts.filter(c=>!c.ride)}styleOf(e){const t=be(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(n,a)=>{if(typeof a=="string"&&a in i)return i[a];if(a==="webkitTextFillColor"&&i.color&&n.webkitTextFillColor===n.color)return i.color;const o=Reflect.get(n,a,n);return typeof o=="function"?o.bind(n):o}}):t}walk(e,t){if(pp(e)||Na.has(e)||e.matches(gy)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const{position:n}=i,a=this.mover?null:tl(e,i),o=xn.has(e)&&e.matches("header,nav,:has(header,nav)");if(!(er&&er.hung.contains(e)&&er.panels.some(f=>e.contains(f)))&&(a||this.moving.slides.has(e)&&!o)&&!this.rows.has(e)&&this.slide(e,i,t,a)||(Ox(e)||this.beats(e))&&this.patch(e,i,t))return;const s={...t};(this.moving.idle.has(e)||wn(e)&&[...this.moving.idle,...this.moving.slides].some(f=>e.contains(f)))&&(s.idle=!0);const l=e.getBoundingClientRect();if(this.span&&l.height>0&&(l.top>this.span.to||l.bottom<this.span.from)&&n!=="fixed")return;const h=this.boxOf(l);if((n==="sticky"||cl.has(e))&&l.height<160&&l.width>200&&!e.childElementCount&&!e.textContent.trim())return;const u=n!=="static",c=n==="absolute"||n==="fixed";u&&n!=="fixed"&&this.scroller.top<8&&l.top<60&&l.bottom>4&&l.height<180&&l.width>this.scroller.width*.6&&xn.set(e,l.top);const d=n==="relative"&&i.transform!=="none"&&xn.has(e)?xn.get(e)-l.top-this.scroller.top:0;if(d>4&&d<=l.height+4){const f=this.offset.y;this.offset.y+=d,this.place(e,i,this.boxOf(l),s,t,u,c),this.offset.y=f;return}const p=!this.mover&&ul.get(e);if(p&&!s.turn&&!this.inWindow(e.parentElement??e)&&Tu(e,l)===0){const{slid:f}=this;this.slid={x:f.x+l.left-p.x,y:f.y+l.top+this.scroller.top-p.y},this.place(e,i,this.boxOf(l),s,t,u,c),this.slid=f;return}if(n==="fixed"&&!this.framing&&er?.hung!==e&&!this.stays(e)){if(this.pinned)return this.place(e,i,h,s,t,u,c);if(this.opens(e,l)){const m=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(l),s,t,u,c),this.pinned=!1,this.offset.y=m;return}if(this.revealed(e,l)){const m=this.offset.y;this.offset.y=this.scroller.height-this.scroller.view,this.pinned=!0,this.place(e,i,this.boxOf(l),s,t,u,c),this.pinned=!1,this.offset.y=m;return}if(this.pinnedUp(e,l))return void this.hangs.push([e,s]);if(this.leads(e,i,l))return void this.menus.push([e,s]);const f=l.top+this.tucked(e,l),x=l.width>=16&&l.height>=16&&l.height<=120&&i.pointerEvents!=="none"&&(e.matches("a,button,img,svg")||!!e.querySelector("a,button"))&&l.left>=0&&l.right<=this.scroller.width;if(e.matches(Nu)||e.childElementCount<3&&e.querySelector(`:scope>:is(${Nu})`)){if(l.width<8||l.height>this.scroller.view*.9)return;const m=this.offset.y;[...Ne.doc.querySelectorAll("[aria-expanded=true]")].some(v=>{for(let S=v;S;S=S.parentElement)if(be(S).position==="fixed")return!0;return!1})&&(this.offset.y=0),this.place(e,i,this.boxOf(l),s,t,u,c),this.offset.y=m;return}if(f>60||l.height>180&&!Au.has(e)||l.width<200&&!x||i.visibility==="hidden"||!this.source.first)return;Au.add(e),this.scroller.top<8&&parseFloat(i.opacity)>=.95&&dl.add(e),this.held.push(e);const g=this.offset.y;this.offset.y=this.tucked(e,l),h.y=l.top+this.offset.y,this.place(e,i,h,s,t,u,c),this.offset.y=g;return}this.place(e,i,h,s,t,u,c)}pinnedUp(e,t){if(!this.source.first||!this.source.last||this.scroller.width<768||t.width<60||t.height<60||e.matches(vn)||e.textContent.trim().length>60)return!1;const i=[e,...e.querySelectorAll("img,svg")].filter(a=>a.matches("img,svg")).map(a=>a.getBoundingClientRect()),n=i.filter(({width:a,height:o,left:s,right:l})=>a>=56&&o>=56&&a<this.scroller.width*.25&&(l<this.scroller.width*.3||s>this.scroller.width*.7));return n.length>0&&n.length>=i.length*.5}hangs=[];hang(){const e=this.offset.y;this.offset.y=0;for(const[t,i]of this.hangs){const n=new Gt(0),a=[this.solids.length,this.cuts.length,this.links.length];this.pinned=!0,this.walk(t,{...i,clips:[],held:[],masks:void 0,context:n,layer:n}),this.pinned=!1;const o=n.flat([]),s=o.filter(h=>(h.kind==="image"||h.kind==="text")&&h.alpha>.1),l=s.some(h=>this.raw.some(u=>u.kind==="text"&&u.alpha>.3&&u.x<h.x+h.w&&u.x+u.w>h.x&&u.y<h.y+h.h&&u.y+u.h>h.y));if(!s.length||l){this.solids.length=a[0],this.cuts.length=a[1],this.links.length=a[2];continue}this.page.over.push(n),this.reach={from:Math.min(this.reach.from,...s.map(h=>Math.max(0,h.x-24))),to:Math.max(this.reach.to,...s.map(h=>Math.min(this.scroller.width,h.x+h.w+24)))};for(const h of o)this.row.add(h)}this.offset.y=e,this.raw=this.page.flat([])}revealed(e,t){const{view:i,width:n,most:a}=this.scroller;return!this.source.last||a<40||t.top<i*.12||t.height<90||t.width<n*.9||t.bottom<i-2||t.bottom>i+40||e.matches(vn)?!1:[...e.parentElement?.children??[]].some(o=>{const{marginBottom:s,paddingBottom:l,position:h}=be(o);return o===e||h==="fixed"?!1:Math.abs(parseFloat(s)-t.height)<t.height*.15||Math.abs(parseFloat(l)-t.height)<6||!o.textContent.trim()&&Math.abs(o.getBoundingClientRect().height-t.height)<6})}leads(e,t,i){const{width:n,view:a}=this.scroller;if(!this.source.first||!this.source.last||this.settings.content||n<768||this.lane||e.matches(vn)||/chat|widget|banner/i.test(`${e.id} ${e.getAttribute("class")}`)||t.visibility!=="visible"||t.pointerEvents==="none"||parseFloat(t.opacity)<.9||i.width<24||i.height<20||i.left<0||i.right>n||i.top<0||i.bottom>a+2)return!1;const o=i.top>a*.7&&i.height<130,s=i.top>40||i.height>180?i.width<n*.3&&i.height>60&&(i.right<n*.4||i.left>n*.6):!1;return!o&&!s?!1:[...e.querySelectorAll("a[href],button,[role=button],[role=link]")].filter(l=>{const h=l.getBoundingClientRect();return h.width>8&&h.height>8&&be(l).visibility==="visible"&&!l.parentElement.closest("a[href],button")}).length>1&&!/cookie|consent/i.test(e.textContent)}menus=[];extra=0;lay(){const{scroller:e,reach:t}=this,i={...t},n=this.offset.y,{slid:a}=this;for(const[o,s]of this.menus){const l=o.getBoundingClientRect(),h=l.top>e.view*.7&&l.height<130,u=l.left+l.width/2<e.width/2,c=new Gt(0);let d=0;if(h)this.offset.y=e.height+Xa-l.top,d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0),this.extra=Math.max(this.extra,Math.round(l.height)+Xa*2);else{this.offset.y=0,d=u?Math.max(0,t.from-Xa-l.right):Math.min(0,t.to+Xa-l.left);const[f,x]=[l.left+d,l.right+d];if(this.raw.some(g=>(g.kind==="text"||g.kind==="image")&&g.alpha>.3&&g.w<e.width*.9&&g.x<x&&g.x+g.w>f&&g.y<l.bottom&&g.y+g.h>l.top))continue;i.from=Math.min(i.from,f),i.to=Math.max(i.to,x)}this.slid={x:a.x-d,y:a.y};const p=[this.solids.length,this.cuts.length];this.pinned=!0,this.walk(o,{...s,clips:[],held:[],masks:void 0,context:c,layer:c}),this.pinned=!1,this.page.over.push(c);for(const f of[...c.flat([]),...this.solids.slice(p[0])])this.outside.add(f);for(const f of c.flat([]))this.row.add(f)}if(this.slid=a,this.offset.y=n,this.reach=i,this.raw=this.page.flat([]),this.extra)for(const o of this.raw)o.kind==="fill"&&!o.turn&&!o.mover&&o.w>e.width*.97&&o.y+o.h>e.height-3&&o.y+o.h<e.height+3&&(o.h+=this.extra)}title;opening(){return this.title!==void 0?this.title:this.title=this.openingOf()}openingOf(){if(!this.source.first||this.staged)return null;const{scroller:e}=this,t=Ne.doc;if(e.top<8&&!Lr.get(t)?.isConnected){let n=null;for(let o=this.scope.querySelector("h1");o&&o!==t.body;o=o.parentElement)be(o).position==="fixed"&&(n=o);const a=n?.getBoundingClientRect();n&&a&&a.height>e.view*(a.width>e.width*.9?.6:.9)&&Math.abs(a.top)<8&&!n.closest("dialog,[role=dialog],[aria-modal]")&&!n.contains(this.scroller.root)&&be(n).visibility==="visible"&&parseFloat(be(n).opacity)>.5&&Lr.set(t,n)}const i=Lr.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening();return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():this.source.first&&t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.textContent.trim()&&!e.matches(vn)&&[e,...e.querySelectorAll("canvas,video")].some(n=>n.matches("canvas,video")&&n.getBoundingClientRect().height>this.scroller.view*.6)&&this.bare()}bare(){return this.empty??=(()=>{const{scroller:e}=this,t=Ne.doc.createTreeWalker(this.scope,5,n=>n.nodeType===1&&/^(fixed)$/.test(be(n).position)?2:1);let i=0;for(let n=t.nextNode();n;n=t.nextNode()){const a=(n.nodeType===3?n.data.trim()?n.parentElement:null:n.matches("img,video,canvas,svg,iframe")?n:null)?.getBoundingClientRect();if(!(!a?.width||!a.height||a.top+e.top>e.view*.7)&&a.bottom+e.top>120&&++i>1)return!1}return!0})()}empty;tucked(e,t){return this.scroller.top<8&&(t.bottom>4||!xn.has(e))&&xn.set(e,t.top),Math.max(0,(xn.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,o,s){n.element=e;const l=Iy(t,a.space);if(n.space=t.transformStyle==="preserve-3d"?l:void 0,l&&t.backfaceVisibility==="hidden"&&Ly(l))return;let h=parseFloat(!this.mover&&this.moving.ends.get(e)?.opacity||t.opacity);const u=h<.98&&(Lr.get(Ne.doc)===e||this.arriving(e,t,h,s)),c=!u&&this.lasting(e,h);(u||e===this.alone||c)&&(h=1);const d=u&&h<.05&&!s&&!n.turn&&!this.mover&&!Fi.has(e)?Zn(e):null;if(d&&(d.x||d.y)&&Math.abs(d.x)+Math.abs(d.y)<240){const{slid:p}=this;this.slid={x:p.x+d.x,y:p.y+d.y},this.put(e,t,this.boxOf(e.getBoundingClientRect()),n,a,o,s,h,!0),this.slid=p;return}this.put(e,t,i,n,a,o,s,h,u||c)}put(e,t,i,n,a,o,s,l,h){if(l<.02)return void(Ir.size<400&&Ir.add(e));if(s&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(s&&t.clip.startsWith("rect(")){const[E,y,T,I]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(T-E<=1||y-I<=1)return}n.alpha*=l;const u=Uu(t);u&&(n.turn=n.turn?qa(n.turn,u):u);const c=h?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;c!=="none"&&(n.filter=`${n.filter} ${c}`.trim()),t.mixBlendMode!=="normal"&&(e.childElementCount&&!wn(e)&&!n.group?[n.group,n.blend]=[{blend:t.mixBlendMode},""]:n.blend=t.mixBlendMode),s&&(n.clips=n.held);const d=parseInt(t.zIndex),p=o||/flex|grid/.test(e.parentElement?be(e.parentElement).display:""),f=p&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||Py(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(o||f){const E=new Gt(p&&!Number.isNaN(d)?d:0);(E.z<0?a.context.under:a.context.over).push(E),n.layer=E,f&&(n.context=E)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(s||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const x=n.turn?this.sizeOf(e,t,i,n.turn):i,g=t.visibility==="visible",m=$a(t,x),v=this.linkOf(e,t,i,g);v>=0&&(n.link=v);const S=h||x.w<=0||x.h<=0?[]:this.masksOf(t,x,m,n.turn);S.length&&(n.masks=[...n.masks??[],...S]);const _=this.surface(t,n.behind);if(g&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,m,n,_),ct(t.backgroundColor)||(n.behind=yn(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...x,r:di,turn:n.turn,path:t.clipPath}]),g&&x.w>0&&x.h>0&&e!==Ne.doc.documentElement&&!this.faces.has(e)){const E=e===Ne.doc.body&&!f?this.page.own:n.layer.own.length||!(o||f)?n.layer.flow:n.layer.own,y=t.display==="inline"&&!n.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(T=>T.width>.5):[];if(y.length>1)for(const[T,I]of y.entries()){const[A,D]=[T===0,T===y.length-1],L=m.map((C,k)=>(k===0||k===3?A:D)?C:0);this.paintBox(E,t,this.boxOf(I),L,n,e)}else this.paintBox(E,t,x,m,n,e)}if(!this.mover&&!n.turn&&e!==this.scroller.root){const E=ly(e,t,this.moving.slides);E&&this.rows.set(E.row,E)}const w=e===this.scroller.root||e===Pu(this.scroller)?null:this.clipOf(t,x,m,n.turn);if(w&&(n.clips=[...n.clips,w]),(o||u)&&(n.held=n.clips),g&&this.replaced(e,t,x,m,n))return;const b=this.rows.get(e);b&&this.ride(e,t,n,b)||this.inside(e,t,n)}inWindow(e){const{top:t,bottom:i,height:n}=e.getBoundingClientRect(),{view:a}=this.scroller;return Math.min(i,a)-Math.max(t,0)>Math.min(n,a)*.3}atEdge(e){const{top:t,bottom:i}=e.getBoundingClientRect(),{view:n}=this.scroller,a=(t+i)/2;return i-t<n*.6&&(a<n*.24||a>n*.76)}lasting(e,t){if(this.inWindow(e)&&(t>=.95?Dr.set(e,++wu):this.atEdge(e)||Dr.delete(e),t>=.95||!this.atEdge(e)))return!1;const i=Dr.get(e);if(t>=.95||!i)return!1;const n=e.getBoundingClientRect();return![...e.parentElement?.children??[]].some(a=>{if(a===e||(Dr.get(a)??0)<i)return!1;const o=a.getBoundingClientRect();return Math.min(o.right,n.right)-Math.max(o.left,n.left)>n.width*.5&&Math.min(o.bottom,n.bottom)-Math.max(o.top,n.top)>n.height*.5})}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal))return!0;if(ut(e,"IMG")||ut(e,"PICTURE"))return!(n&&(this.waits(e)||this.turned(e,i)||this.idle(e)));if(ut(e,"VIDEO")&&e.readyState<2&&!e.poster||i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(n&&this.waits(e)||n&&this.covers(e)||n&&this.stacked(e))return!1;if(a)return!n||t.pointerEvents!=="none"&&!this.idle(e);if(n||this.doubled(e))return!1;const o=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s",{width:s,height:l}=e.getBoundingClientRect(),h=l>200&&s>this.scroller.width*.4;return i<.05&&(o||h)}turned(e,t){if(t>.02)return!1;const i=e.getBoundingClientRect();return i.width>8&&[...e.parentElement?.children??[]].some(n=>{if(n===e||n.tagName!==e.tagName||be(n).position!=="absolute"||parseFloat(be(n).opacity)<.9||ut(n,"IMG")&&(n.currentSrc.startsWith("data:")||n.naturalWidth<64))return!1;const a=n.getBoundingClientRect();return Math.max(0,Math.min(a.right,i.right)-Math.max(a.left,i.left))*Math.max(0,Math.min(a.bottom,i.bottom)-Math.max(a.top,i.top))>Math.min(i.width*i.height,a.width*a.height)*.5})}idle(e){const{top:t,bottom:i,height:n}=e.getBoundingClientRect(),{view:a}=this.scroller;if(n>1&&t>=-2&&i<=a+2&&parseFloat(be(e).opacity)<.02&&!e.getAnimations().length){const o=performance.now()>4e3&&this.scroller.top<8&&performance.getEntriesByType("navigation")[0]?.name.split("#")[0]===location.href.split("#")[0];Jn.has(e)||Jn.set(e,o?0:performance.now())}return performance.now()-(Jn.get(e)??1/0)>1200}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||ut(i,"IMG")&&(i.currentSrc.startsWith("data:")||i.naturalWidth<64))return!1;const n=i.getBoundingClientRect();return Math.abs(n.left-t.left)+Math.abs(n.top-t.top)+Math.abs(n.width-t.width)+Math.abs(n.height-t.height)<8&&parseFloat(be(i).opacity)>.9&&be(i).visibility==="visible"})}stacked(e){const t=e.getBoundingClientRect();return!e.textContent.trim()||t.height<4?!1:[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||!i.textContent.trim())return!1;const n=be(i);if(n.position!=="absolute"||parseFloat(n.opacity)>.02)return!1;const a=i.getBoundingClientRect();return Math.max(0,Math.min(a.right,t.right)-Math.max(a.left,t.left))*Math.max(0,Math.min(a.bottom,t.bottom)-Math.max(a.top,t.top))>Math.min(t.width*t.height,a.width*a.height)*.6})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=be(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}framed(e,t,i,n){let a=null;try{a=e.contentDocument}catch{}if(!a?.defaultView||!a.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const o=()=>[n.layer,n.context].reduce((p,f)=>p+f.flow.length+f.over.length+f.under.length,0),[s,l,h]=[Ne.doc,this.slid,o()],u=e.getBoundingClientRect(),[c,d]=[u.left+e.clientLeft,u.top+e.clientTop];this.framing=!0,Ur(a),this.slid={x:l.x-c,y:l.y-d};try{const p=be(a.body),f={...t,r:i,turn:null};this.frames.add(f);const x=[...n.clips,f],g={...n,clips:x,held:x,title:0};for(const m of[be(a.documentElement).backgroundColor,p.backgroundColor])ct(m)||(n.layer.flow.push({...this.common(t,n),kind:"fill",paint:m,r:i}),g.behind=yn(m,g.behind));this.inside(a.body,p,g)}finally{this.slid=l,this.framing=!1,Ur(s)}return o()>h}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const o=ut(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const s of o)n&&s.tagName!=="SUMMARY"||(s.nodeType===3?t.visibility==="visible"&&this.text(s,e,t,i):s.nodeType===1&&this.walk(s,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,...t.group&&{group:t.group},idle:t.idle,element:t.element}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let o=a?e.offsetWidth*Ht(e):parseFloat(t.width),s=a?e.offsetHeight*Ht(e):parseFloat(t.height);return(!o||!s)&&([o,s]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-o)/2,y:i.y+(i.h-s)/2,w:o,h:s}}linkOf(e,t,i,n){if(!e.matches(hl)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const o of e.querySelectorAll(":scope > span")){if(be(o).position!=="absolute")continue;const s=this.boxOf(o.getBoundingClientRect());s.w*s.h>a.w*a.h&&(a=s)}for(const o of["::before","::after"]){const s=be(e,o);if(s.content!=="none"&&s.position==="absolute"&&s.top==="0px"&&s.left==="0px"&&s.right==="0px"&&s.bottom==="0px"){const l=pl(e),h=l&&this.boxOf(l.getBoundingClientRect());h&&h.w*h.h>a.w*a.h&&(a=h)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(vy),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[a,o]=[this.links[t.link],t.solid];return o&&a.w*a.h>o.w*o.h*.8?(o.link<0&&(o.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!ct(e.backgroundColor)&&Iu(e.backgroundColor,t)>.008||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(o=>parseFloat(e[`border${o}Width`])>0&&e[`border${o}Style`]!=="none"&&!ct(e[`border${o}Color`])).length,a=e.boxShadow!=="none"&&pi(e.boxShadow).some(o=>!ct(Va.exec(o)?.[0]??"")&&Cy(o));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,o){if(this.mover&&(!this.mover.ride||this.mover.masks))return;const s=this.pieces.title(e,t);if(s&&a.solid?.kind!=="button"&&(a.title=s),o.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,Uy(i,t),t.backgroundColor,a.alpha,a);if(ut(e,"IMG")&&!this.sourceOf(e))return;const l=this.pieces.kind(e,t,i,o,a.solid);if(!l||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(hl)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[h,u]=l,c=_=>!_.childElementCount&&!_.textContent?.trim()&&!_.matches(hl);if(h==="tile"&&!this.pieces.asked(e)&&c(e)&&[...e.parentElement?.children??[]].filter(c).length>5||h==="image"&&this.seeThrough(e,o.filled)||h==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<7&&Math.abs(a.solid.h-i.h)<14)return;const d=!o.lined&&!o.shadow&&ct(t.backgroundColor),p=h!=="image"&&d?Wa(pi(t.backgroundImage)[0]):null;if(p&&this.pictures.seeThrough(this.address(p)))return;const f=p?this.address(p):h==="image"&&ut(e,"IMG")&&!o.lined&&!o.shadow?this.address(this.sourceOf(e)):"",x=ut(e,"VIDEO")&&!o.lined&&!o.shadow?this.pictures.filmGround(e):f&&this.pictures.ground(f);if(x&&Lt(a.behind).every((_,w)=>Math.abs(_-x[w])<.035)||h==="card"&&!o.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||h==="card"&&!o.filled&&!o.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const g=a.clips.filter(_=>!_.path&&!_.turn&&Math.abs(_.x-i.x)<6&&Math.abs(_.y-i.y)<6&&Math.abs(_.w-i.w)<12&&Math.abs(_.h-i.h)<12).map(_=>Math.max(..._.r)),m=h==="image"&&ut(e,"IMG")?this.pictures.rounded(this.address(this.sourceOf(e)))*i.w:0;if(Math.max(...n)>40&&Math.max(...n)-Math.min(...n)>Math.min(i.w,i.h)*.3)return;const v=Math.min(Math.max(...n,...g,m),i.w/2,i.h/2),S={...i,r:v,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:h,link:a.link,on:a.solid,element:e};this.solids.push(S),this.solidOf.set(e,S),a.solid=S}ruled(e,t){if(ct(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Lt(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-Lt(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const o=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return o>-1.5&&o<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,o]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const s of t.clips)s.turn||([i,n,a,o]=[Math.max(i,s.x),Math.max(n,s.y),Math.min(a,s.x+s.w),Math.min(o,s.y+s.h)]);return Math.max(0,a-i)*Math.max(0,o-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:wn(e)?!0:ut(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ut(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=c=>parseFloat(e[`border${c}Width`])||0,[o,s,l,h]=[a("Top"),a("Right"),a("Bottom"),a("Left")],u={x:t.x+h,y:t.y+o,w:t.w-h-s,h:t.h-o-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(u,{y:u.y-1e4,h:u.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(u,{x:u.x-1e4,w:u.w+2e4}),{...u,r:i.map(c=>Math.max(0,c-Math.max(o,h))),turn:n}}paintBox(e,t,i,n,a,o){const s=this.common(i,a),l=t.boxShadow==="none"?[]:pi(t.boxShadow).reverse(),h=(c,d)=>{if(c.includes("inset")!==d)return;const p=Va.exec(c)?.[0]??"",[f=0,x=0,g=0,m=0]=(c.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);ct(p)||!f&&!x&&!g&&!m||e.push({...s,kind:"shadow",color:p,r:n,dx:f,dy:x,blur:g,spread:m,inset:d})};if(l.forEach(c=>h(c,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const c=pi(t.backgroundImage),d=c.length>1?Math.max(0,c.findIndex(f=>f.includes("gradient(")&&!/transparent|rgba\([^)]*, 0(\.\d+)?\)|\/ 0/.test(f))):0,p=c[d];p.includes("gradient(")?a.ink={paint:p,box:{...i}}:ct(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else{if(!ct(t.backgroundColor)){const c=t,[d,p,f,x]=["Top","Right","Bottom","Left"].map(m=>/^(padding|content)-box$/.test(t.backgroundClip)&&ct(c[`border${m}Color`])&&parseFloat(c[`border${m}Width`])||0),g=d||p||f||x?{x:i.x+x,y:i.y+d,w:Math.max(0,i.w-x-p),h:Math.max(0,i.h-d-f)}:i;e.push({...s,...g,kind:"fill",paint:t.backgroundColor,r:g===i?n:n.map(m=>Math.max(0,m-Math.max(d,x)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,s,o)}l.forEach(c=>h(c,!0)),this.borders(e,t,s,n);const u=parseFloat(t.outlineWidth);if(u&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!ct(t.outlineColor)){const c=u+(parseFloat(t.outlineOffset)||0);e.push({...s,...Dy(i,c),kind:"ring",color:t.outlineColor,r:n.map(d=>d?d+c:0),width:u})}}masksOf(e,t,i,n){const a=e,o=pi(e.maskImage||a.webkitMaskImage||"none").filter(c=>c!=="none");if(!o.length)return[];const s={...t,r:i,turn:n},l=(c,d)=>{const p=pi(c);return p[d%p.length]},h=`${e.maskComposite} ${a.webkitMaskComposite}`;if(o.length>1&&/exclude|subtract|xor/.test(h)){const c=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${d}`])||0)+(parseFloat(a[`border${d}Width`])||0);return[{...s,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:c("Top"),r:c("Right"),b:c("Bottom"),l:c("Left")}}]}const u=o.flatMap((c,d)=>{const p={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},f=Wa(c);return f?[{...s,src:this.address(f),fit:p}]:c.includes("gradient(")?[{...s,paint:c,fit:p}]:[]});return/intersect|source-in/.test(h)||u.length<2?u:[{...u[0],more:u.slice(1)}]}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Ne.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Ne.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,o){const s=pi(t.backgroundImage),l=(h,u)=>{const c=pi(h);return c[u%c.length]};for(let h=s.length-1;h>=0;h--){const u=s[h];if(u==="none")continue;const c={size:l(t.backgroundSize,h),position:l(t.backgroundPosition,h),repeat:l(t.backgroundRepeat,h)},d=l(t.backgroundBlendMode,h),p=d==="normal"?a:{...a,blend:d};l(t.backgroundAttachment,h)==="fixed"&&c.size==="auto"&&(c.size="cover");const f=Wa(u);f?e.push({...p,kind:"image",src:this.address(f),fit:c,r:n}):u.includes("gradient(")&&o&&o!==Ne.doc.body&&!a.turn&&l(t.backgroundAttachment,h)==="fixed"&&be(Ne.doc.body).backgroundImage.includes(u)?e.push({...p,...this.boxOf(Ne.doc.body.getBoundingClientRect()),clips:[...p.clips,{...i,r:n,turn:null}],kind:"fill",paint:u,r:di,fit:c}):u.includes("gradient(")?e.push({...p,kind:"fill",paint:u,r:n,fit:c}):o&&!this.remarks.includes(`background ${u.slice(0,24)}`)&&this.remarks.push(`background ${u.slice(0,24)}`)}}borders(e,t,i,n){const a=l=>{const[h,u]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:u==="none"||u==="hidden"||ct(h)?0:parseFloat(t[`border${l}Width`]),color:h,style:u}},o=[a("Top"),a("Right"),a("Bottom"),a("Left")],[s]=o;if(o.every(l=>l.width===s.width&&l.color===s.color&&l.style===s.style)&&s.width&&(s.style==="solid"||n.some(l=>l>0)))e.push({...i,kind:"ring",color:s.color,r:n,width:s.width});else if(o.some(l=>l.width)){const l=h=>parseFloat(t.getPropertyValue(`border-${h}-width`))||0;e.push({...i,kind:"sides",sides:o,...n.some(h=>h>0)&&{round:{r:n,by:[l("top"),l("right"),l("bottom"),l("left")]}}})}}replaced(e,t,i,n,a){const o=a.layer.flow,s=()=>{const d=m=>parseFloat(t.getPropertyValue(m))||0,[p,f,x,g]=["top","right","bottom","left"].map(m=>d(`border-${m}-width`)+d(`padding-${m}`));return{x:i.x+g,y:i.y+p,w:i.w-g-f,h:i.h-p-x}},l=d=>{o.push(d),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(d,this.pieces.stands(e,t,i,a.solid),a)},h={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ut(e,"IMG")){const d=this.sourceOf(e),p=s();if(!d||p.w<1||p.h<1)return!0;const f={...this.common(p,a),kind:"image",src:this.address(d),fit:h,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(f.src)?o.push(f):l(f),!0}const u=wn(e)&&e.querySelector(":scope>foreignObject,:scope>g>foreignObject");if(u&&u.textContent.trim()&&!e.querySelector("path,image,use,circle,text,mask,filter")){const d=u.getScreenCTM();d&&(a.turn=Math.abs(d.a-1)+Math.abs(d.d-1)+Math.abs(d.b)+Math.abs(d.c)<.002?null:[d.a,d.b,d.c,d.d]),a.held=a.clips;for(const p of u.children)this.walk(p,a);return!0}if(wn(e)){const d=this.cells(e,a),p=s();return p.w>0&&p.h>0&&(d?f=>o.push(f):l)({...this.common(p,a),kind:"image",src:this.drawing(e,p),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:di}),!0}if(ut(e,"CANVAS")||ut(e,"VIDEO")){const d=ut(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",p={...this.common(s(),a),kind:"image",src:d?this.address(d):"",fit:h,r:n};return d||(p.live=ut(e,"CANVAS")?tp(e,this.inWindow(e)):a_(e)),o.push(p),!0}const c=dp(e);if(c||ut(e,"IFRAME")){if(!c&&this.framed(e,s(),n,a))return!0;const d=c??e,p=!!c||!a.turn&&a.alpha>.5&&fp(d,i);return o.push({...this.common(p?i:s(),a),kind:"fill",paint:p?"transparent":"rgba(127, 127, 127, 0.18)",r:n,...p&&{pane:d}}),this.remarks.push(`iframe ${d.src.slice(0,80)}`),!0}return ut(e,"INPUT")||ut(e,"TEXTAREA")||ut(e,"SELECT")?(this.field(e,t,s(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const o=be(a),s=this.boxOf(a.getBoundingClientRect());Math.abs(s.w-n.width)>1||Math.abs(s.h-n.height)>1||this.cell(a,s,o.fill,parseFloat(o.fillOpacity)*parseFloat(o.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(s=>t.x+t.w>s.x+s.w+1||t.x<s.x-1))return;const o=Iu(i,a.behind)*n;this.solids.push({...t,r:0,lift:o,top:o,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const n=o=>Lt(o,i.behind).reduce((s,l)=>s+l,0);e.kind==="image"&&e.src&&e.w>80&&e.h>24&&this.pictures.fine(e.src)&&(t=Math.min(t,1.7));const a=e.kind==="image"&&t<2||e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&n(e.paint)<n(i.behind));this.cuts.push({op:e,lift:t,low:a,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ut(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const w=e.type==="radio",b=w?[50,50,50,50]:[2,2,2,2],E=this.common(i,n);if(e.type==="range")n.layer.flow.push({...E,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const y=(e.type==="checkbox"||w)&&e.checked;n.layer.flow.push({...E,kind:"fill",paint:y?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:b}),n.layer.flow.push({...E,kind:"ring",color:y?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:b,width:1})}return}const a=ut(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,o=!a&&!ut(e,"SELECT"),s=ut(e,"INPUT")&&e.type==="password",l=o?e.placeholder:s?"\u2022".repeat(a.length):a;if(!l)return;const h=_n(l,o?be(e,"::placeholder").textTransform:t.textTransform),u=o?be(e,"::placeholder").letterSpacing:t.letterSpacing,c=o?be(e,"::placeholder").color:t.color,d=o&&parseFloat(be(e,"::placeholder").opacity)||1,p=Ya(t),f=Ka(p),x=ut(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),g=ei(h,p,u),m=parseFloat(t.lineHeight)||f.ascent+f.descent,v=ut(e,"TEXTAREA")?i.y+m/2:i.y+i.h/2,S=x||t.textAlign==="center"?i.x+(i.w-g)/2:i.x,_={...i,r:di,turn:n.turn};n.layer.flow.push({...this.common({x:S,y:v-m/2,w:g,h:m},n),alpha:n.alpha*d,clips:[...n.clips,_],kind:"text",text:h,font:p,paint:c,over:null,spacing:u==="normal"?"0px":u,baseline:v+(f.ascent-f.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],o=Ne.doc.createRange();o.selectNodeContents(e);const s=o.getClientRects()[0];if(!s)return;const l=t.listStylePosition==="inside",h=be(e,"::marker"),u=Ya(h.fontSize?h:t),c=Ka(u),d=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(y=>y.tagName==="LI").indexOf(e),f=e.parentElement?.start??1,x=e.value||f+p,g=String.fromCharCode(97+(x-1)%26),m=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${g}.`,"upper-alpha":`${g.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${x}.`),v=parseFloat(t.fontSize),S=m==="\u2022"||m==="\u25E6"||m==="\u25AA",_=parseFloat(t.lineHeight)||c.ascent+c.descent,w=S?v*.36:ei(m,u),b=this.boxOf(s).y,E=l?this.boxOf(s).x-w-v*(a?.12:.3):d.x-w-v*.3;if(S){const y=c.ascent*2/3,T=(y+1)/4,I=l?this.boxOf(s).x-T*2-8:d.x-y-8,[A,D]=[I+T,b+(s.height-c.ascent-c.descent)/2+(c.ascent-y)*1.5+T];i.layer.flow.push({...this.common({x:A-T,y:D-T,w:T*2,h:T*2},i),kind:"fill",paint:h.color||t.color,r:m==="\u25AA"?di:[T,T,T,T]});return}i.layer.flow.push({...this.common({x:E,y:b,w,h:s.height},i),kind:"text",text:m,font:u,paint:h.color||t.color,over:null,spacing:"0px",baseline:b+(Math.min(_,s.height)-c.ascent-c.descent)/2+c.ascent,lines:[],rtl:!1})}counted(e,t,i){return i.replace(/counters?\(([\w-]+)(?:, "[^"]*")?(?:, ([\w-]+))?\)/g,(n,a,o="decimal")=>{let s=0;const l=c=>{const d=g=>new RegExp(`(?:^| )${a} (-?\\d+)`).exec(g)?.[1],[p,f,x]=[d(c.counterReset),d(c.counterIncrement),d(c.counterSet)];p!==void 0&&(s=Number(p)),f!==void 0&&(s+=Number(f)),x!==void 0&&(s=Number(x))},h=Ne.doc.createTreeWalker(Ne.doc.body,1);l(be(Ne.doc.body));for(let c=h.nextNode();c&&(l(be(c)),l(be(c,"::before")),c!==e);c=h.nextNode())l(be(c,"::after"));t==="::after"&&l(be(e,t));const u=c=>s>0&&s<27?String.fromCharCode(c+s-1):String(s);return`"${o==="decimal-leading-zero"?String(s).padStart(2,"0"):o==="upper-alpha"||o==="upper-latin"?u(65):o==="lower-alpha"||o==="lower-latin"?u(97):o==="upper-roman"||o==="lower-roman"?Ay(s,o[0]==="u"):String(s)}"`})}pseudo(e,t,i,n){const a=be(e,t),o=a.content.includes("counter")?this.counted(e,t,a.content):a.content;if(o==="none"||o==="normal"||a.display==="none"||a.visibility!=="visible")return;let s=parseFloat(a.opacity);if(s<.02)return;const l=[...o.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(B=>B[1].replace(/\\(.)/g,"$1")).join(""),h=Wa(o.split(" / ")[0]),u=Ya(a),c=Ka(u),d=Uu(a),p={...n,alpha:n.alpha*s};a.filter!=="none"&&(p.filter=`${p.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(p.blend=a.mixBlendMode);const f=B=>parseFloat(B)||0,x={t:f(a.paddingTop)+f(a.borderTopWidth),r:f(a.paddingRight)+f(a.borderRightWidth),b:f(a.paddingBottom)+f(a.borderBottomWidth),l:f(a.paddingLeft)+f(a.borderLeftWidth)},g=parseFloat(a.lineHeight)||c.ascent+c.descent,m=a.boxSizing==="border-box";let v=f(a.width)+(m?0:x.l+x.r),S=f(a.height)+(m?0:x.t+x.b);(a.width==="auto"||a.display==="inline")&&(v=(l?ei(l,u,a.letterSpacing):0)+x.l+x.r),(a.height==="auto"||a.display==="inline")&&(S=(l?g:0)+x.t+x.b);let _,w;const b=a.position==="absolute"||a.position==="fixed";if(b){if(a.position==="fixed")return;const B=pl(e)??Ne.doc.documentElement,J=this.boxOf(B.getBoundingClientRect()),q=be(B),ee={x:J.x+f(q.borderLeftWidth),y:J.y+f(q.borderTopWidth)};if(B===Ne.doc.documentElement&&Object.assign(ee,{x:-this.left,y:0}),_=ee.x+f(a.left)+f(a.marginLeft),w=ee.y+f(a.top)+f(a.marginTop),n.turn&&B!==Ne.doc.documentElement){const{offsetWidth:ae=J.w,offsetHeight:Ae=J.h}=B,[Se,Ve]=[_-J.x+v/2-ae/2,w-J.y+S/2-Ae/2],[ze,Xe,re,se]=n.turn;_=J.x+J.w/2+ze*Se+re*Ve-v/2,w=J.y+J.h/2+Xe*Se+se*Ve-S/2}}else{const B=this.boxOf(e.getBoundingClientRect()),J={x:B.x+f(i.borderLeftWidth)+f(i.paddingLeft),y:B.y+f(i.borderTopWidth)+f(i.paddingTop)},q={x:B.x+B.w-f(i.borderRightWidth)-f(i.paddingRight),y:B.y+B.h-f(i.borderBottomWidth)-f(i.paddingBottom)},ee=i.display.includes("flex")||i.display.includes("grid"),ae=a.display.startsWith("inline")||ee,Ae=Ne.doc.createRange();Ae.selectNodeContents(e);const Se=[...Ae.getClientRects()].filter(P=>P.width>0),Ve=t==="::before"?Se[0]:Se.at(-1),ze=Ve&&this.boxOf(Ve),[Xe,re,se,we]=[f(a.marginLeft),f(a.marginRight),f(a.marginTop),f(a.marginBottom)];if(ae&&!(ee&&i.flexDirection.startsWith("column"))){const P=ee?f(i.columnGap):0;ze?_=t==="::before"?ze.x-v-re-P:ze.x+ze.w+Xe+P:_=i.textAlign==="center"||ee&&i.justifyContent==="center"?J.x+(q.x-J.x-v)/2:J.x+Xe,w=(ze&&!ee?ze.y+ze.h/2:(J.y+q.y)/2)-S/2+(se-we)/2}else _=J.x+Xe,w=t==="::before"?J.y+se:q.y-S-we}const E=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(E){const B=E[2].split(",").map(Number),[J,q]=E[1]?[B[12],B[13]]:[B[4],B[5]],[ee,ae]=a.transformOrigin.split(" ").map(parseFloat),Ae=d??[1,0,0,1],[Se,Ve]=[v/2-ee,S/2-ae];_+=J+ee+Ae[0]*Se+Ae[2]*Ve-v/2,w+=q+ae+Ae[1]*Se+Ae[3]*Ve-S/2}if(a.translate&&a.translate!=="none"){const[B,J="0"]=a.translate.split(" "),q=(ee,ae)=>f(ee)*(ee.endsWith("%")?ae/100:1);_+=q(B,v),w+=q(J,S)}d&&(p.turn=p.turn?qa(p.turn,d):d);const y={x:_,y:w,w:v,h:S};if(v<=0||S<=0)return;const T=parseInt(a.zIndex),I=b||a.position==="relative"?new Gt(Number.isNaN(T)?0:T):null;I&&(I.z<0?n.context.under:n.context.over).push(I),b&&(p.clips=pl(e)===e?n.clips:n.held);const A=I?I.flow:n.layer.flow,D=this.masksOf(a,y,$a(a,y),p.turn);if(D.length&&(p.masks=[...p.masks??[],...D]),this.paintBox(A,a,y,$a(a,y),p,null),h&&A.push({...this.common(y,p),kind:"image",src:this.address(h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:di}),!l.trim())return;const L=w+x.t+(S-x.t-x.b)/2,C=ei(l,u,a.letterSpacing),k=v-x.l-x.r,H=_+x.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(k-C)/2:0);A.push({...this.common({x:H,y:L-g/2,w:C,h:g},p),kind:"text",text:_n(l,a.textTransform),font:u,paint:fl(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:L+(c.ascent-c.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const o=Ya(i),s=Ka(o),l=Ne.doc.createRange(),h=i.letterSpacing==="normal"?"0px":i.letterSpacing,u=n.ink&&ct(fl(i))?n.ink:null,c=u?.paint??fl(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:p}=i,f=parseFloat(d)>0&&!ct(p)?{color:p,width:parseFloat(d)}:void 0;if(ct(c)&&!f)return;const x=parseFloat(i.fontSize),g=i.fontVariationSettings!=="normal"||i.fontOpticalSizing==="none"||i.fontFeatureSettings!=="normal",m=i.direction==="rtl",v=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*Ht(t)-(parseFloat(i.paddingRight)||0):1/0;let S=t;for(let T=0;T<3&&S&&!(parseInt(be(S).webkitLineClamp)>0);T++)S=S.parentElement;const _=S&&parseInt(be(S).webkitLineClamp)>0&&S.scrollHeight>S.clientHeight+2?S.getBoundingClientRect():null,w=(T,I,A)=>{if(n.turn||T.length>24||T.length<2||!/\d/.test(T)||_n(T,i.textTransform)!==T||Math.abs(ei(T,o,h)-A)<Math.max(.6,A*.01))return;const D=[];let L=0;for(const C of T){l.setStart(e,I),l.setEnd(e,I+=C.length);const k=l.getBoundingClientRect();D.length||(L=k.left),D.push(k.left-L+(/\d/.test(C)?(k.width-ei(C,o))/2:0))}return D},b=n.title||n.link<0||x<9?0:this.worded(t,n);let E=null;const y=(T,I,A)=>{const D=this.boxOf(I);let L=D;if(n.turn){const J=ei(_n(T,i.textTransform),o,h),q=s.ascent+s.descent;L={x:D.x+(D.w-J)/2,y:D.y+(D.h-q)/2,w:J,h:q}}const C=L.y+(L.h-s.ascent-s.descent)/2+s.ascent;let k=h;if(g&&!A&&!n.turn&&T.length>1){const J=(L.w-ei(_n(T,i.textTransform),o,h))/[...T].length;Math.abs(J)>.04&&Math.abs(J)<x*.12&&(k=`${(parseFloat(h)+J).toFixed(3)}px`)}if(L.x+L.w>v){const J=v-L.x;for(;T&&ei(`${T}\u2026`,o,h)>J;)T=T.slice(0,-1);T+="\u2026",A=void 0,L={...L,w:ei(T,o,h)}}const H={...this.common(L,n),kind:"text",text:_n(T,i.textTransform),font:o,paint:c,over:u?.box??null,stroke:f,spacing:k,baseline:C,...A&&{places:A},lines:Ny(n.deco??i,C,x),rtl:m};if(E?.lines.length&&H.lines.length&&Math.abs(E.baseline-C)<1&&L.x>E.x)for(const J of E.lines)J.w=L.x-E.x;E=H,n.layer.flow.push(H);const B=n.title||b;return B&&!n.turn&&!ct(c)&&n.alpha>.4&&this.cut(H,B,n),L.x+L.w<v};for(const T of a.matchAll(/\S+/gu)){l.setStart(e,T.index),l.setEnd(e,T.index+T[0].length);const I=l.getClientRects();if(!I.length)continue;if(_&&I[0].top>_.bottom-3){const C=E;if(!C)break;const k=this.boxOf(_).x+_.width-C.x;let{text:H}=C;for(;H&&ei(`${H}\u2026`,o,h)>k;)H=H.slice(0,-1);Object.assign(C,{text:`${H}\u2026`,w:ei(`${H}\u2026`,o,h),places:void 0});break}if(I.length===1){const[C]=I;if(C.width>0&&!y(T[0],C,w(T[0],T.index,C.width)))break;continue}let A="",D=null,L=T.index;for(const C of T[0]){l.setStart(e,L),l.setEnd(e,L+=C.length);const k=l.getClientRects()[0];if(!k)continue;D&&Math.abs(k.top-D.top)>2&&(y(A,D),A="",D=null),A+=C;const H=D??k;D=new DOMRect(Math.min(H.left,k.left),H.top,Math.max(H.right,k.right)-Math.min(H.left,k.left),H.height)}A&&D&&y(A,D)}}sections(e,t,i,n){const{settings:a}=this;let o=[];const s=P=>{const{y:F}=this.lies(P),V=Ga.find($=>$!==P&&$.contains(P));return V?F-this.lies(V).y+this.lies(V.parentElement).y:F},l=P=>{if(!/\p{L}/u.test(P))return"";const F=P.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"").replace(/^[-–—•·*›»→|/\\]+\s+|\s+[-–—•·*›»→|/\\]+$/g,"").replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu,"$1").trim();if(F.length<=18)return F;const V=F.slice(0,18);return`${(V.lastIndexOf(" ")>7?V.slice(0,V.lastIndexOf(" ")):V).replace(/[\s.,;:…]+$/,"")}\u2026`};if(this.lane&&!a.sections){const P=V=>{const $=[...V.children].find(oe=>Xt(oe).trim());return $&&!wn($)?P($):Xt(V)},F=V=>{const $=V.querySelector("h1,h2,h3,h4"),oe=[...V.children].find(K=>K.getBoundingClientRect().height<40&&Xt(K).trim());return l(V.getAttribute("aria-label")??(oe&&Xt(oe))??($&&zi($))??P(V))};return this.lane.panels.map((V,$)=>({name:F(V)||($?"":"Top"),y:s(V)-30,at:V})).filter(V=>V.name).map(({name:V,y:$,at:oe},K,Y)=>{const ne=this.lies(oe),ce={x:ne.x-t/2,y:ne.y+Math.min(ne.h/2,150),h:this.solidOf.get(oe)?.top??0,pale:Lt(this.background).reduce((de,ue)=>de+ue,0)>1.5},ve=Y[K+1]?.y??n;return{name:V,x:0,y:K?$:i,w:t,h:ve-(K?$:i),targets:[ce]}})}a.sections&&(o=a.sections.flatMap(({name:P,at:F})=>{const V=Ne.doc.querySelector(F);return V||this.remarks.push(`section "${P}": nothing matches ${F}`),V?[{name:P,y:s(V),at:V}]:[]}));const h=P=>{const F=be(P);return F.clip.startsWith("rect(")||/inset\((50|100)%/.test(F.clipPath)||P.getBoundingClientRect().height<P.offsetHeight*Ht(P)*.75?!1:P.getClientRects().length&&F.visibility==="visible"&&P.getBoundingClientRect().height>8&&P.getBoundingClientRect().width>4&&!P.closest("nav,footer,dialog,aside")},u=P=>{const F=P.closest('a,button,[role="button"]')??P.querySelector('a,button,[role="button"]');return!F||F.getBoundingClientRect().height>72||Xt(F).trim()!==Xt(P).trim()?!1:[F,...F.querySelectorAll("*")].some(V=>{const[$,oe]=[F.getBoundingClientRect(),V.getBoundingClientRect()];if(oe.width<$.width*.9||oe.height<$.height*.9)return!1;const K=be(V);return!ct(K.backgroundColor)||K.backgroundImage!=="none"||K.boxShadow!=="none"||parseFloat(K.borderTopWidth)>0&&parseFloat(K.borderLeftWidth)>0})},c=P=>{const F=[...Ne.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(F.some(P))return F;const V=[...Ne.doc.querySelectorAll('a[href*="#"]')].filter($=>$.getClientRects().length&&$.getBoundingClientRect().height<72&&P($)&&Xt($).trim());for(const $ of V)for(let oe=$.parentElement;oe&&oe!==Ne.doc.body;oe=oe.parentElement){const K=V.filter(Y=>oe.contains(Y));if(!(new Set(K.map(P)).size<3)){if(K.reduce((Y,ne)=>Y+Xt(ne).trim().length,0)>Xt(oe).trim().length*.7)return K;break}}return F},d=(P,F)=>{const[V,$]=[P.getBoundingClientRect(),F.getBoundingClientRect()];return V.top>$.top-8&&V.bottom<$.bottom+8&&(V.right<=$.left+4||V.left>=$.right-4)},p=P=>{const F=parseFloat(be(P).fontSize);return F<22&&P.getBoundingClientRect().height>F*2.2&&Xt(P).trim().length>60},f=P=>{const{span:F}=this;return F?P.filter(V=>{const{top:$,bottom:oe}=V.getBoundingClientRect();return oe>F.from&&$<F.to}):P};let x=f([...e.querySelectorAll("h1,h2")]).filter(P=>h(P)&&!u(P)&&!p(P));x=x.filter(P=>{const F=P.getBoundingClientRect();return!x.some(V=>{if(V===P||V.getBoundingClientRect().left>F.left-60||V.getBoundingClientRect().top>F.top+8)return!1;let $=V;for(;$.parentElement&&!$.parentElement.contains(P);)$=$.parentElement;const oe=$.getBoundingClientRect();return $!==V&&oe.right<=F.left+4&&oe.bottom>F.bottom+this.scroller.view*.6&&oe.width>F.width*1.2})});const g=P=>{for(let F=P.parentElement,V=0;F&&F!==e&&V<6;F=F.parentElement,V++){const $=F.getAttribute("class"),oe=[...F.parentElement?.children??[]].filter(ne=>ne.tagName===F.tagName&&ne.getAttribute("class")===$&&ne.querySelector(P.tagName));if(oe.length<2)continue;const K=F.getBoundingClientRect();if(P.closest("article,li,a,figure")&&oe.some(ne=>ne!==F&&Math.abs(ne.getBoundingClientRect().top-K.top)<8&&K.width>0))return!0;const Y=be(F);return oe.length>2&&[Y.borderLeftWidth,Y.borderTopWidth,Y.borderBottomWidth].every(ne=>parseFloat(ne)>0)&&!ct(Y.borderLeftColor)&&K.height<this.scroller.view*.6}return!1},m=P=>{if(P.matches("h1"))return!1;const F=[...P.parentElement?.children??[]].find($=>$.matches("h1")&&$.getClientRects().length),V=F?P.getBoundingClientRect().top-F.getBoundingClientRect().bottom:-1;return!!F&&V>-8&&V<60};x.filter(P=>!g(P)).length>1&&(x=x.filter(P=>!g(P))),x=x.filter(P=>!m(P));const v=f([...e.querySelectorAll("h3,h4,h5,h6")]).filter(P=>h(P)&&!u(P)),S=P=>{const F=P.length<3,V=Y=>Y.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim()||null,$=Y=>{let ne=Y.parentElement;for(;ne?.parentElement&&ne.childElementCount===1;)ne=ne.parentElement;return ne},oe=new Set(P.flatMap(({at:Y})=>(Y?.closest("section")?$(Y.closest("section")):null)??[]));let K=[...e.querySelectorAll("section,[id]")].flatMap(Y=>{const ne=Y.getBoundingClientRect();if(ne.height<100||ne.width<200||x.some(M=>Y.contains(M))||Y.closest("nav,footer,aside,dialog,header")||!Y.matches("section")&&ne.height<240)return[];const ce=[...Y.querySelectorAll("*")].filter(M=>[...M.childNodes].some(G=>G.nodeType===3&&G.data.trim())).map(M=>({at:M,box:M.getBoundingClientRect()})).filter(({at:M,box:G})=>G.height>6&&G.width>6&&G.left<this.scroller.width&&be(M).visibility==="visible"),ve=Math.min(...ce.map(M=>M.box.top)),de=ce.filter(M=>M.box.top<ve+40).sort((M,G)=>M.box.left-G.box.left)[0];if(!de||ve>ne.top+140)return[];const ue=de.at.closest("a,button,li,label,[role=tab]");for(let M=de.at;M&&M!==Y&&M.getBoundingClientRect().height<48;M=M.parentElement)V(M)&&(de.at=M);for(;de.at.parentElement!==Y&&Y.contains(de.at.parentElement)&&de.at.parentElement.getBoundingClientRect().height<48&&(V(de.at.parentElement)||Xt(de.at.parentElement).trim().length<=30);)de.at=de.at.parentElement;const xe=V(de.at)??zi(de.at),[N,ke]=[xe.trim(),l(xe)];if(!ke||N.length>30||de.box.height>48||de.box.left>Math.min(...ce.map(M=>M.box.left))+60||ue&&Y.contains(ue)&&!(ue.matches("a")&&Y.matches("section")))return[];const{fontWeight:Oe,fontSize:U}=be(de.at);return[{name:ke,y:s(Y)-24,at:Y,strong:parseInt(Oe)>=600||parseFloat(U)>=18}]});return K=K.filter((Y,ne)=>!K.some((ce,ve)=>ve<ne&&(Math.abs(ce.y-Y.y)<90||ce.name===Y.name&&ce.at.contains(Y.at)))&&!P.some(ce=>Math.abs(ce.y-Y.y)<90)),new Set(K.map(Y=>Y.name)).size<K.length?[]:K.length>2&&(F||K.length>=P.length-1)?K:K.filter(Y=>Y.strong&&Y.at.matches("section")&&oe.has($(Y.at)))},_=new Map,w=P=>{const F=P.getBoundingClientRect();for(let V=P.parentElement,$=0;V&&V!==e&&$<5;V=V.parentElement,$++){if(V.querySelectorAll("h1,h2").length>1)return null;const oe=[...V.querySelectorAll("img,video,canvas")].map(K=>K.getBoundingClientRect()).find(K=>K.height>120&&K.width>160&&K.bottom<=F.top+8&&F.top-K.bottom<90&&K.left<F.right&&K.right>F.left);if(oe&&V.getBoundingClientRect().height<this.scroller.view*1.6)return this.boxOf(oe)}return null};if(!a.sections){const P=new Set,F=K=>K.pathname===Ne.doc.location.pathname&&K.hash.length>1?Ne.doc.getElementById(decodeURIComponent(K.hash.slice(1))):null;for(const K of c(F)){const Y=F(K);if(!Y||P.has(Y)||!e.contains(Y)||!Y.getClientRects().length||Y.getBoundingClientRect().height<4&&!Y.textContent.trim()&&![...x,...e.querySelectorAll("h3,h4,section,article")].some(de=>de.getClientRects().length&&s(de)>s(Y)-8&&s(de)<s(Y)+240))continue;P.add(Y);const ne=Y.contains(e)||Y.getBoundingClientRect().height>this.scroller.height*.8,ce=ne&&e.querySelector("h1"),ve=ne?ce&&Xt(ce).trim().length<=18&&l(zi(ce))||"Top":l(zi(K));ve&&o.push({name:ve,y:s(Y),at:Y})}if(o.length>=3){const K=new Set([...P].map(Y=>(Y.matches("h1,h2")?Y:Y.querySelector("h1,h2"))?.tagName));for(const Y of x){const ne=s(Y)-24,ce=l(zi(Y));ce&&K.has(Y.tagName)&&![...P].some(ve=>ve.contains(Y)||Y.contains(ve)||d(Y,ve))&&!o.some(ve=>Math.abs(ve.y-ne)<90)&&o.push({name:ce,y:ne,at:Y})}}else{o=x.map((ce,ve)=>{const de=ve||!ce.matches("h1")?w(ce):null;return de&&_.set(ce,de),{name:l(zi(ce)),y:(de?.y??s(ce))-24,at:ce}}).filter(ce=>ce.name),o.length<3&&o.push(...S(o));let K=[];const Y=ce=>ce.length?ce[ce.length-1].y-ce[0].y+1:0,ne=[];for(const ce of o.length>2?[]:["H3","H4","H5","H6"]){const ve=v.filter(ue=>ue.tagName===ce),de=[];for(const ue of ve.sort((xe,N)=>s(xe)-s(N))){const xe=l(zi(ue));xe&&(!de.length||s(ue)-24-de[de.length-1].y>60)&&de.push({name:xe,y:s(ue)-24,at:ue})}!de.length||ve.length/de.length>2||new Set(de.map(ue=>ue.name)).size<de.length||(o.length+ne.length<3&&ne.push(...de.filter(ue=>parseFloat(be(ue.at).fontSize)>=19&&!ne.some(xe=>Math.abs(xe.y-ue.y)<90))),Y(de)>Y(K)*1.3&&(K=de))}o.push(...(ne.length?ne:K).filter(ce=>!o.some(ve=>Math.abs(ve.y-ce.y)<90)))}const V=o.flatMap(({at:K})=>K?[K.matches("h1,h2,h3,h4,h5,h6")?K:K.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter(K=>K!==null&&!K.matches("h1"));if(V.length){const K=(ue,xe)=>{const[N,ke]=[ue.getBoundingClientRect(),xe.getBoundingClientRect()];return Math.abs(s(ue)-s(xe))<90&&(N.right<=ke.left+4||N.left>=ke.right-4)},Y=ue=>parseFloat(be(ue).fontSize)*Ht(ue),ne=V.map(Y).sort((ue,xe)=>ue-xe)[Math.floor(V.length/2)],ce=[...x,...v].filter(ue=>!V.includes(ue)&&!ue.matches("h1")&&Y(ue)>=Math.max(20,ne*.72)&&!ue.closest("li,a,button,figure,table")&&!g(ue)&&!x.some(xe=>xe.matches("h1")&&K(xe,ue))).sort((ue,xe)=>s(ue)-s(xe)),ve=ce.filter(ue=>!ce.some(xe=>xe!==ue&&Math.abs(s(xe)-s(ue))<60)),de=[...o.map(ue=>ue.y+24),...ve.map(s),n].sort((ue,xe)=>ue-xe);for(const ue of ve){const xe=s(ue),N=l(zi(ue)),ke=de.find(M=>M>xe+1)??n;if(!N||ke-xe<260||o.some(M=>Math.abs(M.y+24-xe)<200))continue;const Oe=V.filter(M=>s(M)<xe).sort((M,G)=>s(G)-s(M))[0];let U=Oe??null;for(;U?.parentElement&&!V.some(M=>M!==Oe&&U.parentElement.contains(M));)U=U.parentElement;U?.contains(ue)&&Y(ue)<ne*.95||o.push({name:N,y:xe-24,at:ue})}}{const K=o.length<3,Y=o.flatMap(({at:ne})=>ne?[ne.closest("section")??ne]:[]);for(const ne of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const ce=ne.getBoundingClientRect(),ve=ne.getAttribute("aria-labelledby"),de=l(ne.getAttribute("aria-label")??(ve&&Ne.doc.getElementById(ve.split(" ")[0])?.textContent)??"");if(!de||ce.height<60||ce.width<200||be(ne).visibility!=="visible"||x.some(xe=>ne.contains(xe))||!K&&(ce.height<160||Y.some(xe=>xe.contains(ne)||ne.contains(xe))||ne.closest("nav,footer,aside,dialog,[role=dialog]")||!Y.some(xe=>xe.matches("section")&&(xe.parentElement===ne.parentElement||xe.parentElement===ne.parentElement?.parentElement)))||ne.querySelector("section[aria-label],section[aria-labelledby]"))continue;const ue=s(ne)-24;o.some(xe=>Math.abs(xe.y-ue)<90)||o.push({name:de,y:ue,at:ne})}}o.length>=3&&o.push(...S(o)),o.sort((K,Y)=>K.y-Y.y),o=o.filter((K,Y)=>Y===0||K.y-o[Y-1].y>(o[Y-1].at?.matches("h1")?90:60)),o=o.filter(K=>K.y>=i-40&&K.y<n);const $=K=>(o[K+1]?.y??n)-o[K].y,oe=new Map;if(o.forEach((K,Y)=>{const ne=oe.get(K.name);(ne===void 0||o[ne].y-i<this.scroller.view&&$(Y)>$(ne)*1.5)&&oe.set(K.name,Y)}),o=o.filter((K,Y)=>oe.get(K.name)===Y),this.staged?o=[{name:e.querySelector("h1")&&l(zi(e.querySelector("h1")))||"Top",y:i}]:this.source.name&&!(this.source.first&&this.source.last)?o=[{name:this.source.name,y:i}]:(!o.length||o[0].y-i>500||o[0].y-i>100&&!o[0].at?.matches("h1")&&!o[0].at?.querySelector("h1"))&&o.unshift({name:this.source.name??"Top",y:i}),o.length>16){const K=(o.length-1)/15;o=Array.from({length:16},(Y,ne)=>o[Math.round(ne*K)])}}const b=o[0]?.at;if(!a.sections&&b?.matches("h1")&&!o.some(P=>P.name==="Top")){const P=Ne.doc.createRange();([...b.querySelectorAll("svg,img")].some(F=>{const V=F.getBoundingClientRect(),$=Ne.doc.createTreeWalker(b,4);for(;$.nextNode();){const oe=$.currentNode;if(!/^\p{Ll}/u.test(oe.data))continue;P.setStart(oe,0),P.setEnd(oe,1);const K=P.getBoundingClientRect();if(Math.abs(K.left-V.right)<4&&K.top<V.bottom&&K.bottom>V.top)return!0}return!1})||/^\p{Ll}\S*\s+\S+[\s…]/u.test(o[0].name))&&(o[0].name="Top")}o.sort((P,F)=>P.y-F.y);const E=P=>!this.outside.has(P)&&P.clips.every(F=>P.y+P.h/2>F.y&&P.y+P.h/2<F.y+F.h&&P.x+P.w>F.x&&P.x<F.x+F.w),y=[...this.raw,...this.cuts.map(P=>P.op)].filter(P=>P.kind==="text"&&P.alpha>.2&&E(P)),T=new Map(this.cuts.map(P=>[P.op,P.lift])),I=(P,F)=>P.x+P.w>F.x-2&&P.x<F.x+F.w+2&&P.y+P.h/2>F.y&&P.y+P.h/2<F.y+F.h,A=P=>P.reduce((F,V)=>!F||V.y+V.h/2<F.y||V.x<F.x&&V.y<F.y+F.h/2?V:F,null),D=[...y.map(P=>({x:P.x,y:P.y,w:P.w,h:P.h,top:T.get(P)??0,solid:!1})),...this.raw.filter(P=>P.kind!=="text"&&P.kind!=="shadow"&&P.alpha>.2&&E(P)&&P.w>3&&P.h>3&&Math.max(P.w,P.h)<(P.kind==="image"?240:48)).map(P=>({x:P.x,y:P.y,w:P.w,h:P.h,top:0,solid:!1})),...this.cuts.filter(P=>P.op.kind==="image"&&!P.on&&!this.outside.has(P.op)&&(P.op.w>=48||P.op.h>=48)).map(({op:P,lift:F})=>({x:P.x,y:P.y,w:P.w,h:P.h,top:F,solid:!0})),...this.solids.filter(P=>!P.on&&!this.outside.has(P)).map(P=>({x:P.x,y:P.y,w:P.w,h:P.h,top:P.top,solid:!0})),...this.raw.filter(P=>P.kind==="fill"&&P.pane&&E(P)).map(P=>({x:P.x,y:P.y,w:P.w,h:P.h,top:0,solid:!0}))],L=new Map([...new Map(this.paged.map(P=>[Object.values(P.box).join(),P.box])).values()].map(P=>{const F=this.solids.find($=>!$.on&&$.x<P.x+8&&$.y<P.y+8&&$.x+$.w>P.x+P.w-8&&$.y+$.h>P.y+P.h-8),V=F&&D.find($=>$.solid&&$.x===F.x&&$.y===F.y&&$.w===F.w)||{x:P.x,y:P.y,w:P.w,h:P.h,top:F?.top??0,solid:!0};return D.includes(V)||D.push(V),[V,P]})),C=(P,F)=>{const V=(Y,ne)=>Lt(Y,ne).reduce((ce,ve)=>ce+ve,0)>1.5;let $=this.background,oe=!1;for(const Y of this.raw)Y.kind!=="fill"&&Y.kind!=="image"||Y.alpha<.6||Y.turn||Y.w<60||Y.h<30||Y.x>P||Y.x+Y.w<P||Y.y>F||Y.y+Y.h<F||Y.clips.some(ne=>P<ne.x||P>ne.x+ne.w||F<ne.y||F>ne.y+ne.h)||(Y.kind==="image"?oe=!0:Y.paint.includes("gradient(")?[$,oe]=[yn(Va.exec(Y.paint)?.[0]??$,$),!1]:[$,oe]=[yn(Y.paint,$),oe&&Lt(Y.paint,"#000").join()!==Lt(Y.paint,"#fff").join()]);if(!oe)return V($,"#fff");const K=y.reduce((Y,ne)=>Math.abs(ne.y+ne.h/2-F)<60&&ne.x>P-20&&(!Y||ne.x<Y.x)?ne:Y,null);return K?.kind==="text"&&!K.paint.includes("gradient(")?!V(K.paint,$):V($,"#fff")},k=P=>{const F=P.y+Math.min(P.h/2,150);let V=P;for(const $ of D)$.x<V.x-1&&$.y+2<F&&$.y+$.h-2>F&&(V=$);return{x:V.x-(V.solid?0:10)-t/2,y:F,h:V.top/(V.solid?1:2),pale:C(V.x-14,F)}},H=P=>P.reduce((F,V)=>!F||V.x<F.x?V:F,null),B=(P,F)=>P.x+P.w/2>F.x-4&&P.x+P.w/2<F.x+F.w+4&&P.y+P.h/2>F.y&&P.y+P.h/2<F.y+F.h,J=(P,F=[])=>{const V=D.filter(Y=>B(Y,P)&&!F.some(ne=>B(Y,ne))),$=V.reduce((Y,ne)=>!Y||ne.y+ne.h/2<Y.y?ne:Y,null);if(!$)return null;const oe=H(V.filter(Y=>Y.y<$.y+$.h&&Y.y+Y.h>$.y)),K=V.find(Y=>L.has(Y))??H(V.filter(Y=>Y.solid));return K&&L.has(K)?k(K):k(K&&K.x<oe.x-6?K:oe)},q=P=>this.lies(P),ee=P=>!P.getClientRects().length&&be(P).display==="contents",ae=P=>{const F=[...P.children];return F.filter(ee).length>2?F.flatMap(V=>ee(V)?[...V.children]:[V]):F},Ae=(P,F,V)=>{const $=new Map,oe=new Set,K=ae(P);for(const de of K){if(de.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span,dt+dd")||P.matches("pre,code")||!de.getClientRects().length)continue;const ue=q(de);if(ue.h<12||ue.w<60||ue.y<F||ue.y+ue.h>V+30)continue;const xe=`${de.tagName} ${P.matches("ul,ol,dl")?"":de.getAttribute("class")??""}`;if(!D.some(N=>B(N,ue))){ue.h>80&&de.textContent.trim()&&oe.add(xe);continue}$.set(xe,[...$.get(xe)??[],ue])}const Y=K.filter(de=>de.getClientRects().length),ne=Y[0]?.querySelector("h2,h3,h4,h5,h6")?.tagName;if(Y.length>2&&$.size>1&&ne&&be(P).display.includes("grid")&&Y.every(de=>de.tagName===Y[0].tagName&&de.querySelectorAll(ne).length===1)){const de=[...$.values()].flat();$.clear(),$.set("",de)}const ce=[...$].filter(([,de])=>de.length===1);for(const[de,[ue]]of ce){const xe=ce.find(([N,[ke]])=>N!==de&&$.has(N)&&N.split(" ")[0]===de.split(" ")[0]&&Math.abs(ke.x-ue.x)<6&&Math.abs(ke.w-ue.w)<6&&Math.abs(ke.h-ue.h)<ue.h*.3);xe&&($.get(xe[0]).push(...$.get(de)),$.delete(de))}const ve=[];for(const[de,ue]of $){const xe=[];for(const N of ue.sort((ke,Oe)=>ke.y-Oe.y||ke.x-Oe.x)){const ke=xe[xe.length-1];ke&&N.y<ke.y+ke.h-4?N.x<ke.x&&(xe[xe.length-1]=N):xe.push(N)}(xe.length>1||oe.has(de)&&xe[0].h>80)&&Math.max(...xe.map(N=>N.x))-Math.min(...xe.map(N=>N.x))<40&&ve.push(xe)}return ve.length?ve:K.flatMap(de=>{if(de.matches("nav,footer,dialog,aside,svg,pre")||!de.getClientRects().length&&!ee(de))return[];if(ee(de))return Ae(de,F,V);const ue=q(de);return ue.y+ue.h<F||ue.y>V?[]:Ae(de,F,V)})},Se=P=>!x.some(F=>s(F)>s(P)-90&&s(F)<s(P)+200&&!d(F,P)),Ve=(P,F,V)=>{const $=q(P);let oe=P;for(;oe.parentElement&&oe.parentElement!==e&&e.contains(oe.parentElement)&&q(oe.parentElement).x>$.x-40;)oe=oe.parentElement;const K=q(oe);if(oe===P||K.x<t*.16||Math.min(V,K.y+K.h)-$.y<(V-F)*.5)return null;const Y=D.filter(N=>N.x+N.w<K.x+4&&N.y<V&&N.y+N.h>F),ne=this.raw.some(N=>N.kind==="image"&&N.alpha>.5&&N.w>200&&N.h>160&&N.x+N.w<K.x+40&&N.y<V-60&&N.y+N.h>$.y+60);if(!ne&&!Y.some(N=>N.w>60||N.solid))return null;const ce=$.y+$.h-2,ve=N=>Math.abs(N[0].x-$.x)<t*.2,de=[...new Set([...oe.querySelectorAll("p")].map(N=>N.parentElement))].map(N=>ae(N).filter(ke=>ke.matches("p")).map(q).filter(ke=>ke.h>12&&ke.h<90&&ke.y>ce&&ke.y+ke.h<V)).filter(N=>ne&&N.length>2),ue=[...Ae(oe,ce,V).filter(ve),...de.filter(ve)].sort((N,ke)=>ke.length-N.length)[0];if(!ue){const N=D.filter(Oe=>Oe.y>=ce&&Oe.y+Oe.h<=V&&B(Oe,K)).sort((Oe,U)=>Oe.y-U.y||Oe.x-U.x)[0];if(!N)return null;const ke=N.y+Math.min(N.h/2,150);return{to:[{x:N.x-(N.solid?0:10)-t/2,y:ke,h:N.top/(N.solid?1:2),pale:C(N.x-14,ke)}],x:K.x,points:!1}}const xe=ue.flatMap(N=>{const ke=D.filter(G=>B(G,N)),Oe=H(ke.filter(G=>G.solid&&G.h>N.h*.4))??H(ke);if(!Oe)return[];const U=Oe.y+Math.min(Oe.h/2,150),M=G=>!Y.some(O=>O.h<60&&O.y-5<G&&O.y+O.h+5>G);for(let G=0;G<Math.max(Oe.h,N.h);G+=3)for(const O of[U+G,U-G]){const z=H(ke.filter(he=>he.y<O&&he.y+he.h>O));if(O>N.y&&O<N.y+N.h&&z&&M(O))return[{x:z.x-(z.solid?0:10)-t/2,y:O,h:z.top/(z.solid?1:2),pale:C(z.x-14,O)}]}return[]});return xe.length?{to:Za(xe),x:K.x,points:de.includes(ue)}:null},ze=(P,F)=>{const V=this.solids.filter(ce=>ce.kind!=="image"&&ce.element!==P&&ce.element.contains(P)&&ce.w<t*.6&&ce.h>90&&ce.y+ce.h<=F+30).sort((ce,ve)=>ce.w*ce.h-ve.w*ve.h)[0];if(!V)return null;let $=V.element;for(;$&&$!==e&&be($).position!=="absolute";)$=$.parentElement;const oe=D.filter(ce=>ce.x<V.x-8&&ce.y+ce.h>V.y&&ce.y<V.y+V.h);if(!$||$===e||!oe.length)return null;const K=V.y+Math.min(V.h/2,150),Y=ce=>Math.min(20,...oe.map(ve=>Math.max(ve.y-ce,ce-ve.y-ve.h)));let ne=K;for(let ce=0;ce<V.h/2-12;ce+=3)for(const ve of[K+ce,K-ce])ve>V.y+12&&ve<V.y+V.h-12&&Y(ve)>Y(ne)+2&&(ne=ve);return[{x:V.x-t/2,y:ne,h:V.top,pale:C(V.x-14,ne)}]},Xe=[...new Set([...this.held,...Ne.doc.querySelectorAll("nav,header,[role=navigation]")])].flatMap(P=>{if(!P.isConnected||P.ownerDocument!==Ne.doc||!P.getClientRects().length||P.querySelector("h1"))return[];const F=q(P);return F.y<120&&F.h<160?[F]:[]}),re=(P,F,V,$)=>{const oe=P&&!$&&_.get(P);if(oe){const ve=oe.y+Math.min(oe.h/2,150);return[{x:Math.max(0,oe.x)-4-t/2,y:ve,h:0,pale:C(oe.x-14,ve)}]}const K=se(P,F,V,$),Y=$?null:P&&(P.matches("h1,h2,h3,h4,h5,h6")?P:P.querySelector("h1,h2,h3,h4,h5,h6")),ne=Y&&ze(Y,V);if(ne)return ne;const ce=Y&&Ve(Y,F,V);return ce&&(ce.points||K.some(ve=>ve.x+t/2<ce.x-20))?ce.to:K},se=(P,F,V,$)=>{const oe=P&&(P.matches("h1,h2,h3,h4,h5,h6")?P:P.querySelector("h1,h2,h3,h4,h5,h6")),K=x.filter(O=>s(O)>F-30&&s(O)<V).sort((O,z)=>s(O)-s(z)),Y=oe?[oe]:P&&!P.contains(e)&&Se(P)?[]:[K.find(O=>O.matches("h1")),...K].filter(O=>O!==void 0);let ne=null,ce=null;for(const O of Y){const z=q(O);if(ne=A(y.filter(he=>I(he,z))),ne){ce=O;break}}if($&&ne&&ce?.matches("h1")&&(o.length>1||V-F<this.scroller.view*2))return[k({...ne,top:T.get(ne)??0,solid:!1})];const ve=ne?ne.y+ne.h:F,de=Ae(e,ve-2,V),ue=Math.max(1,Math.max(...D.filter(O=>O.y>=ve-2&&O.y+O.h<=V).map(O=>O.y+O.h),ve)-ve);for(const O of[...de]){const[z,he]=[O[0],O[O.length-1]];de.some(fe=>fe!==O&&fe.every(W=>W.w<t*.3&&W.h<130)&&z.w>fe[0].w*1.5&&fe[0].x+Math.max(...fe.map(W=>W.w))<=z.x+8&&fe[0].y<he.y+he.h&&fe[fe.length-1].y+fe[fe.length-1].h>z.y)&&de.splice(de.indexOf(O),1)}const xe=O=>O[O.length-1].y+O[O.length-1].h-O[0].y,N=Math.min(...D.filter(O=>O.y>=ve-2&&O.y+O.h<=V).map(O=>O.x)),ke=O=>O.x+t/2<N+t*.2,Oe=de.filter(O=>xe(O)>ue*.2).flatMap(O=>{const z=O.flatMap(he=>J(he)??[]);return z.filter(ke).length>1?z.filter(he=>ke(he)||he.x+t/2<N+t*.35):z.filter(ke)}),U=oe||!P||!Se(P)?null:de.filter(O=>xe(O)>ue*.2).map(O=>O.flatMap(z=>{const he=D.some(fe=>fe.solid&&fe.h>120&&B(fe,z))?J(z):null;return he&&he.x+t/2>z.x-20?[he]:[]})).find(O=>O.length>2&&O.length>Oe.length);if(U)return Za(U);if(!Oe.length&&ne){const O=de.filter(z=>z.length>2&&xe(z)>ue*.3&&Math.abs(z[0].x-ne.x)<t*.06).flat().flatMap(z=>{const he=J(z);return he&&he.x+t/2>z.x-20?[he]:[]});if(O.length>2)return Za(O)}if(!Oe.length){const O=this.raw.find(z=>z.kind==="image"&&z.w>t*.4&&z.h>120&&z.x<t*.2&&!(z.live&&z.w>t*1.1)&&z.y>=ve-2&&z.y+z.h<=V+30);if(O)return[{x:Math.max(0,O.x)-4-t/2,y:O.y+O.h/2,h:0,pale:C(O.x-14,O.y+O.h/2)}]}if(Oe.length){const O=de.filter(z=>xe(z)>ue*.2).flat();for(const z of this.raw){if(z.kind!=="image"||z.w<t*.35||z.w>t*.9||z.x<2||z.h<200||z.alpha<.5||z.x>N+t*.2||z.y<ve-2||z.y+z.h>V+30)continue;const he=D.some(W=>W.x<z.x-2&&W.y<z.y+z.h&&W.y+W.h>z.y)||Oe.some(W=>W.y>z.y-12&&W.y<z.y+z.h+12),fe=z.y+Math.min(z.h/2,150);!he&&!O.some(W=>B(z,W))&&Oe.push({x:z.x-4-t/2,y:fe,h:0,pale:C(z.x-14,fe)})}}const M=Oe.length?null:D.filter(O=>O.solid&&O.w>t*.15&&O.h>90&&O.y>=ve-2&&O.y+O.h<=V+30).sort((O,z)=>O.y-z.y||O.x-z.x)[0],G=Oe.length?Oe:[M?k(M):J({x:0,y:ve-2,w:t,h:V-ve},Xe.filter(O=>O.y+O.h>ve))??J({x:0,y:ve-2,w:t,h:V-ve})].filter(O=>O!==null);if($&&ne&&ce?.matches("h1")&&G.length>40)return[k({...ne,top:T.get(ne)??0,solid:!1})];if(!G.length){const O=this.raw.filter(z=>(z.kind==="image"||z.mover)&&z.alpha>.2&&z.y>=ve-30&&z.y+z.h<=V+60&&z.x<t*.6&&z.w*z.h>6e3).sort((z,he)=>he.w*he.h-z.w*z.h)[0];if(O){const[z,he]=[Math.max(0,O.x,...O.clips.filter(fe=>!fe.turn).map(fe=>fe.x)),O.y+Math.min(O.h/2,150)];return[{x:z-4-t/2,y:he,h:0,pale:C(z-14,he)}]}if(ne)return[k({...ne,top:T.get(ne)??0,solid:!1})]}return Za(G)},we=[...e.querySelectorAll("footer")].filter(P=>P.getClientRects().length&&!P.closest("article,li,blockquote")&&s(P)+P.getBoundingClientRect().height>n-300).map(s).sort((P,F)=>F-P)[0]??n;return o.map(({name:P,y:F,at:V},$)=>{const oe=$===0?i:Math.max(i,F),K=o[$+1]?.y??n,Y=$===o.length-1&&we>oe+120&&we<K&&!(V&&V.closest("footer"))?we-4:K;return{name:P,x:0,y:oe,w:t,h:K-oe,targets:re(V,oe,Y,this.source.first&&$===0)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(o,s,l,h)=>{const u=(s??"").replace(/\s+/g," ").trim();if(!u||u.length>28||n.length>=40)return;const c=o.x+o.w/2<t/2-20?-1:1,d=c<0?o.x:o.x+o.w;(c<0?d>t*.2:d<t*.8)||n.some(p=>p.side===c&&Math.abs(p.y-o.y)<40)||n.push({text:u,x:d-t/2,y:o.y,h,side:c,link:l})};if(i){for(const o of e.querySelectorAll(i.at)){const s=this.solidOf.get(o),l=s&&this.solids.includes(s)?s:null,h=this.links.findIndex(u=>o.contains(u.element)||u.element.contains(o));a(l??this.boxOf(o.getBoundingClientRect()),(o.querySelector(i.name)??o).textContent,h,l?.top??0)}return n}for(const o of this.solids){if(o.kind!=="image"||o.w<140||o.w>t*.62)continue;let s=o.element.parentElement;for(let u=0;u<5&&s&&!s.querySelector("h1,h2,h3,h4,h5,h6");u++)s=s.parentElement;const l=s?.querySelectorAll("h2,h3,h4,h5,h6");if(!s||l?.length!==1)continue;const h=l[0].textContent;this.solids.filter(u=>u!==o&&u.kind==="image"&&!u.on&&s.contains(u.element)&&u.w>o.w*.6).length>1||a(o,h,o.link>=0?o.link:this.links.findIndex(u=>s.contains(u.element)),o.top)}return n.filter(o=>n.every(s=>s===o||s.text!==o.text))}}const Du=r=>!/gradient\(|url\(/.test(r)&&!ct(r)&&Lt(r,"#000").every((e,t)=>Math.abs(e-Lt(r,"#fff")[t])<.06),yn=(r,e)=>`rgb(${Lt(r,e).map(t=>Math.round(t*255)).join(", ")})`;function Ay(r,e){let t="";for(const[i,n]of[[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]])for(;r>=i;r-=i)t+=n;return e?t.toUpperCase():t}function Xt(r){const e=Ne.doc.createTreeWalker(r,4),t=Ne.doc.createRange();let i="",n=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}let o=!1;for(let l=a.parentElement;l&&l!==r&&!o;l=l.parentElement){const h=be(l);o=l.matches("[role=tooltip]")||h.position==="absolute"&&(h.visibility==="hidden"||parseFloat(h.opacity)<.02)}if(o)continue;t.selectNodeContents(a);const s=t.getBoundingClientRect();n&&(s.left-n.right>2||s.top>=n.bottom-2||s.left<n.right-4&&s.top>n.top+n.height*.4)&&(i+=" "),i+=a.data,n=s}return i}const zi=r=>_n(Xt(r),be(r).textTransform==="capitalize"?"capitalize":"none");function Cy(r){const[,,e=0,t=0]=r.replace(Va,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function Iu(r,e){const[t,i]=[Lt(r,e),Lt(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const Py=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",Dy=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),qa=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function Lu({x:r,y:e,w:t,h:i},[n,a,o,s]){const[l,h]=[Math.abs(n)*t+Math.abs(o)*i,Math.abs(a)*t+Math.abs(s)*i];return{x:r+(t-l)/2,y:e+(i-h)/2,w:l,h}}function Iy(r,e){const t=/^(x|y|[-\d.]+ [-\d.]+ [-\d.]+) (-?[\d.]+)deg$/.exec(r.rotate),i=r.transform.startsWith("matrix3d");if(!e&&!i&&!t)return;let n=e??new DOMMatrix;if(t){const[a,o,s]=t[1]==="x"?[1,0,0]:t[1]==="y"?[0,1,0]:t[1].split(" ").map(Number);n=n.rotateAxisAngle(a,o,s,Number(t[2]))}return r.transform==="none"?n:n.multiply(new DOMMatrix(r.transform))}const Ly=r=>(r.m11*r.m22-r.m12*r.m21)*(r.m11*(r.m22*r.m33-r.m23*r.m32)-r.m12*(r.m21*r.m33-r.m23*r.m31)+r.m13*(r.m21*r.m32-r.m22*r.m31))<0;function Uu(r){let e=[1,0,0,1];const t=/^(x|y) /.exec(r.rotate)?.[1];if(t)e=Math.cos(parseFloat(r.rotate.slice(2))*Math.PI/180)<0?t==="x"?[1,0,0,-1]:[-1,0,0,1]:e;else if(r.rotate&&r.rotate!=="none"){const n=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(n),Math.sin(n),-Math.sin(n),Math.cos(n)]}if(r.scale&&r.scale!=="none"){const[n,a=n]=r.scale.split(" ").map(Number);e=qa(e,[n,0,0,a])}const i=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(i){const n=i[2].split(",").map(Number);e=qa(e,i[1]?[n[0],n[1],n[4],n[5]]:[n[0],n[1],n[2],n[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Uy(r,e){const t=ct(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:r.x+t,y:r.y+t,w:r.w-t*2,h:r.h-t*2}:r}function $a(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const h=r[l],u=parseFloat(h)||0;return h.includes("%")?u/100*Math.min(e.w,e.h):u}),[i,n,a,o]=t,s=Math.min(1,e.w/(i+n||1),e.w/(a+o||1),e.h/(i+o||1),e.h/(n+a||1));return t.map(l=>l*s)}function pl(r){for(let e=r;e;e=e.parentElement){const t=be(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const Ya=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},fl=r=>r.webkitTextFillColor||r.color,_n=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function Ny(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,o=[],s=r.textDecorationColor||r.color;return ct(s)?[]:(i.includes("underline")&&o.push({y:e+a,h:n,color:s}),i.includes("line-through")&&o.push({y:e-t*.28,h:n,color:s}),o)}const ml=new WeakMap;let Ne;function Ur(r){let e=ml.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},ml.set(r,e)}Ne=e}const Oy=r=>ml.get(r)?.metrics.clear(),Nu="[role=menu],[role=listbox],[data-radix-popper-content-wrapper]",ut=(r,e)=>r.tagName===e,wn=r=>r.tagName==="svg";function Ka(r){let e=Ne.metrics.get(r);if(!e){Ne.g.font=r;const t=Ne.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Ne.metrics.set(r,e)}return e}function ei(r,e,t="0px"){const{g:i}=Ne;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const Ou=new Map;function Lt(r,e="#fff"){const t=`${r} ${e}`,i=Ou.get(t);if(i)return i;const{g:n}=Ne;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),o=[a[0]/255,a[1]/255,a[2]/255];return Ou.set(t,o),o}const ky=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],Fy={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function By(r){const e=be(r),t=s=>s.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=pi(e.fontFamily).map(t),n=[...r.textContent??""].map(s=>s.codePointAt(0));if(!n.length)return[];const a=[],o=(s,l)=>{for(const h of s){if("cssRules"in h&&o(h.cssRules,l),h.constructor.name!=="CSSFontFaceRule"||a.length>3)continue;const u=h.style,c=m=>u.getPropertyValue(m);if(!i.includes(t(c("font-family")))||/italic|oblique/.test(c("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(c("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),p=Number(e.fontWeight);if(d.length>1?p<d[0]||p>d[1]:p!==d[0])continue;const f=c("unicode-range").split(",").flatMap(m=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(m)?.slice(1).map(v=>v&&parseInt(v,16))??[]);if(f.length&&!n.some(m=>f.some((v,S)=>S%2===0&&m>=v&&m<=(f[S+1]??v))))continue;const x=/url\((["']?)(.*?)\1\)/.exec(c("src"))?.[2],g=x&&(x.startsWith("data:")?x:sl(new URL(x,l).href));g&&a.push(`@font-face{font-family:${c("font-family")};font-style:${c("font-style")||"normal"};font-weight:${c("font-weight")||"400"};src:url(${g})}`)}};for(const s of Ne.doc.styleSheets)try{o(s.cssRules,s.href??Ne.doc.baseURI)}catch{}return a}function zy(r){if(!gl.has(r)){const e=sl(r);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));gl.set(r,new DOMParser().parseFromString(t,"image/svg+xml"))}return gl.get(r)}const gl=new Map;function ku(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((u,c)=>{const d=Ne.win.getComputedStyle(u),p=u.closest("defs,symbol")&&u.parentElement?Ne.win.getComputedStyle(u.parentElement):null,f=u.parentElement&&Ne.win.getComputedStyle(u.parentElement),x=c>0&&d.display==="none",g=x?[]:ky;n[c].removeAttribute("class"),n[c].setAttribute("style",g.map(m=>[m,d.getPropertyValue(m)]).filter(([m,v])=>v&&!(p&&/^(fill|stroke)/.test(m)&&p.getPropertyValue(m)===v&&!u.hasAttribute(m))&&(Fy[m]!==v||c>0&&/^(fill|stroke)/.test(m)&&f?.getPropertyValue(m)!==v)&&!(c===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(m))&&!(m.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(m)&&!/^t(ext|span)$/i.test(u.tagName))&&!(m.startsWith("stop")&&u.tagName!=="stop")).map(([m,v])=>`${m}:${v.replace(/url\("[^"#]*#/g,'url("#')}`).join(";")),x&&/^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(u.tagName)&&n[c].setAttribute("style","display:none")}),i.forEach((u,c)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(u.tagName))return;const d=u.parentElement,p=u.getAttribute("attributeName")??"",f=d?.[p]?.animVal,x=n[i.indexOf(d)];f&&typeof f.value=="number"&&x?.setAttribute(p,String(f.value)),n[c].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),o=new Set,s=u=>{for(const c of u.querySelectorAll("use")){const[d,p]=(c.getAttribute("href")??c.getAttribute("xlink:href")??"").split("#");if(!p)continue;const f=d?zy(new URL(d,Ne.doc.baseURI).href):null;if(d&&c.setAttribute("href",`#${p}`),o.has(p)||t.querySelector(`[id="${CSS.escape(p)}"]`))continue;const x=(d&&new URL(d,Ne.doc.baseURI).pathname!==Ne.doc.location.pathname?f:Ne.doc)?.getElementById(p);if(!x)continue;o.add(p);const g=x.cloneNode(!0);a.append(g),s(g)}};s(t);for(const u of t.querySelectorAll("image")){const c=u.getAttribute("href")??u.getAttribute("xlink:href")??"";if(!c||c.startsWith("data:"))continue;const d=sl(new URL(c,Ne.doc.baseURI).href);d&&u.setAttribute("href",d)}a.childNodes.length&&t.prepend(a);const l=[...r.querySelectorAll("text,tspan")].flatMap(u=>By(u));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/Ht(r)} ${e.h/Ht(r)}`);const h=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*h)),t.setAttribute("height",String(e.h*h)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=be(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function Za(r){const e=(n,a)=>n.filter((o,s)=>s===0||o.y-n[s-1].y>a),t=e(r.sort((n,a)=>n.y-a.y),8),i=t.slice(1).map((n,a)=>n.y-t[a].y).sort((n,a)=>n-a);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}async function vl(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function Hy(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await vl(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function Vy(r){const e=xo();if(!e)return null;try{const t=await fetch(r,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const n=i.tracks.selectedTrack?.frameCount??1,{image:a}=await i.decode({frameIndex:Math.floor((n-1)*.6)}),o=Object.assign(document.createElement("canvas"),{width:a.displayWidth,height:a.displayHeight});o.getContext("2d").drawImage(a,0,0),a.close(),i.close();const s=await new Promise(l=>o.toBlob(l));return s&&await vl(URL.createObjectURL(s),!1)}catch{return null}}const Fu=new WeakMap,[Wy,Gy]=[6e6,3200];async function Xy(r,e){const{naturalWidth:t,naturalHeight:i}=e;if(t*i<Wy||!/^(https?|blob):/.test(r))return;const n=Math.min(1,Gy/Math.max(t,i));try{const a=await fetch(r,{mode:"cors",credentials:"omit",cache:"force-cache"});a.ok&&Fu.set(e,await createImageBitmap(await a.blob(),{resizeWidth:Math.round(t*n),resizeHeight:Math.round(i*n),resizeQuality:"high"}))}catch{}}const Nr=r=>Fu.get(r)??r;class jy{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=np(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const a=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&a.add(l.src);for(const h of(l.masks??[]).flatMap(u=>[u,...u.more??[]]))h.src&&!this.found.has(h.src)&&a.add(h.src)}if(!a.size)return void await n;let o=!0;const s=Promise.all([...a].map(l=>{let h=this.coming.get(l);return h||this.coming.set(l,h=this.fetch(l)),h.then(()=>{o||i(l)})}));await Promise.race([s,new Promise(l=>setTimeout(l,t))]),o=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await Vy(e):null)??await vl(e,t)??(t?await Hy(e):null);if(i&&await e_(e,i)&&Gu.add(i),i&&await Xy(i.src,i),this.found.set(e,i),i)return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const n=(this.tries.get(e)??0)+1;this.tries.set(e,n),n<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(n-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...o]=[[1,1],[22,1],[1,22],[22,22]].map(([s,l])=>[...i.getImageData(s,l,1,1).data]);o.every(s=>s.every((l,h)=>Math.abs(l-a[h])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}rounded(e){const t=this.corners.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return 0;const n=200,a=Object.assign(document.createElement("canvas"),{width:n,height:n}).getContext("2d",{willReadFrequently:!0});let o=0;try{a.drawImage(Nr(i),0,0,n,n);const s=(h,u)=>{let c=0;for(;c<n/2&&h[(u?n-1-c:c)*4+3]<128;)c++;return c},l=[0,n-1].map(h=>a.getImageData(0,h,n,1).data).flatMap(h=>[s(h,!1),s(h,!0)]);Math.min(...l)>0&&Math.max(...l)<n/2&&Math.max(...l)-Math.min(...l)<6&&(o=Math.max(...l)/n)}catch{}return this.corners.set(e,o),o}corners=new Map;fine(e){const t=this.thin.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return!1;const n=Math.min(1,240/Math.max(i.naturalWidth||240,i.naturalHeight||240)),[a,o]=[Math.max(8,Math.round((i.naturalWidth||240)*n)),Math.max(8,Math.round((i.naturalHeight||240)*n))],s=Object.assign(document.createElement("canvas"),{width:a,height:o}).getContext("2d",{willReadFrequently:!0});let l=!1;try{s.drawImage(Nr(i),0,0,a,o);const{data:h}=s.getImageData(0,0,a,o),u=(p,f)=>p>=0&&f>=0&&p<a&&f<o&&h[(f*a+p)*4+3]>60;let[c,d]=[0,0];for(let p=0;p<o;p++)for(let f=0;f<a;f++)u(f,p)&&(c++,u(f-3,p)&&u(f+3,p)&&u(f,p-3)&&u(f,p+3)&&d++);l=c>60&&d<c*.12}catch{}return this.thin.set(e,l),l}thin=new Map;seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const n=24,a=document.createElement("canvas");a.width=a.height=n;const o=a.getContext("2d",{willReadFrequently:!0});let s=!1;try{o.drawImage(Nr(i),0,0,n,n);const{data:l}=o.getImageData(0,0,n,n),h=(c,d)=>l[(d*n+c)*4+3]<128,u=[0,n-1].flatMap(c=>[0,n-1].map(d=>[...l.slice((c*n+d)*4,(c*n+d)*4+4)]));u.every(c=>c[3]>250&&c.every((d,p)=>Math.abs(d-u[0][p])<5))&&this.grounds.set(e,[u[0][0]/255,u[0][1]/255,u[0][2]/255]),s=[h(1,1),h(n-2,1),h(1,n-2),h(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,s),s}}const Bu=/drop-shadow\((?:[^()]|\([^()]*\))*\)/g,Qa=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return(r.filter.includes("drop-shadow")?[...r.filter.matchAll(Bu)].reduce((n,[a])=>Math.max(n,[...a.matchAll(/(-?[\d.]+)px/g)].reduce((o,[,s])=>o+Math.abs(Number(s))*1.5,0)),0):0)+t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},Ji=(r,e)=>{const t=Qa(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function Ja(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const o=r.getContext("2d",{alpha:!1});o.fillStyle=n,o.fillRect(0,0,r.width,r.height),o.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),o.translate(-e.x,-e.y),Mn(o),xl(o,i.filter(s=>Ji(s,e)),t,a)}function xl(r,e,t,i){for(let n=0;n<e.length;n++){const{group:a}=e[n];if(!a){tr(r,e[n],t,i);continue}const o=Object.assign(document.createElement("canvas"),{width:r.canvas.width,height:r.canvas.height}).getContext("2d");for(Mn(o),o.setTransform(r.getTransform());e[n]?.group===a;n++)tr(o,e[n],t,i);n--,r.save(),r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation=yl(a.blend),r.drawImage(o.canvas,0,0),r.restore()}}const yl=r=>r==="plus-lighter"?"lighter":r;function Mn(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function qy(r,e,t,i){const n=r.getTransform(),a=Qa(e)+1,[o,s]=[Math.max(0,Math.floor(n.a*(e.x-a)+n.e)),Math.max(0,Math.floor(n.d*(e.y-a)+n.f))],l=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+a)+n.e))-o,h=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+a)+n.f))-s;if(l<=0||h<=0)return;const u=()=>{const p=Object.assign(document.createElement("canvas"),{width:l,height:h}).getContext("2d");return Mn(p),p.setTransform(n.a,0,0,n.d,n.e-o,n.f-s),p},c=u();tr(c,{...e,masks:void 0,blend:""},t,i);const d=p=>{const f=u();p.turn&&_l(f,p,p.turn),f.beginPath(),jt(f,p,p.r);const{hole:x}=p;if(x){const g={x:p.x+x.l,y:p.y+x.t,w:p.w-x.l-x.r,h:p.h-x.t-x.b};jt(f,g,p.r.map(m=>Math.max(0,m-x.t))),f.fill("evenodd")}else{f.clip();const g=p.src?i.get(p.src):null;if(p.src&&!g)return;try{wl(f,p,g?Wu(g,p):null,p.fit,t,(m,v)=>g?m.drawImage(Nr(g),v.x,v.y,v.w,v.h):Hu(m,p.paint,v,v))}catch{return null}}for(const g of p.more??[]){const m=d(g);if(!m)return m;f.save(),f.setTransform(1,0,0,1,0,0),f.drawImage(m.canvas,0,0),f.restore()}return f};for(const p of e.masks){const f=d(p);if(f===void 0)return;f&&(c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="destination-in",c.drawImage(f.canvas,0,0))}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=yl(e.blend)),r.drawImage(c.canvas,o,s),r.restore()}function $y(r,e,t,i){const n=r.getTransform(),a=Number(/blur\(([\d.]+)px\)/.exec(e.filter)?.[1]??0),o=a&&!e.filter.includes("drop-shadow")?1/Math.max(1,Math.min(8,a*t/6)):1,s=Qa(e)+2,l=[Math.max(-s*n.a,n.a*(e.x-s)+n.e),Math.max(-s*n.d,n.d*(e.y-s)+n.f)].map(Math.floor),h=[Math.min(r.canvas.width+s*n.a,n.a*(e.x+e.w+s)+n.e),Math.min(r.canvas.height+s*n.d,n.d*(e.y+e.h+s)+n.f)].map(Math.ceil),[u,c]=[h[0]-l[0],h[1]-l[1]];if(u<=0||c<=0)return;const d=()=>{const x=Object.assign(document.createElement("canvas"),{width:Math.ceil(u*o),height:Math.ceil(c*o)}).getContext("2d");return Mn(x),x},p=d();p.setTransform(n.a*o,0,0,n.d*o,(n.e-l[0])*o,(n.f-l[1])*o),e.turn&&_l(p,e,e.turn),Vu(p,e,t*o,i);const f=d();f.filter=e.filter.replace(/(-?[\d.]+)px/g,(x,g)=>`${Number(g)*t*o}px`),f.drawImage(p.canvas,0,0),r.setTransform(1,0,0,1,0,0),r.drawImage(f.canvas,l[0],l[1],f.canvas.width/o,f.canvas.height/o)}function tr(r,e,t,i){if(e.masks?.length)return qy(r,e,t,i);r.save();try{for(const n of e.clips){const a=Qa(e);!n.path&&!n.turn&&n.r.every(o=>!o)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(Yy(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=yl(e.blend)),e.filter&&"filter"in r?$y(r,e,t,i):(e.turn&&_l(r,e,e.turn),Vu(r,e,t,i))}catch{}r.restore()}function _l(r,e,[t,i,n,a]){const[o,s]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,o-t*o-n*s,s-i*o-a*s)}function jt(r,{x:e,y:t,w:i,h:n},a){a.every(o=>o<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(o=>Math.max(0,o)))}function Yy(r){const e=new Path2D;if(r.path?Ky(e,r):jt(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[o,s]=[r.x+r.w/2,r.y+r.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,n,a,o-t*o-n*s,s-i*o-a*s])),l}const Tt=(r,e)=>{let t=0,i=!1;for(const[,n,a,o]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const s=o==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-s:s,i=!0}return i?t:e/2};function Ky(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")pi(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[o,s]=Ti(n),l=[e.x+Tt(o,e.w),e.y+Tt(s,e.h)];a?r.lineTo(...l):r.moveTo(...l)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[o,s="50%"]=Ti(a),[l,h]=[e.x+Tt(o,e.w),e.y+Tt(s,e.h)],[u,c=u]=Ti(n),d=Math.min(l-e.x,e.x+e.w-l,h-e.y,e.y+e.h-h),p=(x,g)=>!x||/closest|farthest/.test(x)?d:Tt(x,g),f=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(l,h,p(u,f||e.w),p(c,f||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[o,s=o,l=o,h=s]=Ti(n),u={x:e.x+Tt(h,e.w),y:e.y+Tt(o,e.h),w:0,h:0};u.w=e.x+e.w-Tt(s,e.w)-u.x,u.h=e.y+e.h-Tt(l,e.h)-u.y;const c=a?Math.min(Tt(Ti(a)[0],Math.min(e.w,e.h)),u.w/2,u.h/2):0;jt(r,u,[c,c,c,c])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function Ti(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function Zy(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const c=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*c,e.h*c]}}else{const[c,d="auto"]=Ti(t.size||"auto"),[p,f]=[c==="auto",d==="auto"];i=p?e?.w??r.w:Tt(c,r.w),n=f?e?.h??r.h:Tt(d,r.h),p&&!f&&a&&(i=n*a),f&&!p&&a&&(n=i/a)}const o=(c,d,p)=>{const f={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[c]??c;let x=0;for(const[,g,m,v]of f.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const S=v==="%"?Number(m)/100*(d-p):Number(m);x+=g.startsWith("-")?-S:S}return x},[s,l="center"]=Ti(t.position||"0% 0%"),[h,u=h]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+o(s,r.w,i),y:r.y+o(l,r.h,n),w:i,h:n,rx:h!=="no-repeat",ry:u!=="no-repeat"}}function wl(r,e,t,i,n,a){const o=Zy(e,t,i);if(o.w<.5||o.h<.5)return;if(o.x<=e.x+.5&&o.y<=e.y+.5&&o.x+o.w>=e.x+e.w-.5&&o.y+o.h>=e.y+e.h-.5||!o.rx&&!o.ry)return a(r,o);const s=document.createElement("canvas");s.width=Math.max(1,Math.min(4096,Math.round(o.w*n))),s.height=Math.max(1,Math.min(4096,Math.round(o.h*n)));const l=s.getContext("2d");Mn(l),l.scale(s.width/o.w,s.height/o.h),a(l,{x:0,y:0,w:o.w,h:o.h});const h=r.createPattern(s,o.rx&&o.ry?"repeat":o.rx?"repeat-x":"repeat-y");h.setTransform(new DOMMatrix([o.w/s.width,0,0,o.h/s.height,o.x,o.y])),r.fillStyle=h,r.fillRect(e.x,e.y,e.w,e.h)}function zu(r,e,{x:t,y:i,w:n,h:a}){const[,o,s,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!s)return e;const h=pi(l),u=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let c="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(h[0])||!u.test(h[0]))&&(c=h.shift()),c=c.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,p;if(s==="linear"){let S=Math.PI;const _=/(-?[\d.]+)(deg|turn|rad)/.exec(c);if(_)S=Number(_[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[_[2]];else if(c.startsWith("to ")){const[T,I,A,D]=["right","left","top","bottom"].map(H=>c.includes(H)),L=T||I,C=A||D,k=L&&C?Math.atan2(a,n):0;L&&C?S=A?T?k:-k:T?Math.PI-k:Math.PI+k:S=T?Math.PI/2:I?-Math.PI/2:A?0:Math.PI}const[w,b]=[Math.sin(S),-Math.cos(S)];p=Math.abs(n*w)+Math.abs(a*b)||1;const[E,y]=[t+n/2,i+a/2];d=T=>r.createLinearGradient(E-w*p/2,y-b*p/2,E+w*p*(T-.5),y+b*p*(T-.5))}else{const[S,_="50% 50%"]=c.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),w=I=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[I]??I,[b,E="50%"]=Ti(_).map(w),[y,T]=[t+Tt(b,n),i+Tt(E,a)];if(s==="conic"){const I=/from (-?[\d.]+)(deg|turn|rad)/.exec(c),A=I?Number(I[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[I[2]]:0;p=360,d=()=>r.createConicGradient(A-Math.PI/2,y,T)}else{const[I,A,D,L]=[y-t,t+n-y,T-i,i+a-T].map(Math.abs),C=/circle/.test(S)||/^[\d.]+px$/.test(S.trim())&&!/ellipse/.test(S);let[k,H]=[0,0];const B=S.includes("closest")?Math.min:Math.max;if(/side/.test(S))[k,H]=C?[B(I,A,D,L),B(I,A,D,L)]:[B(I,A),B(D,L)];else if(/\d/.test(S)){const[q,ee=q]=Ti(S.replace(/circle|ellipse/,""));[k,H]=[Tt(q,n),Tt(ee,C?n:a)]}else{const[q,ee]=[B(I,A),B(D,L)];[k,H]=C?[Math.hypot(q,ee),Math.hypot(q,ee)]:[q*Math.SQRT2,ee*Math.SQRT2]}p=k||1;const J=H/(k||1);d=q=>Object.assign(r.createRadialGradient(y,T,0,y,T,Math.max(.01,p*q)),{squash:{cy:T,by:J}})}}const f=[];for(const S of h){const _=Ti(S),w=_.filter(E=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(E)).map(E=>{const y=/(-?[\d.]+)(turn|rad)/.exec(E);return y?Number(y[1])*(y[2]==="turn"?1:1/(Math.PI*2)):Tt(E.replace("deg","px"),p)/p}),b=_.find(E=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(E));if(b){w.length||f.push({color:b,at:null});for(const E of w)f.push({color:b,at:E})}}if(!f.length)return"transparent";f[0].at??=0,f[f.length-1].at??=1;let x=-1/0;for(const S of f)S.at!==null&&(x=S.at=Math.max(S.at,x));for(let S=1;S<f.length;S++){if(f[S].at!==null)continue;let _=S;for(;f[_].at===null;)_++;const[w,b]=[f[S-1].at,f[_].at];for(let E=S;E<_;E++)f[E].at=w+(b-w)*(E-S+1)/(_-S+1)}let g=f;if(o){const S=g[g.length-1].at-g[0].at;if(S>5e-4){const _=g;g=[];for(let w=Math.floor(-_[0].at/S)-1;w*S<=1+S&&g.length<3e3;w++)for(const b of _)g.push({color:b.color,at:b.at+w*S});g=g.filter((w,b)=>(g[b+1]?.at??1)>=0&&(g[b-1]?.at??0)<=1)}}const m=s==="conic"?1:Math.max(1,g[g.length-1].at),v=d(m);return g.forEach((S,_)=>{let{color:w}=S;if(ct(w)){const b=g[_-1]&&!ct(g[_-1].color)?g[_-1]:g.slice(_+1).find(E=>!ct(E.color));w=b?Qy(b.color):"rgba(0,0,0,0)"}v.addColorStop(Math.min(1,Math.max(0,S.at/m)),w)}),v}const Qy=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function Hu(r,e,t,i){const n=zu(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:o,by:s}=a;s<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,s,0,o-s*o),r.fillRect(i.x,o+(i.y-o)/s,i.w,i.h/s),r.restore())}function Jy(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function Vu(r,e,t,i){const n=Jy(e,t),{x:a,y:o,w:s,h:l}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),jt(r,n,n.r),r.clip(),wl(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(h,u)=>Hu(h,n.paint,u,u))):(r.fillStyle=n.paint,r.beginPath(),jt(r,n,n.r),r.fill());case"shadow":{const{spread:h,inset:u}=n,c=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(h)+40,d=Math.ceil(n.w+c*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const p=r.getTransform();r.shadowOffsetX=p.a*(n.dx+d)+p.c*n.dy,r.shadowOffsetY=p.b*(n.dx+d)+p.d*n.dy,r.fillStyle="#000";const f=new Path2D,x=y=>n.blur?y:Math.round(y*t)/t,[g,m]=[x(n.x),x(n.y)],[v,S]=[x(n.x+n.w)-g,x(n.y+n.h)-m];jt(f,{x:g,y:m,w:v,h:S},n.r);const _=new Path2D,w=u?-h:h,b={x:g-w-d,y:m-w,w:v+w*2,h:S+w*2};if(b.w<=0||b.h<=0)return;const E=n.r.map(y=>y>0?Math.max(0,y+w):0);return u?(r.clip(f),_.rect(b.x-c,b.y-c,b.w+c*2,b.h+c*2),jt(_,b,E),r.fill(_,"evenodd")):(f.rect(g-c,m-c,v+c*2,S+c*2),r.clip(f,"evenodd"),jt(_,b,E),r.fill(_))}case"ring":{const h=new Path2D;jt(h,n,n.r);const u=n.width;return s>u*2&&l>u*2&&jt(h,{x:a+u,y:o+u,w:s-u*2,h:l-u*2},n.r.map(c=>Math.max(0,c-u))),r.fillStyle=n.color,r.fill(h,"evenodd")}case"sides":{const[h,u,c,d]=n.sides.map(g=>g.width),[p,f]=[a+s,o+l],x=[[[a,o],[p,o],[p-u,o+h],[a+d,o+h]],[[p,o],[p,f],[p-u,f-c],[p-u,o+h]],[[p,f],[a,f],[a+d,f-c],[p-u,f-c]],[[a,f],[a,o],[a+d,o+h],[a+d,f-c]]];n.sides.forEach((g,m)=>{if(g.width){if(g.style==="dashed"||g.style==="dotted"){const v=g.width/2,S=[[a,o+v,p,o+v],[p-v,o,p-v,f],[a,f-v,p,f-v],[a+v,o,a+v,f]][m];return r.strokeStyle=g.color,r.lineWidth=g.width,r.lineCap=g.style==="dotted"&&g.width>1.5?"round":"butt",r.setLineDash(g.style==="dotted"?g.width>1.5?[.01,g.width*2]:[g.width,g.width]:[Math.max(3,g.width*2),Math.max(3,g.width*2)]),r.beginPath(),r.moveTo(S[0],S[1]),r.lineTo(S[2],S[3]),r.stroke()}if(r.fillStyle=g.color,r.beginPath(),n.round){const[v,S,_,w]=n.round.by,b=Math.min(s,l)/2,E=(J,q)=>J||q?[b*J/Math.max(J,q),b*q/Math.max(J,q)]:[b,b],[y,T,I,A]=[E(w,v),E(S,v),E(S,_),E(w,_)],D=[[a,o,a+y[0],o+y[1]],[p,o,p-T[0],o+T[1]],[p,f,p-I[0],f-I[1]],[a,f,a+A[0],f-A[1]]],[L,C]=[D[m],D[(m+1)%4]],k=new Path2D;jt(k,n,n.round.r);const H=n.round.r.map((J,q)=>({x:Math.max(0,J-[w,S,S,w][q]),y:Math.max(0,J-[v,v,_,_][q])}));s>w+S&&l>v+_&&k.roundRect(a+w,o+v,s-w-S,l-v-_,H);const B=new Path2D;return B.moveTo(L[0],L[1]),B.lineTo(C[0],C[1]),B.lineTo(C[2],C[3]),B.lineTo(L[2],L[3]),B.closePath(),r.save(),r.clip(B),r.fill(k,"evenodd"),r.restore()}x[m].forEach(([v,S],_)=>_?r.lineTo(v,S):r.moveTo(v,S)),r.fill()}});return}case"image":{const h=n.live?Zd(n.live):i.get(n.src);if(!h||n.live&&!ir(n.live))return;r.beginPath(),jt(r,n,n.r),r.clip();const u=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:Wu(h,n);return wl(r,n,u,n.fit,t,(c,d)=>c.drawImage(n.live?h:Nr(h),d.x,d.y,d.w,d.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?zu(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),n.places)[...n.text].forEach((h,u)=>r.fillText(h,a+n.places[u],n.baseline));else if("letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let h=a;for(const u of n.text)r.fillText(u,h,n.baseline),h+=r.measureText(u).width+parseFloat(n.spacing)}for(const h of n.lines)r.fillStyle=h.color,r.fillRect(a,h.y,h.w??s,h.h)}}}const Wu=(r,e)=>{const{naturalWidth:t,naturalHeight:i}=r;if(!t)return{w:e.w,h:e.h};const n=Gu.has(r)?Math.min(e.w/t,e.h/i):1;return{w:t*n,h:i*n}},Gu=new WeakSet;async function e_(r,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(r))return!1;const[t,...i]=r.startsWith("data:")?r.split(","):[];let n=null;try{n=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(r).then(o=>o.ok?o.text():null)}catch{n=t?i.join(","):null}const a=n&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(n)?.[0];return!!a&&/\sviewBox\s*=/.test(a)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(a)}const Xu=r=>Ml.get(r)===!1||t_(r);function t_(r){const{currentSrc:e,crossOrigin:t}=r;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const Ml=new WeakMap;function ir(r){let e=Ml.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1);const[,,,n]=i.getImageData(0,0,1,1).data;if("readyState"in r&&!n)return!1;e=!0}catch{e=!1}Ml.set(r,e)}return e}function ju(r,{items:e,w:t,h:i},n,a){r.width=Math.ceil(t*n),r.height=Math.ceil(i*n);const o=r.getContext("2d");Mn(o);for(const{cut:s,x:l,y:h,pad:u}of e){const{op:c}=s;o.setTransform(r.width/t,0,0,r.height/i,0,0),o.beginPath(),o.save(),o.rect(l,h,c.w+u*2,c.h+u*2),o.clip(),o.translate(l+u-c.x,h+u-c.y),tr(o,{...c,filter:c.filter.replace(Bu,"").trim(),clips:c.clips.filter(d=>!!d.path)},n,a),o.restore()}}const i_=9,Hi=new Map,bl=new WeakMap;let Sl=()=>{};const n_=r=>{Sl=r},r_=r=>bl.get(r)??r;function a_(r){const e=Hi.get(r);if(e&&!e.refused&&e.own.src===r.currentSrc)return e.ready?e.own:r;if(e?.refused||r.readyState<2||!/^https?:/.test(r.currentSrc)||ir(r)||!Xu(r))return r;if(e?.own.remove(),!e&&Hi.size>=i_){const n=[...Hi].find(([a])=>!a.isConnected);if(!n)return r;qu(n[0])}const t=document.createElement("video"),i={own:t,ready:!1,refused:!1,asked:performance.now()};return Object.assign(t,{crossOrigin:"anonymous",muted:!0,playsInline:!0,loop:r.loop,preload:"auto"}),t.addEventListener("loadeddata",()=>{t.currentTime=r.currentTime,r.paused||t.play().catch(()=>{})}),t.addEventListener("seeked",()=>{i.ready||(i.ready=!0,Sl())}),t.addEventListener("error",()=>i.refused=!0),t.src=r.currentSrc,Hi.set(r,i),bl.set(t,r),r}function o_(r){const e=bl.get(r);if(!e)return;const t=Hi.get(e);t&&(t.asked=performance.now()),e.paused!==r.paused&&(e.paused?r.pause():r.play().catch(()=>{}));const i=Math.abs(r.currentTime-e.currentTime);i>.4&&i<(e.duration||0)-.4&&!r.seeking&&(r.currentTime=e.currentTime);for(const[,n]of Hi)n.ready&&!n.own.paused&&performance.now()-n.asked>3e3&&n.own.pause()}function qu(r){const e=Hi.get(r)?.own;Hi.delete(r),e&&(e.pause(),e.removeAttribute("src"),e.load())}function s_(){Sl=()=>{};for(const r of[...Hi.keys()])qu(r)}const Or=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),ti=(r,e,t)=>{const i=Or((r-e)/(t-e));return i*i*(3-2*i)},l_=([r,e,t])=>r+e+t>1.5,$u=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},h_=(r,e,t)=>{const{a:i,b:n}=$u(r,e),a=(o,s,l,h)=>(1-t)**3*o+3*(1-t)**2*t*s+3*(1-t)*t*t*l+t**3*h;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class c_{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];hush=0;leave(){this.hush=performance.now()+700,this.picked=-1}ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,o=Math.min(2,window.devicePixelRatio||1),[s,l]=[Math.round(n.width*o),Math.round(n.height*o)];(t.width!==s||t.height!==l)&&(t.width=s,t.height=l),i.setTransform(o,0,0,o,0,0),i.clearRect(0,0,n.width,n.height);const h=ti(a,.55,1);h<=0||(this.measures(e,h),this.passed=[],this.wires(e,h),this.areas=[],n.width>=1024&&this.notes(e,h),this.parts.progress&&this.progress(e,h),this.parts.rulers&&this.rulers(e,h))}fade(e,t){return ti(e,-10,t*.08)*(1-ti(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},o){const{g:s}=this,l=e.width/2+e.gutter,h=t.project(l+25,a.y-i);this.head=h.y;const u=!this.areas.some(f=>f.note.side>0&&h.y>f.y-14&&h.y<f.y+f.h+14),c=h.x<n.width-44;this.readout+=((u&&c?1:0)-this.readout)*.16,this.inset+=((c?0:1)-this.inset)*.16,s.font=`500 ${Or(12.5*h.scale,10,16)}px ${this.mono}`,s.textBaseline="middle";const d=.95*o*ti(h.y,-10,24)*(1-ti(h.y,n.height*.95,n.height)),p=`${Math.round(a.done*100)}%`;for(const[f,x,g]of[[this.readout,"left",h.x],[this.inset,"right",t.project(l-22,a.y-i).x]]){if(f<.01)continue;s.textAlign=x;const m=x==="right"&&l_(e.ground)?"20,20,24":"255,255,255";s.fillStyle=`rgba(${m},${d*f})`,s.fillText(p,g,h.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:o}=this,s=e.width/2+e.gutter;o.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let h=l;h<=Math.min(e.height,i+t.bottom);h+=500)for(const u of[-1,1]){const c=t.project(u*(s+25),h-i);if(this.areas.some(x=>x.note.side===u&&c.y>x.y-12&&c.y<x.y+x.h+12)||u>0&&Math.abs(c.y-this.head)<20)continue;o.font=`${Or(11.5*c.scale,8,15)}px ${this.mono}`;const d=o.measureText(String(h)).width+4;if(u<0?c.x<d:c.x>n.width-d)continue;const p=this.dots,f=u<0?this.free(`${h}`,c.x-d,c.y-7,d,14)*(p.length&&c.x-d<p[0].x+12&&c.y>p[0].y-16&&c.y<p[p.length-1].y+16?0:1):1;o.textAlign=u<0?"right":"left",o.fillStyle=`rgba(255,255,255,${.5*f*a*this.fade(c.y,n.height)})`,o.fillText(String(h),c.x,c.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},o){const{g:s}=this;s.textBaseline="middle";for(const l of e){const h=a.shown[l.thing]??1,u=l.y-i;if(u<t.top-100||u>t.bottom+100)continue;const c=t.project(l.x,u,l.h),d=this.fade(c.y,n.height)*(1-ti(u,t.bottom*.45,t.bottom*.8));d<=.01||c.x<56||c.x>n.width-56||(s.font=`${Or(12*c.scale,8.5,14)}px ${this.mono}`,s.textAlign=l.align<0?"right":l.align>0?"left":"center",s.fillStyle=`rgba(255,255,255,${.62*o*d*h*h})`,s.fillText(l.text,c.x,c.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:o,things:s,acting:l},h){const{g:u,dots:c}=this,d=e.sections[0]?.y??0,p=d+(i-n+t.current-d)*ti(o.done,0,.07),f=p+Math.max(0,e.height-p)*ti(o.done,.8,1);let x=0;if(e.sections.forEach((b,E)=>{b.y<=f&&(x=E)}),e.sections[this.picked]&&(x=this.picked),x!==this.active&&(this.active=x,this.onActive(x)),s.wire=[],!c.length)return;l&&this.hush&&(this.hush=Math.max(this.hush,performance.now()+60));const g=this.hush>performance.now();g||(this.hush=0),e.sections.forEach((b,E)=>{this.strength[E]=(this.strength[E]??0)+((E===x&&!g?1:0)-(this.strength[E]??0))*(g?.3:.12)});const m=-(e.width/2+e.gutter),v=performance.now(),S=1-Math.exp(-Math.min(50,v-this.last)/110);this.last=v;const _=e.sections.map(b=>({targets:this.settled(b,v,S)})).flatMap(({targets:b},E)=>b.map(y=>({target:y,i:E}))).flatMap(({target:b,i:E})=>{const y=c[E],T=this.strength[E];if(!y||T<.01)return[];const I=b.y-i;if(I<t.top||I>t.bottom)return[];const A=t.project(b.x,I,b.h),D=b.x-m>170?t.project(m,I,b.h):A,L=T*h*ti(A.y,-10,50)*(1-ti(A.y,a.height*.8,a.height*.95))*ti(D.x-y.x,16,60);return L<=.01?[]:[{dot:y,rim:D,p:A,alpha:L,lit:T,pale:b.pale}]});for(const{dot:b,rim:E,alpha:y,lit:T}of _){if(y<.05)continue;const I=Array.from({length:33},(A,D)=>h_(b,E,D/32));this.passed.push(...I),T>.4&&s.wire.push(...I)}const w=[{ink:"255,255,255"}];if(_.some(b=>b.pale)){const b=new Path2D,[E,y]=[t.top,t.bottom];for(let I=0;I<=40;I++){const A=t.project(m,E+(y-E)*I/40);b.lineTo(A.x,A.y)}b.lineTo(a.width,a.height*2),b.lineTo(a.width,-a.height);const T=new Path2D(b);T.rect(-a.width,-a.height*4,a.width*4,a.height*12),w[0].area=T,w.push({ink:"20,20,24",area:b,pale:!0},{ink:"255,255,255",area:b,pale:!1})}for(const{ink:b,area:E,pale:y}of w){u.save(),E&&u.clip(E,"evenodd"),u.lineWidth=1;for(const{dot:T,rim:I,p:A,alpha:D,lit:L,pale:C}of _){if(y!==void 0&&y!==C)continue;const{a:k,b:H}=$u(T,I);u.strokeStyle=`rgba(${b},${.55*D})`;const B=Math.hypot(A.x-T.x,A.y-T.y)*1.3;u.setLineDash(L>.985?[]:[B*L,B*2]),u.beginPath(),u.moveTo(T.x,T.y),u.bezierCurveTo(k.x,k.y,H.x,H.y,I.x,I.y),u.lineTo(A.x,A.y),u.stroke(),u.setLineDash([]),u.fillStyle=`rgba(${b},${D})`,u.beginPath(),u.arc(A.x,A.y,2.2*L,0,6.2832),u.fill()}u.restore()}}settled({name:e,targets:t},i,n){const a=this.ends.get(e);if(!t.length&&a&&i-a.since<900)return a.at;const o=a?.at.length===t.length,s=t.map((l,h)=>{const u=o?a.at[h]:void 0;if(!u||Math.abs(u.y-l.y)>700)return{...l};const c=(d,p)=>Math.abs(p-d)<.3?p:d+(p-d)*n;return{x:c(u.x,l.x),y:c(u.y,l.y),h:c(u.h,l.h),pale:l.pale}});return this.ends.set(e,{at:s,since:i}),s}free(e,t,i,n,a){const o=this.passed.some(h=>h.x>t-8&&h.x<t+n+8&&h.y>i-6&&h.y<i+a+6),s=this.room.get(e)??(o?0:1),l=s+((o?0:1)-s)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:n,hit:a},o){const{g:s}=this,l=e.width/2+e.gutter;s.textBaseline="alphabetic";for(const h of e.notes){const u=h.y-i;if(u<t.top||u>t.bottom)continue;const c=t.project(h.x,u,h.h),{side:d}=h,p=Or(17*c.scale,11,21),f=20*c.scale,x=c.y-f,g=t.project(d*l,u).x+d*22*c.scale;s.font=`500 ${p}px ${this.sans}`;const m=s.measureText(h.text).width,v=d<0?g-m-200:n.width-24-g-m,S=o*this.fade(c.y,n.height)*ti(v,-6,14)*(d<0?this.free(`${h.text} ${h.y}`,g-m,x-p*1.7,m,p*1.7+4):1);if(S<=.01)continue;const _=a.link===h.link?1:0,w=s.createLinearGradient(g,0,g+d*(m+40),0);w.addColorStop(0,`rgba(3,3,4,${.92*S})`),w.addColorStop(.75,`rgba(3,3,4,${.92*S})`),w.addColorStop(1,"rgba(3,3,4,0)"),s.fillStyle=w,s.fillRect(d<0?g-m-40:g,x-p*1.7,m+40,p*1.7),s.strokeStyle=`rgba(255,255,255,${(.42+.4*_)*S})`,s.lineWidth=1,s.beginPath(),s.moveTo(c.x,c.y),s.lineTo(c.x+d*f,x),s.lineTo(g+d*(m+6),x),s.stroke(),s.fillStyle=`rgba(255,255,255,${S})`,s.beginPath(),s.arc(c.x,c.y,2,0,6.2832),s.fill(),s.textAlign=d<0?"right":"left",s.fillText(h.text,g,x-p*.45),this.areas.push({note:h,x:d<0?g-m:g,y:x-p*1.7,w:m,h:p*2.1})}}}class El{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement,this.look(t.scroller)}doc;root;inner;win;page;look(e){const{doc:t}=this,i=(e?t.querySelector(e):null)??this.find();this.inner=!!i&&i!==t.documentElement&&i!==t.body,this.root=this.inner?i:t.body}renew(e){const{root:t}=this;return!this.inner&&t!==this.doc.body?(this.look(e),!0):(this.inner?t.isConnected&&t.scrollHeight>t.clientHeight+4:this.page.scrollHeight>this.page.clientHeight+40)?!1:(this.look(e),this.root!==t)}find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+40||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!n||a.scrollHeight>n.scrollHeight)&&(n=a);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function Yu(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),nr(e)])}}const nr=r=>new Promise(e=>setTimeout(e,r));function u_(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const o=a.scrollHeight-a.clientHeight;o<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=o)}return n}class d_{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async o=>{const{at:s,name:l,open:h,settings:u={}}=typeof o=="string"?{at:o}:o,c=document.createElement("iframe");c.setAttribute("scrolling","no"),c.setAttribute("aria-hidden","true"),c.tabIndex=-1,c.dataset.curved3dPage="",c.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const d=new Promise(x=>c.addEventListener("load",x,{once:!0}));c.src=s,this.host.append(c),await Promise.race([d,nr(9e3)]);const p=c.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(s),c.remove(),null;if(await Promise.race([p.fonts.ready,nr(1500)]),await Promise.all([nr(350),Yu(p,2500)]),h){const x=p.querySelector(h);x?x.click():this.missing.push(`${s} ${h}`),await nr(1400)}let f=0;for(let x=0;x<3;x++){const g=u_(p,u.content);if(g<8||f>6e3)break;f+=g,c.style.height=`${window.innerHeight+f}px`,await nr(500)}return{frame:c,more:f,name:l??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:n,...u}}}));this.joined=a.filter(o=>o!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:o,name:s,settings:l},h)=>{const u=o.contentDocument;a.push({doc:u,scroller:new El(u,l),settings:l,first:!1,last:h===n.length-1,name:s})}),yy(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const Ku=["top","right","bottom","left","width","height","margin-top","margin-right","margin-bottom","margin-left","padding-top","padding-right","padding-bottom","padding-left","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","overflow-x","overflow-y","color","background-color"],Zu="[role=dialog],[role=alertdialog],[aria-modal=true]",p_=[[.5,.5],[.12,.5],[.88,.5],[.5,.12],[.5,.88]];class f_{constructor(e){this.host=e}host;up=new Map;before=new Map;timers=[];beat=0;get open(){return this.up.size>0}own=e=>e.attributeName==="style"&&this.up.has(e.target);expect(){"showPopover"in this.host&&(this.open||(this.before=this.over(),this.from=location.pathname),this.timers.forEach(clearTimeout),this.timers=[20,90,200,400,800,1500].map(e=>window.setTimeout(this.look,e)))}over(){const e=new Set,t=[];for(const[n,a]of p_){let o=-1;for(const s of document.elementsFromPoint(innerWidth*n,innerHeight*a).reverse()){if(s===this.host||s===document.body||s===document.documentElement)continue;let l=null,h=!1;for(let c=s;c&&c!==document.body;c=c.parentElement){if(!(c instanceof HTMLElement)||getComputedStyle(c).position!=="fixed")continue;l=c;const{width:d,height:p}=c.getBoundingClientRect();h||=d>innerWidth*.7&&p>innerHeight*.7}if(!l||l.hasAttribute("data-curved-3d-ignore"))continue;(h||l.matches(Zu)||l.querySelector(Zu))&&e.add(l);const u=t.indexOf(l);u>=0?o=Math.max(o,u):t.splice(++o,0,l)}}const i=t.filter(n=>{const{opacity:a,visibility:o}=getComputedStyle(n);return o==="visible"&&parseFloat(a)>.004});return new Map(i.map(n=>[n,e.has(n)]))}from="";page(e){if(location.pathname===this.from)return!1;const{width:t,height:i}=e.getBoundingClientRect();if(t<innerWidth*.98||i<innerHeight*.98)return!1;const n=a=>a.innerText?.trim().length??0;return n(document.body)-n(e)<40}look=()=>{const e=this.over();for(const i of[...this.up.keys()])(!i.isConnected||!e.has(i)||this.before.has(i)&&!e.get(i))&&this.lower(i);for(const i of[...this.up.keys()])this.page(i)&&this.lower(i);const t=[...e].filter(([i,n])=>!this.page(i)&&(!this.before.has(i)||n&&!this.before.get(i)));if(this.open||t.some(([,i])=>i))for(const[i]of t)this.up.has(i)||this.lift(i);this.open&&!this.beat&&(this.beat=window.setInterval(this.look,120)),this.open||this.rest()};rest(){clearInterval(this.beat),this.beat=0}lift(e){if(e.hasAttribute("popover")||e.matches(":modal"))return;const t=getComputedStyle(e),i=Ku.map(a=>t.getPropertyValue(a));e.setAttribute("popover","manual");try{e.showPopover()}catch{e.removeAttribute("popover");return}const n=[];for(const[a,o]of Ku.entries())t.getPropertyValue(o)===i[a]||e.style.getPropertyValue(o)||(e.style.setProperty(o,a<6?"auto":i[a],"important"),n.push(o));this.up.set(e,n)}lower(e){for(const t of this.up.get(e)??[])e.style.removeProperty(t);e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),this.up.delete(e)}dispose(){this.timers.forEach(clearTimeout),this.rest();for(const e of[...this.up.keys()])this.lower(e)}}const Tl="data-curved-hover",m_=450;class g_{constructor(e){this.changed=e}changed;sheet=null;known=new WeakMap;menu=null;going=0;over(e){if(this.menu){if(e&&this.menu.item.contains(e)){clearTimeout(this.going),this.going=0;return}this.going||(this.going=window.setTimeout(()=>this.leave(),m_))}if(!e||e.ownerDocument!==document)return;const t=this.menuOf(e);t&&this.enter(t,e)}menuOf(e){const t=this.known.get(e);if(t!==void 0)return t?.item.isConnected?t:null;let i=null;const n=[e];for(let a=e.parentElement,o=0;a&&o<4&&!i&&!/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(a.tagName)&&(n.push(a),!(a.getBoundingClientRect().height>120));a=a.parentElement,o++)for(const s of a.children){if(!(s instanceof HTMLElement)||s.contains(e)||!s.querySelector("a,button"))continue;const{position:l,display:h,visibility:u,opacity:c}=getComputedStyle(s);(h==="none"||u==="hidden"||parseFloat(c)<.05)&&(l==="absolute"||l==="fixed")&&(i={item:a,drop:s,chain:[...n]})}return this.known.set(e,i),i}enter(e,t){this.menu&&this.leave(),this.rules();const i=()=>{const{display:a,visibility:o,opacity:s}=getComputedStyle(e.drop);return`${a} ${o} ${s} ${e.drop.getAnimations().length}`},n=i();for(const a of e.chain)a.setAttribute(Tl,"");if(Qu(e,t,!0),this.menu=e,i()!==n)return this.changed();window.setTimeout(()=>{if(this.menu===e){if(i()!==n)return this.changed();this.known.set(t,null),this.leave(!1)}},90)}leave(e=!0){clearTimeout(this.going),this.going=0;const{menu:t}=this;if(t){this.menu=null;for(const i of t.chain)i.removeAttribute(Tl);Qu(t,t.chain[0],!1),e&&this.changed()}}rules(){if(this.sheet)return;const e=i=>{const{cssText:n}=i;if(!v_.test(n))return"";const a=i.cssRules;return a?.length&&!("selectorText"in i)?`${n.slice(0,n.indexOf("{")+1)}${[...a].map(e).join(`
`)}}`:n.replace(x_,`[${Tl}]`)};this.sheet=new CSSStyleSheet;let t="";for(const i of[...document.styleSheets,...document.adoptedStyleSheets])try{const n=[...i.cssRules].map(e).join(`
`);t+=i.media.length?`@media ${i.media.mediaText}{${n}}`:n}catch{}this.sheet.replaceSync(t),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}dispose(){this.leave(!1),this.sheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.sheet))}}const v_=/(?<!\\):hover\b/,x_=/(?<!\\):hover\b/g;function Qu({item:r},e,t){const i=e.getBoundingClientRect(),n={bubbles:!0,cancelable:!0,composed:!0,view:window,clientX:i.x+i.width/2,clientY:i.y+i.height/2,relatedTarget:t?null:document.body},a={...n,pointerId:1,pointerType:"mouse",isPrimary:!0};if(t){e.dispatchEvent(new PointerEvent("pointerover",a)),r.dispatchEvent(new PointerEvent("pointerenter",{...a,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseover",n)),r.dispatchEvent(new MouseEvent("mouseenter",{...n,bubbles:!1}));return}e.dispatchEvent(new PointerEvent("pointerout",a)),r.dispatchEvent(new PointerEvent("pointerleave",{...a,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseout",n)),r.dispatchEvent(new MouseEvent("mouseleave",{...n,bubbles:!1}))}const y_=9,__=40,Ju=(r,e,t=0)=>r.x<e.x+e.w+t&&r.x+r.w+t>e.x&&r.y<e.y+e.h+t&&r.y+r.h+t>e.y,Rl=(r,e)=>{const[t,i]=[Math.max(r.x,e.x),Math.max(r.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(r.x+r.w,e.x+e.w)-t),h:Math.max(0,Math.min(r.y+r.h,e.y+e.h)-i)}},w_=(r,e)=>{const[t,i]=[Math.min(r.x,e.x),Math.min(r.y,e.y)];return{x:t,y:i,w:Math.max(r.x+r.w,e.x+e.w)-t,h:Math.max(r.y+r.h,e.y+e.h)-i}};function ed({x:r,y:e,w:t,h:i},n){const a=Math.min(t,i)/2,[o,s,l,h]=n.map(c=>Math.min(c,a)),u=c=>+c.toFixed(1);return`M${u(r+o)} ${u(e)}H${u(r+t-s)}A${u(s)} ${u(s)} 0 0 1 ${u(r+t)} ${u(e+s)}V${u(e+i-l)}A${u(l)} ${u(l)} 0 0 1 ${u(r+t-l)} ${u(e+i)}H${u(r+h)}A${u(h)} ${u(h)} 0 0 1 ${u(r)} ${u(e+i-h)}V${u(e+o)}A${u(o)} ${u(o)} 0 0 1 ${u(r+o)} ${u(e)}Z`}function M_(r,e){if(r.kind!=="image"||r.w<24||r.h<24||r.alpha<.5||r.turn||r.blend||r.group||r.masks)return!1;const{live:t}=r;if(!t)return/^https?:/.test(r.src)&&e.has(r.src)&&!e.get(r.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!ir(i)&&Xu(i)}function b_({ops:r,solids:e,cuts:t},i){const n=[];return r.forEach((a,o)=>{if(n.length>=__||!M_(a,i))return;const s=a.clips.reduce((v,S)=>S.turn?v:Rl(v,S),a);if(s.w<24||s.h<24)return;const l=e.filter(v=>s.x>=v.x-2&&s.y>=v.y-2&&s.x+s.w<=v.x+v.w+2&&s.y+s.h<=v.y+v.h+2),h=Math.max(0,...l.map(v=>v.top)),u=[a.r,...a.clips.filter(v=>Math.abs(v.x-s.x)+Math.abs(v.y-s.y)+Math.abs(v.w-s.w)+Math.abs(v.h-s.h)<8).map(v=>v.r),...l.filter(v=>Math.abs(v.w-s.w)+Math.abs(v.h-s.h)<12).map(v=>typeof v.r=="number"?[v.r,v.r,v.r,v.r]:v.r)],c=[0,1,2,3].map(v=>Math.max(...u.map(S=>S[v]))),d=v=>Ju(v,s)&&v.w*v.h<s.w*s.h*.5,p=v=>v.kind==="fill"&&v.w>s.w*.9&&(v.paint.includes("gradient(")||!v.paint.startsWith("rgb(")),f=[...r.slice(o+1).filter(v=>v.kind!=="shadow"&&v.alpha>.1&&!v.mover&&d(v)&&!p(v)).map(v=>v.clips.reduce((S,_)=>_.turn?S:Rl(S,_),v)).filter(v=>v.w>1&&v.h>1),...e.filter(v=>v.top>h+.1&&d(v)),...t.filter(v=>d(v.op)).map(v=>v.op)],x=[];for(const v of f){let S=Rl({x:v.x-5,y:v.y-3,w:v.w+10,h:v.h+6},s);for(let _=0;_<x.length;_++)Ju(x[_],S,2)&&(S=w_(S,x[_]),x.splice(_,1),_=-1);S.w>0&&S.h>0&&x.push(S)}if(x.reduce((v,S)=>v+S.w*S.h,0)>s.w*s.h*.6)return;const g=v=>({...v,x:v.x-a.x,y:v.y-a.y}),m=[ed(g(s),c),...x.map(v=>{const S=e.some(_=>Math.abs(_.w-_.h)<4&&(typeof _.r=="number"?_.r:_.r[0])>_.w*.4&&Math.abs(_.x+_.w/2-v.x-v.w/2)<4&&Math.abs(_.y+_.h/2-v.y-v.h/2)<6&&v.w<_.w+14)?v.w/2:6;return ed(g(v),[S,S,S,S])})].join("");n.push({op:a,box:s,h,outline:m,key:`${a.live?a.live.currentSrc:a.src} ${Math.round(a.x)} ${Math.round(a.w)} ${Math.round(a.h)}`})}),n}class S_{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=vp}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,n=document.createElement(i?"video":"img"),a=document.createElement("div"),o={frame:a,own:n,twin:e,seen:0,ready:!1},{size:s,position:l}=t.fit;if(n.style.objectFit=/cover|contain/.exec(s)?.[0]??(s.startsWith("100%")?"fill":"none"),n.style.objectPosition=l,i){const h=n;Object.assign(h,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),h.addEventListener("loadeddata",()=>o.ready=!0)}else n.addEventListener("load",()=>o.ready=!0),n.src=t.src;return a.append(n),this.room.append(a),o}draw({scan:e,path:t,scroll:i,open:n}){const a=performance.now(),o=Math.min(50,a-this.last);if(this.last=a,e!==this.of||a-this.looked>700){this.of=e,this.looked=a,this.twins=n>.98?b_(e,this.pictures):this.twins;const l=new Set(this.twins.map(h=>h.key));for(const[h,u]of this.prints)l.has(h)||this.drop(h,u)}let s=0;for(const l of this.twins){const{op:h,box:u,h:c,key:d}=l,p=u.y+u.h>i+t.top&&u.y<i+t.bottom;let f=this.prints.get(d);const x=!!h.live;if(x&&p&&s++,!p||x&&s>y_){f&&(f.frame.style.visibility="hidden",f.seen=0,x&&f.own.pause());continue}f||this.prints.set(d,f=this.make(l));const{style:g}=f.frame;(f.twin.outline!==l.outline||!g.clipPath)&&(g.width=`${h.w}px`,g.height=`${h.h}px`,g.clipPath=`path(evenodd, "${l.outline}")`),f.twin=l;const m=f.own;x&&!this.still&&m.paused&&m.play().catch(()=>{}),f.seen=f.ready&&n>.98?Math.min(1,f.seen+o/260):n<1?Math.max(0,f.seen-o/120):f.seen,g.opacity=(f.seen*h.alpha).toFixed(3),g.visibility=f.seen>0?"visible":"hidden";const[v,S]=[Math.max(h.y,i+t.top-60),Math.min(h.y+h.h,i+t.bottom+60)],_=(w,b)=>t.project(w-e.width/2,b-i,c);g.transform=dh(h.w,v-h.y,S-v,[_(h.x,v),_(h.x+h.w,v),_(h.x+h.w,S),_(h.x,S)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const Al=32,E_=r=>-10-r,td=8,T_=.15,R_=34,A_=.17,C_=220;function P_(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const o=-10-i[a*3+2];if(o<0)continue;const s=e[o]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,h,u]=[t[a*3],t[a*3+1],t[a*3+2]],[c,d,p,f]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],x=f>5e5,g=f!==0&&!x,m=g?Math.hypot(l-c,h-d):0,[v,S]=g?[c,d]:[l,h];s.x0=Math.min(s.x0,v-m),s.x1=Math.max(s.x1,v+m),s.y0=Math.min(s.y0,S-m),s.y1=Math.max(s.y1,S+m),s.h=Math.max(s.h,u+(x?Math.max(0,p):0))}return e}const D_=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),eo=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},I_=240,to=10;class L_{shown=new Float32Array(Al).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Al),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,o={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const h of[e.x0,e.x1])for(const u of[t-a,t+a])for(const c of[0,e.h]){const d=i.project(h,u,c);o.x0=Math.min(o.x0,d.x),o.x1=Math.max(o.x1,d.x),o.y0=Math.min(o.y0,d.y),o.y1=Math.max(o.y1,d.y)}const s=Math.min(o.x0,n.width-o.x1);let l=eo(0,n.height*A_,o.y1);for(const h of this.taken){const u=h.y1-h.y0>100?n.height*T_:R_;l=Math.min(l,eo(td,td+u,D_(o,h)))}return l*=n.width>=1024?eo(-30,4,s):eo(-2,10,s),{box:o,free:l}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const o=e.top-300;this.stays=this.bounds.map(s=>{const l=[];for(let u=o;u<=e.bottom+300;u+=to){const c=this.at(s,u,e,t);l.push(c.box.y1>0&&c.box.y0<t.height?c.free:0)}let h=[0,0];for(let u=0;u<l.length;u++){let c=u;for(;l[c]>.3;)c++;c-u>h[1]-h[0]&&(h=[u,c]),u=c}if((h[1]-h[0])*to<I_)return[0,0];for(;h[0]>0&&l[h[0]]>0&&l[h[0]-1]<=l[h[0]];)h[0]--;for(;h[1]<l.length-1&&l[h[1]]>0&&l[h[1]+1]<=l[h[1]];)h[1]++;return[o+h[0]*to,o+h[1]*to]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const o=this.fresh?1:1-Math.exp(-a/C_);this.fresh=!1,this.bounds.forEach((s,l)=>{const h=(s.y0+s.y1)/2-t,[u,c]=this.stays[l];if(h<=u||h>=c){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:p}=this.at(s,h,e,i);this.boxes[l]=d;const f=this.wire.some(x=>x.x>d.x0-10&&x.x<d.x1+10&&x.y>d.y0-10&&x.y<d.y1+10);this.shown[l]=Math.min(p,this.shown[l]+((f?0:p)-this.shown[l])*o)})}}function Cl(r,e){return r.setAttribute("act",new ft(new Float32Array(r.attributes.position.count).fill(-1),1)),r.userData.runs=e,r}function U_(r,e){const t=r.attributes.act;t.array.fill(-1);for(const{of:i,from:n,to:a}of r.userData.runs)t.array.fill(e(i),n,a);t.needsUpdate=!0}class id{position=[];uv=[];shade=[];seed=[];runs=[];vertex(e,t,i,n,a,o,s,l){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(o,s),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new Ut;return e.setAttribute("position",new ft(new Float32Array(this.position),3)),e.setAttribute("uv",new ft(new Float32Array(this.uv),2)),e.setAttribute("shade",new ft(new Float32Array(this.shade),2)),e.setAttribute("seed",new ft(new Float32Array(this.seed),3)),Cl(e,this.runs)}}class nd{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;runs=[];thing(e,t){this.seed=[e,t,E_(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const o of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Ut;return e.setAttribute("position",new ft(new Float32Array(this.position),3)),e.setAttribute("alpha",new ft(new Float32Array(this.alpha),1)),e.setAttribute("seed",new ft(new Float32Array(this.seeds),3)),e.setAttribute("spin",new ft(new Float32Array(this.spins),4)),Cl(e,this.runs)}}const N_=(r,e)=>.44+.2*e-.18*r;function O_(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let o=0;o<=i&&i;o++){const s=o/i*(Math.PI/2);t.push({y:e-e*Math.cos(s),inset:e-e*Math.sin(s)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let o=1;o<=a;o++)t.push({y:e+n*o/a,inset:0});for(let o=1;o<=i;o++){const s=o/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(s),inset:e-e*Math.cos(s)})}return t}function rd(r,e,t,i,n){const a=[t.cy,t.delay,n],o=[a[0],a[1],-1],s=O_(t,t.r),[l,h]=[r.position.length/3,e.position.length/3],u=t.x-i,c=u+t.w,{top:d,base:p}=t,f=t.x+t.w/2,x=t.y+t.h/2,g=[...s.map(({y:S,inset:_})=>[c-_,t.y+S]),...s.toReversed().map(({y:S,inset:_})=>[u+_,t.y+S])];for(let S=0;S+1<s.length;S++){const _=s[S],w=s[S+1],b=[[u+_.inset,t.y+_.y],[u+w.inset,t.y+w.y],[c-w.inset,t.y+w.y],[c-_.inset,t.y+_.y]];for(const E of[0,1,2,0,2,3])r.vertex(b[E][0],b[E][1],d,b[E][0],b[E][1],1,1,a)}for(let S=0;S<g.length;S++){const[_,w]=g[S],[b,E]=g[(S+1)%g.length],y=Math.hypot(b-_,E-w);if(y<.01)continue;const T=N_((E-w)/y,-(b-_)/y),I=L=>L+Math.sign(f-i-L)*Math.min(3,Math.abs(f-i-L)),A=L=>L+Math.sign(x-L)*Math.min(3,Math.abs(x-L)),D=[[_,w,d],[_,w,p],[b,E,p],[b,E,d]];for(const L of[0,1,2,0,2,3]){const[C,k,H]=D[L];r.vertex(C,k,H,I(C),A(k),T*(H===p?.72:1),1,H===p?o:a)}}e.seed=a;const m=t.top-t.base>5,v=(S,_)=>e.path(g.map(([w,b])=>[w,b,S]),!0,_);if(v(d,m?.42:.3),m){e.seed=o,v(p,.2),e.seed=a;for(const S of[u+t.r*.3,c-t.r*.3])e.segment([S,t.y+t.h-t.r*.3,p],[S,t.y+t.h-t.r*.3,d],.3)}r.runs.push({of:t,from:l,to:r.position.length/3}),e.runs.push({of:t,from:h,to:e.position.length/3})}const Pl=9,k_=.16;function ad(r,e){const t=r.map(s=>({cut:s,x:0,y:0,pad:s.op.kind==="text"?Math.ceil(s.op.h*k_)+2:2})).sort((s,l)=>l.cut.op.h-s.cut.op.h),i=Math.min(e,Math.max(256,...t.map(s=>s.cut.op.w+s.pad*2+2),Math.sqrt(t.reduce((s,l)=>s+(l.cut.op.w+l.pad*2)*(l.cut.op.h+l.pad*2),0))*1.3));let[n,a,o]=[1,1,0];for(const s of t){const[l,h]=[s.cut.op.w+s.pad*2,s.cut.op.h+s.pad*2];n+l+1>i&&n>1&&([n,a,o]=[1,a+o+1,0]),[s.x,s.y]=[n,a],n+=l+1,o=Math.max(o,h)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+o+1)}}function od(r,e,t,i){const n=[],a=[],o=[],s=[],l=[],h=[];for(let c=-1;c<Pl;c++){const d=c<0?-1:(c+1)/Pl;for(const{cut:p,x:f,y:x,pad:g}of r.items){const{op:m}=p,v=p.low;if(p.lift<2.6&&!v&&c>=0&&c%3!==2||v&&c>=0&&c<Pl-1)continue;const[S,_]=[m.x-g-e,m.x+m.w+g-e],w=m.h+g*2,b=Math.max(1,Math.ceil(w/22)),E=p.on?.top??0,y=t(p),T=a.length/3;for(let I=0;I<b;I++){const[A,D]=[w*I/b,w*(I+1)/b];for(const[L,C]of[[0,A],[0,D],[1,D],[0,A],[1,D],[1,A]])a.push(L?_:S,m.y-g+C,p.lift),o.push((f+(L?m.w+g*2:0))/r.w,(x+C)/r.h),s.push(p.cy,p.delay,y),l.push(E,v?c<0?-2:2:d),i&&n.push(...i(p))}h.push({of:m,from:T,to:a.length/3})}}const u=new Ut;return u.setAttribute("position",new ft(new Float32Array(a),3)),u.setAttribute("uv",new ft(new Float32Array(o),2)),u.setAttribute("seed",new ft(new Float32Array(s),3)),u.setAttribute("slab",new ft(new Float32Array(l),2)),i&&u.setAttribute("span",new ft(new Float32Array(n),4)),Cl(u,h)}const ii=121,rr=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Dl=r=>r*r*(3-2*r);class F_{table=new Float32Array(ii*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(ii);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),o=_=>t.lean*(1-Dl(rr(_)));let s=0;const l=400;for(let _=0;_<l;_++)s+=Math.sin(o((_+.5)/l))/l;const h=(n-a)/s;let u=-e.height/2*(1-n/i),c=n;const d=h/l,p=e.height*(.5-t.anchor);let f=-1,x=-1;for(let _=0;_<l*3&&x<0;_++){const w=o((_+.5)/l);u+=Math.cos(w)*d,c-=Math.sin(w)*d;const b=u*i/(i-c);f<0&&b>=p&&(f=(_+1)*d,this.rest={y:u,z:c}),b>=e.height/2&&(x=(_+1)*d)}x<0&&(x=l*3*d),this.bottom=f,this.top=f-x;const g=Math.min(this.top-160,-e.height*.7),m=Math.max(this.bottom+320,e.height*.7);this.start=g,this.step=(m-g)/(ii-1);for(let _=0;_<ii;_++)this.lean[_]=o((f-(g+_*this.step))/h);this.bend(1);const{yaw:v,pitch:S}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:v,pitch:S}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(ii-1),o=c=>{const d=c*i/a;return this.lean[c]*Dl(rr(e*1.35-d*.35))},s=Dl(rr(e)),l=Math.round(-n/i),h=l*i+n,u=o(l);t[l*3]=this.rest.y*s-Math.cos(u)*h,t[l*3+1]=this.rest.z*s+Math.sin(u)*h,t[l*3+2]=u;for(const c of[1,-1])for(let d=l+c;d>=0&&d<ii;d+=c){const p=o(d),f=(p+t[(d-c)*3+2])/2;t[d*3]=t[(d-c)*3]-Math.cos(f)*i*c,t[d*3+1]=t[(d-c)*3+1]+Math.sin(f)*i*c,t[d*3+2]=p}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(ii-2,Math.max(0,Math.floor(n))),o=n-a,s=this.table,l=s[a*3+2]+(s[a*3+5]-s[a*3+2])*rr(o),h=s[a*3]+(s[a*3+3]-s[a*3])*o+Math.sin(l)*i;let u=s[a*3+1]+(s[a*3+4]-s[a*3+1])*o+Math.cos(l)*i;const c=e*Math.cos(this.yaw)+u*Math.sin(this.yaw);u=-e*Math.sin(this.yaw)+u*Math.cos(this.yaw);const d=h*Math.cos(this.pitch)-u*Math.sin(this.pitch);u=h*Math.sin(this.pitch)+u*Math.cos(this.pitch);const p=this.distance,f=p/Math.max(1,p-u);return{x:this.view.width/2+c*f,y:this.view.height/2-d*f,scale:f}}unproject(e,t,i=0){let n=0,a=0;for(let o=0;o<3;o++){let s=this.start,l=this.start+this.step*(ii-1);for(let c=0;c<24;c++)a=(s+l)/2,this.project(n,a,i).y<t?s=a:l=a;const h=this.project(0,a,i),u=(this.project(100,a,i).x-h.x)/100;n=(e-h.x)/(u||1)}return{x:n,s:a}}}function sd(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?69+5*rr((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*rr((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Il=6,en=`
  #define HOVER 2.2
  #define HOVERS ${Il}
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
`,ar=`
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
`,Ll=`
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
`,Ul=`
  flat in float vAct;
  in vec2 vNow;
  in float vThere;
`,Nl=`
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
`,Ol=`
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
`,B_=`
  uniform float uTime;
  uniform float uThings[${Al}];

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
`,io=`${en}${Nl}${Ll}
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
`,ld=`
  // Light from above and behind: it pools where the sheet turns up towards it.
  vec3 lit(vec3 page, float lean, float pale) {
    float light = exp(-pow((lean - 0.52) / 0.36, 2.0));
    vec3 there = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    return mix(page, mix(there, page * (0.9 + 0.09 * light), pale), uOpen);
  }
`,no=`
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
  ${bn}${ld}${Ol}${ar}${Ul}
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
`,kl=`${en}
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
`,Fl=`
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
  ${bn}${ld}${ar}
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
`,hd=`${en}${Nl}${Ll}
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
`,cd=`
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
  ${bn}${Ol}${ar}${Ul}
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
`,ud=`${en}${B_}${Nl}${Ll}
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
`,dd=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${bn}${Ol}${ar}${Ul}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,ro=12,z_=26,H_=`${en}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,V_=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${ro}];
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
    for (int i = 0; i < ${ro}; i++) {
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
`,pd=`${en}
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
`,fd=`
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
  ${bn}${ar}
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
`,W_=`${en}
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
`,G_=`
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
  ${bn}${ar}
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
`,X_=`${en}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,j_=`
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
`,or=Math.PI*2,Sn=(r,e)=>Array.from({length:r},(t,i)=>e(i));class q_{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,o,s=.5){const l=c=>[[e-n/2,t-a/2,c],[e+n/2,t-a/2,c],[e+n/2,t+a/2,c],[e-n/2,t+a/2,c]],[h,u]=[l(i),l(i+o)];this.poly(h,!0,s*.7),this.poly(u,!0,s),h.forEach((c,d)=>this.line(c,u[d],s))}circle(e,t,i,n,a=28,o=.5){this.poly(Array.from({length:a},(s,l)=>[e+Math.cos(l/a*6.28318)*n,t+Math.sin(l/a*6.28318)*n,i]),!0,o)}disc(e,t,i,n,a=28,o=.5){this.poly(Array.from({length:a},(s,l)=>[e+Math.cos(l/a*6.28318)*n,t,i+Math.sin(l/a*6.28318)*n]),!0,o)}label(e,t,i,n,a=0){const[o,s,l]=this.to([t,i,n]);this.labels.push({text:e,x:o,y:s,h:l,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const o of[n,a])this.line([t-4,i,o],[t+4,i,o],.35);this.label(e,t+8,i,(n+a)/2,1)}}function $_(r,e,t=5){return r.flatMap(([i,n],a)=>{const[o,s]=r[(a+r.length-1)%r.length],[l,h]=r[(a+1)%r.length],u=Math.hypot(o-i,s-n),c=Math.hypot(l-i,h-n),d=Math.min(e,u/2)/u,p=Math.min(e,c/2)/c;return Sn(t+1,f=>{const x=f/t,g=1-x;return[i+(o-i)*d*g*g+(l-i)*p*x*x,n+(s-n)*d*g*g+(h-n)*p*x*x]})})}const Y_=(r,e)=>Sn(r,t=>[Math.cos((t+.5)/r*or)*e,Math.sin((t+.5)/r*or)*e]);function md(r){const e=(i,n,a)=>{for(let o=0;o<n;o++){const s=o/n*6.28318+.3;r.disc(Math.cos(s)*i,0,74+Math.sin(s)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const o=-.9+a/15*1.8;return[Math.cos(o)*i,0,74+Math.sin(o)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function gd(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function vd(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let o=0;o<6;o++){const s=$_(Y_(4,a*(1-o*.15)),24*(1-o*.12),7);r.poly(s.map(([l,h])=>[l*i-h*n,l*n+h*i,10+e*27]),!0,o?.34-o*.035:.9)}}}function xd(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function yd(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,o=[Math.cos(a)*n,Math.sin(a)*n,i],s=h=>[o[0]*h,o[1]*h,98+o[2]*h],l=62+7*Math.sin(t*1.7);r.line(s(30),s(l),.2),r.line(s(l),s(l+3.5),1)}r.poly(Sn(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function K_(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const o of[-1,1]){for(let s=0;s<=e.height;s+=50){const l=s%500===0?13:s%100===0?7:4;r.segment([o*(t+5),s,0],[o*(t+5+l),s,0],s%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((s,l)=>{let h=n+l*170;for(;h<a;){const u=520+(h*7+l*131)%460;r.segment([o*(t+s),h,0],[o*(t+s),Math.min(a,h+u),0],.15-l*.025),h+=u+180+h*3%160}});for(let s=n;s<a;s+=100)r.segment([o*(t+34),s,0],[o*(t+(i?400:2200)),s,0],s%500===0?.085:.04)}}function _d(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(Sn(56,i=>{const n=i/56*or;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function wd(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(Sn(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function Z_(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const f=document.createElementNS(i,"path");f.setAttribute("d",e),a.append(f),document.body.append(a),n=[f]}else{const f=t.querySelector(e);n=[...(f?.closest("svg")??f?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(x=>!x.closest("defs,clipPath,mask"))}const o=[];for(const f of n.slice(0,24)){const x=f.getTotalLength();if(!x)continue;const g=Math.min(260,Math.max(24,Math.round(x/2))),m=x/g;let v=[];for(let S=0;S<=g;S++){const _=f.getPointAtLength(S*m),w=v[v.length-1];w&&Math.hypot(_.x-w[0],_.y-w[1])>m*1.6&&(o.push(v),v=[]),v.push([_.x,_.y])}o.push(v)}a.remove();const s=o.flat();if(!s.length)return;const[l,h]=[Math.min(...s.map(f=>f[0])),Math.max(...s.map(f=>f[0]))],[u,c]=[Math.min(...s.map(f=>f[1])),Math.max(...s.map(f=>f[1]))],d=112/Math.max(h-l,c-u,.001);r.swaying(.5,66);const p=11;for(let f=0;f<p;f++){const x=(f/(p-1)-.5)*40,g=f===0||f===p-1?.85:.26;for(const m of o)m.length>2&&r.poly(m.map(([v,S])=>[(v-(l+h)/2)*d,x,(c-S)*d+14]),!0,g)}}function Md(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*or*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly(Sn(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function bd(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*or;r.poly(Sn(150,i=>{const n=i/150*or,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Sd=r=>{xd(r,-30,0),xd(r,44,-26)},Q_={layers:vd,burst:yd,blossom:md,pixels:gd,rings:_d,wave:wd,drums:Sd,helix:Md,knot:bd};function J_(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],K_(r,e,n,t);const o=new q_(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:u,at:c,side:d,from:p},f)=>{const x=e.find(c);if(!x)return void e.remarks.push(`shape "${u}": nothing matches ${c}`);const g=d==="left"||!d&&f%2===0?-1:1;o.place(g*a,x.y+Math.min(x.h/2,260),g,g>0?.3:0),u==="logo"?Z_(o,p??"header svg",document):Q_[u]?.(o)}),o.labels;const s=[vd,md,_d,Sd,bd],l=[yd,wd,Md,gd],h=(u,c,d,p)=>{const f=e.height-160-d,x=Math.min(u.length,Math.floor(f/p)+1),g=Math.max(p,f/Math.max(1,u.length-.5));for(let m=0;m<x;m++){let v=d+m*g;for(;e.notes.some(S=>S.side===c&&v>S.y-90&&v<S.y+210)&&v<e.height;)v+=30;if(m&&v>e.height-100)break;o.place(c*a,v,c,c>0?.3:0),u[m](o)}};return h(s,1,460,t?900:720),h(l,-1,900,t?1100:860),o.labels}const Ed=1500,e1=800,Vi=6,ao=2,Td=2,t1=4,i1=60,n1=40,r1=14e5;let Rd=0;const Ad=new WeakMap,kr=r=>Ad.get(r)??(Ad.set(r,++Rd),Rd),a1=r=>!!r.blend||!!r.group;class o1{constructor(e,t,i,n){this.renderer=e,this.pictures=t,this.view=i,this.quiet=n,this.films=new sp(t)}renderer;pictures;view;quiet;all=[];films;density=ao;gutter=0;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:n}=this.view();for(const a of Bi(e.ops.filter(o=>!o.mover?.again)))t.size>=n1||a.w*a.h>i*n*1.5||!this.films.moves(a)||a.live&&!ir(a.live)||t.set(a,{bare:!this.films.solid(a)});return t}build(e,t,i,n,a){const o=new Map(this.all.map(u=>[u.key,u]));this.all=[];const s=e.width/2;this.gutter=e.gutter;const l=new Set(e.solids),h=new Set(e.cuts.map(u=>u.op));e.ops.forEach((u,c)=>{const{mover:d}=u,p=(w,b)=>e.ops.slice(c+1).filter(E=>!E.mover&&!n.has(E)&&!a1(E)&&E.alpha>.02&&!h.has(E)&&Ji(E,w)&&!e.solids.some(y=>y!==b&&y.top>(b?.top??0)&&E.x>=y.x-1&&E.y>=y.y-1&&E.x+E.w<=y.x+y.w+1&&E.y+E.h<=y.y+y.h+1));if(!d){if(!n.has(u))return;const w=Ld(u),b=a.get(u)??e.solids.reduce((T,I)=>I.top>(T?.top??0)&&Id(I,w)?I:T,null),E=this.film(o,u,null,b,t,s,e.width),y=E?p(E,b):[];y.length&&this.add(o,null,b,E,y,void 0,t,s,i);return}let f=d.on;for(;f&&!l.has(f);)f=f.on;const x=Math.max(0,d.box.x),g={...d.box,x,w:Math.min(e.width,d.box.x+d.box.w)-x};if(g.w<Td||g.h<Td)return;const{ride:m}=d;m&&(m.cuts=m.cuts.filter(w=>!n.has(w.op)));const v=new Set(m?.cuts.filter(w=>w.op.kind==="text").map(w=>w.op));if(this.add(o,d,f,g,d.ops.filter(w=>!n.get(w)?.bare&&!v.has(w)),d.masks,t,s,i),d.ops.forEach((w,b)=>{if(!n.has(w))return;const E=m?.solids.reduce((T,I)=>I.top>(T?.top??0)&&Id(I,Ld(w))?I:T,null)??null,y=this.film(o,w,d,E??f,t,s,e.width,E)?d.ops.slice(b+1).filter(T=>!n.has(T)&&!v.has(T)&&T.alpha>.02&&Ji(T,w)):[];y.length&&this.add(o,null,E??f,g,y,d.masks,t,s,i,d,E)}),m&&e.ops.slice(c+1).some(w=>w.mover?.ride?.window===m.window))return;const S=p(g,f),_=m?e.ops.reduce((w,{mover:b})=>(b?.ride?.window===m.window?b.ride.solids:[]).reduce((E,y)=>y.top>(E?.top??0)?y:E,w),null):null;S.length&&this.add(o,null,_?{..._,link:-1}:f,g,S,void 0,t,s,i)});for(const u of o.values())this.drop(u);return this.all.flatMap(u=>u.chunks.flatMap(c=>[c.mesh,...c.up]))}add(e,t,i,n,a,o,s,l,h,u=t,c=null){if(!a.length)return;const d=t?.again,p=u&&!d?{x:Math.min(...a.map(y=>y.x)),y:Math.min(...a.map(y=>y.y)),r:Math.max(...a.map(y=>y.x+y.w)),b:Math.max(...a.map(y=>y.y+y.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};u&&!d&&([p.r,p.b]=[Math.min(p.r,p.x+14e3),Math.min(p.b,p.y+6e3)]);const f=t?.ride,x=`${f?`rides ${kr(u.element)} ${f.solids.length} ${f.cuts.length}`:t?"on":u?`along ${kr(u.element)}`:"over"} ${Object.values(n)} ${JSON.stringify(o??0)} ${d?`part ${kr(t.element)}`:h(a)}`,g=e.get(x);e.delete(x);const m={key:x,mover:t,rides:u,film:null,foot:c,box:n,ops:a,chunks:[],fade:g?.fade??null,stale:g?.stale??!1,next:g?.next??0,news:g?.news??0};g&&(g.fade=null),!m.fade&&o?.length&&(m.fade=this.fade(n,o));const v={...s,uBox:{value:new rt(n.x-l,n.y,n.w,n.h)},uStand:{value:new rt(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...Cd(u,l),uFade:{value:m.fade},uFaded:{value:m.fade?1:0},uActOf:{value:-1},uNear:{value:t?3e-5:4e-5}},[S,_]=d?[1,1]:[Math.max(1,Math.ceil((p.r-p.x)/Ed)),Math.max(1,Math.ceil((p.b-p.y)/Ed))],[w,b]=[(p.r-p.x)/S,(p.b-p.y)/_],E=f?s1(f.slides,p):Array.from({length:_*S},(y,T)=>({x:p.x+T%S*w,y:p.y+Math.floor(T/S)*b,w,h:b}));for(const[y,T]of E.entries()){const I=f?`${Object.values(T)} ${this.density} ${h(a.filter(B=>Ji(B,Pd(T))))} ${h(f.cuts.map(B=>B.op).filter(B=>Ji(B,T)))}`:"",A=g?.chunks[y]??(f?[...e.values()].flatMap(B=>B.rides?.ride?.window===f.window?B.chunks:[]).find(B=>B.key===I&&B.map):void 0),D=A?.map??null,L=A?.cuts??null;A&&(A.map=A.cuts=null);const C=new Xn({glslVersion:hn,vertexShader:pd,fragmentShader:fd,side:Ot,transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:ai,blendDst:$t,blendSrcAlpha:ai,blendDstAlpha:$t,uniforms:{...v,uMap:{value:D},uArea:{value:new rt(T.x-l,T.y,T.w,T.h)},uPad:{value:Vi}}}),k=new Ft(Ud(n,l),C);k.frustumCulled=!1,k.renderOrder=3.5+Math.min(.4,this.all.length*.002);const H={key:I,area:T,map:D,mesh:k,up:[],packed:null,cuts:L};f&&this.raise(H,t,l,E),m.chunks.push(H)}this.all.push(m)}film(e,t,i,n,a,o,s,l=null){const h=(b,E)=>{const[y,T]=[Math.max(b.x,E.x),Math.max(b.y,E.y)];return{x:y,y:T,w:Math.min(b.x+b.w,E.x+E.w)-y,h:Math.min(b.y+b.h,E.y+E.h)-T}},u=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(b=>!b.turn).reduce(h,{x:t.x,y:t.y,w:t.w,h:t.h}),c=h(i?i.box:u,i?{x:0,y:-1e6,w:s,h:2e6}:{x:-this.gutter,y:-1e6,w:s+this.gutter*2,h:2e6});if(u.w<8||u.h<8||c.w<8||c.h<8)return null;const d=`plays ${t.live?`film ${kr(t.live)}`:t.src} ${i?kr(i.element):""} ${Object.values(u)} ${Object.values(c)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${n?n.top:0}`,p=e.get(d);e.delete(d);const f=p?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};f.op=t;const x=i?.masks,g={key:d,mover:null,rides:i,film:f,foot:l,box:c,ops:[t],chunks:[],fade:p?.fade??null,stale:!1,next:0,news:0};p&&(p.fade=null),!g.fade&&x?.length&&(g.fade=this.fade(c,x));const m=p?.chunks[0].map??null;p&&(p.chunks[0].map=null);const v=new Xn({glslVersion:hn,vertexShader:pd,fragmentShader:fd,side:Ot,transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:ai,blendDst:$t,blendSrcAlpha:ai,blendDstAlpha:$t,uniforms:{...a,uBox:{value:new rt(c.x-o,c.y,c.w,c.h)},uStand:{value:new rt(n?.top??0,n?.cy??0,n?.delay??0,n?n.link:-1)},...Cd(i,o),uFade:{value:g.fade},uFaded:{value:g.fade?1:0},uActOf:{value:-1},uNear:{value:4e-5},uMap:{value:m},uArea:{value:new rt(u.x-o,u.y,u.w,u.h)},uPad:{value:0}}}),S=new Ft(Ud(c,o),v);S.frustumCulled=!1,S.renderOrder=3.5+Math.min(.4,this.all.length*.002);const _={key:"",area:u,map:m,mesh:S,up:[],packed:null,cuts:null};g.chunks.push(_);const w=Math.min(ao,Math.max(1,this.films.fine(t)),Math.sqrt(r1/(u.w*u.h)));return f.paint=b=>{const E=performance.now(),y=_.map?.image??oo(u,w),T=so(y,u);T.clearRect(u.x,u.y,u.w,u.h),tr(T,b,w,this.pictures),_.map?_.map.needsUpdate=!0:v.uniforms.uMap.value=_.map=this.texture(y,!0),f.ready=!0;const I=performance.now()-E;f.cost=f.cost?f.cost*.7+I*.3:Math.min(I,6)},m||(f.paint(t),t.live?.tagName==="CANVAS"&&(f.ready=!1)),this.all.push(g),c}update(e,t,i){const n=[];let a=!i,o=!1;for(const s of this.all){const{box:l,mover:h,rides:u}=s,c=Math.max(0,e-l.y-l.h,l.y-t);if(c>500){if(c>4e3&&!s.film)for(const f of s.chunks)this.empty(f);for(const f of s.chunks)Dd(f,!1);continue}if(h?.again){i&&s.chunks[0].map?s.chunks[0].mesh.visible=!0:this.renew(s);continue}const d=u?.element.isConnected?rl(u):null,p=u?.ride?.slides[0]??{x:0,y:0};for(const f of s.chunks){const{area:x,mesh:g}=f,{uniforms:m}=g.material,v=m.uPlace.value;d&&(v.set(d.x,d.y,d.sx,d.sy),m.uAlpha.value=d.alpha,s.foot&&(m.uStand.value.x=gu(s.foot,u)));const S={x:p.x+(x.x-p.x)*v.z+v.x,y:p.y+(x.y-p.y)*v.w+v.y,w:x.w*v.z,h:x.h*v.w},_=m.uAlpha.value<.004,w=E=>!(_&&!E)&&S.x<l.x+l.w+E&&S.x+S.w>l.x-E&&S.y<l.y+l.h+E&&S.y+S.h>l.y-E;if(s.film){s.stale&&s.film.time<0&&s.film.paint(s.film.op),g.visible=!!f.map&&w(0),w(0)&&!c&&n.push(s.film);continue}const b=!f.map||s.stale;b&&w(400)&&(w(0)||!o)?(o=!0,this.paint(s,f)):b&&a&&u?.slides&&(a=!1,this.paint(s,f)),Dd(f,!!f.map&&w(0))}s.stale=!1}!i&&n.length&&this.films.update(n,performance.now())}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>i1||!Bx(t.element)))return;const{ops:a,x:o,y:s}=t.again();if(a.some(x=>x.kind==="image"&&x.src&&!this.pictures.known(x.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>ru(t.element)),e.next=n+30,i.map))return ru(t.element);const{at:l}=t,{box:h}=e,u={x:h.x-Vi,y:h.y-Vi,w:h.w+Vi*2,h:h.h+Vi*2},c=Math.min(ao,4096/u.w,4096/u.h),d=i.map?.image??oo(u,c),p=so(d,u);p.clearRect(u.x,u.y,u.w,u.h),p.translate(l.x-o,l.y-s),xl(p,a,c,this.pictures),i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(d,!0),i.mesh.visible=!0;const f=performance.now();e.next=Math.max(e.next,f+(f-n)*t1-14)}assign(e){for(const{mover:t,rides:i,ops:n,chunks:a}of this.all){const o=e((t??i)?.element??n[0]?.element);for(const{mesh:s}of a)s.material.uniforms.uActOf.value=o}}late(e){for(const t of this.all)Bi(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=Pd(t.area),n=Math.min(e.rides?.slides?this.density:ao,4096/i.w,4096/i.h),a=oo(i,n),o=so(a,i);if(xl(o,e.ops.filter(l=>Ji(l,i)),n,this.pictures),t.map=this.texture(a),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const s=document.createElement("canvas");ju(s,t.packed,this.density,this.pictures),t.cuts=this.texture(s);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,n){const a=t.ride,{area:o,mesh:s,cuts:l}=e,h=m=>n.findIndex(v=>m.x+m.w/2<v.x+v.w&&m.y+m.h/2<v.y+v.h)===n.indexOf(o),u=a.solids.filter(h),c=a.cuts.filter(m=>h(m.op)),d=l1(a.ground),p={...s.material.uniforms,uSolid:s.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new rt(1,0,1,0)},uCuts:{value:l}},f=m=>[m.x-i,m.y,m.x+m.w-i,m.y+m.h],x=m=>f(mu(m)),g=(m,v,S,_,w,b={},E={},y=!1)=>{v&&m.setAttribute("span",new ft(new Float32Array(v.flat()),4));const T=new Xn({glslVersion:hn,vertexShader:S,fragmentShader:_,uniforms:{...p,...E},defines:{RIDE:""},side:Ot,...b}),I=y?new pc(m,T):new Ft(m,T);I.frustumCulled=!1,I.renderOrder=w,I.visible=!1,e.up.push(I)};if(u.length){const[m,v]=[new id,new nd],[S,_]=[[],[]];for(const w of u){rd(m,v,w,i,w.link);const b=x(w);for(;S.length<m.position.length/3;)S.push(b);for(;_.length<v.position.length/3;)_.push(b)}g(m.geometry(),S,io,no,3.45),g(m.geometry(),S,io,no,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Oh,stencilRef:0,stencilZPass:Nh},{uShadow:{value:1}}),g(v.geometry(),_,ud,dd,5,{transparent:!0,depthWrite:!1},{},!0)}if(c.length){e.packed=ad(c,Math.min(2e3,3600/this.density));const m=od(e.packed,i,v=>v.on&&v.on.link>=0?v.on.link:v.link,v=>v.on?.ride?x(v.on):f(v.op));g(m,null,hd,cd,4,{transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:ai,blendDst:$t,blendSrcAlpha:ai,blendDstAlpha:$t})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=oo(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return tr(so(n,e),a,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new mc(e);return i.generateMipmaps=!0,i.minFilter=Pi,i.magFilter=St,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:n}of[t.mesh,...t.up])i.dispose(),n.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function Cd(r,e){const t=r?.ride?.slides[0];return{uPlace:{value:new rt(0,0,1,1)},uOrigin:{value:new et(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const Pd=({x:r,y:e,w:t,h:i})=>({x:r-Vi,y:e-Vi,w:t+Vi*2,h:i+Vi*2});function Dd({mesh:r,up:e},t){r.visible=t;for(const i of e)i.visible=t}const Id=(r,e)=>e.x>r.x-2&&e.y>r.y-2&&e.x+e.w<r.x+r.w+2&&e.y+e.h<r.y+r.h+2;function s1(r,e){const t=e.b-e.y>e.r-e.x&&r.length>1&&Math.abs(r[1].x-r[0].x)<24,[i,n]=t?[e.y,e.b]:[e.x,e.r],a=r.map(s=>t?[s.y,s.y+s.h]:[s.x,s.x+s.w]).sort((s,l)=>s[0]-l[0]),o=[i];return a.forEach(([,s],l)=>{const h=a[l+1],u=o[o.length-1];h&&h[0]>=s-1&&h[1]-u>e1&&s<n&&o.push((s+h[0])/2)}),o.push(n),o.slice(1).map((s,l)=>t?{x:e.x,y:o[l],w:e.r-e.x,h:s-o[l]}:{x:o[l],y:e.y,w:s-o[l],h:e.b-e.y})}function l1(r){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=r,e.fillRect(0,0,1,1);const[t,i,n]=[...e.getImageData(0,0,1,1).data].map(a=>a/255);return{color:new it().setRGB(t,i,n),light:t*.3+i*.59+n*.11}}function Ld(r){return r.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,n]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:n,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-n}},r)}function oo(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function so(r,e){const t=r.getContext("2d");return Mn(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Ud(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let s=0;s<t;s++){const[l,h]=[r.y+r.h*s/t,r.y+r.h*(s+1)/t];a.set([i,l,0,i,h,0,n,h,0,i,l,0,n,h,0,n,l,0],s*18)}const o=new Ut;return o.setAttribute("position",new ft(a,3)),o}const Bl=4,h1=1450,c1=1e3,u1=85,d1=170,p1=7,zl=1600,Hl=15,f1=520,m1=260,Vl={link:-1,solid:null},g1=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,v1=r=>1-Math.pow(1-Math.pow(r,1.35),2.6);class x1{constructor(e,t,i,n,a,o,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=o,this.acts=s,this.renderer=new Lx({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=mr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new o1(this.renderer,a,()=>this.view,o),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new et},uHover:{value:Array.from({length:Il},()=>new et(-7,0))},uScreen:{value:new et(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new te},uWide:{value:0},uClean:{value:null},uCleaned:{value:0},...s.uniforms}}canvas;settings;scroller;pages;pictures;reduced;acts;scan;path;open=0;hit=Vl;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new gf;root=new yr;camera=new Jt;view={width:1,height:1};shared;labels=[];things=new L_;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";standing=[];prints=[];widened={from:0,at:-1e4};onAct=()=>{};dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),Yu(document,1500)]),Oy(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(Bi(t.ops),zl,this.late);const i=await vu(zl);return this.dead||((i||Bi(t.ops).some(n=>n.kind==="image"&&n.src&&!n.src.startsWith("data:")&&(e.seeThrough(n.src)||e.ground(n.src))))&&(t=this.pages.read(this.scroller,e)??t),await e.load(Bi(t.ops),zl,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){const i=this.acts.all.length?90:700;let n=this.read();if(await vu(i)){if(t())return null;n=this.read()}return!n||this.dead?!1:!e&&Nd(n)===this.signature?(this.scan.links=n.links,this.follow(n),this.frames=hh(n),this.scan.ops.forEach((a,o)=>a.element=n.ops[o]?.element),this.scan.solids.forEach((a,o)=>a.element=n.solids[o]?.element??a.element),this.enter(),!1):(await this.pictures.load(Bi(n.ops),i,this.late),this.dead?!1:t()?null:(this.build(n),this.enter(),!0))}read(){return this.acts.rested(()=>this.pages.read(this.scroller,this.pictures))}shows(e){return this.scan.ops.some(t=>t.alpha>.02&&t.element&&e.contains(t.element))}hold(){const{left:e,width:t}=this.scan;Bt.at={left:e,width:t,view:this.scroller.width}}loosen(){return!Bt.at||Bt.at.loose?!1:(Bt.at.loose=!0,!0)}enter(){const{acts:e}=this;e.all.length&&(e.clear(e.all.filter(t=>t.leaving||t.fresh&&(!t.rest||!this.shows(t.element)))),e.play(e.all.filter(t=>t.fresh),!0),this.act())}set(e){this.acts.rested(()=>{},e),this.acts.play(e.filter(t=>t.rest),!1),this.act()}act(){const{acts:e,scan:t}=this;for(const u of this.prints)this.root.remove(u),u.geometry.dispose(),u.material.dispose();this.prints=[];const i=t.width/2,{shift:n}=t.parts[0],a=(u,c)=>!!c&&u.element.contains(c),o=({rest:u})=>({x:u.l-t.left,y:u.top+n,w:u.r-u.l,h:u.b-u.top}),s=e.playing.filter(u=>e.playing.some(c=>{if(c===u||!c.element.contains(u.element))return!1;const d=o(u);return t.ops.some(p=>(p.kind==="fill"||p.kind==="image")&&!p.mover&&a(c,p.element)&&!a(u,p.element)&&p.x<=d.x+1&&p.y<=d.y+1&&p.x+p.w>=d.x+d.w-1&&p.y+p.h>=d.y+d.h-1)}));s.length&&e.clear(s);const{playing:l}=e,h=u=>{for(let c=l.length-1;c>=0;c--)if(a(l[c],u))return c;return-1};for(const u of this.standing)U_(u,c=>l.length?h(c.element):-1);this.strips.assign(h);for(const[u,c]of l.entries()){const d=o(c);let[p,f,x,g]=[d.x,d.y,d.x+d.w,d.y+d.h];for(const m of t.ops)m.mover||m.kind==="shadow"||h(m.element)!==u||([p,f]=[Math.min(p,Math.max(m.x-2,d.x-lo)),Math.min(f,Math.max(m.y-2,d.y-lo))],[x,g]=[Math.max(x,Math.min(m.x+m.w+2,d.x+d.w+lo)),Math.max(g,Math.min(m.y+m.h+2,d.y+d.h+lo))]);c.room={x:p-i,y:f,w:x-p,h:g-f}}for(const u of this.tiles){const c=l.filter(({room:x})=>x.y<u.to&&x.y+x.h>u.from);if(u.clean?.dispose(),u.clean=null,u.uniforms.uCleaned.value=c.length?1:0,u.uniforms.uClean.value=null,!c.length)continue;const d=u.doc.createElement("canvas"),p=u.ops.filter(x=>h(x.element)<0),f=!p.some(x=>!(x.kind==="fill"&&x.w>t.width*.9)&&c.some(({room:g})=>Ji(x,{...g,x:g.x+i})));Ja(d,u,f?.5:this.fine(u),p,u.background,this.pictures),u.uniforms.uClean.value=u.clean=this.texture(d,!1);for(const x of c){const{x:g,y:m,w:v,h:S}=x.room,[_,w]=[Math.max(m,u.from),Math.min(m+S,u.to)],b=t.solids.reduce((T,I)=>I.top>(T?.top??0)&&!a(x,I.element)&&h(I.element)<0&&g+i>=I.x-2&&m>=I.y-2&&g+i+v<=I.x+I.w+2&&m+S<=I.y+I.h+2?I:T,null),E=new Xn({glslVersion:hn,vertexShader:W_,fragmentShader:G_,side:Ot,transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:ai,blendDst:$t,blendSrcAlpha:ai,blendDstAlpha:$t,uniforms:{...u.uniforms,uActOf:{value:l.indexOf(x)},uStand:{value:new rt(b?.top??0,b?.cy??0,b?.delay??0,b?b.link:-1)}}}),y=new Ft(kd(g,g+v,_,w),E);y.frustumCulled=!1,y.renderOrder=(b?3.2:.6)+l.indexOf(x)*.002,this.prints.push(y)}}this.prints.length&&this.root.add(...this.prints)}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},n)=>{const a=t[n]?.mover;if(!a)return;const{window:o,ref:s,rest:l,size:h,alone:u}=a.ride;i.element=a.element,Object.assign(i.ride,{window:o,ref:s,rest:l,size:h,alone:u})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=al(t,e),{box:n}=e,[a,o]=[Math.max(i.x,n.x),Math.max(i.y,n.y)],[s,l]=[Math.min(i.x+i.w,n.x+n.w)-a,Math.min(i.y+i.h,n.y+n.h)-o];return s>4&&l>4?[{...t,x:a,y:o,w:s,h:l,top:Math.round(gu(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}carryOn=()=>{};late=e=>{this.strips.late(e),this.scan?.ops.some(t=>t.kind==="image"&&(t.src===e||t.live===e)&&t.w>this.scan.width*.9)&&this.carryOn();for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t=this.scan?.width,i={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.standing=[],this.trash=[],this.tiles=[],this.scan=e,this.signature=Nd(e),this.frames=hh(e),this.resize();const{shared:n,pictures:a}=this,o=e.width/2,s=e.width+e.gutter*2;t&&t!==e.width&&this.open>.9&&!this.reduced&&(this.widened={from:t,at:performance.now()});const l={...n,uHalf:{value:o},uGutter:{value:e.gutter},uShadow:{value:0}},h=[],u=this.path.near,c=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*u),c/s),this.strips.density=this.density;const d=M1(e),p=({from:C,to:k},H,B)=>H+B/2>=C&&H+B/2<k,f=d.map(C=>{const k=[...e.solids,...e.cuts.map(H=>H.op)].filter(H=>p(C,H.y,H.h)&&H.h<Gl);return{top:Math.min(C.from,...k.map(H=>H.y-3)),end:Math.max(C.to,...k.map(H=>H.y+H.h+3))}}),x=(C,k)=>d.some((H,B)=>p(H,C,k)&&C>=f[B].top&&C+k<=f[B].end);e.solids=e.solids.filter(C=>x(C.y,C.h));const g=new Set(e.solids);e.cuts=e.cuts.filter(C=>x(C.op.y,C.op.h)&&(!C.on||g.has(C.on)));const m=new nd,v=new Map(i.tiles.map(C=>[C.key,C])),S=new Set(e.cuts.filter(C=>C.op.kind==="text").map(C=>C.op)),_=this.strips.pick(e),w=new Map;for(const{op:C,on:k,lift:H,cy:B,delay:J,link:q}of e.cuts)_.has(C)&&w.set(C,{...C,r:0,lift:H,base:k?.top??0,top:(k?.top??0)+H,cy:B,delay:J,link:q,kind:"image",on:k,element:document.body});e.cuts=e.cuts.filter(C=>!w.has(C.op));for(const[C,{bare:k}]of _)(k||w.has(C))&&S.add(C);for(const[C,{from:k,to:H,background:B,doc:J}]of d.entries()){const{top:q,end:ee}=f[C],ae={x:0,y:q-Od,w:e.width,h:ee-q+Od*2},Ae=e.ops.filter($=>Ji($,ae)&&!S.has($)),Se=e.cuts.filter($=>$.op.y+$.op.h/2>=k&&$.op.y+$.op.h/2<H),Ve=w1(B,e),ze=Ve[0]*.3+Ve[1]*.59+Ve[2]*.11>.5,Xe={...l,uMap:{value:null},uCuts:{value:null},uGround:{value:new it().setRGB(...Ve)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uClean:{value:null},uCleaned:{value:0},uDark:{value:ze?.26:.5},uTile:{value:new te(ae.w,ae.y,ae.h)}},re=Se.length?ad(Se,Math.min(2e3,c/this.density)):null,se=`${k} ${H} ${ae.y} ${ae.h} ${e.width} ${this.density} ${B} ${Wl(Ae)} ${Se.length}`,we={...ae,from:k,to:H,background:B,doc:J,ops:Ae,key:se,packed:re,uniforms:Xe,meshes:[],map:null,cuts:null,was:null,stale:!1,clean:null},P=v.get(se);if(P&&!P.stale)[we.map,we.cuts]=[P.map,P.cuts],[P.map,P.cuts]=[null,null],this.dress(we);else if(!this.reduced&&this.open>.9&&!this.acts.all.length&&!Ae.some($=>$.mover)){const $=i.tiles.find(oe=>oe.map&&!oe.was&&oe.from===k&&oe.to===H&&oe.w===ae.w&&oe.y===ae.y&&oe.h===ae.h&&!oe.ops.some(K=>K.mover));$&&([we.was,$.map]=[$.map,null],Xe.uWas.value=we.was,Xe.uMix.value=0)}const F=($,oe,K,Y,ne,ce={})=>{const ve=this.mesh($,oe,K,Y,ne,ce);return h.push(ve),ve};F(Fr(o+e.gutter,k,H),kl,Fl,Xe,0);const V=new id;for(const $ of e.solids)$.y+$.h/2>=k&&$.y+$.h/2<H&&rd(V,m,$,o,$.link);if(V.position.length){const $=V.geometry();this.standing.push($),we.meshes.push(F($,io,no,Xe,3)),we.meshes.push(F($,io,no,{...Xe,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Oh,stencilRef:0,stencilZPass:Nh}))}if(re){const $=od(re,o,oe=>oe.on&&oe.on.link>=0?oe.on.link:oe.link);this.standing.push($),we.meshes.push(F($,hd,cd,Xe,4,{transparent:!0,depthWrite:!1,blending:Cn,blendEquation:ri,blendSrc:ai,blendDst:$t,blendSrcAlpha:ai,blendDstAlpha:$t}))}for(const $ of we.meshes)$.visible=!!we.map;this.tiles.push(we)}const[b,E]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],y=C=>({...l,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new te(1,0,1)},uGround:{value:new it().setRGB(...C)}}),T=[y(b),y(E)];h.push(this.mesh(Fr(o+e.gutter,-3200,0),kl,Fl,T[0],0)),h.push(this.mesh(Fr(o+e.gutter,e.height,e.height+3200),kl,Fl,T[1],0));const I=C=>new te(...C[0]*.3+C[1]*.59+C[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=o+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const C=e.sections.map(k=>k.y).slice(0,ro);for(;C.length<ro;)C.push(-9999);h.push(this.mesh(Fr(z_,-40,e.height+40),H_,V_,{...l,uDot:{value:I(e.ground)},uTrack:{value:this.track},uStops:{value:C},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const A=[];this.carryOn=()=>[this.edgeColor(e,0),this.edgeColor(e,e.height-1)].forEach((C,k)=>{T[k].uGround.value.setRGB(...C),A[k]&&(A[k].value=I(C))});const D=this.view.width<768;if(this.settings.stars!==!1){const C=(B,J,q,ee,ae,Ae={value:I(ee)})=>{A.push(Ae);const Se={value:e.width/Math.round(e.width/q)};h.push(this.mesh(Fr(o,B,J),X_,j_,{...l,uPitch:Se,uDot:Ae,...ae},.5,{transparent:!0,depthWrite:!1}))},k=Math.max(1,1.2/u);C(-3200,-4,(D?6.5:9)*k,b,{uTop:this.above,uEnd:{value:-4}});const H=e.height+6;C(H,e.height+3200,(D?5:6.5)*k,E,{uTop:this.below,uEnd:{value:H},uSince:this.arrived}),this.horizon()}h.push(...this.strips.build(e,l,Wl,_,w)),this.labels=J_(m,e,D,this.settings.shapes),this.things.set(P_(m));const L=m.geometry();this.standing.push(L),h.push(this.mesh(L,ud,dd,l,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...h),this.renderer.compile(this.scene,this.camera),this.root.remove(...i.objects),this.prints=this.prints.filter(C=>(C.geometry.dispose(),C.material.dispose(),!1));for(const C of i.trash)C.dispose();for(const C of i.tiles)this.strip(C),this.fade(C);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,o={},s=!1){const l=new Xn({glslVersion:hn,vertexShader:t,fragmentShader:i,uniforms:n,side:Ot,...o});this.trash.push(l,e);const h=s?new pc(e,l):new Ft(e,l);return h.frustumCulled=!1,h.renderOrder=a,h}edgeColor(e,t){const i=document.createElement("canvas"),n=t>0?e.width/24:Math.min(24,e.width/24),a=t>0?Math.max(0,t+1-n*1.5):0;if(Ja(i,{x:0,y:a,w:e.width,h:n},1/n,e.ops.filter(c=>(c.kind==="fill"||c.kind==="image"&&c.alpha>.5)&&!c.mover&&(c.w>e.width*.9||c.kind==="fill"&&c.w>e.width*.1&&c.paint===(t?e.parts.at(-1):e.parts[0]).background)&&c.y<=a+1&&c.y+c.h>=a+n-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:o}=i.getContext("2d").getImageData(0,0,i.width,1),s=c=>o.reduce((d,p,f)=>f%4===c?d+p:d,0)/i.width/255,l=[s(0),s(1),s(2)],h=Math.max(...l),u=h>.12&&h<.62&&e.ops.some(c=>c.kind==="image"&&c.w>e.width*.9&&c.y<=a+1&&c.y+c.h>=a+n-1)?.2:1;return l.map(c=>c*u)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.clean?.dispose(),e.clean=e.uniforms.uClean.value=null,e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}turned=-1e4;develop(e,t,i=!1){const{path:n,middle:a,tiles:o}=this,[s,l]=[a+n.top,a+n.bottom],h=x=>Math.max(0,s-x.to,x.from-l),u=performance.now(),c=o.filter(x=>(!x.map||x.stale)&&h(x)<=t).sort((x,g)=>h(x)-h(g));for(const x of c)if(this.paint(x),this.painted=performance.now(),this.painted-u>e)break;const d=o.filter(x=>x.map),p=(this.view.width<768?26e6:72e6)/(this.density*this.density);let f=d.reduce((x,g)=>x+g.w*g.h,0);if(i&&!c.length){const x=o.filter(g=>!g.map||g.stale).sort((g,m)=>h(g)-h(m))[0];x&&f+x.w*x.h<p*.9&&(this.paint(x),this.painted=performance.now())}if(!(f<=p))for(const x of d.sort((g,m)=>h(m)-h(g))){if(f<=p||h(x)<300)break;f-=x.w*x.h,this.strip(x),this.dress(x)}}fine=e=>Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h);paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=this.fine(e),n=e.doc.createElement("canvas");if(Ja(n,e,i,e.ops,e.background,t),e.map=this.texture(n,!1),e.packed){const a=e.doc.createElement("canvas");ju(a,e.packed,i,t),e.cuts=this.texture(a,!0)}this.dress(e)}texture(e,t){const i=new mc(e);return i.generateMipmaps=!0,i.minFilter=Pi,i.magFilter=St,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=sd(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new F_(e,t);const{path:i,camera:n,shared:a}=this;this.widen(performance.now()),n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}widen(e){const{path:t,view:i,scan:n,shared:a,widened:o}=this,s=Math.min(1,(e-o.at)/f1),l=1-(1-s)**3,h=o.from+(n.width-o.from)*l,u=s<1?h:n.width;a.uWide.value!==u/2&&(a.uWide.value=u/2,t.fit(i,sd(i,u+n.gutter*2)),a.uPath.value=t.table,a.uStart.value=t.start,a.uStep.value=t.step,a.uRange.value.set(t.top,t.bottom),this.horizon())}frames=[];painted=0;moved=-1e4;drawn=0;out=()=>{};start(){const e=new Promise(t=>this.out=t);return this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick)),e}keepClear(e){this.things.keepClear(e)}close(){this.out(),this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-this.given/this.most)}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[n,a]=[t+this.scan.width/2,i+this.middle],o=this.scan.ops.find(({mover:s})=>s?.ride&&n>=s.box.x&&n<=s.box.x+s.box.w&&a>=s.box.y&&a<=s.box.y+s.box.h)?.mover.ride.window;return o&&o.scrollWidth>o.clientWidth+8&&/auto|scroll/.test(getComputedStyle(o).overflowX)?o:null}beneath(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0);return{x:t+this.scan.width/2+this.scan.left,y:i+this.middle-this.scan.parts[0].shift-this.scroller.top}}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e){const{left:t,top:i,right:n,bottom:a}=e.getBoundingClientRect();if(this.scan.ops.some(l=>l.mover?.slides&&e.contains(l.mover.element)))return!1;const o=this.scroller.top+this.scan.parts[0].shift,s=({x:l,y:h,w:u,h:c})=>l+u>t-this.scan.left&&l<n-this.scan.left&&h+c>i+o&&h<a+o;return!this.scan.cuts.some(l=>s(l.op))&&![...this.scan.solids,...this.riders()].some(l=>s(l)&&!(l.w>n-t&&l.h>a-i))}pick(e){if(this.open<.9)return Vl;const{scan:t,path:i}=this,n=t.width/2,a=h=>{const{x:u,s:c}=i.unproject(e.x,e.y,h);return{x:u+n,y:c+this.middle}},o=a(0),s=[...t.solids,...this.riders()].filter(h=>Math.abs(h.y+h.h/2-o.y)<h.h/2+60),l=[...new Set(s.map(h=>h.top))].sort((h,u)=>u-h);for(const h of l){const u=a(h),c=s.find(p=>p.top===h&&u.x>=p.x&&u.x<=p.x+p.w&&u.y>=p.y&&u.y<=p.y+p.h);if(!c)continue;const d=this.linkAt(u);return{link:d>=0?d:c.link,solid:c.link>=0?c:null}}return{link:this.linkAt(o),solid:null}}linkAt(e){let t=-1,i=1/0;if(this.scan.links.forEach((a,o)=>{const s=il(a);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[o,s.w*s.h])}),t>=0)return t;let n=p1;return this.scan.links.forEach((a,o)=>{const s=il(a);if(s.w<=0||s.h>32||s.w>200)return;const l=Math.hypot(Math.max(s.x-e.x,0,e.x-s.x-s.w),Math.max(s.y-e.y,0,e.y-s.y-s.h));l<n&&([t,n]=[o,l])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+(this.path.lead-this.given*e)*this.open,e}get given(){return Math.min(this.path.lead,this.most*.5)}above={value:-1};below={value:1};horizon(){const{path:e,view:t,scan:i,given:n}=this;this.above.value=Math.min(-44,e.top+t.height/2+e.lead),this.below.value=Math.max(i.height+46,this.most+t.height/2+e.lead-n+e.bottom)}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now();this.acts.follow(e),this.acts.found.length&&this.onAct("new"),this.widen(t);const i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/h1:-i/c1;this.drawn<Bl&&++this.drawn===Bl?this.out():this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+(this.drawn<Bl?0:n))),this.open=this.wanted?v1(this.progress):g1(this.progress);const a=this.position(),o=this.reduced?1:1-Math.exp(-i/u1);this.scroll+=(a-this.scroll)*o,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const s=this.middleAt();this.done+=(s-this.done)*(this.reduced?1:1-Math.exp(-i/d1));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},h=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*h,this.lean.y+=(l.y-this.lean.y)*h,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const u=e-this.moved<140,c=y1(this.scan),d=this.progress===1&&!c&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:e-this.turned<3e3?24:5,this.progress<1||c?0:this.view.height*(u?.6:1.4),d),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=u?Vl:this.pick(this.pointer)),this.hover(i);for(const m of this.tiles)m.was&&(m.uniforms.uMix.value=Math.min(1,m.uniforms.uMix.value+i/m1),m.uniforms.uMix.value===1&&this.fade(m));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:p}=this;p.uOpen.value=this.open,this.reduced||(p.uTime.value=(e-this.started)/1e3),this.open>.45&&(p.uSince.value=this.reduced?99:p.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const f=p.uTouch.value,x=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;x&&f.set(x.x,x.s+this.middle,f.z),f.z+=((x?1:0)-f.z)*h,p.uDone.value=this.done*this.scan.height,p.uScroll.value=this.middle,this.acts.playing.length&&this.acts.show(e,this.scan.left+this.scan.width/2,this.scan.parts[0].shift)&&this.onAct("done"),this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,acting:this.acts.playing.length>0&&this.acts.large,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const g=performance.now()-t;this.cost.frames++,this.cost.total+=g,this.cost.worst=Math.max(this.cost.worst,g),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Il;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let o=e/1e3;o>0;o-=.008){const s=Math.min(.008,o);n.speed+=((a-n.amount)*Hl*Hl-2*Hl*n.speed)*s,n.amount+=n.speed*s}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return Ja(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,Bi(t.ops).filter(a=>!a.mover),t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const y1=r=>r.ops.some(e=>e.mover&&uu(e.mover)),_1=(r,e)=>r==="mover"&&e?.again?e.at:r==="ride"||r==="live"||r==="pane"||r==="slides"||r==="element"||r==="on"?void 0:r==="turn"&&e?e.map(t=>Math.round(t*100)):e,Wl=r=>JSON.stringify(r.filter(e=>!e.idle),_1),Nd=r=>`${r.width} ${r.height} ${r.links.length} ${Wl(r.ops)}`;function w1(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const lo=40,Od=24,Gl=1100;function M1(r){const[e,t]=[260,620],i=[...r.solids.map(o=>[o.y-3,o.y+o.h+3]),...r.cuts.map(o=>[o.op.y-3,o.op.y+o.op.h+3])].sort((o,s)=>o[0]-s[0]),n=[];for(const[o,s]of i){const l=n[n.length-1];l&&o<=l[1]?l[1]=Math.max(l[1],s):n.push([o,s])}const a=[];for(const o of r.parts){let s=o.from;for(;s<o.to;){let l=Math.min(o.to,s+t);o.to-l<120&&(l=Math.min(o.to,s+Gl));const h=l<o.to&&n.find(([u,c])=>l>u&&l<c);h&&(h[0]>=s+e?l=h[0]:h[1]<=s+Gl&&(l=h[1])),l=Math.min(o.to,l),a.push({from:s,to:l,background:o.background,doc:o.doc}),s=l}}return a}const Fr=(r,e,t)=>kd(-r,r,e,t);function kd(r,e,t,i){const n=Math.max(1,Math.ceil((i-t)/16)),a=new Float32Array(n*18);for(let s=0;s<n;s++){const l=t+(i-t)*s/n,h=t+(i-t)*(s+1)/n;a.set([r,l,0,r,h,0,e,h,0,r,l,0,e,h,0,e,l,0],s*18)}const o=new Ut;return o.setAttribute("position",new ft(a,3)),o}const b1=`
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
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${gp}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,Fd=r=>r.kind==="text"?r.text:r.kind==="image"?r.src:r.kind,Bd=420,S1=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,sr=new jy;let ho=null;const Xl=()=>{const{style:r}=document.documentElement,e=["scrollbar-width","scrollbar-gutter"].map(i=>[i,r.getPropertyValue(i),r.getPropertyPriority(i)]),{overflowY:t}=getComputedStyle(document.documentElement);return window.innerWidth===document.documentElement.clientWidth&&document.documentElement.getBoundingClientRect().width>=window.innerWidth-.5?()=>{}:(t!=="hidden"&&r.setProperty("scrollbar-width","none","important"),r.setProperty("scrollbar-gutter","auto","important"),()=>{for(const[i,n,a]of e)n?r.setProperty(i,n,a):r.removeProperty(i);r.length||document.documentElement.removeAttribute("style")})},E1=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},co=r=>(ho?.of!==r&&(ho={of:r,is:new d_(r,E1())}),ho.is);async function T1(r){const e=co(r);await e.open();const t=e.read(new El(document,r),sr);t&&await sr.load(Bi(t.ops),8e3,()=>{})}class R1{constructor(e){this.settings=e,this.unbar=Xl();const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new El(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(b1),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this}),this.acts=new jx(this.host,()=>this.scroller.top,this.reduced),this.stage=new x1(this.canvas,e,this.scroller,co(e),sr,this.reduced,this.acts),this.overlay=new c_(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new S_(a(".twins"),sr,this.reduced),this.fronts=new f_(this.host),this.hovers=new g_(()=>{this.pressed=performance.now(),this.again(!1,!0),this.waits.push(window.setTimeout(()=>this.again(!1,!0),320))}),this.panes=new xp(i,this.back.parentElement,this.reduced),document.body.append(this.host);const o=Ht(document.body);o!==1&&this.host.style.setProperty("zoom",String(1/o))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;acts;overlay;panes;fronts;hovers;twins;scroller;abort=new AbortController;observers=[];reduced=S1();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};unbar;closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted||(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.twins.draw(a),this.panes.draw(a,e.frames),this.root.dataset.phase==="open"&&this.hovers.over(e.scan.links[a.hit.link]?.element??null),this.root.toggleAttribute("data-hot",a.hit.link>=0||!!this.over&&!!this.panes.at(this.over))},t.onActive=a=>{this.list.querySelectorAll("button").forEach((o,s)=>s===a?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current"))},e.onAct=a=>a==="done"?this.finish():this.begin(),e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),await e.start(),this.abort.signal.aborted||this.root.dataset.phase!=="loading")?!1:(this.root.dataset.phase="open",this.missed&&this.again(!0),this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.sweeps=1,this.sweep(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}sweeping=!1;sweeps=0;sweep=async()=>{const{scroller:e,track:t}=this;if(this.sweeping||this.waking||this.sweeps<1)return;const i=window.innerHeight*.85;if(e.most<40)return;this.sweeps--,this.sweeping=!0,La(1500);let n=e.top,a=!1;const o=performance.now(),s=()=>new Promise(l=>requestAnimationFrame(l));await s(),await s(),e.top<n-i/3&&(n=e.top);for(let l=n>i/2?0:i,h=0;h<15;l+=i,h++){const u=e.most;if(e.to(Math.min(l,u)),this.put=e.top,this.walked=performance.now(),await s(),await s(),Eu(e),this.abort.signal.aborted)return;if(Math.abs(e.top-this.put)>i/3&&([n,a]=[e.top,!0]),l>=u||performance.now()-o>1200||this.went>o)break}!a&&this.root.dataset.phase==="open"&&(n=Math.min(t.scrollTop,e.most)),e.to(n),this.put=e.top,this.walked=performance.now(),await s(),this.sweeping=!1,a&&(this.jump=n,this.land())};async arrived(){const e=this.went;await this.sweep(),!(e!==this.went||this.abort.signal.aborted||this.acts.leaves)&&(this.unbar(),this.unbar=Xl(),this.stage.loosen()&&this.again(!1,!0))}woken=0;walked=-1e4;strolling=!1;wake=async()=>{const{scroller:e}=this,t=performance.now();if(this.sweeping||t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,n=e.top,a=Math.min(e.most,i*14);if(a<40)return;La(2e3);const o=h=>{e.to(h),this.put=e.top,this.walked=performance.now()};this.waking=this.strolling=!0,n>i/2&&!this.gone&&(o(0),await new Promise(h=>setTimeout(h,400)));const s=h=>h.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(h=>{const{top:u,bottom:c,width:d,height:p}=h.getBoundingClientRect();return c>0&&u<window.innerHeight&&d>80&&p>60&&s(h)>3&&s(h)<200});for(const h of[!1,!0]){if(h&&l.filter(c=>!c.isConnected||s(c)<2).length<2)break;this.waking=!h;let u=h?i:Math.max(i,this.gone);for(;u<a+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.moved>t||this.pressed>t||performance.now()-t>(h?9e3:1500));u+=i)if(o(Math.min(u,a)),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),Eu(e),!!h){if(await new Promise(c=>setTimeout(c,320)),this.moved>t||this.pressed>t)break;this.stage.glance(),this.again(!1,!0)}h||(this.gone=u<a+i?u:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),o(this.moved>t?Math.min(this.track.scrollTop,e.most):n);for(const h of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0),!(h<1e3||this.sweeping||!this.strolling)&&(this.strolling=!1,performance.now()-this.moved>300&&this.sync())},h))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),clearTimeout(this.naming),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),s_(),this.panes.dispose(),this.fronts.dispose(),this.hovers.dispose(),this.stage.dispose(),this.acts.dispose(),Bt.at=null,this.host.remove(),this.unbar(),ho?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,o)=>{const s=document.createElement("li");return s.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',s.querySelector(".name").textContent=a,s.querySelector("button").addEventListener("click",()=>this.goTo(o)),o===this.overlay.active&&s.firstElementChild.setAttribute("aria-current","true"),s}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;missed=!1;again=(e=!1,t=!1,i=0)=>{if(this.ready&&this.root.dataset.phase==="loading"&&(this.missed=!0),!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const n=performance.now(),a=n+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-n):e?140:350*2**this.busy));this.timer&&this.due<=a&&!e||(clearTimeout(this.timer),this.due=a,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&(this.coming||this.acts.busy)&&this.kept<50)return this.kept++,this.again(e,t,90);if(this.kept=0,this.sweeping||this.waking&&this.stage.scan?.scene)return this.again(e,t,40);if(!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const o=performance.now()-this.moved,s=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<Bd;if(s()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,Bd-o),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const l=this.scroller.root;this.scroller.renew(this.settings.scroller)&&(this.grown?.unobserve(l),this.grown?.observe(this.scroller.root));const h=performance.now(),u=this.stage.refresh(e,s);this.watch?.takeRecords();const c=await u;if(c===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-h,this.busy=c&&!e&&!t?Math.min(5,this.busy+1):0,c&&this.arrange(),this.land(),c&&performance.now()-this.went<5e3&&this.arrived()},a-n))};begin(){const{acts:e,stage:t}=this;if(this.sweeping)return;if(this.waking||this.root.dataset.phase!=="open")return e.clear(e.found);const i=e.found.filter(n=>t.shows(n.element));i.length&&t.set(i),e.found.length&&!e.leaves&&this.arrive()}coming=!1;async arrive(){if(this.coming)return;this.coming=!0,clearTimeout(this.timer),this.timer=0,this.changed=!1;const e=this.stage.refresh();this.watch?.takeRecords();const t=await e;this.lastRead=performance.now(),this.coming=!1,t&&this.arrange(),this.land(),performance.now()-this.went<5e3&&this.arrived()}finish(){if(this.acts.all.some(e=>e.leaving))return void this.arrive();this.acts.clear(),this.stage.act(),this.again(!1,!0)}jump=-1;land(){this.jump<0||(this.track.scrollTo({top:this.jump,behavior:"instant"}),this.jump=-1)}went=-1e4;moveOn(){if(this.address===location.href)return;const[e,t]=[new URL(this.address),location];this.address=location.href,!(e.pathname===t.pathname&&e.search===t.search)&&(this.went=this.stage.turned=performance.now(),this.busy=this.named=0,this.stage.hold(),this.acts.wake(3e3),this.overlay.leave(),this.sweeps=3,this.rewake())}settle(e){if(pu(e)||this.stage.carries(e))return!1;const t=kx(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"&&this.named<3&&e.closest("h1,h2")&&(clearTimeout(this.naming),this.naming=window.setTimeout(()=>{this.named++,this.again(!0,!0)},900)),t==="known"}naming=0;named=0;answer(e=!1){La(1500),this.acts.wake(),this.pressed=performance.now(),this.waking=this.strolling=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),e||this.again(!1,!0);const{scan:t}=this.stage,i=new Set(t.ops.map(Fd));this.waits.push(window.setTimeout(()=>{const n=this.scroller.top+this.stage.scan.parts[0].shift;(this.stage.scan===t?[]:this.stage.scan.ops.filter(a=>!a.mover&&!i.has(Fd(a))&&(a.y>n+window.innerHeight||a.y+a.h<n))).length>3&&this.rewake()},1100));for(const n of e?[900,1600]:[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),n))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&uu(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&fu(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}kept=0;held=0;watch;grown;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:o}=this.abort;n.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,La(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync();const A=t.scan?.known;if(A&&(A.from>0&&n.scrollTop<A.from+innerHeight*6||n.scrollTop>A.to-innerHeight*8))return this.again(!1,!0);(this.changed||document.getAnimations().some(D=>D.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:o,passive:!0}),window.addEventListener("scroll",A=>{if(A.target!==(a.inner?a.root:document)||this.fronts.open||this.sweeping||this.strolling||Math.abs(a.top-this.put)<1||performance.now()-this.walked<500)return;this.put=-1;const D=performance.now(),L=Math.abs(a.top-Math.min(n.scrollTop,a.most));if(!(L<=1||D-this.hands<300)){if(this.moveOn(),D-this.went<1200){if(this.acts.leaves)return n.scrollTo({top:a.top,behavior:"instant"});this.jump=a.top,this.waits.push(window.setTimeout(()=>this.land(),1500));return}L>140&&(this.gliding=D+900),n.scrollTo({top:a.top,behavior:D<this.gliding&&!this.reduced?"smooth":"instant"})}},{signal:o,capture:!0,passive:!0});const s=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const A of["wheel","touchmove"])e.addEventListener(A,s,{signal:o,passive:!0});const l=A=>({x:A.clientX,y:A.clientY});let h=null,u=0;const c=(A,D)=>{const L=h??t.scrolls(D);L&&(h||L.style.setProperty("scroll-snap-type","none"),h=L,L.scrollBy({left:A,behavior:"instant"}),clearTimeout(u),u=window.setTimeout(()=>{h=null,L.style.removeProperty("scroll-snap-type")},180))},d=(A,D,L)=>{if(this.scroller.most>=4||this.fronts.open)return;const{x:C,y:k}=t.beneath(l(A)),H=document.elementsFromPoint(C,k).find(J=>!this.host.contains(J))??document.body;let B=H;for(;B&&!(B.scrollHeight>B.clientHeight+4&&/auto|scroll/.test(getComputedStyle(B).overflowY));)B=B.parentElement;H.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,composed:!0,deltaX:D,deltaY:L,clientX:C,clientY:k,view:window}))&&B&&B!==document.documentElement&&B!==document.body&&B.scrollBy({top:L,behavior:"instant"})};e.addEventListener("wheel",A=>{Math.abs(A.deltaX)>Math.abs(A.deltaY)*1.2&&c(A.deltaX,l(A)),d(A,A.deltaX,A.deltaY)},{signal:o,passive:!0});let p=null;e.addEventListener("touchstart",({touches:[A]})=>p={x:A.clientX,y:A.clientY,sideways:!1},{signal:o,passive:!0}),e.addEventListener("touchmove",({touches:[A]})=>{if(!p)return;const[D,L]=[A.clientX-p.x,A.clientY-p.y];!p.sideways&&Math.abs(D)<Math.max(8,Math.abs(L)*1.5)||(c(-D,{x:p.x,y:p.y}),p={x:A.clientX,y:A.clientY,sideways:!0})},{signal:o,passive:!0}),n.addEventListener("pointerdown",s,{signal:o});let f=0,x=0;window.addEventListener("keydown",()=>this.fronts.expect(),{signal:o,capture:!0}),window.addEventListener("keydown",A=>{const D=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(A.key)&&(A.key!==" "||D)||(s(),A.ctrlKey||A.metaKey||A.altKey||A.defaultPrevented))return;A.preventDefault();const L=n.scrollHeight-n.clientHeight,C=n.clientHeight*.875,k=A.timeStamp-x<400?f:n.scrollTop,H={ArrowUp:-40,ArrowDown:40,PageUp:-C,PageDown:C," ":A.shiftKey?-C:C,Home:-L,End:L}[A.key];f=Math.max(0,Math.min(L,k+(A.key==="Home"||A.key==="End"?H*2:H))),x=A.timeStamp,n.scrollTo({top:f,behavior:this.reduced?"instant":"smooth"})},{signal:o,capture:!0});const g=A=>A.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",A=>{if(A.pointerType!=="mouse")return;this.stirred=performance.now();const D=l(A),L=i.noteAt(D);this.over=g(A)?null:D,t.setPointer(g(A)||L?null:D),L?t.point(L.link):g(A)&&t.point(-1)},{signal:o}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:o});for(const A of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(A,D=>D.stopPropagation(),{signal:o,passive:!0});for(const A of["click","auxclick"])e.addEventListener(A,D=>{if(g(D)||A==="auxclick"&&D.button!==1)return;const L=l(D),C=A==="click"&&this.panes.at(L);if(C)return this.panes.bring(C);this.press(i.noteAt(L)?.link??t.pick(L).link,D)},{signal:o});document.addEventListener("click",()=>this.acts.wake(),{signal:o,capture:!0}),document.addEventListener("focusin",A=>{if(this.host.contains(A.target))return;t.setPointer(null);const D=t.scan.links.findIndex(C=>C.element===A.target);t.point(D);const L=t.scan.links[D]&&il(t.scan.links[D]);L?.w&&n.scrollTo({top:L.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:o});const m=A=>{A.key!=="Escape"||A.defaultPrevented||this.fronts.open||(this.panes.inFront?this.panes.release():this.close())};this.host.addEventListener("keydown",m,{signal:o}),window.addEventListener("keydown",A=>A.target!==this.host&&m(A),{signal:o});const v=new ResizeObserver(()=>{const A=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(A===S)return;const D=!S;S=A;const L=`${e.clientWidth} ${e.clientHeight}`;!D&&L!==_&&this.panes.dispose(),_=L,co(this.settings).resize(),D||this.again(!0)});let S="",_="";v.observe(e),v.observe(document.body),a.inner?v.observe(a.root):v.observe(document.documentElement),this.grown=v;const w=new MutationObserver(A=>{if(this.moveOn(),this.root.dataset.phase==="open"&&!this.waking)for(const L of A)this.host.contains(L.target)||this.fronts.own(L)||(L.addedNodes.length?this.acts.enter(L.addedNodes):L.attributeName==="style"&&!this.follows.has(L.target)&&this.acts.note(L.target));const D=A.filter(L=>this.panes.own(L)||this.fronts.own(L)?!1:L.attributeName!=="style"||L.target===document.documentElement?!0:this.host.contains(L.target)||Kd(L.target)||Fi.has(L.target)?!1:Ua(L.target)?!0:this.follows.has(L.target)?!1:(Kx(L.target)&&this.again(!1,!0),!Zx(L.target))).filter(L=>{const C=L.target.nodeType===1?L.target:L.target.parentElement;return!C||this.host.contains(C)||C===document.documentElement||C===document.body?!0:!this.settle(L.type==="childList"?C.firstElementChild??C:C)});D.some(L=>!this.host.contains(L.target)&&!L.target.closest?.("[data-curved-3d-ignore]"))&&this.again(!1,performance.now()-this.went<1200&&D.some(L=>L.type==="childList"))});this.watch=w;const b=()=>{w.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),w.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})};b();let{body:E}=document;const y=new MutationObserver(()=>{if(document.body===E||!document.body)return;v.unobserve(E),{body:E}=document;const{scrollTop:A}=n;E.append(this.host),w.disconnect(),b(),v.observe(E),this.unbar=Xl(),a.renew(this.settings.scroller),this.moveOn(),this.acts.enter(E.childNodes),n.scrollTo({top:this.went>performance.now()-200?a.top:A,behavior:"instant"}),n.focus({preventScroll:!0}),this.again(!1,!0)});y.observe(document.documentElement,{childList:!0}),this.observers.push(y);const T=new WeakMap,I=window.setInterval(()=>{for(const A of this.stage.scan?.ops??[]){if(A.kind!=="image"||A.live?.tagName!=="CANVAS"||A.turn||!A.live.isConnected)continue;const D=A.live.getBoundingClientRect().width,L=T.get(A.live)??{was:D,times:0};T.set(A.live,L),!(Math.abs(L.was-D)<4||L.times>3)&&(Object.assign(L,{was:D,times:L.times+1}),this.again(!1,!0))}Qx()&&this.again(!1,!0);for(const A of document.getAnimations()){const{effect:D}=A,{target:L,pseudoElement:C}=D??{};gn(A)&&L&&!C&&!this.host.contains(L)&&D.getComputedTiming().iterations!==1/0&&this.settle(L)}},300);for(const A of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])document.addEventListener(A,D=>{this.host.contains(D.target)||Ua(D.target)||(this.acts.wake(200),!(D instanceof TransitionEvent&&this.follows.has(D.target)&&/transform|translate|scale|opacity/.test(D.propertyName))&&(D instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(D.propertyName)||this.again(!1,!0)))},{signal:o,passive:!0});document.addEventListener("scroll",A=>{const D=A.target;D.nodeType===1&&D!==a.root&&!this.host.contains(D)&&ay(D)&&this.again(!1,!0)},{signal:o,capture:!0,passive:!0}),document.addEventListener("transitionrun",A=>{const D=A.target;A.propertyName==="opacity"&&!this.host.contains(D)&&oy(D)&&this.again(!1,!0)},{signal:o,capture:!0,passive:!0}),document.addEventListener("load",A=>{const{currentSrc:D}=A.target;D&&sr.retry(D)},{signal:o,capture:!0}),n_(()=>this.again(!1,!0)),document.addEventListener("playing",A=>{!this.host.contains(A.target)&&!Bi(t.scan.ops).some(D=>D.kind==="image"&&!!D.live&&r_(D.live)===A.target)&&this.again(!1,!0)},{signal:o,capture:!0}),this.observers.push(v,w,{disconnect:()=>clearInterval(I)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:n,field:a}=i;if(a&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:o,metaKey:s,shiftKey:l,altKey:h,button:u}=t;if(n.ownerDocument!==document){const d=n.closest("a[href]");if(!d)return n.click(),this.answer();const p=document.createElement("a");return p.href=d.href,p.target=d.target,p.rel=d.rel,document.body.append(p),p.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:o,metaKey:s,shiftKey:l,altKey:h,button:u})),p.remove()}this.tap(n,t);const c=n.closest("a[href]");this.answer(!!c&&c.origin===location.origin&&c.pathname!==location.pathname)}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:o}){this.fronts.expect();const s=e.getBoundingClientRect(),l={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:o,clientX:s.x+s.width/2,clientY:s.y+s.height/2},h={...l,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...h,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...l,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",h)),e.dispatchEvent(new MouseEvent("mouseup",l)),e.dispatchEvent(new MouseEvent("click",l))}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const o of t.solids)n[o.kind]=(n[o.kind]??0)+1;const a=co(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(o=>({name:o.name,at:Math.round(o.y),lines:o.targets.map(s=>[Math.round(s.x),Math.round(s.y)])})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...sr.blocked]},notes:[...new Set(t.remarks),...a.map(o=>`page not opened: ${o}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{R1 as View,T1 as warm};
