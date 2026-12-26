/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Kt=n=>n?.currentCSSZoom||1;function Fe(n,e){const t=n.ownerDocument.defaultView.getComputedStyle(n,e),i=Kt(n);if(i===1||n.ownerSVGElement)return t;const r=a=>a.includes("px")?a.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(s,o)=>`${parseFloat(o)*i}px`):a;return new Proxy(t,{get:(a,s)=>{const o=Reflect.get(a,s,a);return typeof o=="string"?r(o):s==="getPropertyValue"?l=>r(a.getPropertyValue(l)):typeof o=="function"?o.bind(a):o}})}const jn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Gt=(n,e,t)=>{const i=jn((n-e)/(t-e));return i*i*(3-2*i)},Bu=([n,e,t])=>n+e+t>1.5,wl=(n,e)=>{const t=n.x+(e.x-n.x)*.5;return{a:{x:t,y:n.y},b:{x:t,y:e.y}}},zu=(n,e,t)=>{const{a:i,b:r}=wl(n,e),a=(s,o,l,c)=>(1-t)**3*s+3*(1-t)**2*t*o+3*(1-t)*t*t*l+t**3*c;return{x:a(n.x,i.x,r.x,e.x),y:a(n.y,i.y,r.y,e.y)}};class Hu{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:r,open:a}=e,s=Math.min(2,window.devicePixelRatio||1),[o,l]=[Math.round(r.width*s),Math.round(r.height*s)];(t.width!==o||t.height!==l)&&(t.width=o,t.height=l),i.setTransform(s,0,0,s,0,0),i.clearRect(0,0,r.width,r.height);const c=Gt(a,.55,1);c<=0||(this.measures(e,c),this.passed=[],this.wires(e,c),this.areas=[],r.width>=1024&&this.notes(e,c),this.parts.progress&&this.progress(e,c),this.parts.rulers&&this.rulers(e,c))}fade(e,t){return Gt(e,-10,t*.08)*(1-Gt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:r,track:a},s){const{g:o}=this,l=e.width/2+e.gutter,c=t.project(l+25,a.y-i);this.head=c.y;const u=!this.areas.some(g=>g.note.side>0&&c.y>g.y-14&&c.y<g.y+g.h+14),h=c.x<r.width-44;this.readout+=((u&&h?1:0)-this.readout)*.16,this.inset+=((h?0:1)-this.inset)*.16,o.font=`500 ${jn(12.5*c.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const d=.95*s*Gt(c.y,-10,24)*(1-Gt(c.y,r.height*.95,r.height)),p=`${Math.round(a.done*100)}%`;for(const[g,v,m]of[[this.readout,"left",c.x],[this.inset,"right",t.project(l-22,a.y-i).x]]){if(g<.01)continue;o.textAlign=v;const f=v==="right"&&Bu(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${f},${d*g})`,o.fillText(p,m,c.y)}}rulers({scan:e,path:t,scroll:i,view:r},a){const{g:s}=this,o=e.width/2+e.gutter;s.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let c=l;c<=Math.min(e.height,i+t.bottom);c+=500)for(const u of[-1,1]){const h=t.project(u*(o+25),c-i);if(this.areas.some(v=>v.note.side===u&&h.y>v.y-12&&h.y<v.y+v.h+12)||u>0&&Math.abs(h.y-this.head)<20)continue;s.font=`${jn(11.5*h.scale,8,15)}px ${this.mono}`;const d=s.measureText(String(c)).width+4;if(u<0?h.x<d:h.x>r.width-d)continue;const p=this.dots,g=u<0?this.free(`${c}`,h.x-d,h.y-7,d,14)*(p.length&&h.x-d<p[0].x+12&&h.y>p[0].y-16&&h.y<p[p.length-1].y+16?0:1):1;s.textAlign=u<0?"right":"left",s.fillStyle=`rgba(255,255,255,${.5*g*a*this.fade(h.y,r.height)})`,s.fillText(String(c),h.x,h.y)}}measures({labels:e,path:t,scroll:i,view:r,things:a},s){const{g:o}=this;o.textBaseline="middle";for(const l of e){const c=a.shown[l.thing]??1,u=l.y-i;if(u<t.top-100||u>t.bottom+100)continue;const h=t.project(l.x,u,l.h),d=this.fade(h.y,r.height)*(1-Gt(u,t.bottom*.45,t.bottom*.8));d<=.01||h.x<56||h.x>r.width-56||(o.font=`${jn(12*h.scale,8.5,14)}px ${this.mono}`,o.textAlign=l.align<0?"right":l.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*s*d*c*c})`,o.fillText(l.text,h.x,h.y))}}wires({scan:e,path:t,scroll:i,ahead:r,view:a,track:s,things:o},l){const{g:c,dots:u}=this,h=e.sections[0]?.y??0,d=h+(i-r+t.current-h)*Gt(s.done,0,.07),p=d+Math.max(0,e.height-d)*Gt(s.done,.8,1);let g=0;if(e.sections.forEach((M,y)=>{M.y<=p&&(g=y)}),e.sections[this.picked]&&(g=this.picked),g!==this.active&&(this.active=g,this.onActive(g)),o.wire=[],!u.length)return;e.sections.forEach((M,y)=>{this.strength[y]=(this.strength[y]??0)+((y===g?1:0)-(this.strength[y]??0))*.12});const v=-(e.width/2+e.gutter),m=performance.now(),f=1-Math.exp(-Math.min(50,m-this.last)/110);this.last=m;const x=e.sections.map(M=>({targets:this.settled(M,m,f)})).flatMap(({targets:M},y)=>M.map(w=>({target:w,i:y}))).flatMap(({target:M,i:y})=>{const w=u[y],E=this.strength[y];if(!w||E<.01)return[];const _=M.y-i;if(_<t.top||_>t.bottom)return[];const T=t.project(M.x,_,M.h),A=M.x-v>170?t.project(v,_,M.h):T,L=E*l*Gt(T.y,-10,50)*(1-Gt(T.y,a.height*.8,a.height*.95))*Gt(A.x-w.x,16,60);return L<=.01?[]:[{dot:w,rim:A,p:T,alpha:L,lit:E,pale:M.pale}]});for(const{dot:M,rim:y,alpha:w,lit:E}of x){if(w<.05)continue;const _=Array.from({length:33},(T,A)=>zu(M,y,A/32));this.passed.push(..._),E>.4&&o.wire.push(..._)}const b=[{ink:"255,255,255"}];if(x.some(M=>M.pale)){const M=new Path2D,[y,w]=[t.top,t.bottom];for(let _=0;_<=40;_++){const T=t.project(v,y+(w-y)*_/40);M.lineTo(T.x,T.y)}M.lineTo(a.width,a.height*2),M.lineTo(a.width,-a.height);const E=new Path2D(M);E.rect(-a.width,-a.height*4,a.width*4,a.height*12),b[0].area=E,b.push({ink:"20,20,24",area:M,pale:!0},{ink:"255,255,255",area:M,pale:!1})}for(const{ink:M,area:y,pale:w}of b){c.save(),y&&c.clip(y,"evenodd"),c.lineWidth=1;for(const{dot:E,rim:_,p:T,alpha:A,lit:L,pale:U}of x){if(w!==void 0&&w!==U)continue;const{a:F,b:D}=wl(E,_);c.strokeStyle=`rgba(${M},${.55*A})`;const k=Math.hypot(T.x-E.x,T.y-E.y)*1.3;c.setLineDash(L>.985?[]:[k*L,k*2]),c.beginPath(),c.moveTo(E.x,E.y),c.bezierCurveTo(F.x,F.y,D.x,D.y,_.x,_.y),c.lineTo(T.x,T.y),c.stroke(),c.setLineDash([]),c.fillStyle=`rgba(${M},${A})`,c.beginPath(),c.arc(T.x,T.y,2.2*L,0,6.2832),c.fill()}c.restore()}}settled({name:e,targets:t},i,r){const a=this.ends.get(e);if(!t.length&&a&&i-a.since<900)return a.at;const s=a?.at.length===t.length,o=t.map((l,c)=>{const u=s?a.at[c]:void 0;if(!u||Math.abs(u.y-l.y)>700)return{...l};const h=(d,p)=>Math.abs(p-d)<.3?p:d+(p-d)*r;return{x:h(u.x,l.x),y:h(u.y,l.y),h:h(u.h,l.h),pale:l.pale}});return this.ends.set(e,{at:o,since:i}),o}free(e,t,i,r,a){const s=this.passed.some(c=>c.x>t-8&&c.x<t+r+8&&c.y>i-6&&c.y<i+a+6),o=this.room.get(e)??(s?0:1),l=o+((s?0:1)-o)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:r,hit:a},s){const{g:o}=this,l=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const c of e.notes){const u=c.y-i;if(u<t.top||u>t.bottom)continue;const h=t.project(c.x,u,c.h),{side:d}=c,p=jn(17*h.scale,11,21),g=20*h.scale,v=h.y-g,m=t.project(d*l,u).x+d*22*h.scale;o.font=`500 ${p}px ${this.sans}`;const f=o.measureText(c.text).width,x=d<0?m-f-200:r.width-24-m-f,b=s*this.fade(h.y,r.height)*Gt(x,-6,14)*(d<0?this.free(`${c.text} ${c.y}`,m-f,v-p*1.7,f,p*1.7+4):1);if(b<=.01)continue;const M=a.link===c.link?1:0,y=o.createLinearGradient(m,0,m+d*(f+40),0);y.addColorStop(0,`rgba(3,3,4,${.92*b})`),y.addColorStop(.75,`rgba(3,3,4,${.92*b})`),y.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=y,o.fillRect(d<0?m-f-40:m,v-p*1.7,f+40,p*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*M)*b})`,o.lineWidth=1,o.beginPath(),o.moveTo(h.x,h.y),o.lineTo(h.x+d*g,v),o.lineTo(m+d*(f+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${b})`,o.beginPath(),o.arc(h.x,h.y,2,0,6.2832),o.fill(),o.textAlign=d<0?"right":"left",o.fillText(c.text,m,v-p*.45),this.areas.push({note:c,x:d<0?m-f:m,y:v-p*1.7,w:f,h:p*2.1})}}}const Gu=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,Vu=48,Wu=24,Xu=4e3,Er=new WeakSet,Xa=new WeakSet,ci=new Set,Sl=3,Tr=n=>n.ownerDocument.defaultView,gn=n=>Tr(n).getComputedStyle(n),Rr=n=>!!n&&Gu.test(`${n.getAttribute("class")??""} ${n.getAttribute("aria-roledescription")??""} ${n.getAttribute("data-slot")??""} ${n.tagName}`),Ar=n=>[...n.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function qu(n){return Xa.has(n)||Er.has(n)?!1:(Xa.add(n),!0)}function ju(n){const e=n.parentElement;if(!e||ci.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=n.getBoundingClientRect();if(t.width<200||t.height<120||t.height>Tr(n).innerHeight*1.1)return!1;const i=[...e.children].filter(r=>{const a=r.getBoundingClientRect();return Math.abs(a.left-t.left)<40&&Math.abs(a.top-t.top)<40&&Math.abs(a.width-t.width)<24&&Math.abs(a.height-t.height)<24});for(const r of ci)r.isConnected||ci.delete(r);return i.length<2||i.length<Ar(e).length||ci.size>=Sl||!i.every(r=>r.querySelector("img,video,picture")||r.matches("img,video,picture")||r.textContent.trim())||e.querySelector("iframe,canvas")?!1:(ci.add(e),!0)}function $u(n){const e=n.childElementCount;if(e<2||e>12||ci.size>=Sl)return!1;const t=Ar(n);if(t.length<2||t.some(s=>s.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>Tr(n).innerHeight*1.1||!t.every(s=>{const o=s.getBoundingClientRect();return Math.abs(o.left-i.left)<2&&Math.abs(o.top-i.top)<2&&Math.abs(o.width-i.width)<2&&Math.abs(o.height-i.height)<2}))return!1;const r=t.map(s=>parseFloat(gn(s).opacity));if(r.filter(s=>s>.98).length!==1||r.filter(s=>s<.02).length!==t.length-1)return!1;const a=t.map(s=>s.matches("img,video,picture")||!!s.querySelector("img,video,picture"));return a.some(s=>s!==a[0])||!a[0]&&!t.every(s=>s.textContent.trim())||n.querySelector("iframe,canvas")?!1:(ci.add(n),!0)}function Yu(n){for(let e=n;e;e=e.parentElement)if(Er.has(e)||ci.has(e))return!0;return!1}function Ku(n,e,t){if(ci.has(n)||$u(n)){const x=Ar(n);if(x.length>1)return{window:n,row:n,slides:x,down:!1,native:!1,alone:!0}}const[i,r]=[e.overflowX,e.overflowY].map(x=>x!=="visible");if(!i&&!r||n.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:a,clientHeight:s,scrollWidth:o,scrollHeight:l}=n;if(a<120||s<40)return null;const c=n.getBoundingClientRect(),u=Tr(n);if(c.height>u.innerHeight*1.2)return null;const h=/auto|scroll/.test(e.overflowX)&&o>a+8,d=!h&&/auto|scroll/.test(e.overflowY)&&l>s+8&&Xa.has(n),p=h||d,g=p||Er.has(n),[v,m]=[c.width,c.height];let f=n;for(let x=0;x<6;x++){const b=Ar(f),M=b.filter(q=>gn(q).position!=="absolute"),y=M.length?M:b;if(!y.length)return null;const w=y.map(q=>q.getBoundingClientRect()),[E,_]=[Math.min(...w.map(q=>q.left)),Math.max(...w.map(q=>q.right))],[T,A]=[Math.min(...w.map(q=>q.top)),Math.max(...w.map(q=>q.bottom))],L=w.filter(q=>Math.min(q.bottom,w[0].bottom)-Math.max(q.top,w[0].top)>Math.min(q.height,w[0].height)*.5).length>y.length*.8,U=w.filter(q=>Math.abs(q.left-w[0].left)<24).length>y.length*.8,F=y.length>1&&L&&i&&_-E>v+8,D=y.length>1&&!F&&U&&r&&A-T>m+8;if((F||D)&&(!p||F===h)){if(y.length>Vu||w.some(P=>P.width<40||P.height<24))return null;const q=w.every(P=>F?P.width>v*.8:P.height>m*.8);if(!g){if(f.getAnimations().some(re=>re.effect?.getComputedTiming().iterations===1/0)||q||D&&!q)return null;const P=[f,...y],N=P.some(re=>t.has(re)),O=N&&P.some(re=>re.getAnimations().length);if(N&&!O)return null;const ee=P.some(re=>{const ie=$n(re);return!ie||Math.abs(ie.x)+Math.abs(ie.y)>1}),J=Rr(n)||Rr(f)||Rr(n.parentElement)||Rr(n.closest("[aria-roledescription]"))||/transform/.test(gn(f).willChange);if(!O&&!ee&&!J)return null}if(n.querySelector("iframe")||Pl(f,gn(f)))return null;const z=y.map(P=>{const N=gn(P);return`${N.transform} ${N.translate} ${N.scale} ${N.rotate} ${N.opacity}`}),C=!p&&y.length<=Wu&&z.some(P=>P!==z[0]);return Er.add(n),{window:n,row:f,slides:y,down:!F,native:p,alone:C}}const[k]=[...y].sort((q,z)=>z.scrollWidth*z.scrollHeight-q.scrollWidth*q.scrollHeight);if(y.length>1&&k.getBoundingClientRect().height<(A-T)*.7)return null;f=k}return null}function Zu(n){if($n(n))return()=>{};const{style:e}=n,t=n.getAttribute("style");for(const[i,r]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,r,"important");return()=>{t===null?n.removeAttribute("style"):n.setAttribute("style",t),e.setProperty("transition","none","important"),n.getBoundingClientRect(),t===null?n.removeAttribute("style"):n.setAttribute("style",t)}}function Ju({window:n,native:e,down:t,slides:i},r){const[a,s]=[n.getBoundingClientRect(),r.getBoundingClientRect()],o={x:s.left-a.left,y:s.top-a.top};if(ci.has(n))return o;if(!e)return t?{x:o.x,y:0}:{x:0,y:o.y};const l=Kt(n);return{x:o.x+n.scrollLeft*l,y:o.y+n.scrollTop*l}}const Qu={x:0,y:0,sx:1,sy:1,alpha:1};function qa(n){const{ride:e}=n;if(!e)return{...Qu,...n.element.isConnected&&$n(n.element)};const t=performance.now(),{live:i,window:r,ref:a,rest:s,size:o}=e;if(t-i.at<3||!a.isConnected)return i;const[l,c]=[r.getBoundingClientRect(),a.getBoundingClientRect()];if(i.at=t,!c.width||!c.height)return i.alpha=0,i;const u={x:c.left-l.left-s.x,y:c.top-l.top-s.y,sx:1,sy:1,alpha:1};if(e.alone){const[h,d]=[c.width/o.w,c.height/o.h];Math.abs(h-1)>.004&&(u.sx=h),Math.abs(d-1)>.004&&(u.sy=d);const{opacity:p,visibility:g}=gn(a);u.alpha=g==="visible"?parseFloat(p):0}return(Math.abs(u.x-i.x)+Math.abs(u.y-i.y)>.2||Math.abs(u.alpha-i.alpha)>.01||Math.abs(u.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,u)}const bl=({ride:n})=>!!n&&performance.now()-n.moved<170&&performance.now()-n.began<Xu;function ja({x:n,y:e,w:t,h:i},r){const a=qa(r),s=r.ride?.slides[0]??{x:0,y:0};return{x:s.x+(n-s.x)*a.sx+a.x,y:s.y+(e-s.y)*a.sy+a.y,w:t*a.sx,h:i*a.sy}}const $a=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function El(n){let e=n;for(;e.on?.ride;)e=e.on;return e}function ed(n,e){const t=ja(El(n),e),{box:i}=e,[r,a]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:s,alpha:o}=qa(e);return $a(.6,.95,Math.max(0,r)*Math.max(0,a)/(t.w*t.h||1))*$a(.9,.995,s)*$a(.6,.98,o)}const Tl=(n,e)=>{const t=e.on?.top??0;return t+(n.top-t)*ed(n,e)},Ya=14,Rl=n=>n.ownerDocument.defaultView;function $n(n){const{transform:e,translate:t}=Rl(n).getComputedStyle(n),i=Kt(n),r={x:0,y:0};if(e&&e!=="none"){const a=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!a)return null;const s=a[2].split(",").map(Number),[o,l,c,u,h,d]=a[1]?[s[0],s[1],s[4],s[5],s[12],s[13]]:s;if(Math.abs(o-1)>.001||Math.abs(u-1)>.001||Math.abs(l)>.001||Math.abs(c)>.001)return null;[r.x,r.y]=[h*i,d*i]}if(t&&t!=="none"){const{offsetWidth:a=0,offsetHeight:s=0}=n,[o,l="0"]=t.split(" "),c=(u,h)=>i*(parseFloat(u)||0)*(u.endsWith("%")?h/100:1);r.x+=c(o,a),r.y+=c(l,s)}return r}const Hi=new Map,Ka=new WeakMap,Al=500;function td(n){const{transform:e,translate:t,opacity:i,filter:r,scale:a}=n.style??{},s=`${e} ${t}`,o=`${i} ${r} ${a}`,l=performance.now(),c=Ka.get(n);if(c?.at===s&&c.look===o)return!1;if(!c||l-c.since>Al||c.look!==o)return Hi.delete(n),Ka.set(n,{at:s,look:o,since:l,times:1,looked:c&&c.look!==o?l:c?.looked??0}),!1;if(Object.assign(c,{at:s,since:l,times:c.times+1}),c.times<4||l-c.looked<600)return!1;const u=!Hi.has(n);return Hi.set(n,l),u}const id=n=>Hi.has(n)||(Ka.get(n)?.times??0)>1;function nd(){let n=!1;for(const[e,t]of Hi)performance.now()-t<Al&&e.isConnected||(Hi.delete(e),n=!0);return n}const Cr=({playState:n,timeline:e})=>n==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),Cl=n=>bl(n)||rd(n),rd=({element:n,slides:e})=>!!e&&n.isConnected&&(Hi.has(n)||n.getAnimations().some(Cr));function ad(n){const e=new Set,t=new Set,i=new Map;for(const r of n.getAnimations?.()??[]){const a=r.effect;if(!Cr(r)||!a?.target||a.pseudoElement)continue;const s=a.getKeyframes();if("transitionProperty"in r)for(const[u,h]of Object.entries(s[s.length-1]??{}))/color$|^boxShadow$/i.test(u)&&i.set(a.target,{...i.get(a.target),[u]:String(h)});const o=s.some(u=>"transform"in u||"translate"in u),l=!s.some(u=>"scale"in u||"rotate"in u||/scale|rotate|skew/.test(String(u.transform??""))),c=a.getComputedTiming().iterations===1/0;o&&l&&(c||"transitionProperty"in r)?e.add(a.target):c&&t.add(a.target)}for(const r of Hi.keys())r.ownerDocument===n&&e.add(r);return{slides:e,idle:t,ends:i}}function Pl(n,e){if(e.transform==="none"&&e.translate==="none")return null;const t=Rl(n);let i=n.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const r=i.getBoundingClientRect();if(r.width<160||r.height<60||r.height>t.innerHeight*.95&&r.width>t.innerWidth*.95)return null;const a=l=>l.width>r.width*.8&&l.width<r.width*1.1&&l.height<r.height*1.1,s=l=>{const[c,u]=[Math.max(...l.map(h=>h.right))-Math.min(...l.map(h=>h.left)),Math.max(...l.map(h=>h.bottom))-Math.min(...l.map(h=>h.top))];return c>r.width*1.7||u>r.height*1.7&&l.every(h=>h.height>r.height*.8)},o=l=>[...l.children].filter(c=>c.getClientRects().length&&c.getBoundingClientRect().height>20);for(const[l,c]of[[n,!0],[n.parentElement,!1]]){const u=o(l);if(u.length<2||u.length>(c?24:8)||!c&&!u.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const h=u.map(d=>d.getBoundingClientRect());if(h.every(a)&&s(h))return{window:i,slides:u}}return null}const wi=n=>n.some(e=>e.mover)?n.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):n;function Ll(n){if(!n.mover)return n;const{box:e,ride:t}=n.mover;if(t){const s=ja(n,n.mover),[o,l]=[Math.max(e.x,s.x),Math.max(e.y,s.y)];return{x:o,y:l,w:Math.max(0,Math.min(e.x+e.w,s.x+s.w)-o),h:Math.max(0,Math.min(e.y+e.h,s.y+s.h)-l)}}const i=$n(n.mover.element)??{x:0,y:0},[r,a]=[Math.max(e.x,n.x+i.x),Math.max(e.y,n.y+i.y)];return{x:r,y:a,w:Math.max(0,Math.min(e.x+e.w,n.x+i.x+n.w)-r),h:Math.max(0,Math.min(e.y+e.h,n.y+i.y+n.h)-a)}}const Yn=new WeakMap,vn=new WeakSet,Za=new WeakMap,sd=9e3,od=n=>performance.now()-(Za.get(n)??-1e6)<sd,ld=n=>[n,...n.children].some(e=>vn.has(e)),cd=n=>Yn.get(n)??n,hd=420,ud=6e3,dd=[90,700,1600,3200];let Si=null;function Il(n){Si??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Si.clearRect(0,0,24,24);try{return Si.drawImage(n,0,0,24,24),Si.getImageData(0,0,24,24).data.every((e,t)=>t%4!==3||e===0)}catch{return!1}}const Ul=new WeakMap;function pd(n,e){if(!n.width||!n.height||!n.isConnected)return!1;Si??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Si.clearRect(0,0,24,24);let t;try{Si.drawImage(n,0,0,24,24),{data:t}=Si.getImageData(0,0,24,24)}catch{return Si=null,!1}if(t.every((a,s)=>s%4!==3||a===0))return!1;const i=String.fromCharCode(...t);if(Ul.get(n)===i&&!e)return!1;Ul.set(n,i);const r=Yn.get(n)??(vn.has(n)||Za.has(n)?document.createElement("canvas"):null);if(r){(r.width!==n.width||r.height!==n.height)&&([r.width,r.height]=[n.width,n.height]);const a=r.getContext("2d");a.clearRect(0,0,r.width,r.height),a.drawImage(n,0,0),Yn.set(n,r)}return!0}function fd(n,e){return Promise.all([...new Set(n)].map(t=>{if(t?.tagName!=="CANVAS"||Yn.has(t)||vn.has(t)||od(t))return;vn.add(t);const i=t;return!i.width||!i.height||!Il(i)?void vn.delete(t):new Promise(r=>{const a=i.ownerDocument.defaultView;let s=!1;const o=[i,i.parentElement].filter(m=>m!==null),l=o.map(m=>m.getAttribute("style")),c=()=>o.forEach((m,f)=>l[f]===null?m.removeAttribute("style"):m.setAttribute("style",l[f])),u=()=>{s||(s=!0,vn.delete(i),p.disconnect(),c(),r())};let h=!0;const d=()=>{if(s||Il(i))return;const m=document.createElement("canvas");[m.width,m.height]=[i.width,i.height],m.getContext("2d").drawImage(i,0,0),Yn.set(i,m),h||e(i),u()},p=new a.ResizeObserver(()=>{d(),a.requestAnimationFrame(d)});o.forEach(m=>p.observe(m));const g=()=>{s||a.requestAnimationFrame(()=>{d(),setTimeout(g)})};g();const v=()=>{if(!s){a.dispatchEvent(new a.Event("resize"));for(const m of o)m!==i&&(m.style.width=`${m.getBoundingClientRect().width-1}px`);setTimeout(()=>!s&&c(),90)}};for(const m of dd)setTimeout(v,m);setTimeout(()=>{h=!1,r()},hd),setTimeout(()=>{s||Za.set(i,performance.now()),u()},ud)})}))}const Pr=new WeakMap,Nl=(n,e)=>{const[t,i]=[n.x+n.w/2,n.y+n.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},Lr=(n,e)=>Math.abs(n.w-e.w)<8&&Math.abs(n.h-e.h)<8,md=(n,e)=>{const[t,i]=[Math.max(n.y,...n.clips.map(s=>s.y)),Math.max(n.x,...n.clips.map(s=>s.x))],[r,a]=[Math.min(n.y+n.h,...n.clips.map(s=>s.y+s.h)),Math.min(n.x+n.w,...n.clips.map(s=>s.x+s.w))];return r-t>e.h*1.6||a-i>e.w*1.6},gd=(n,e)=>{const t=n.mover?.element??n.element;return!t||e.contains(t)||t.contains(e)},vd=(n,e)=>Nl(n,e)&&!md(n,e)&&!Lr(n,e)&&n.clips.every(t=>t.x<n.x+n.w&&t.x+t.w>n.x&&t.y<Math.min(n.y+n.h,e.y+e.h)&&t.y+t.h>Math.max(n.y,e.y));function Dl(n,e,t){if(!e&&!t)return n;const i=a=>({...a,x:a.x+e,y:a.y+t}),r={...i(n),clips:n.clips.map(i),masks:n.masks?.map(i)};return r.kind==="text"&&(r.over&&=i(r.over),r.baseline+=t,r.lines=r.lines.map(a=>({...a,y:a.y+t}))),r}function xd(n){const e=n.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=f=>{for(;f;f=f.on)if(f===t)return!0;return!1},r=n.ops.filter(f=>vd(f,t)&&gd(f,t.element)),a=n.solids.filter(f=>f!==t&&i(f)),s=n.cuts.filter(f=>i(f.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:r.flatMap(f=>f.mover?.again?f.mover.ops:f.mover?[]:[f]),solids:a,cuts:s,bare:0}),l=Pr.get(t.element),c=performance.now(),u=r.reduce((f,x)=>f+(x.mover?x.mover.ops.length:1),0)+a.length+s.length;if(u&&(!l||!Lr(l,t)||u>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){Pr.set(t.element,o());continue}if(!l||!Lr(l,t))continue;const h=t.element.getBoundingClientRect();if(!(h.bottom>0&&h.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(c-(l.bare||=c)>1200){u?Pr.set(t.element,o()):Pr.delete(t.element);continue}if(u){const[f,x,b]=[new Set(r),new Set(a),new Set(s)];n.ops=n.ops.filter(M=>!f.has(M)),n.solids=n.solids.filter(M=>!x.has(M)),n.cuts=n.cuts.filter(M=>!b.has(M))}const[d,p]=[t.x-l.x,t.y-l.y],g=new Map;for(const f of l.solids)g.set(f,{...f,x:f.x+d,y:f.y+p,cy:f.cy+p,link:t.link});for(const f of g.values())f&&(f.on=g.get(f.on)??t);let v=-1;n.ops.forEach((f,x)=>{Nl(f,t)&&Lr(f,t)&&(v=x)});const m=new Map(l.ops.map(f=>[f,Dl(f,d,p)]));n.ops.splice(v+1||n.ops.length,0,...m.values()),n.solids.push(...g.values()),n.cuts.push(...l.cuts.map(f=>({...f,op:m.get(f.op)??Dl(f.op,d,p),cy:f.cy+p,link:t.link,on:g.get(f.on)??t})))}}const Ol=({ops:n,solids:e})=>n.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(r=>t.x>=r.x-1&&t.y>=r.y-1&&t.x+t.w<=r.x+r.w+1&&t.y+t.h<=r.y+r.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(r=>r.top))}]}),Ir=new WeakMap,Ur=new WeakSet,_d=n=>Ir.get(n),yd=n=>Ur.has(n),Md=(n,{w:e,h:t})=>n.ownerDocument===document&&"showPopover"in n&&!n.hasAttribute("popover")&&e>=160&&t>=90,wd=n=>1-(1-n)**3,Fl=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},kl=n=>1-Fl(-.05,.17,n)*(1+(.78-1)*Fl(.72,1.05,n)),Sd=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${kl(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,bd=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${(1-kl(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function Bl(n,e,t,[i,r,a,s]){const[o,l,c,u]=[r.x-a.x,s.x-a.x,r.y-a.y,s.y-a.y],[h,d]=[i.x-r.x+a.x-s.x,i.y-r.y+a.y-s.y],p=o*u-l*c||1e-9,g=(h*u-l*d)/p,v=(o*d-h*c)/p,[m,f,x]=[(r.x-i.x+g*r.x)/n,(r.y-i.y+g*r.y)/n,g/n],[b,M,y]=[(s.x-i.x+v*s.x)/t,(s.y-i.y+v*s.y)/t,v/t];return`matrix3d(${[m,f,0,x,b,M,0,y,0,0,1,0,i.x-b*e,i.y-M*e,0,1-y*e].map(w=>w.toFixed(9)).join(",")})`}class Ed{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(Ur.has(e.target)||Ir.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>Ir.has(i))}set(e,t,i){const{style:r}=e.frame,a=e.ours.get(t);a?a.mine=i:e.ours.set(t,{value:r.getPropertyValue(t),priority:r.getPropertyPriority(t),mine:i}),r.setProperty(t,i,"important"),e.ours.get(t).mine=r.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[r,a]=[e.offsetWidth,e.offsetHeight],s=document.createElement("div");for(const u of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])s.style.setProperty(u,i.getPropertyValue(u));Object.assign(s.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${r}px`,height:`${a}px`,maxWidth:"100%",pointerEvents:"none"}),s.setAttribute("aria-hidden","true");const o=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(u=>[u,i.getPropertyValue(u)]),l={frame:e,place:s,box:t,w:r,h:a,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};Ir.set(s,e),Ur.add(e);for(const[u,h]of o)h&&this.set(l,u,h);const c={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${r}px`,height:`${a}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[u,h]of Object.entries(c))this.set(l,u,h);e.after(s),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:r,ours:a,watch:s}=e;s.disconnect(),r.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[o,{value:l,priority:c,mine:u}]of a)t.style.getPropertyValue(o)!==u||!t.style.getPropertyPriority(o)||(l?t.style.setProperty(o,l,c):t.style.removeProperty(o));i.remove(),Ur.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:r,seen:a}]of this.panes)if(!(a<.5||r.length<4)&&r.every((s,o)=>(r[(o+1)%4].x-s.x)*(t-s.y)-(r[(o+1)%4].y-s.y)*(e-s.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const r=this.fit(i,t);i.h*r>t.height-88&&this.set(i,"height",`${(t.height-88)/r}px`)}fit({w:e,h:t},i){const r=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(r,(i.height-150)/t),i.width<768?r:Math.min(r,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:r,view:a},s){const o=performance.now(),l=Math.min(50,o-this.last);if(this.last=o,!s.length&&!this.panes.size)return;const c=new Map(s.map(u=>[u.frame,u]));for(const u of[...this.panes.values()])(!u.frame.isConnected||!u.place.isConnected||!c.has(u.frame))&&(this.front===u&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(u));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[u,{box:h,h:d}]of c){r===1&&!this.panes.has(u)&&u.isConnected&&this.lift(u,h);const p=this.panes.get(u);if(!p)continue;p.box=h;const g=this.front===p,v=Math.max(h.y,i+t.top-60),m=Math.min(h.y+h.h,i+t.bottom+60),f=m-v>8,x=g||f&&r>.98?1:0;if(p.seen=this.reduced?x:x>p.seen?Math.min(1,p.seen+l/260):r<1?Math.max(0,p.seen-l/120):x,this.set(p,"opacity",p.seen.toFixed(3)),this.set(p,"visibility",p.seen>0?"visible":"hidden"),p.veil.style.visibility=p.seen>0&&!g?"visible":"hidden",!f&&!g)continue;const[b,M]=f?[v,m]:[h.y,h.y+h.h],y=(T,A)=>t.project(T-e.width/2,A-i,d);let w=[y(h.x,b),y(h.x+h.w,b),y(h.x+h.w,M),y(h.x,M)];const[E,_]=[(b-h.y)/h.h*p.h,(M-b)/h.h*p.h];if(g){const T=this.fit(p,a),[A,L]=[(a.width-p.w*T)/2,Math.max(72,(a.height-p.h*T)/2+22)],U=[[0,E],[p.w,E],[p.w,E+_],[0,E+_]],F=wd(this.near);w=w.map((D,k)=>({x:D.x+(A+U[k][0]*T-D.x)*F,y:D.y+(L+U[k][1]*T-D.y)*F}))}p.quad=w,this.set(p,"transform",Bl(p.w,E,_,w)),p.veil.style.clipPath=`polygon(${w.map(T=>`${T.x.toFixed(1)}px ${T.y.toFixed(1)}px`).join(",")})`,p.veil.style.opacity=p.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const Nr=new Map,Dr=new Set;function Ja(n){if(!Nr.has(n)){Nr.set(n,null);const e=Td(n).then(t=>{Nr.set(n,t)},()=>{});Dr.add(e),e.finally(()=>Dr.delete(e))}return Nr.get(n)}async function zl(n){return Dr.size?(await Promise.race([Promise.all(Dr),new Promise(e=>setTimeout(e,n))]),!0):!1}async function Td(n){const e=await fetch(n,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,r)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=r,a.readAsDataURL(t)})}const Tt=new Map,Hl=new WeakMap,Qa=new WeakSet,Rd=8,Gl=260,Vl=2e4;let es=0;const ts=n=>es=Math.max(es,performance.now()+n),Wl=(n,e)=>n.width>=4&&n.height>=4&&n.height<=420&&n.width*n.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Ad(n){const e=n.ownerDocument.defaultView;let t=(n.closest("svg")?.parentElement??n).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||Qa.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!Wl(i,e))return null;for(let r=t.parentElement;r&&!r.matches("body,html,main,header,nav,section,article,footer,li,a,button");r=r.parentElement){const a=r.getBoundingClientRect(),{backgroundColor:s,borderTopWidth:o,boxShadow:l}=e.getComputedStyle(r);if(!Wl(a,e)||a.height>i.height*1.25+8||l!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(s))break;[t,i]=[r,a]}return t}const is=n=>{for(let e=n;e&&Tt.size;e=e.parentElement)if(Tt.has(e))return e;return null},Cd=n=>Tt.has(n);function Pd(n,e){if(!n?.isConnected)return null;const t=performance.now(),i=is(n);if(i){const l=Tt.get(i),{width:c,height:u}=i.getBoundingClientRect();return Math.abs(c-l.w)<1.5&&Math.abs(u-l.h)<1.5?(t-l.last>Gl&&l.bursts++,Object.assign(l,{dirty:!0,last:t}),"known"):(Tt.delete(i),Qa.add(i),"found")}if(t<es)return null;const r=Ad(n);if(!r)return null;const{width:a,height:s}=r.getBoundingClientRect(),o=Hl.get(r);if(!o)return Hl.set(r,{since:t,last:t,bursts:1,w:a,h:s}),null;if(Math.abs(o.w-a)>1.5||Math.abs(o.h-s)>1.5)return o.bursts>1&&Qa.add(r),Object.assign(o,{w:a,h:s,last:t}),null;if(t-o.last>Gl&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<2&&!(t-o.since>200&&e(r)))return null;if(Tt.size>=Rd){const[l]=[...Tt].sort((c,u)=>c[1].last-u[1].last)[0];if(t-Tt.get(l).last<Vl/2)return null;Tt.delete(l)}for(const l of Tt.keys())r.contains(l)&&Tt.delete(l);return Tt.set(r,{dirty:!0,w:a,h:s,last:t,bursts:o.bursts}),"found"}function Ld(){for(const[n,{last:e,bursts:t}]of Tt)(!n.isConnected||t<3&&performance.now()-e>Vl)&&Tt.delete(n)}function Id(n){const e=Tt.get(n),t=!e||e.dirty;return e&&(e.dirty=!1),t||n.getAnimations({subtree:!0}).some(Cr)}const Xl=n=>{const e=Tt.get(n);e&&(e.dirty=!0)},Ud="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class Nd{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:r,by:a}of e.raise??[])for(const s of i.querySelectorAll(r))this.raised.set(s,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),r=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",s=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!r&&!(a&&i>=15||s)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,r,a){if(e.matches(Ud)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!r.filled&&!r.lined&&!r.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const s=this.guess(e,t,i,r,a);if(!s||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let o=0;for(let l=a;l;l=l.on)o++;return o>2?null:[s[0],s[1]*this.k]}guess(e,t,i,{filled:r,lined:a,shadow:s},o){const{w:l,h:c}=i,u=r||a||s,h=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(c>640||h||l<10||c<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||c<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,c)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?u?["field",3]:null:!u||t.display==="inline"?null:d&&c<=84&&l<=460?["button",c<26?3:5]:c<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:l<=96&&c<=96?Math.abs(l-c)<16?["tile",4]:null:l>=90&&c>=40?l/c>24?null:["card",o?4:6]:null}stands(e,t,i,r){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(r?3:4.5)*this.k}}const bi=[0,0,0,0],Dd="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",Od='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',ns="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",lt=n=>!n||n==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(n);function Zt(n){const e=[];let t=0,i=0,r="";for(let a=0;a<n.length;a++){const s=n[a];s==="\\"?a++:r?r=s===r?"":r:s==='"'||s==="'"?r=s:s==="("?t++:s===")"?t--:s===","&&!t&&(e.push(n.slice(i,a).trim()),i=a+1)}return e.push(n.slice(i).trim()),e}const Or=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,Fr=n=>/^url\((["']?)(.*)\1\)$/s.exec(n)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function ql(n,e){const t=n&&(n.on?Ue.doc.querySelector(n.on):Ue.doc.documentElement);if(!n||!t)return e();const i={cls:t.getAttribute("class"),attr:n.attribute&&t.getAttribute(n.attribute[0])},r=new CSSStyleSheet;r.replaceSync("*,*::before,*::after{transition:none!important}"),Ue.doc.adoptedStyleSheets=[...Ue.doc.adoptedStyleSheets,r],n.remove&&t.classList.remove(...n.remove.split(/\s+/)),n.add&&t.classList.add(...n.add.split(/\s+/)),n.attribute&&t.setAttribute(...n.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),n.attribute&&(i.attr==null?t.removeAttribute(n.attribute[0]):t.setAttribute(n.attribute[0],i.attr)),Fe(t).color,Ue.doc.adoptedStyleSheets=Ue.doc.adoptedStyleSheets.filter(a=>a!==r)}}function Fd(n,e,t){const i=Math.min(...n.map(c=>c.reach.from)),r=Math.max(...n.map(c=>c.reach.to)),a=n.some(c=>c.anchor()),s=Math.abs(i+r-e)/2,o=!a&&s<e*.12?e/2:(i+r)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(o-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,r-o)+40)*2));return{left:Math.round(a?o-l/2:Math.min(e-l,Math.max(0,o-l/2))),width:l}}function kd(n,e){const t=[],i=new Map;Ld();for(const p of n){Kn(p.doc);const{dark:g}=p.settings,v=ad(p.doc),m=ql(g,()=>{const f=Bd(p.scroller),x=jl(f);try{const b=new ul(p,e,v);return i.set(b,f),b.collect()?b:null}finally{x()}});if(m)t.push(m);else if(p.first)return null}const r=n[0].scroller.width,{left:a,width:s}=Fd(t,r,n[0].settings.width);let o=0;const l=t.map(p=>{Kn(p.source.doc);const g=jl(i.get(p));try{const v=p.finish(s,a,o);return o=v.to,v}finally{g()}}),c=p=>l.flatMap(g=>g[p]),u=[];for(const p of l){const g=u.length;u.push(...p.links);const v=p.ops.flatMap(({mover:m})=>m?.ride?[...m.ride.solids,...m.ride.cuts]:[]);for(const m of[...p.solids,...p.cuts,...p.notes,...v])m.link>=0&&(m.link+=g)}const h={ops:c("ops"),solids:c("solids"),cuts:c("cuts")};xd(h);let d=c("sections");for(;d.length>16;)d=d.filter((p,g)=>g%3!==2);return{left:a+t[0].anchor(),width:s,height:o,gutter:r>=768?24:8,parts:l.map(({from:p,to:g,background:v,doc:m,shift:f})=>({from:p,to:g,background:v,doc:m,shift:f})),background:l[0].background,ground:l[0].ground,...h,links:u,sections:d,notes:c("notes"),find:p=>{for(const g of l){const v=g.find(p);if(v)return v}return null},remarks:c("remarks")}}function Bd(n){const e=n.top<1;return[...n.root.querySelectorAll("*")].filter(t=>{const i=Fe(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")})}const rs=new Set;function jl(n){const e=[];for(const t of n){rs.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{rs.clear(),e.forEach(t=>t())}}const $l=new WeakMap;class Ei{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((r,a)=>[r,a]).sort((r,a)=>r[0].z-a[0].z||r[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const zd=6,kr={most:110,kept:84,titleMost:52,titleKept:36},Br=new WeakMap;class ul{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new Nd(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Ei(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,r=null){if(this.mover||i.turn||this.movers>=Ya||t.position==="fixed")return!1;const a=$n(e),s=e.getBoundingClientRect();if(!a||s.width<24||s.height<8)return!1;const o=(t.position==="absolute"?i.held:i.clips).filter(v=>!v.turn),[l,c]=[Math.max(-1e4,...o.map(v=>v.x)),Math.max(-1e4,...o.map(v=>v.y))],u={x:l,y:c,w:Math.min(1e6,...o.map(v=>v.x+v.w))-l,h:Math.min(1e6,...o.map(v=>v.y+v.h))-c};if(u.w<8||u.h<8)return!1;const h={element:e,box:u,masks:i.masks,ops:[],on:i.solid};r&&(h.slides=r.slides,this.paged.push(h),this.plates.has(r.window)||this.plates.set(r.window,this.plate(r.slides,u,i)),h.on=this.plates.get(r.window)??i.solid);const d=new Ei(0);if(this.mover=h,this.slid=a,this.place(e,t,this.boxOf(s),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},h.ops=d.flat([]).filter(v=>v.alpha>.02),this.tidy(h.ops),!h.ops.length)return!0;if(u.h>this.scroller.view*1.6){const[v,m]=[Math.min(...h.ops.map(x=>x.y)),Math.max(...h.ops.map(x=>x.y+x.h))],f=Math.max(u.y,v+a.y-160);[u.h,u.y]=[Math.min(u.y+u.h,m+a.y+160)-f,f]}this.movers++;const p=parseInt(t.zIndex),g=new Ei(Number.isNaN(p)?0:p);return(g.z<0?i.context.under:i.context.over).push(g),g.flow.push({...this.common(u,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:bi,mover:h}),!0}tidy(e){const t=r=>Math.round(r*64)/64,i=new Set;for(const r of e)for(const a of[r,...r.clips,...r.masks??[],...r.kind==="text"?[...r.lines,r.over]:[]])if(!(!a||i.has(a))){i.add(a);for(const s of["x","y","w","h","baseline"])typeof a[s]=="number"&&(a[s]=t(a[s]))}}rows=new Map;alone=null;ride(e,t,i,r){const a=i.clips.filter(m=>!m.turn),s=this.boxOf(r.window.getBoundingClientRect()),[o,l]=[Math.max(s.x,...a.map(m=>m.x)),Math.max(s.y,...a.map(m=>m.y))],c={x:o,y:l,w:Math.min(s.x+s.w,...a.map(m=>m.x+m.w))-o,h:Math.min(s.y+s.h,...a.map(m=>m.y+m.h))-l};if(this.mover||i.turn||this.movers>=Ya||c.w<40||c.h<24)return!1;this.movers++;const{window:u,slides:h,alone:d}=r,p=this.slot(h,c),g=(m,f,x)=>{const b=d?Zu(m):()=>{},[M,y]=[u.getBoundingClientRect(),m.getBoundingClientRect()],w=Ju(r,m),E=new Ei(0),_={element:d?m:e,box:{...c},masks:i.masks,ops:[],on:i.solid,slides:f};this.mover=_,this.slid={x:y.left-M.left-w.x,y:y.top-M.top-w.y},_.ride={window:u,ref:m,rest:w,alone:d,size:{w:y.width,h:y.height},slides:f.map(F=>this.boxOf(F.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[T,A,L]=[this.solids.length,this.cuts.length,this.links.length];x({...i,clips:[],held:[],masks:void 0,context:E,layer:E}),this.mover=null,this.slid={x:0,y:0},b();for(const F of[...this.solids.slice(T),...this.cuts.slice(A)])F.ride=_;_.ops=E.flat([]).filter(F=>F.alpha>.02);const U=new Set([..._.ride.slides,...this.solids.slice(T),...this.links.slice(L)]);for(const F of U)for(const D of["x","y","w","h"])F[D]=Math.round(F[D]*64)/64;return this.tidy(_.ops),_.ops.length?(this.paged.push({..._,element:e,slides:h,box:d?p:_.ride.slides[0]}),_):null},v=m=>{m&&i.layer.flow.push({...this.common(m.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:bi,mover:m})};if(!d)v(g(h[0],h,m=>this.inside(e,t,m)));else{const m=h.map(f=>({mover:g(f,[f],x=>{this.alone=f,this.walk(f,x),this.alone=null}),z:parseInt(Fe(f).zIndex)||0}));for(const{mover:f}of m.sort((x,b)=>x.z-b.z))v(f)}return!0}slot(e,t){const i=e.map(c=>{const u=this.boxOf(c.getBoundingClientRect()),[h,d]=[Math.max(u.x,t.x),Math.max(u.y,t.y)],p={x:h,y:d,w:Math.max(0,Math.min(u.x+u.w,t.x+t.w)-h),h:Math.max(0,Math.min(u.y+u.h,t.y+t.h)-d)};return{seen:p,much:p.w*p.h*parseFloat(Fe(c).opacity)}}),r=Math.max(...i.map(c=>c.much)),{x:a,y:s,w:o,h:l}=i.find(c=>c.much>r*.9).seen;return{x:Math.round(a),y:Math.round(s),w:o,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const r=e[0].getBoundingClientRect(),a=p=>{for(let g=p;g;){const[v,m]=[g.getBoundingClientRect(),Fe(g)];if(v.width<r.width*.85||v.height<t.h*.8)return null;const f=this.surface(m,i.behind);if(f.filled||f.lined||f.shadow)return g;const x=[...g.children].filter(b=>b.getClientRects().length);g=x.length===1?x[0]:void 0}return null},s=e.map(a);if(!s[0])return null;const o=p=>{if(!p)return"";const g=Fe(p),{width:v,height:m}=p.getBoundingClientRect();return[Math.round(v),Math.round(m),g.backgroundColor,g.backgroundImage,g.border,g.borderRadius,g.boxShadow,g.opacity].join("|")};if(s.some(p=>o(p)!==o(s[0])))return null;const[l,c]=[Fe(s[0]),s[0].getBoundingClientRect()],u={x:t.x+c.left-r.left,y:t.y+c.top-r.top,w:c.width,h:c.height},[h,d]=[{...i},Hr(l,u)];this.raise(s[0],l,u,d,h,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,u,d,h,s[0]);for(const p of s)this.faces.add(p);return h.solid===i.solid?null:h.solid}lies(e){const t=this.boxOf(e.getBoundingClientRect());this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(s=>s.element.contains(e)),r=i?.slides.find(s=>s.contains(e));if(!i||!r)return t;const a=this.boxOf(r.getBoundingClientRect());return i.ride?.alone&&a.w&&([t.w,t.h]=[t.w/a.w*i.box.w,t.h/a.h*i.box.h]),{...t,x:i.box.x+t.x-a.x,y:i.box.y+t.y-a.y}}beats(e){if(this.mover||this.movers>=zd||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=Ya||t.position==="fixed")return!1;const r=this.boxOf(e.getBoundingClientRect());if(r.w<2||r.h<2)return!1;const a=Math.min(40,10+r.h*.5),s=[...t.position==="absolute"?i.held:i.clips].filter(b=>!b.turn),[o,l]=[Math.max(r.x-a,...s.map(b=>b.x)),Math.max(r.y-a,...s.map(b=>b.y))],c={x:o,y:l,w:Math.min(r.x+r.w+a,...s.map(b=>b.x+b.w))-o,h:Math.min(r.y+r.h+a,...s.map(b=>b.y+b.h))-l};if(c.w<4||c.h<4)return!1;const{source:u,pictures:h,moving:d}=this,p={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let g=null;const v={element:e,box:c,at:{...r},masks:i.masks,ops:[],on:i.solid,again:()=>(Kn(u.doc),g??=new ul(u,h,d),ql(u.settings.dark,()=>g.part(e,p)))},m=new Ei(0);this.mover=v,this.place(e,t,{...r},{...i,clips:[],held:[],masks:void 0,context:m,layer:m},{...i,context:m,layer:m},t.position!=="static",!1),this.mover=null,v.ops=m.flat([]),this.movers++;const f=parseInt(t.zIndex),x=new Ei(Number.isNaN(f)?0:f);return(x.z<0?i.context.under:i.context.over).push(x),x.flow.push({...this.common(c,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:bi,mover:v}),!0}drawing(e,t){if(!this.drawn)return Zl(e,t);const i=`${Fe(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,r=this.drawn.get(e);if(r?.as===i)return r.src;const a=Zl(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=Fe(e),r=this.boxOf(e.getBoundingClientRect()),a=new Ei(0);return this.mover={element:e,box:r,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...r},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",!1),{ops:a.flat([]).filter(s=>s.alpha>.004),x:r.x,y:r.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const r of this.raw)r.kind!=="fill"||r.paint.includes("gradient(")||r.masks||r.alpha<1||r.turn||r.w<t*.97||r.h<i*.92||r.clips.some(a=>a.h<i*.92)||(this.background=Ti(r.paint,this.background));return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==Ue.doc.body;i=i.parentElement)for(const r of i.parentElement.children){const a=r.getBoundingClientRect();r!==i&&a.top<60&&a.height>8&&a.height<180&&a.width>200&&(this.offset.y=this.tucked(r,a),this.walk(r,e),this.offset.y=0)}this.offset.y=t}banner=[];row=new Set;bar(e,t){const i=this.raw.filter(h=>h.kind!=="shadow"&&h.alpha>.1&&h.y>=t&&h.y+h.h<t+130&&h.w<this.scroller.width*.5).filter(h=>h.kind==="text"||h.kind==="image"||h.kind==="ring"),r=[i.filter(h=>h.x<8),i.filter(h=>h.x+h.w>e-8)].map((h,d)=>{if(!h.some(m=>d?m.x>e-4:m.x+m.w<4))return null;const p=new Set(h);for(const m of p)for(const f of i)Math.max(m.x-f.x-f.w,f.x-m.x-m.w)<48&&f.y<m.y+m.h&&f.y+f.h>m.y&&p.add(f);const g=[...p],v={x:Math.min(...g.map(m=>m.x)),y:Math.min(...g.map(m=>m.y)),w:0,h:0};return v.w=Math.max(...g.map(m=>m.x+m.w))-v.x,v.h=Math.max(...g.map(m=>m.y+m.h))-v.y,{box:v,by:d?e-28-v.x-v.w:28-v.x,group:p}}),[a,s]=r;if(!a&&!s)return;const o=i.filter(h=>!a?.group.has(h)&&!s?.group.has(h)&&h.x<e&&h.x+h.w>0),l=r.filter(h=>h!==null),[c,u]=[a?28+a.box.w+20:0,s?e-28-s.box.w-20:e];if(!(c>u||o.some(h=>l.some(({box:d})=>h.y<d.y+d.h&&h.y+h.h>d.y)&&(h.x<c-20||h.x+h.w>u+20))))for(const{box:h,by:d}of l){const p=new Set,g=v=>v.x>h.x-26&&v.x+v.w<h.x+h.w+26&&v.y>h.y-26&&v.y+v.h<h.y+h.h+26;this.each(this.raw,v=>{g(v)&&p.add(v)},v=>v);for(const v of p)v.x+=d}}finish(e,t,i){const{settings:r,scroller:a,scope:s,source:o}=this,l=this.boxOf(s.getBoundingClientRect());let c=Math.round(s===a.root?a.height:l.y+l.h),u=o.first||s===a.root?0:l.y;const h=o.first&&!o.last&&a.most<4;if(!o.first||!o.last){const M=this.raw.filter(E=>E.alpha>.1&&(E.kind==="text"||E.kind==="ring"||E.kind==="image"&&E.h<a.view*.9)),[y,w]=[Math.min(...M.map(E=>E.y)),Math.max(...M.map(E=>E.y+E.h))];(!o.first||h)&&Number.isFinite(y)&&(u=Math.max(u,y-72)),Number.isFinite(w)&&(c=Math.min(c,Math.round(w+(o.last?48:72))))}const d=i-Math.round(u);this.shift(this.raw,Math.round(t+this.anchor()),d);const p=o.first&&!h?c+d:this.fold(i,c+d);for(const M of this.banner){if(M.w<=e)continue;const y=(e-24)/M.w;Object.assign(M,{x:12,w:M.w*y,h:M.h*y})}o.first&&a.width>=768&&this.bar(e,i);const[g,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],m=this.raw.filter(M=>a.width>=768&&M.kind!=="fill"&&M.w<220&&M.h<220&&!this.row.has(M)&&(M.x+M.w<=g+1||M.x>=v-1)),f=new Set(m.filter(M=>M.x<-2||M.x+M.w>e+2)),x=[...f];for(const M of f)for(const y of m)Math.max(M.x-y.x-y.w,y.x-M.x-M.w)<30&&Math.max(M.y-y.y-y.h,y.y-M.y-M.h)<24&&f.add(y);if(f.size>x.length*2)for(const M of[...f])x.includes(M)||f.delete(M);const b=this.raw.filter(M=>M.x<e&&M.x+M.w>0&&M.y<p&&M.y+M.h>i&&!f.has(M));if(this.cuts=this.cuts.filter(M=>!f.has(M.op)),!o.first||!o.last){const M={x:-10,y:i,w:e+20,h:p-i,r:bi,turn:null};for(const y of b)(y.y<i||y.y+y.h>p)&&(y.clips=[...y.clips,M])}return this.level(e,i,p),{from:i,to:p,shift:d,doc:o.doc,background:this.background,ground:Qt(this.background),ops:b,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(s,e,i,p),notes:r.names===!1?[]:this.notes(s,e),find:M=>{const y=o.doc.querySelector(M),w=y&&this.boxOf(y.getBoundingClientRect());return w&&w.w>0?w:null},remarks:this.remarks}}ground(e){for(let i=e;i;i=i.parentElement){const r=Fe(i).backgroundColor;if(!lt(r))return r}const t=Fe(Ue.doc.body).backgroundColor;return lt(t)?Fe(Ue.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen)return{from:0,to:e};let t=[];for(const p of this.raw){if(p.alpha<.25||p.w>e*.9||p.y+p.h<=0||p.kind!=="text"&&p.kind!=="image"&&p.kind!=="ring"&&!p.mover)continue;let[g,v]=[p.x,p.x+p.w];for(const f of p.clips)[g,v]=[Math.max(g,f.x),Math.min(v,f.x+f.w)];if(v-g<2)continue;const m=p.kind==="ring"||p.clips.some(f=>this.frames.has(f))?0:Math.min(p.h,400)*(v-g);t.push({from:g,to:v,y:p.y,much:m,text:p.kind==="text",op:p,off:p.h>24&&(p.mover?.ride?p.mover.ride.slides.some(f=>f.x+f.w>e+8):!p.mover&&p.x+p.w>e+8)&&v>e-2})}if(!t.length)return{from:0,to:e};const i=(p,g)=>{let v=0;const m=p.reduce((x,b)=>x+b.much,0),f=[...p].sort((x,b)=>g(x)-g(b));return g(f.find(x=>(v+=x.much)>m*.02)??f[0])},r=t.filter(p=>p.off);if(r.length){const p=x=>r.some(b=>x.y+x.op.h>b.y-4&&x.y<b.y+b.op.h+4),g=t.filter(x=>!p(x)),v=g.filter(x=>x.text&&x.from<Math.min(...r.map(b=>b.from))-110),[m,f]=v.length?[i(v,x=>x.from),-i(v,x=>-x.to)]:[0,e];if(v.length>3&&Math.abs(m+f-e)/2<e*.1){const x=b=>(b.from>f||b.to<m)&&r.some(M=>b.y>M.y&&b.y<M.y+M.op.h+260);this.row=new Set(t.filter(b=>p(b)||x(b)).map(b=>b.op)),t=g.filter(b=>!x(b))}}const a=t.filter(p=>p.text),s=a.length?-i(a,p=>-p.to)-i(a,p=>p.from):e;this.banner=this.raw.filter(p=>p.kind==="image"&&p.y>this.scroller.height-this.scroller.view&&p.w>s*1.35&&Math.abs(p.x+p.w/2-e/2)<20);for(const p of this.banner){const g=t.findIndex(v=>!v.text&&v.y===p.y&&v.to-v.from>s);g>=0&&t.splice(g,1)}let[o,l]=[i(t,p=>p.from),-i(t,p=>-p.to)];for(let p=0;p<3;p++)for(const g of t)g.from<o&&g.to>o+20&&(o=g.from),g.to>l&&g.from<l-20&&(l=g.to);const[c,u]=[o,l],h=p=>p<160?e*.06:4;for(const p of t)p.from<o&&p.from>c-h(p.y)&&(o=p.from),p.to>l&&p.to<u+h(p.y)&&(l=p.to);for(const p of this.raw)p.kind!=="fill"||p.alpha<.5||p.w<160||p.h<160||p.w>e*.5||p.x>=o&&p.x+p.w<=l||p.paint.includes("gradient(")||Ti(p.paint,this.background)===Ti(this.background,this.background)||t.filter(g=>g.text&&g.from>=p.x&&g.to<=p.x+p.w&&g.y>=p.y&&g.y<=p.y+p.h).length>3&&([o,l]=[Math.min(o,p.x),Math.max(l,p.x+p.w)]);const d=this.anchor();return{from:Math.max(0,o)-d,to:Math.min(e,l)-d}}get onScreen(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(Fe(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,r=>{r.x-=t,r.y+=i},r=>r+i),this.left=t,this.offset.y+=i}each(e,t,i){const r=new Set,a=s=>{!s||r.has(s)||(r.add(s),t(s))};for(const s of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(a(s),s.mover&&(a(s.mover.box),a(s.mover.at??null),s.mover.masks?.forEach(a),s.mover.ride?.slides.forEach(a)),s.clips.forEach(a),s.masks?.forEach(a),s.kind==="text"){a(s.over),s.baseline=i(s.baseline);for(const o of s.lines)o.y=i(o.y)}this.solids.forEach(a),this.links.forEach(a);for(const{box:s}of this.paged)a(s);for(const s of this.cuts)a(s.op),s.cy=s.op.y+s.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(l=>l.lift>=3).map(l=>l.op)),r=this.raw.filter(l=>l.alpha>.1&&l.y<t&&l.y+l.h>e&&(l.kind==="text"||l.h<this.scroller.view*.5||l.kind==="image"&&l.w<this.scroller.width*.9)).map(l=>({top:l.y,bottom:l.y+l.h,title:i.has(l)})).sort((l,c)=>l.top-c.top),a=[];let s=e,o=!1;for(const l of r){const[c,u]=o?[kr.titleMost,kr.titleKept]:[kr.most,kr.kept];l.top-s>c&&a.push({at:s+u/2,by:l.top-s-u}),l.bottom>s&&([s,o]=[l.bottom,l.title])}return a.length?(this.folded=l=>a.reduce((c,{at:u,by:h})=>c-Math.min(h,Math.max(0,l-u)),l),this.each(this.raw,l=>{const c=this.folded(l.y);l.h=this.folded(l.y+l.h)-c,l.y=c},this.folded),this.folded(t)):t}folded=e=>e;level(e,t,i){const r=h=>!!h.ride||h.x>=-1&&h.x+h.w<=e+1&&h.y>=t-1&&h.y+h.h<=i+1;this.links=this.links.map(h=>h.y+h.h>t&&h.y<i?h:{...h,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),s=this.solids.filter(h=>h.kind==="cell"),[o,l]=[Math.min(...s.map(h=>h.lift)),Math.max(...s.map(h=>h.lift))];for(const h of this.solids)h.kind==="cell"&&(h.lift=l-o<.02?0:this.pieces.cell((h.lift-o)/(l-o),h.w)),h.lift*=a;for(const h of this.cuts)h.lift*=a;this.solids=this.solids.filter(h=>h.lift>.3&&r(h));const c=new Set(this.solids),u=h=>{for(;h&&!c.has(h);)h=h.on;return h};for(const h of this.solids){const d=h.on=u(h.on);h.base=d?.top??0,h.top=Math.round((h.base+h.lift)*4)/4,h.cy=d?.cy??h.y+h.h/2,h.delay=d?.delay??h.x/e*.8}this.cuts=this.cuts.filter(h=>h.ride||r(h.op));for(const h of this.cuts)h.on=u(h.on),h.on?Object.assign(h,{cy:h.on.cy,delay:h.on.delay}):h.delay=h.op.x/e*1.1;for(const h of[...this.solids,...this.cuts]){if(!h.ride)continue;const{box:d,ride:p}=h.ride;h.cy=h.ride.on?.cy??d.y+d.h/2,h.delay=h.ride.on?.delay??Math.min(.5,h.delay),"op"in h?p.cuts.push(h):p.solids.push(h)}this.solids=this.solids.filter(h=>!h.ride),this.cuts=this.cuts.filter(h=>!h.ride)}styleOf(e){const t=Fe(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(r,a)=>{if(typeof a=="string"&&a in i)return i[a];if(a==="webkitTextFillColor"&&i.color&&r.webkitTextFillColor===r.color)return i.color;const s=Reflect.get(r,a,r);return typeof s=="function"?s.bind(r):s}}):t}walk(e,t){if(yd(e)||e.matches(Dd)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const r=this.mover?null:Pl(e,i);if((r||this.moving.slides.has(e))&&!this.rows.has(e)&&this.slide(e,i,t,r)||(Cd(e)||this.beats(e))&&this.patch(e,i,t))return;const a={...t};(this.moving.idle.has(e)||ls(e)&&[...this.moving.idle,...this.moving.slides].some(h=>e.contains(h)))&&(a.idle=!0);const s=e.getBoundingClientRect(),o=this.boxOf(s),{position:l}=i;if((l==="sticky"||rs.has(e))&&s.height<160&&s.width>200&&!e.childElementCount&&!e.textContent.trim())return;const c=l!=="static",u=l==="absolute"||l==="fixed";if(l==="fixed"&&!(this.source.first&&this.source.last&&this.scroller.most<4&&this.onScreen)){if(this.pinned)return this.place(e,i,o,a,t,c,u);if(this.opens(e,s)){const d=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(s),a,t,c,u),this.pinned=!1,this.offset.y=d;return}if(s.top+this.tucked(e,s)>60||s.height>180||s.width<200||i.visibility==="hidden"||!this.source.first)return;const h=this.offset.y;this.offset.y=this.tucked(e,s),o.y=s.top+this.offset.y,this.place(e,i,o,a,t,c,u),this.offset.y=h;return}this.place(e,i,o,a,t,c,u)}opening(){if(!this.source.first)return null;const{scroller:e}=this,t=Ue.doc;if(e.top<8&&!Br.get(t)){let r=null;for(let s=this.scope.querySelector("h1");s&&s!==t.body;s=s.parentElement)Fe(s).position==="fixed"&&(r=s);const a=r?.getBoundingClientRect();r&&a&&a.height>e.view*.9&&Math.abs(a.top)<8&&!r.closest("dialog,[role=dialog],[aria-modal]")&&Fe(r).visibility==="visible"&&parseFloat(Fe(r).opacity)>.5&&Br.set(t,r)}const i=Br.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening();return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():!1}tucked(e,t){return this.scroller.top<8&&$l.set(e,t.top),Math.max(0,($l.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let r=e;r.tagName!=="MAIN";r=r.parentElement){if(r.nextElementSibling&&r.closest("main"))return!1;if(!r.parentElement)break}return!0}place(e,t,i,r,a,s,o){r.element=e;let l=parseFloat(t.opacity);const c=l<.98&&(Br.get(Ue.doc)===e||this.arriving(e,t,l,o));if((c||e===this.alone)&&(l=1),l<.02||o&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(o&&t.clip.startsWith("rect(")){const[E,_,T,A]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(T-E<=1||_-A<=1)return}r.alpha*=l;const u=Yl(t);u&&(r.turn=r.turn?zr(r.turn,u):u);const h=c?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;h!=="none"&&(r.filter=`${r.filter} ${h}`.trim()),t.mixBlendMode!=="normal"&&(r.blend=t.mixBlendMode),o&&(r.clips=r.held);const d=parseInt(t.zIndex),p=s||/flex|grid/.test(e.parentElement?Fe(e.parentElement).display:""),g=p&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||Vd(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(s||g){const E=new Ei(p&&!Number.isNaN(d)?d:0);(E.z<0?a.context.under:a.context.over).push(E),r.layer=E,g&&(r.context=E)}t.textDecorationLine!=="none"&&t.textDecorationLine?r.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(r.deco=null);const v=r.turn?this.sizeOf(e,t,i,r.turn):i,m=t.visibility==="visible",f=Hr(t,v),x=this.linkOf(e,t,i,m);x>=0&&(r.link=x);const b=c||v.w<=0||v.h<=0?[]:this.masksOf(t,v,f,r.turn);b.length&&(r.masks=[...r.masks??[],...b]);const M=this.surface(t,r.behind);if(m&&i.w>2&&i.h>2&&!r.turn&&this.raise(e,t,i,f,r,M),lt(t.backgroundColor)||(r.behind=Ti(t.backgroundColor,r.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(r.clips=[...r.clips,{...v,r:bi,turn:r.turn,path:t.clipPath}]),m&&v.w>0&&v.h>0&&e!==Ue.doc.documentElement&&!this.faces.has(e)){const E=e===Ue.doc.body&&!g?this.page.own:r.layer.own.length||!(s||g)?r.layer.flow:r.layer.own,_=t.display==="inline"&&!r.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(T=>T.width>.5):[];if(_.length>1)for(const[T,A]of _.entries()){const[L,U]=[T===0,T===_.length-1],F=f.map((D,k)=>(k===0||k===3?L:U)?D:0);this.paintBox(E,t,this.boxOf(A),F,r,e)}else this.paintBox(E,t,v,f,r,e)}if(!this.mover&&!r.turn&&e!==this.scroller.root){const E=Ku(e,t,this.moving.slides);E&&this.rows.set(E.row,E)}const y=e===this.scroller.root?null:this.clipOf(t,v,f,r.turn);if(y&&(r.clips=[...r.clips,y]),(s||u)&&(r.held=r.clips),m&&this.replaced(e,t,v,f,r))return;const w=this.rows.get(e);w&&this.ride(e,t,r,w)||this.inside(e,t,r)}arriving(e,t,i,r){if(this.settings.reveal&&e.matches(this.settings.reveal)||ft(e,"IMG")||ft(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(r&&this.waits(e)||r&&this.covers(e))return!1;if(a)return t.pointerEvents!=="none"||!r;if(r||this.doubled(e))return!1;const s=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s";return i<.05&&s}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName)return!1;const r=i.getBoundingClientRect();return Math.abs(r.left-t.left)+Math.abs(r.top-t.top)+Math.abs(r.width-t.width)+Math.abs(r.height-t.height)<8&&parseFloat(Fe(i).opacity)>.9&&Fe(i).visibility==="visible"})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const r=i.getBoundingClientRect();return r.width>40&&t.left<r.left+8&&t.right>r.right-8&&t.bottom>r.bottom-8&&t.top<r.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const r=Fe(i);if(r.position!=="absolute"||parseFloat(r.opacity)<.3||r.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}framed(e,t,i,r){let a=null;try{a=e.contentDocument}catch{}if(!a?.defaultView||!a.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const[s,o,l]=[Ue.doc,this.slid,r.layer.flow.length],c=e.getBoundingClientRect(),[u,h]=[c.left+e.clientLeft,c.top+e.clientTop];this.framing=!0,Kn(a),this.slid={x:o.x-u,y:o.y-h};try{const d=Fe(a.body),p={...t,r:i,turn:null};this.frames.add(p);const g=[...r.clips,p],v={...r,clips:g,held:g,title:0};for(const m of[Fe(a.documentElement).backgroundColor,d.backgroundColor])lt(m)||(r.layer.flow.push({...this.common(t,r),kind:"fill",paint:m,r:i}),v.behind=Ti(m,v.behind));this.inside(a.body,d,v)}finally{this.slid=o,this.framing=!1,Kn(s)}return r.layer.flow.length>l||r.layer.over.length>0}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const r=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const s=ft(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const o of s)r&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,idle:t.idle,element:t.element}}sizeOf(e,t,i,r){const a="offsetWidth"in e;let s=a?e.offsetWidth*Kt(e):parseFloat(t.width),o=a?e.offsetHeight*Kt(e):parseFloat(t.height);return(!s||!o)&&([s,o]=[i.w/(Math.hypot(r[0],r[1])||1),i.h/(Math.hypot(r[2],r[3])||1)]),{x:i.x+(i.w-s)/2,y:i.y+(i.h-o)/2,w:s,h:o}}linkOf(e,t,i,r){if(!e.matches(ns)||t.pointerEvents==="none"||!r)return-1;let a=i;for(const s of e.querySelectorAll(":scope > span")){if(Fe(s).position!=="absolute")continue;const o=this.boxOf(s.getBoundingClientRect());o.w*o.h>a.w*a.h&&(a=o)}for(const s of["::before","::after"]){const o=Fe(e,s);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const l=as(e),c=l&&this.boxOf(l.getBoundingClientRect());c&&c.w*c.h>a.w*a.h&&(a=c)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(Od),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:r}=this.links[t.link];if(r||t.solid?.link===t.link)return 0;const[a,s]=[this.links[t.link],t.solid];return s&&a.w*a.h>s.w*s.h*.8?(s.link<0&&(s.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!lt(e.backgroundColor)&&Ti(e.backgroundColor,t)!==Ti(t,t)||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),r=["Top","Right","Bottom","Left"].filter(s=>parseFloat(e[`border${s}Width`])>0&&e[`border${s}Style`]!=="none"&&!lt(e[`border${s}Color`])).length,a=e.boxShadow!=="none"&&Zt(e.boxShadow).some(s=>!lt(Or.exec(s)?.[0]??"")&&Hd(s));return{filled:i,lined:r===4,shadow:a}}raise(e,t,i,r,a,s){if(this.mover&&(!this.mover.ride||this.mover.masks))return;const o=this.pieces.title(e,t);if(o&&a.solid?.kind!=="button"&&(a.title=o),s.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,Xd(i,t),t.backgroundColor,a.alpha,a);const l=this.pieces.kind(e,t,i,s,a.solid);if(!l||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(ns)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[c,u]=l,h=x=>!x.childElementCount&&!x.textContent?.trim()&&!x.matches(ns);if(c==="tile"&&!this.pieces.asked(e)&&h(e)&&[...e.parentElement?.children??[]].filter(h).length>5||c==="image"&&this.seeThrough(e,s.filled)||c==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<3&&Math.abs(a.solid.h-i.h)<5)return;const d=!s.lined&&!s.shadow&&lt(t.backgroundColor),p=c!=="image"&&d?Fr(Zt(t.backgroundImage)[0]):null;if(p&&this.pictures.seeThrough(this.address(p)))return;const g=p?this.address(p):c==="image"&&ft(e,"IMG")&&!s.lined&&!s.shadow?this.address(this.sourceOf(e)):"",v=ft(e,"VIDEO")&&!s.lined&&!s.shadow?this.pictures.filmGround(e):g&&this.pictures.ground(g);if(v&&Qt(a.behind).every((x,b)=>Math.abs(x-v[b])<.035)||c==="card"&&!s.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||c==="card"&&!s.filled&&!s.shadow&&Math.max(...r)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const m=Math.min(Math.max(...r),i.w/2,i.h/2),f={...i,r:m,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:c,link:a.link,on:a.solid,element:e};this.solids.push(f),this.solidOf.set(e,f),a.solid=f}ruled(e,t){if(lt(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Qt(t.backgroundColor,"#fff").some((r,a)=>Math.abs(r-Qt(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(r=>{const a=r?.getBoundingClientRect();if(!a?.width)return!1;const s=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return s>-1.5&&s<2.5})}whole(e,t){if(t.masks)return!1;let[i,r,a,s]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,r,a,s]=[Math.max(i,o.x),Math.max(r,o.y),Math.min(a,o.x+o.w),Math.min(s,o.y+o.h)]);return Math.max(0,a-i)*Math.max(0,s-r)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:ls(e)?!0:ft(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ft(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,r){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=h=>parseFloat(e[`border${h}Width`])||0,[s,o,l,c]=[a("Top"),a("Right"),a("Bottom"),a("Left")],u={x:t.x+c,y:t.y+s,w:t.w-c-o,h:t.h-s-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(u,{y:u.y-1e4,h:u.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(u,{x:u.x-1e4,w:u.w+2e4}),{...u,r:i.map(h=>Math.max(0,h-Math.max(s,c))),turn:r}}paintBox(e,t,i,r,a,s){const o=this.common(i,a),l=t.boxShadow==="none"?[]:Zt(t.boxShadow).reverse(),c=(h,d)=>{if(h.includes("inset")!==d)return;const p=Or.exec(h)?.[0]??"",[g=0,v=0,m=0,f=0]=(h.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);lt(p)||!g&&!v&&!m&&!f||e.push({...o,kind:"shadow",color:p,r,dx:g,dy:v,blur:m,spread:f,inset:d})};if(l.forEach(h=>c(h,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const h=Zt(t.backgroundImage)[0];h.includes("gradient(")?a.ink={paint:h,box:{...i}}:lt(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else{if(!lt(t.backgroundColor)){const h=t,[d,p,g,v]=["Top","Right","Bottom","Left"].map(f=>/^(padding|content)-box$/.test(t.backgroundClip)&&lt(h[`border${f}Color`])&&parseFloat(h[`border${f}Width`])||0),m=d||p||g||v?{x:i.x+v,y:i.y+d,w:Math.max(0,i.w-v-p),h:Math.max(0,i.h-d-g)}:i;e.push({...o,...m,kind:"fill",paint:t.backgroundColor,r:m===i?r:r.map(f=>Math.max(0,f-Math.max(d,v)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,r,o,s)}l.forEach(h=>c(h,!0)),this.borders(e,t,o,r);const u=parseFloat(t.outlineWidth);if(u&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!lt(t.outlineColor)){const h=u+(parseFloat(t.outlineOffset)||0);e.push({...o,...Wd(i,h),kind:"ring",color:t.outlineColor,r:r.map(d=>d?d+h:0),width:u})}}masksOf(e,t,i,r){const a=e,s=Zt(e.maskImage||a.webkitMaskImage||"none").filter(h=>h!=="none");if(!s.length)return[];const o={...t,r:i,turn:r},l=(h,d)=>{const p=Zt(h);return p[d%p.length]},c=`${e.maskComposite} ${a.webkitMaskComposite}`;if(s.length>1&&/exclude|subtract|xor/.test(c)){const h=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${d}`])||0)+(parseFloat(a[`border${d}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:h("Top"),r:h("Right"),b:h("Bottom"),l:h("Left")}}]}const u=s.flatMap((h,d)=>{const p={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},g=Fr(h);return g?[{...o,src:this.address(g),fit:p}]:h.includes("gradient(")?[{...o,paint:h,fit:p}]:[]});return/intersect|source-in/.test(c)?u:u.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Ue.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Ue.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,r,a,s){const o=Zt(t.backgroundImage),l=(c,u)=>{const h=Zt(c);return h[u%h.length]};for(let c=o.length-1;c>=0;c--){const u=o[c];if(u==="none")continue;const h={size:l(t.backgroundSize,c),position:l(t.backgroundPosition,c),repeat:l(t.backgroundRepeat,c)},d=l(t.backgroundBlendMode,c),p=d==="normal"?a:{...a,blend:d};l(t.backgroundAttachment,c)==="fixed"&&h.size==="auto"&&(h.size="cover");const g=Fr(u);g?e.push({...p,kind:"image",src:this.address(g),fit:h,r}):u.includes("gradient(")?e.push({...p,kind:"fill",paint:u,r,fit:h}):s&&!this.remarks.includes(`background ${u.slice(0,24)}`)&&this.remarks.push(`background ${u.slice(0,24)}`)}}borders(e,t,i,r){const a=l=>{const[c,u]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:u==="none"||u==="hidden"||lt(c)?0:parseFloat(t[`border${l}Width`]),color:c,style:u}},s=[a("Top"),a("Right"),a("Bottom"),a("Left")],[o]=s;if(s.every(l=>l.width===o.width&&l.color===o.color&&l.style===o.style)&&o.width&&(o.style==="solid"||r.some(l=>l>0)))e.push({...i,kind:"ring",color:o.color,r,width:o.width});else if(s.some(l=>l.width)){const l=r.some(c=>c>0)?[...i.clips,{x:i.x,y:i.y,w:i.w,h:i.h,r,turn:i.turn}]:i.clips;e.push({...i,clips:l,kind:"sides",sides:s})}}replaced(e,t,i,r,a){const s=a.layer.flow,o=()=>{const h=m=>parseFloat(t.getPropertyValue(m))||0,[d,p,g,v]=["top","right","bottom","left"].map(m=>h(`border-${m}-width`)+h(`padding-${m}`));return{x:i.x+v,y:i.y+d,w:i.w-v-p,h:i.h-d-g}},l=h=>{s.push(h),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(h,this.pieces.stands(e,t,i,a.solid),a)},c={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ft(e,"IMG")){const h=this.sourceOf(e),d=o();if(!h||d.w<1||d.h<1)return!0;const p={...this.common(d,a),kind:"image",src:this.address(h),fit:c,r};return this.solidOf.has(e)||!this.pictures.seeThrough(p.src)?s.push(p):l(p),!0}if(ls(e)){const h=this.cells(e,a),d=o();return d.w>0&&d.h>0&&(h?p=>s.push(p):l)({...this.common(d,a),kind:"image",src:this.drawing(e,d),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:bi}),!0}if(ft(e,"CANVAS")||ft(e,"VIDEO")){const h=ft(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",d={...this.common(o(),a),kind:"image",src:h?this.address(h):"",fit:c,r};return h||(d.live=e),s.push(d),!0}const u=_d(e);if(u||ft(e,"IFRAME")){if(!u&&this.framed(e,o(),r,a))return!0;const h=u??e,d=!!u||!a.turn&&a.alpha>.5&&Md(h,i);return s.push({...this.common(d?i:o(),a),kind:"fill",paint:d?"transparent":"rgba(127, 127, 127, 0.18)",r,...d&&{pane:h}}),this.remarks.push(`iframe ${h.src.slice(0,80)}`),!0}return ft(e,"INPUT")||ft(e,"TEXTAREA")||ft(e,"SELECT")?(this.field(e,t,o(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const r=i[Math.floor(i.length/2)].getBoundingClientRect();if(r.width<3||r.width>26||Math.abs(r.width-r.height)>3)return!1;for(const a of i){const s=Fe(a),o=this.boxOf(a.getBoundingClientRect());Math.abs(o.w-r.width)>1||Math.abs(o.h-r.height)>1||this.cell(a,o,s.fill,parseFloat(s.fillOpacity)*parseFloat(s.opacity),t)}return!0}cell(e,t,i,r,a){if(this.mover||a.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const s=Gd(i,a.behind)*r;this.solids.push({...t,r:0,lift:s,top:s,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const r=s=>Qt(s,i.behind).reduce((o,l)=>o+l,0),a=e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&r(e.paint)<r(i.behind));this.cuts.push({op:e,lift:t,low:a,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,r){if(ft(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const y=e.type==="radio",w=y?[50,50,50,50]:[2,2,2,2],E=this.common(i,r);if(e.type==="range")r.layer.flow.push({...E,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const _=(e.type==="checkbox"||y)&&e.checked;r.layer.flow.push({...E,kind:"fill",paint:_?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:w}),r.layer.flow.push({...E,kind:"ring",color:_?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:w,width:1})}return}const a=ft(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,s=!a&&!ft(e,"SELECT"),o=ft(e,"INPUT")&&e.type==="password",l=s?e.placeholder:o?"\u2022".repeat(a.length):a;if(!l)return;const c=_n(l,s?Fe(e,"::placeholder").textTransform:t.textTransform),u=s?Fe(e,"::placeholder").letterSpacing:t.letterSpacing,h=s?Fe(e,"::placeholder").color:t.color,d=s&&parseFloat(Fe(e,"::placeholder").opacity)||1,p=Gr(t),g=Vr(p),v=ft(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),m=Jt(c,p,u),f=parseFloat(t.lineHeight)||g.ascent+g.descent,x=ft(e,"TEXTAREA")?i.y+f/2:i.y+i.h/2,b=v||t.textAlign==="center"?i.x+(i.w-m)/2:i.x,M={...i,r:bi,turn:r.turn};r.layer.flow.push({...this.common({x:b,y:x-f/2,w:m,h:f},r),alpha:r.alpha*d,clips:[...r.clips,M],kind:"text",text:c,font:p,paint:h,over:null,spacing:u==="normal"?"0px":u,baseline:x+(g.ascent-g.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const r=t.listStyleType;if(r==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(r)?.[1],s=Ue.doc.createRange();s.selectNodeContents(e);const o=s.getClientRects()[0];if(!o)return;const l=t.listStylePosition==="inside",c=Fe(e,"::marker"),u=Gr(c.fontSize?c:t),h=Vr(u),d=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(_=>_.tagName==="LI").indexOf(e),g=e.parentElement?.start??1,v=e.value||g+p,m=String.fromCharCode(97+(v-1)%26),f=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${m}.`,"upper-alpha":`${m.toUpperCase()}.`}[r]??(/^["']/.test(r)?r.slice(1,-1):`${v}.`),x=parseFloat(t.fontSize),b=f==="\u2022"||f==="\u25E6"||f==="\u25AA",M=parseFloat(t.lineHeight)||h.ascent+h.descent,y=b?x*.36:Jt(f,u),w=this.boxOf(o).y,E=l?this.boxOf(o).x-y-x*(a?.12:.3):d.x-y-x*.3;if(b){const _=h.ascent*2/3,T=(_+1)/4,A=l?this.boxOf(o).x-T*2-8:d.x-_-8,[L,U]=[A+T,w+(o.height-h.ascent-h.descent)/2+(h.ascent-_)*1.5+T];i.layer.flow.push({...this.common({x:L-T,y:U-T,w:T*2,h:T*2},i),kind:"fill",paint:c.color||t.color,r:f==="\u25AA"?bi:[T,T,T,T]});return}i.layer.flow.push({...this.common({x:E,y:w,w:y,h:o.height},i),kind:"text",text:f,font:u,paint:c.color||t.color,over:null,spacing:"0px",baseline:w+(Math.min(M,o.height)-h.ascent-h.descent)/2+h.ascent,lines:[],rtl:!1})}pseudo(e,t,i,r){const a=Fe(e,t),{content:s}=a;if(s==="none"||s==="normal"||a.display==="none"||a.visibility!=="visible")return;let o=parseFloat(a.opacity);if(o<.02)return;const l=[...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(z=>z[1].replace(/\\(.)/g,"$1")).join(""),c=Fr(s.split(" / ")[0]),u=Gr(a),h=Vr(u),d=Yl(a),p={...r,alpha:r.alpha*o};a.filter!=="none"&&(p.filter=`${p.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(p.blend=a.mixBlendMode);const g=z=>parseFloat(z)||0,v={t:g(a.paddingTop)+g(a.borderTopWidth),r:g(a.paddingRight)+g(a.borderRightWidth),b:g(a.paddingBottom)+g(a.borderBottomWidth),l:g(a.paddingLeft)+g(a.borderLeftWidth)},m=parseFloat(a.lineHeight)||h.ascent+h.descent,f=a.boxSizing==="border-box";let x=g(a.width)+(f?0:v.l+v.r),b=g(a.height)+(f?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(x=(l?Jt(l,u,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(b=(l?m:0)+v.t+v.b);let M,y;const w=a.position==="absolute"||a.position==="fixed";if(w){if(a.position==="fixed")return;const z=as(e)??Ue.doc.documentElement,C=this.boxOf(z.getBoundingClientRect()),P=Fe(z),N={x:C.x+g(P.borderLeftWidth),y:C.y+g(P.borderTopWidth)};if(z===Ue.doc.documentElement&&Object.assign(N,{x:-this.left,y:0}),M=N.x+g(a.left)+g(a.marginLeft),y=N.y+g(a.top)+g(a.marginTop),r.turn&&z!==Ue.doc.documentElement){const{offsetWidth:O=C.w,offsetHeight:ee=C.h}=z,[J,re]=[M-C.x+x/2-O/2,y-C.y+b/2-ee/2],[ie,ne,H,$]=r.turn;M=C.x+C.w/2+ie*J+H*re-x/2,y=C.y+C.h/2+ne*J+$*re-b/2}}else{const z=this.boxOf(e.getBoundingClientRect()),C={x:z.x+g(i.borderLeftWidth)+g(i.paddingLeft),y:z.y+g(i.borderTopWidth)+g(i.paddingTop)},P={x:z.x+z.w-g(i.borderRightWidth)-g(i.paddingRight),y:z.y+z.h-g(i.borderBottomWidth)-g(i.paddingBottom)},N=i.display.includes("flex")||i.display.includes("grid"),O=a.display.startsWith("inline")||N,ee=Ue.doc.createRange();ee.selectNodeContents(e);const J=[...ee.getClientRects()].filter(ye=>ye.width>0),re=t==="::before"?J[0]:J.at(-1),ie=re&&this.boxOf(re),[ne,H,$,se]=[g(a.marginLeft),g(a.marginRight),g(a.marginTop),g(a.marginBottom)];if(O&&!(N&&i.flexDirection.startsWith("column"))){const ye=N?g(i.columnGap):0;ie?M=t==="::before"?ie.x-x-H-ye:ie.x+ie.w+ne+ye:M=i.textAlign==="center"||N&&i.justifyContent==="center"?C.x+(P.x-C.x-x)/2:C.x+ne,y=(ie&&!N?ie.y+ie.h/2:(C.y+P.y)/2)-b/2+($-se)/2}else M=C.x+ne,y=t==="::before"?C.y+$:P.y-b-se}const E=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(E){const z=E[2].split(",").map(Number),[C,P]=E[1]?[z[12],z[13]]:[z[4],z[5]],[N,O]=a.transformOrigin.split(" ").map(parseFloat),ee=d??[1,0,0,1],[J,re]=[x/2-N,b/2-O];M+=C+N+ee[0]*J+ee[2]*re-x/2,y+=P+O+ee[1]*J+ee[3]*re-b/2}if(a.translate&&a.translate!=="none"){const[z,C="0"]=a.translate.split(" "),P=(N,O)=>g(N)*(N.endsWith("%")?O/100:1);M+=P(z,x),y+=P(C,b)}d&&(p.turn=p.turn?zr(p.turn,d):d);const _={x:M,y,w:x,h:b};if(x<=0||b<=0)return;const T=parseInt(a.zIndex),A=w||a.position==="relative"?new Ei(Number.isNaN(T)?0:T):null;A&&(A.z<0?r.context.under:r.context.over).push(A),w&&(p.clips=as(e)===e?r.clips:r.held);const L=A?A.flow:r.layer.flow,U=this.masksOf(a,_,Hr(a,_),p.turn);if(U.length&&(p.masks=[...p.masks??[],...U]),this.paintBox(L,a,_,Hr(a,_),p,null),c&&L.push({...this.common(_,p),kind:"image",src:this.address(c),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:bi}),!l.trim())return;const F=y+v.t+(b-v.t-v.b)/2,D=Jt(l,u,a.letterSpacing),k=x-v.l-v.r,q=M+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(k-D)/2:0);L.push({...this.common({x:q,y:F-m/2,w:D,h:m},p),kind:"text",text:_n(l,a.textTransform),font:u,paint:ss(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:F+(h.ascent-h.descent)/2,lines:[],rtl:!1})}text(e,t,i,r){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const s=Gr(i),o=Vr(s),l=Ue.doc.createRange(),c=i.letterSpacing==="normal"?"0px":i.letterSpacing,u=r.ink&&lt(ss(i))?r.ink:null,h=u?.paint??ss(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:p}=i,g=parseFloat(d)>0&&!lt(p)?{color:p,width:parseFloat(d)}:void 0;if(lt(h)&&!g)return;const v=parseFloat(i.fontSize),m=i.direction==="rtl",f=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*Kt(t)-(parseFloat(i.paddingRight)||0):1/0;let x=t;for(let _=0;_<3&&x&&!(parseInt(Fe(x).webkitLineClamp)>0);_++)x=x.parentElement;const b=x&&parseInt(Fe(x).webkitLineClamp)>0&&x.scrollHeight>x.clientHeight+2?x.getBoundingClientRect():null,M=(_,T,A)=>{if(r.turn||_.length>24||_.length<2||!/\d/.test(_)||_n(_,i.textTransform)!==_||Math.abs(Jt(_,s,c)-A)<Math.max(.6,A*.01))return;const L=[];let U=0;for(const F of _){l.setStart(e,T),l.setEnd(e,T+=F.length);const D=l.getBoundingClientRect();L.length||(U=D.left),L.push(D.left-U+(/\d/.test(F)?(D.width-Jt(F,s))/2:0))}return L},y=r.title||r.link<0||v<9?0:this.worded(t,r);let w=null;const E=(_,T,A)=>{const L=this.boxOf(T);let U=L;if(r.turn){const q=Jt(_n(_,i.textTransform),s,c),z=o.ascent+o.descent;U={x:L.x+(L.w-q)/2,y:L.y+(L.h-z)/2,w:q,h:z}}const F=U.y+(U.h-o.ascent-o.descent)/2+o.ascent;if(U.x+U.w>f){const q=f-U.x;for(;_&&Jt(`${_}\u2026`,s,c)>q;)_=_.slice(0,-1);_+="\u2026",A=void 0,U={...U,w:Jt(_,s,c)}}const D={...this.common(U,r),kind:"text",text:_n(_,i.textTransform),font:s,paint:h,over:u?.box??null,stroke:g,spacing:c,baseline:F,...A&&{places:A},lines:qd(r.deco??i,F,v),rtl:m};if(w?.lines.length&&D.lines.length&&Math.abs(w.baseline-F)<1&&U.x>w.x)for(const q of w.lines)q.w=U.x-w.x;w=D,r.layer.flow.push(D);const k=r.title||y;return k&&!r.turn&&!lt(h)&&r.alpha>.4&&this.cut(D,k,r),U.x+U.w<f};for(const _ of a.matchAll(/\S+/gu)){l.setStart(e,_.index),l.setEnd(e,_.index+_[0].length);const T=l.getClientRects();if(!T.length)continue;if(b&&T[0].top>b.bottom-3){const F=w;if(!F)break;const D=this.boxOf(b).x+b.width-F.x;let{text:k}=F;for(;k&&Jt(`${k}\u2026`,s,c)>D;)k=k.slice(0,-1);Object.assign(F,{text:`${k}\u2026`,w:Jt(`${k}\u2026`,s,c),places:void 0});break}if(T.length===1){const[F]=T;if(F.width>0&&!E(_[0],F,M(_[0],_.index,F.width)))break;continue}let A="",L=null,U=_.index;for(const F of _[0]){l.setStart(e,U),l.setEnd(e,U+=F.length);const D=l.getClientRects()[0];if(!D)continue;L&&Math.abs(D.top-L.top)>2&&(E(A,L),A="",L=null),A+=F;const k=L??D;L=new DOMRect(Math.min(k.left,D.left),k.top,Math.max(k.right,D.right)-Math.min(k.left,D.left),k.height)}A&&L&&E(A,L)}}sections(e,t,i,r){const{settings:a}=this;let s=[];const o=C=>this.lies(C).y,l=C=>{if(!/\p{L}/u.test(C))return"";const P=C.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"");if(P.length<=18)return P;const N=P.slice(0,18);return`${(N.lastIndexOf(" ")>7?N.slice(0,N.lastIndexOf(" ")):N).trim()}\u2026`};a.sections&&(s=a.sections.flatMap(({name:C,at:P})=>{const N=Ue.doc.querySelector(P);return N||this.remarks.push(`section "${C}": nothing matches ${P}`),N?[{name:C,y:o(N),at:N}]:[]}));const c=C=>{const P=Fe(C);return C.getBoundingClientRect().height<C.offsetHeight*Kt(C)*.75?!1:C.getClientRects().length&&P.visibility==="visible"&&C.getBoundingClientRect().height>8&&C.getBoundingClientRect().width>4&&!C.closest("nav,footer,dialog,aside")},u=C=>{const P=C.closest('a,button,[role="button"]')??C.querySelector('a,button,[role="button"]');return!P||P.getBoundingClientRect().height>72||Zi(P).trim()!==Zi(C).trim()?!1:[P,...P.querySelectorAll("*")].some(N=>{const[O,ee]=[P.getBoundingClientRect(),N.getBoundingClientRect()];if(ee.width<O.width*.9||ee.height<O.height*.9)return!1;const J=Fe(N);return!lt(J.backgroundColor)||J.backgroundImage!=="none"||J.boxShadow!=="none"||parseFloat(J.borderTopWidth)>0&&parseFloat(J.borderLeftWidth)>0})},h=C=>{const P=[...Ue.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(P.some(C))return P;const N=[...Ue.doc.querySelectorAll('a[href*="#"]')].filter(O=>O.getClientRects().length&&O.getBoundingClientRect().height<72&&C(O)&&Zi(O).trim());for(const O of N)for(let ee=O.parentElement;ee&&ee!==Ue.doc.body;ee=ee.parentElement){const J=N.filter(re=>ee.contains(re));if(!(new Set(J.map(C)).size<3)){if(J.reduce((re,ie)=>re+Zi(ie).trim().length,0)>Zi(ee).trim().length*.7)return J;break}}return P},d=(C,P)=>{const[N,O]=[C.getBoundingClientRect(),P.getBoundingClientRect()];return N.top>O.top-8&&N.bottom<O.bottom+8&&(N.right<=O.left+4||N.left>=O.right-4)};let p=[...e.querySelectorAll("h1,h2")].filter(C=>c(C)&&!u(C));p=p.filter(C=>{const P=C.getBoundingClientRect();return!p.some(N=>{if(N===C||N.getBoundingClientRect().left>P.left-60||N.getBoundingClientRect().top>P.top+8)return!1;let O=N;for(;O.parentElement&&!O.parentElement.contains(C);)O=O.parentElement;const ee=O.getBoundingClientRect();return O!==N&&ee.right<=P.left+4&&ee.bottom>P.bottom+this.scroller.view*.6&&ee.width>P.width*1.2})});const g=[...e.querySelectorAll("h3,h4,h5,h6")].filter(C=>c(C)&&!u(C));if(!a.sections){const C=new Set,P=O=>O.pathname===Ue.doc.location.pathname&&O.hash.length>1?Ue.doc.getElementById(decodeURIComponent(O.hash.slice(1))):null;for(const O of h(P)){const ee=P(O);if(!ee||C.has(ee)||!e.contains(ee)||!ee.getClientRects().length)continue;C.add(ee);const J=ee.contains(e)||ee.getBoundingClientRect().height>this.scroller.height*.8,re=J&&e.querySelector("h1"),ie=J?re&&Zi(re).trim().length<=18&&l(xn(re))||"Top":l(xn(O));ie&&s.push({name:ie,y:o(ee),at:ee})}if(s.length>=3){const O=new Set([...C].map(ee=>(ee.matches("h1,h2")?ee:ee.querySelector("h1,h2"))?.tagName));for(const ee of p){const J=o(ee)-24,re=l(xn(ee));re&&O.has(ee.tagName)&&![...C].some(ie=>ie.contains(ee)||ee.contains(ie)||d(ee,ie))&&!s.some(ie=>Math.abs(ie.y-J)<90)&&s.push({name:re,y:J,at:ee})}}else{s=p.map(re=>({name:l(xn(re)),y:o(re)-24,at:re})).filter(re=>re.name);let O=[];const ee=re=>re.length?re[re.length-1].y-re[0].y+1:0,J=[];for(const re of s.length>2?[]:["H3","H4","H5","H6"]){const ie=g.filter(H=>H.tagName===re),ne=[];for(const H of ie.sort(($,se)=>o($)-o(se))){const $=l(xn(H));$&&(!ne.length||o(H)-24-ne[ne.length-1].y>60)&&ne.push({name:$,y:o(H)-24,at:H})}!ne.length||ie.length/ne.length>2||new Set(ne.map(H=>H.name)).size<ne.length||(s.length+J.length<3&&J.push(...ne.filter(H=>parseFloat(Fe(H.at).fontSize)>=19&&!J.some($=>Math.abs($.y-H.y)<90))),ee(ne)>ee(O)*1.3&&(O=ne))}s.push(...(J.length?J:O).filter(re=>!s.some(ie=>Math.abs(ie.y-re.y)<90)))}const N=s.flatMap(({at:O})=>O?[O.matches("h1,h2,h3,h4,h5,h6")?O:O.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter(O=>O!==null&&!O.matches("h1"));if(N.length){const O=ne=>parseFloat(Fe(ne).fontSize)*Kt(ne),ee=N.map(O).sort((ne,H)=>ne-H)[Math.floor(N.length/2)],J=[...p,...g].filter(ne=>!N.includes(ne)&&!ne.matches("h1")&&O(ne)>=Math.max(20,ee*.72)&&!ne.closest("li,a,button,figure,table")).sort((ne,H)=>o(ne)-o(H)),re=J.filter(ne=>!J.some(H=>H!==ne&&Math.abs(o(H)-o(ne))<60)),ie=[...s.map(ne=>ne.y+24),...re.map(o),r].sort((ne,H)=>ne-H);for(const ne of re){const H=o(ne),$=l(xn(ne)),se=ie.find(ve=>ve>H+1)??r;if(!$||se-H<260||s.some(ve=>Math.abs(ve.y+24-H)<200))continue;const ye=N.filter(ve=>o(ve)<H).sort((ve,Ve)=>o(Ve)-o(ve))[0];let ge=ye??null;for(;ge?.parentElement&&!N.some(ve=>ve!==ye&&ge.parentElement.contains(ve));)ge=ge.parentElement;ge?.contains(ne)&&O(ne)<ee*.95||s.push({name:$,y:H-24,at:ne})}}{const O=s.length<3,ee=s.flatMap(({at:J})=>J?[J.closest("section")??J]:[]);for(const J of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const re=J.getBoundingClientRect(),ie=J.getAttribute("aria-labelledby"),ne=l(J.getAttribute("aria-label")??(ie&&Ue.doc.getElementById(ie.split(" ")[0])?.textContent)??"");if(!ne||re.height<60||re.width<200||Fe(J).visibility!=="visible"||p.some($=>J.contains($))||!O&&(re.height<160||ee.some($=>$.contains(J)||J.contains($))||J.closest("nav,footer,aside,dialog,[role=dialog]")||!ee.some($=>$.matches("section")&&($.parentElement===J.parentElement||$.parentElement===J.parentElement?.parentElement)))||J.querySelector("section[aria-label],section[aria-labelledby]"))continue;const H=o(J)-24;s.some($=>Math.abs($.y-H)<90)||s.push({name:ne,y:H,at:J})}}if(s.sort((O,ee)=>O.y-ee.y),s=s.filter((O,ee)=>ee===0||O.y-s[ee-1].y>(s[ee-1].at?.matches("h1")?90:60)),s=s.filter((O,ee)=>O.y>=i-40&&O.y<r&&s.findIndex(J=>J.name===O.name)===ee),this.source.name&&!(this.source.first&&this.source.last)?s=[{name:this.source.name,y:i}]:(!s.length||s[0].y-i>500||s[0].y-i>100&&!s[0].at?.matches("h1")&&!s[0].at?.querySelector("h1"))&&s.unshift({name:this.source.name??"Top",y:i}),s.length>16){const O=(s.length-1)/15;s=Array.from({length:16},(ee,J)=>s[Math.round(J*O)])}}const v=s[0]?.at;if(!a.sections&&v?.matches("h1")&&!s.some(C=>C.name==="Top")){const C=Ue.doc.createRange();([...v.querySelectorAll("svg,img")].some(P=>{const N=P.getBoundingClientRect(),O=Ue.doc.createTreeWalker(v,4);for(;O.nextNode();){const ee=O.currentNode;if(!/^\p{Ll}/u.test(ee.data))continue;C.setStart(ee,0),C.setEnd(ee,1);const J=C.getBoundingClientRect();if(Math.abs(J.left-N.right)<4&&J.top<N.bottom&&J.bottom>N.top)return!0}return!1})||/^\p{Ll}.*\s/u.test(s[0].name))&&(s[0].name="Top")}s.sort((C,P)=>C.y-P.y);const m=C=>C.clips.every(P=>C.y+C.h/2>P.y&&C.y+C.h/2<P.y+P.h&&C.x+C.w>P.x&&C.x<P.x+P.w),f=[...this.raw,...this.cuts.map(C=>C.op)].filter(C=>C.kind==="text"&&C.alpha>.2&&m(C)),x=new Map(this.cuts.map(C=>[C.op,C.lift])),b=(C,P)=>C.x+C.w>P.x-2&&C.x<P.x+P.w+2&&C.y+C.h/2>P.y&&C.y+C.h/2<P.y+P.h,M=C=>C.reduce((P,N)=>!P||N.y+N.h/2<P.y||N.x<P.x&&N.y<P.y+P.h/2?N:P,null),y=[...f.map(C=>({x:C.x,y:C.y,w:C.w,h:C.h,top:x.get(C)??0,solid:!1})),...this.raw.filter(C=>C.kind!=="text"&&C.kind!=="shadow"&&C.alpha>.2&&m(C)&&C.w>3&&C.h>3&&Math.max(C.w,C.h)<(C.kind==="image"?240:48)).map(C=>({x:C.x,y:C.y,w:C.w,h:C.h,top:0,solid:!1})),...this.cuts.filter(C=>C.op.kind==="image"&&!C.on&&(C.op.w>=48||C.op.h>=48)).map(({op:C,lift:P})=>({x:C.x,y:C.y,w:C.w,h:C.h,top:P,solid:!0})),...this.solids.filter(C=>!C.on).map(C=>({x:C.x,y:C.y,w:C.w,h:C.h,top:C.top,solid:!0})),...this.raw.filter(C=>C.kind==="fill"&&C.pane&&m(C)).map(C=>({x:C.x,y:C.y,w:C.w,h:C.h,top:0,solid:!0}))],w=new Map([...new Map(this.paged.map(C=>[Object.values(C.box).join(),C.box])).values()].map(C=>{const P=this.solids.find(O=>!O.on&&O.x<C.x+8&&O.y<C.y+8&&O.x+O.w>C.x+C.w-8&&O.y+O.h>C.y+C.h-8),N=P&&y.find(O=>O.solid&&O.x===P.x&&O.y===P.y&&O.w===P.w)||{x:C.x,y:C.y,w:C.w,h:C.h,top:P?.top??0,solid:!0};return y.includes(N)||y.push(N),[N,C]})),E=(C,P)=>{const N=(re,ie)=>Qt(re,ie).reduce((ne,H)=>ne+H,0)>1.5;let O=this.background,ee=!1;for(const re of this.raw)re.kind!=="fill"&&re.kind!=="image"||re.alpha<.6||re.turn||re.w<60||re.h<30||re.x>C||re.x+re.w<C||re.y>P||re.y+re.h<P||re.clips.some(ie=>C<ie.x||C>ie.x+ie.w||P<ie.y||P>ie.y+ie.h)||(re.kind==="image"?ee=!0:re.paint.includes("gradient(")?[O,ee]=[Ti(Or.exec(re.paint)?.[0]??O,O),!1]:[O,ee]=[Ti(re.paint,O),ee&&Qt(re.paint,"#000").join()!==Qt(re.paint,"#fff").join()]);if(!ee)return N(O,"#fff");const J=f.reduce((re,ie)=>Math.abs(ie.y+ie.h/2-P)<60&&ie.x>C-20&&(!re||ie.x<re.x)?ie:re,null);return J?.kind==="text"&&!J.paint.includes("gradient(")?!N(J.paint,O):N(O,"#fff")},_=C=>{const P=C.y+Math.min(C.h/2,150);let N=C;for(const O of y)O.x<N.x-1&&O.y+2<P&&O.y+O.h-2>P&&(N=O);return{x:N.x-(N.solid?0:10)-t/2,y:P,h:N.top/(N.solid?1:2),pale:E(N.x-14,P)}},T=C=>C.reduce((P,N)=>!P||N.x<P.x?N:P,null),A=(C,P)=>C.x+C.w/2>P.x-4&&C.x+C.w/2<P.x+P.w+4&&C.y+C.h/2>P.y&&C.y+C.h/2<P.y+P.h,L=C=>{const P=y.filter(J=>A(J,C)),N=P.reduce((J,re)=>!J||re.y+re.h/2<J.y?re:J,null);if(!N)return null;const O=T(P.filter(J=>J.y<N.y+N.h&&J.y+J.h>N.y)),ee=P.find(J=>w.has(J))??T(P.filter(J=>J.solid));return ee&&w.has(ee)?_(ee):_(ee&&ee.x<O.x-6?ee:O)},U=C=>this.lies(C),F=C=>!C.getClientRects().length&&Fe(C).display==="contents",D=C=>{const P=[...C.children];return P.filter(F).length>2?P.flatMap(N=>F(N)?[...N.children]:[N]):P},k=(C,P,N)=>{const O=new Map,ee=D(C);for(const ie of ee){if(ie.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||C.matches("pre,code")||!ie.getClientRects().length)continue;const ne=U(ie);if(ne.h<12||ne.w<60||ne.y<P||ne.y+ne.h>N+30||!y.some($=>A($,ne)))continue;const H=`${ie.tagName} ${C.matches("ul,ol,dl")?"":ie.getAttribute("class")??""}`;O.set(H,[...O.get(H)??[],ne])}const J=[...O].filter(([,ie])=>ie.length===1);for(const[ie,[ne]]of J){const H=J.find(([$,[se]])=>$!==ie&&O.has($)&&$.split(" ")[0]===ie.split(" ")[0]&&Math.abs(se.x-ne.x)<6&&Math.abs(se.w-ne.w)<6&&Math.abs(se.h-ne.h)<ne.h*.3);H&&(O.get(H[0]).push(...O.get(ie)),O.delete(ie))}const re=[];for(const ie of O.values()){const ne=[];for(const H of ie.sort(($,se)=>$.y-se.y||$.x-se.x)){const $=ne[ne.length-1];$&&H.y<$.y+$.h-4?H.x<$.x&&(ne[ne.length-1]=H):ne.push(H)}ne.length>1&&Math.max(...ne.map(H=>H.x))-Math.min(...ne.map(H=>H.x))<40&&re.push(ne)}return re.length?re:ee.flatMap(ie=>{if(ie.matches("nav,footer,dialog,aside,svg,pre")||!ie.getClientRects().length&&!F(ie))return[];if(F(ie))return k(ie,P,N);const ne=U(ie);return ne.y+ne.h<P||ne.y>N?[]:k(ie,P,N)})},q=C=>!p.some(P=>o(P)>o(C)-90&&o(P)<o(C)+200&&!d(P,C)),z=(C,P,N,O)=>{const ee=C&&(C.matches("h1,h2,h3,h4,h5,h6")?C:C.querySelector("h1,h2,h3,h4,h5,h6")),J=p.filter(oe=>o(oe)>P-30&&o(oe)<N).sort((oe,pe)=>o(oe)-o(pe)),re=ee?[ee]:C&&!C.contains(e)&&q(C)?[]:[J.find(oe=>oe.matches("h1")),...J].filter(oe=>oe!==void 0);let ie=null,ne=null;for(const oe of re)if(ie=M(f.filter(pe=>b(pe,U(oe)))),ie){ne=oe;break}if(O&&ie&&ne?.matches("h1"))return[_({...ie,top:x.get(ie)??0,solid:!1})];const H=ie?ie.y+ie.h:P,$=k(e,H-2,N),se=Math.max(1,Math.max(...y.filter(oe=>oe.y>=H-2&&oe.y+oe.h<=N).map(oe=>oe.y+oe.h),H)-H),ye=oe=>oe[oe.length-1].y+oe[oe.length-1].h-oe[0].y,ge=Math.min(...y.filter(oe=>oe.y>=H-2&&oe.y+oe.h<=N).map(oe=>oe.x)),ve=$.filter(oe=>ye(oe)>se*.2).flat().flatMap(oe=>L(oe)??[]).filter(oe=>oe.x+t/2<ge+t*.2),Ve=ee||!C||!q(C)?null:$.filter(oe=>ye(oe)>se*.2).map(oe=>oe.flatMap(pe=>{const Ye=y.some(Ze=>Ze.solid&&Ze.h>120&&A(Ze,pe))?L(pe):null;return Ye&&Ye.x+t/2>pe.x-20?[Ye]:[]})).find(oe=>oe.length>2&&oe.length>ve.length);if(Ve)return hs(Ve);if(!ve.length&&ie){const oe=$.filter(pe=>pe.length>2&&ye(pe)>se*.3&&Math.abs(pe[0].x-ie.x)<t*.06).flat().flatMap(pe=>{const Ye=L(pe);return Ye&&Ye.x+t/2>pe.x-20?[Ye]:[]});if(oe.length>2)return hs(oe)}if(!ve.length){const oe=this.raw.find(pe=>pe.kind==="image"&&pe.w>t*.4&&pe.h>120&&pe.x<t*.2&&pe.y>=H-2&&pe.y+pe.h<=N+30);if(oe)return[{x:oe.x-4-t/2,y:oe.y+oe.h/2,h:0,pale:E(oe.x-14,oe.y+oe.h/2)}]}if(ve.length){const oe=$.filter(pe=>ye(pe)>se*.2).flat();for(const pe of this.raw){if(pe.kind!=="image"||pe.w<t*.35||pe.w>t*.9||pe.x<2||pe.h<200||pe.alpha<.5||pe.x>ge+t*.2||pe.y<H-2||pe.y+pe.h>N+30)continue;const Ye=y.some(it=>it.x<pe.x-2&&it.y<pe.y+pe.h&&it.y+it.h>pe.y)||ve.some(it=>it.y>pe.y-12&&it.y<pe.y+pe.h+12),Ze=pe.y+Math.min(pe.h/2,150);!Ye&&!oe.some(it=>A(pe,it))&&ve.push({x:pe.x-4-t/2,y:Ze,h:0,pale:E(pe.x-14,Ze)})}}const Ge=ve.length?ve:[L({x:0,y:H-2,w:t,h:N-H})].filter(oe=>oe!==null);if(!Ge.length){const oe=this.raw.filter(pe=>(pe.kind==="image"||pe.mover)&&pe.alpha>.2&&pe.y>=H-30&&pe.y+pe.h<=N+60&&pe.x<t*.6&&pe.w*pe.h>6e3).sort((pe,Ye)=>Ye.w*Ye.h-pe.w*pe.h)[0];if(oe){const[pe,Ye]=[Math.max(0,oe.x,...oe.clips.filter(Ze=>!Ze.turn).map(Ze=>Ze.x)),oe.y+Math.min(oe.h/2,150)];return[{x:pe-4-t/2,y:Ye,h:0,pale:E(pe-14,Ye)}]}if(ie)return[_({...ie,top:x.get(ie)??0,solid:!1})]}return hs(Ge)};return s.map(({name:C,y:P,at:N},O)=>{const ee=O===0?i:Math.max(i,P),J=s[O+1]?.y??r;return{name:C,x:0,y:ee,w:t,h:J-ee,targets:z(N,ee,J,this.source.first&&O===0)}})}notes(e,t){const{names:i}=this.settings,r=[],a=(s,o,l,c)=>{const u=(o??"").replace(/\s+/g," ").trim();if(!u||u.length>28||r.length>=40)return;const h=s.x+s.w/2<t/2-20?-1:1,d=h<0?s.x:s.x+s.w;(h<0?d>t*.2:d<t*.8)||r.some(p=>p.side===h&&Math.abs(p.y-s.y)<40)||r.push({text:u,x:d-t/2,y:s.y,h:c,side:h,link:l})};if(i){for(const s of e.querySelectorAll(i.at)){const o=this.solidOf.get(s),l=o&&this.solids.includes(o)?o:null,c=this.links.findIndex(u=>s.contains(u.element)||u.element.contains(s));a(l??this.boxOf(s.getBoundingClientRect()),(s.querySelector(i.name)??s).textContent,c,l?.top??0)}return r}for(const s of this.solids){if(s.kind!=="image"||s.w<140||s.w>t*.62)continue;let o=s.element.parentElement;for(let u=0;u<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");u++)o=o.parentElement;const l=o?.querySelectorAll("h2,h3,h4,h5,h6");if(!o||l?.length!==1)continue;const c=l[0].textContent;this.solids.filter(u=>u!==s&&u.kind==="image"&&!u.on&&o.contains(u.element)&&u.w>s.w*.6).length>1||a(s,c,s.link>=0?s.link:this.links.findIndex(u=>o.contains(u.element)),s.top)}return r}}const Ti=(n,e)=>`rgb(${Qt(n,e).map(t=>Math.round(t*255)).join(", ")})`;function Zi(n){const e=Ue.doc.createTreeWalker(n,4),t=Ue.doc.createRange();let i="",r=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}t.selectNodeContents(a);const s=t.getBoundingClientRect();r&&(s.left-r.right>2||s.top>=r.bottom-2)&&(i+=" "),i+=a.data,r=s}return i}const xn=n=>_n(Zi(n),Fe(n).textTransform==="capitalize"?"capitalize":"none");function Hd(n){const[,,e=0,t=0]=n.replace(Or,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function Gd(n,e){const[t,i]=[Qt(n,e),Qt(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const Vd=n=>n.position==="fixed"||n.position==="sticky"||/transform|opacity/.test(n.willChange)||n.perspective!=="none",Wd=(n,e)=>({x:n.x-e,y:n.y-e,w:n.w+e*2,h:n.h+e*2}),zr=(n,e)=>[n[0]*e[0]+n[2]*e[1],n[1]*e[0]+n[3]*e[1],n[0]*e[2]+n[2]*e[3],n[1]*e[2]+n[3]*e[3]];function Yl(n){let e=[1,0,0,1];if(n.rotate&&n.rotate!=="none"){const i=parseFloat(n.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(n.scale&&n.scale!=="none"){const[i,r=i]=n.scale.split(" ").map(Number);e=zr(e,[i,0,0,r])}const t=/matrix(3d)?\(([^)]+)\)/.exec(n.transform);if(t){const i=t[2].split(",").map(Number);e=zr(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Xd(n,e){const t=lt(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:n.x+t,y:n.y+t,w:n.w-t*2,h:n.h-t*2}:n}function Hr(n,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const c=n[l],u=parseFloat(c)||0;return c.includes("%")?u/100*Math.min(e.w,e.h):u}),[i,r,a,s]=t,o=Math.min(1,e.w/(i+r||1),e.w/(a+s||1),e.h/(i+s||1),e.h/(r+a||1));return t.map(l=>l*o)}function as(n){for(let e=n;e;e=e.parentElement){const t=Fe(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const Gr=n=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[n.fontStretch]??"",t=n.fontVariantCaps==="small-caps"?"small-caps ":"";return`${n.fontStyle} ${t}${n.fontWeight} ${e} ${n.fontSize} ${n.fontFamily}`},ss=n=>n.webkitTextFillColor||n.color,_n=(n,e)=>e==="uppercase"?n.toUpperCase():e==="lowercase"?n.toLowerCase():e==="capitalize"?n.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,r)=>i+r.toUpperCase()):n;function qd(n,e,t){const i=n.textDecorationLine;if(i==="none"||!i)return[];const r=parseFloat(n.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(n.textUnderlineOffset)||t*.12,s=[],o=n.textDecorationColor||n.color;return lt(o)?[]:(i.includes("underline")&&s.push({y:e+a,h:r,color:o}),i.includes("line-through")&&s.push({y:e-t*.28,h:r,color:o}),s)}const os=new WeakMap;let Ue;function Kn(n){let e=os.get(n);if(!e){const t=n.createElement("canvas");t.width=t.height=1,e={doc:n,win:n.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},os.set(n,e)}Ue=e}const jd=n=>os.get(n)?.metrics.clear(),ft=(n,e)=>n.tagName===e,ls=n=>n.tagName==="svg";function Vr(n){let e=Ue.metrics.get(n);if(!e){Ue.g.font=n;const t=Ue.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Ue.metrics.set(n,e)}return e}function Jt(n,e,t="0px"){const{g:i}=Ue;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:r}=i.measureText(n);return"letterSpacing"in i&&(i.letterSpacing="0px"),r}const Kl=new Map;function Qt(n,e="#fff"){const t=`${n} ${e}`,i=Kl.get(t);if(i)return i;const{g:r}=Ue;r.fillStyle=e,r.fillRect(0,0,1,1),r.fillStyle=n,r.fillRect(0,0,1,1);const{data:a}=r.getImageData(0,0,1,1),s=[a[0]/255,a[1]/255,a[2]/255];return Kl.set(t,s),s}const $d=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],Yd={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function Kd(n){const e=Fe(n),t=o=>o.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=Zt(e.fontFamily).map(t),r=[...n.textContent??""].map(o=>o.codePointAt(0));if(!r.length)return[];const a=[],s=(o,l)=>{for(const c of o){if("cssRules"in c&&s(c.cssRules,l),c.constructor.name!=="CSSFontFaceRule"||a.length>3)continue;const u=c.style,h=f=>u.getPropertyValue(f);if(!i.includes(t(h("font-family")))||/italic|oblique/.test(h("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(h("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),p=Number(e.fontWeight);if(d.length>1?p<d[0]||p>d[1]:p!==d[0])continue;const g=h("unicode-range").split(",").flatMap(f=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(f)?.slice(1).map(x=>x&&parseInt(x,16))??[]);if(g.length&&!r.some(f=>g.some((x,b)=>b%2===0&&f>=x&&f<=(g[b+1]??x))))continue;const v=/url\((["']?)(.*?)\1\)/.exec(h("src"))?.[2],m=v&&(v.startsWith("data:")?v:Ja(new URL(v,l).href));m&&a.push(`@font-face{font-family:${h("font-family")};font-style:${h("font-style")||"normal"};font-weight:${h("font-weight")||"400"};src:url(${m})}`)}};for(const o of Ue.doc.styleSheets)try{s(o.cssRules,o.href??Ue.doc.baseURI)}catch{}return a}function Zd(n){if(!cs.has(n)){const e=Ja(n);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));cs.set(n,new DOMParser().parseFromString(t,"image/svg+xml"))}return cs.get(n)}const cs=new Map;function Zl(n,e){const t=n.cloneNode(!0),i=[n,...n.querySelectorAll("*")],r=[t,...t.querySelectorAll("*")];i.forEach((u,h)=>{const d=Ue.win.getComputedStyle(u),p=u.closest("defs,symbol")&&u.parentElement?Ue.win.getComputedStyle(u.parentElement):null,g=h>0&&d.display==="none"?[]:$d;r[h].removeAttribute("class"),r[h].setAttribute("style",g.map(v=>[v,d.getPropertyValue(v)]).filter(([v,m])=>m&&!(p&&/^(fill|stroke)/.test(v)&&p.getPropertyValue(v)===m&&!u.hasAttribute(v))&&Yd[v]!==m&&!(h===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(v))&&!(v.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(v)&&!/^t(ext|span)$/i.test(u.tagName))&&!(v.startsWith("stop")&&u.tagName!=="stop")).map(([v,m])=>`${v}:${m.replace(/url\("[^"#]*#/g,'url("#')}`).join(";"))}),i.forEach((u,h)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(u.tagName))return;const d=u.parentElement,p=u.getAttribute("attributeName")??"",g=d?.[p]?.animVal,v=r[i.indexOf(d)];g&&typeof g.value=="number"&&v?.setAttribute(p,String(g.value)),r[h].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),s=new Set,o=u=>{for(const h of u.querySelectorAll("use")){const[d,p]=(h.getAttribute("href")??h.getAttribute("xlink:href")??"").split("#");if(!p)continue;const g=d?Zd(new URL(d,Ue.doc.baseURI).href):null;if(d&&h.setAttribute("href",`#${p}`),s.has(p)||t.querySelector(`[id="${CSS.escape(p)}"]`))continue;const v=(d&&new URL(d,Ue.doc.baseURI).pathname!==Ue.doc.location.pathname?g:Ue.doc)?.getElementById(p);if(!v)continue;s.add(p);const m=v.cloneNode(!0);a.append(m),o(m)}};o(t);for(const u of t.querySelectorAll("image")){const h=u.getAttribute("href")??u.getAttribute("xlink:href")??"";if(!h||h.startsWith("data:"))continue;const d=Ja(new URL(h,Ue.doc.baseURI).href);d&&u.setAttribute("href",d)}a.childNodes.length&&t.prepend(a);const l=[...n.querySelectorAll("text,tspan")].flatMap(u=>Kd(u));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/Kt(n)} ${e.h/Kt(n)}`);const c=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*c)),t.setAttribute("height",String(e.h*c)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=Fe(n).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function hs(n){const e=(r,a)=>r.filter((s,o)=>o===0||s.y-r[o-1].y>a),t=e(n.sort((r,a)=>r.y-a.y),8),i=t.slice(1).map((r,a)=>r.y-t[a].y).sort((r,a)=>r-a);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}class us{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement;const i=(t.scroller?e.querySelector(t.scroller):null)??this.find();this.inner=!!i&&i!==e.documentElement&&i!==e.body,this.root=this.inner?i:e.body}doc;root;inner;win;page;find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let r=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+200||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!r||a.scrollHeight>r.scrollHeight)&&(r=a);return r}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function Jl(n,e){const t=[...n.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),yn(e)])}}const yn=n=>new Promise(e=>setTimeout(e,n));function Jd(n,e){const{innerWidth:t,innerHeight:i}=n.defaultView;let r=0;for(const a of(e&&n.querySelector(e)||n.body).querySelectorAll("*")){const s=a.scrollHeight-a.clientHeight;s<=r||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(n.defaultView.getComputedStyle(a).overflowY)&&(r=s)}return r}class Qd{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:r}=this.settings,a=await Promise.all(e.map(async s=>{const{at:o,name:l,open:c,settings:u={}}=typeof s=="string"?{at:s}:s,h=document.createElement("iframe");h.setAttribute("scrolling","no"),h.setAttribute("aria-hidden","true"),h.tabIndex=-1,h.dataset.curved3dPage="",h.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const d=new Promise(v=>h.addEventListener("load",v,{once:!0}));h.src=o,this.host.append(h),await Promise.race([d,yn(9e3)]);const p=h.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(o),h.remove(),null;if(await Promise.race([p.fonts.ready,yn(1500)]),await Promise.all([yn(350),Jl(p,2500)]),c){const v=p.querySelector(c);v?v.click():this.missing.push(`${o} ${c}`),await yn(1400)}let g=0;for(let v=0;v<3;v++){const m=Jd(p,u.content);if(m<8||g>6e3)break;g+=m,h.style.height=`${window.innerHeight+g}px`,await yn(500)}return{frame:h,more:g,name:l??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:r,...u}}}));this.joined=a.filter(s=>s!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:r}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!r.length,name:i.name}];return r.forEach(({frame:s,name:o,settings:l},c)=>{const u=s.contentDocument;a.push({doc:u,scroller:new us(u,l),settings:l,first:!1,last:c===r.length-1,name:o})}),kd(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const Ql=33,ep=300,ec=4,ds=8,tp=24e6,ps=()=>window.ImageDecoder;class ip{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>tp)throw new Error;const r=this.decoder=new(ps())({data:i,type:"image/gif"});if(await Promise.all([r.tracks.ready,r.completed]),this.count=r.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:r}=this;r.width!==i.displayWidth&&([r.width,r.height]=[i.displayWidth,i.displayHeight]);const a=r.getContext("2d");a.clearRect(0,0,r.width,r.height),a.drawImage(i,0,0);const s=(i.duration??0)/1e3;this.due=performance.now()+(s>10?s:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class np{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||Wr(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!ps()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),r=[];for(const a of e.filter(s=>s.next<=t).sort((s,o)=>s.next-o.next)){if(performance.now()-i>ec)break;const{op:s}=a;if(!s.live){let l=this.reels.get(s.src);l||this.reels.set(s.src,l=new ip(s.src)),l.dead?a.next=1/0:l.turn(t)&&(a.time=t,a.paint({...s,src:"",live:l.canvas}),a.next=t+a.cost*ds);continue}if(s.live.tagName==="CANVAS"){r.push(a);continue}const o=s.live;a.next=t+Math.max(Ql,a.cost*ds),!(o.readyState<2||a.ready&&o.currentTime===a.time)&&(a.time=o.currentTime,a.paint(s))}!r.length||this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const a=performance.now();for(const s of r){if(performance.now()-a>ec)break;const o=performance.now(),l=pd(s.op.live,!s.ready);s.rest=l?0:s.rest+1,s.next=o+(s.rest>6?ep:Math.max(Ql,s.cost*ds)),l&&s.paint(s.op)}})))}}async function fs(n,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=n;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function rp(n){try{const e=await fetch(n,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await fs(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function ap(n){const e=ps();if(!e)return null;try{const t=await fetch(n,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const r=i.tracks.selectedTrack?.frameCount??1,{image:a}=await i.decode({frameIndex:Math.floor((r-1)*.6)}),s=Object.assign(document.createElement("canvas"),{width:a.displayWidth,height:a.displayHeight});s.getContext("2d").drawImage(a,0,0),a.close(),i.close();const o=await new Promise(l=>s.toBlob(l));return o&&await fs(URL.createObjectURL(o),!1)}catch{return null}}class sp{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const r=fd(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const a=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&a.add(l.src);for(const c of l.masks??[])c.src&&!this.found.has(c.src)&&a.add(c.src)}if(!a.size)return void await r;let s=!0;const o=Promise.all([...a].map(l=>{let c=this.coming.get(l);return c||this.coming.set(l,c=this.fetch(l)),c.then(()=>{s||i(l)})}));await Promise.race([o,new Promise(l=>setTimeout(l,t))]),s=!1,await r}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await ap(e):null)??await fs(e,t)??(t?await rp(e):null);if(i&&await fp(e,i)&&ac.add(i),this.found.set(e,i),i)return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const r=(this.tries.get(e)??0)+1;this.tries.set(e,r),r<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(r-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let r=null;try{i.drawImage(e,0,0,24,24);const[a,...s]=[[1,1],[22,1],[1,22],[22,22]].map(([o,l])=>[...i.getImageData(o,l,1,1).data]);s.every(o=>o.every((l,c)=>Math.abs(l-a[c])<8))&&(r=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,r),r}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const r=24,a=document.createElement("canvas");a.width=a.height=r;const s=a.getContext("2d",{willReadFrequently:!0});let o=!1;try{s.drawImage(i,0,0,r,r);const{data:l}=s.getImageData(0,0,r,r),c=(h,d)=>l[(d*r+h)*4+3]<128,u=[0,r-1].flatMap(h=>[0,r-1].map(d=>[...l.slice((h*r+d)*4,(h*r+d)*4+4)]));u.every(h=>h[3]>250&&h.every((d,p)=>Math.abs(d-u[0][p])<5))&&this.grounds.set(e,[u[0][0]/255,u[0][1]/255,u[0][2]/255]),o=[c(1,1),c(r-2,1),c(1,r-2),c(r-2,r-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const ms=n=>{const e=/blur\(([\d.]+)px\)/.exec(n.filter),t=e?Number(e[1])*3:0,i=n.turn?Math.max(n.w,n.h):0;return t+i+(n.kind==="shadow"?n.blur*1.5+Math.abs(n.spread)+Math.max(Math.abs(n.dx),Math.abs(n.dy)):0)},Ji=(n,e)=>{const t=ms(n);return n.x-t>e.x+e.w||n.x+n.w+t<e.x||n.y-t>e.y+e.h||n.y+n.h+t<e.y?!1:!n.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||n.x-t>=i.x+i.w||n.x+n.w+t<=i.x||n.y-t>=i.y+i.h||n.y+n.h+t<=i.y))};function gs(n,e,t,i,r,a){n.width=Math.round(e.w*t),n.height=Math.round(e.h*t);const s=n.getContext("2d",{alpha:!1});s.fillStyle=r,s.fillRect(0,0,n.width,n.height),s.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),s.translate(-e.x,-e.y),Zn(s);for(const o of i)Ji(o,e)&&Qi(s,o,t,a)}function Zn(n){n.imageSmoothingQuality="high",n.textBaseline="alphabetic"}function op(n,e,t,i){const r=n.getTransform(),a=ms(e)+1,[s,o]=[Math.max(0,Math.floor(r.a*(e.x-a)+r.e)),Math.max(0,Math.floor(r.d*(e.y-a)+r.f))],l=Math.min(n.canvas.width,Math.ceil(r.a*(e.x+e.w+a)+r.e))-s,c=Math.min(n.canvas.height,Math.ceil(r.d*(e.y+e.h+a)+r.f))-o;if(l<=0||c<=0)return;const u=()=>{const d=Object.assign(document.createElement("canvas"),{width:l,height:c}).getContext("2d");return Zn(d),d.setTransform(r.a,0,0,r.d,r.e-s,r.f-o),d},h=u();Qi(h,{...e,masks:void 0,blend:""},t,i);for(const d of e.masks){const p=u();d.turn&&tc(p,d,d.turn),p.beginPath(),Vt(p,d,d.r);const{hole:g}=d;if(g){const v={x:d.x+g.l,y:d.y+g.t,w:d.w-g.l-g.r,h:d.h-g.t-g.b};Vt(p,v,d.r.map(m=>Math.max(0,m-g.t))),p.fill("evenodd")}else{p.clip();const v=d.src?i.get(d.src):null;if(d.src&&!v)return;try{vs(p,d,v?rc(v,d):null,d.fit,t,(m,f)=>v?m.drawImage(v,f.x,f.y,f.w,f.h):nc(m,d.paint,f,f))}catch{continue}}h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in",h.drawImage(p.canvas,0,0)}n.save(),n.setTransform(1,0,0,1,0,0),e.blend&&(n.globalCompositeOperation=e.blend),n.drawImage(h.canvas,s,o),n.restore()}function Qi(n,e,t,i){if(e.masks?.length)return op(n,e,t,i);n.save();try{for(const r of e.clips){const a=ms(e);!r.path&&!r.turn&&r.r.every(s=>!s)&&e.x-a>=r.x-.5&&e.y-a>=r.y-.5&&e.x+e.w+a<=r.x+r.w+.5&&e.y+e.h+a<=r.y+r.h+.5||n.clip(lp(r))}n.globalAlpha=e.alpha,e.blend&&(n.globalCompositeOperation=e.blend),e.filter&&"filter"in n&&(n.filter=e.filter.replace(/(-?[\d.]+)px/g,(r,a)=>`${Number(a)*t}px`)),e.turn&&tc(n,e,e.turn),pp(n,e,t,i)}catch{}n.restore()}function tc(n,e,[t,i,r,a]){const[s,o]=[e.x+e.w/2,e.y+e.h/2];n.transform(t,i,r,a,s-t*s-r*o,o-i*s-a*o)}function Vt(n,{x:e,y:t,w:i,h:r},a){a.every(s=>s<=0)?n.rect(e,t,i,r):n.roundRect(e,t,Math.max(0,i),Math.max(0,r),a.map(s=>Math.max(0,s)))}function lp(n){const e=new Path2D;if(n.path?cp(e,n):Vt(e,n,n.r),!n.turn)return e;const[t,i,r,a]=n.turn,[s,o]=[n.x+n.w/2,n.y+n.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,r,a,s-t*s-r*o,o-i*s-a*o])),l}const St=(n,e)=>{let t=0,i=!1;for(const[,r,a,s]of n.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=s==="%"?Number(a)/100*e:Number(a);t+=r.startsWith("-")?-o:o,i=!0}return i?t:e/2};function cp(n,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")Zt(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((r,a)=>{const[s,o]=hi(r),l=[e.x+St(s,e.w),e.y+St(o,e.h)];a?n.lineTo(...l):n.moveTo(...l)}),n.closePath();else if(t==="circle"||t==="ellipse"){const[r,a="50% 50%"]=i.split(/\s*at\s*/),[s,o="50%"]=hi(a),[l,c]=[e.x+St(s,e.w),e.y+St(o,e.h)],[u,h=u]=hi(r),d=Math.min(l-e.x,e.x+e.w-l,c-e.y,e.y+e.h-c),p=(v,m)=>!v||/closest|farthest/.test(v)?d:St(v,m),g=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;n.ellipse(l,c,p(u,g||e.w),p(h,g||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[r,a]=i.split(/\s*round\s*/),[s,o=s,l=s,c=o]=hi(r),u={x:e.x+St(c,e.w),y:e.y+St(s,e.h),w:0,h:0};u.w=e.x+e.w-St(o,e.w)-u.x,u.h=e.y+e.h-St(l,e.h)-u.y;const h=a?Math.min(St(hi(a)[0],Math.min(e.w,e.h)),u.w/2,u.h/2):0;Vt(n,u,[h,h,h,h])}else t==="path"?n.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):n.rect(e.x,e.y,e.w,e.h)}function hi(n){const e=[];let t=0,i="";for(const r of n.trim())r==="("&&t++,r===")"&&t--,/\s/.test(r)&&!t?(i&&e.push(i),i=""):i+=r;return i&&e.push(i),e}function hp(n,e,t){let[i,r]=[n.w,n.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const h=t.size==="cover"?Math.max(n.w/e.w,n.h/e.h):Math.min(n.w/e.w,n.h/e.h);[i,r]=[e.w*h,e.h*h]}}else{const[h,d="auto"]=hi(t.size||"auto"),[p,g]=[h==="auto",d==="auto"];i=p?e?.w??n.w:St(h,n.w),r=g?e?.h??n.h:St(d,n.h),p&&!g&&a&&(i=r*a),g&&!p&&a&&(r=i/a)}const s=(h,d,p)=>{const g={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[h]??h;let v=0;for(const[,m,f,x]of g.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const b=x==="%"?Number(f)/100*(d-p):Number(f);v+=m.startsWith("-")?-b:b}return v},[o,l="center"]=hi(t.position||"0% 0%"),[c,u=c]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:n.x+s(o,n.w,i),y:n.y+s(l,n.h,r),w:i,h:r,rx:c!=="no-repeat",ry:u!=="no-repeat"}}function vs(n,e,t,i,r,a){const s=hp(e,t,i);if(s.w<.5||s.h<.5)return;if(s.x<=e.x+.5&&s.y<=e.y+.5&&s.x+s.w>=e.x+e.w-.5&&s.y+s.h>=e.y+e.h-.5||!s.rx&&!s.ry)return a(n,s);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(s.w*r))),o.height=Math.max(1,Math.min(4096,Math.round(s.h*r)));const l=o.getContext("2d");Zn(l),l.scale(o.width/s.w,o.height/s.h),a(l,{x:0,y:0,w:s.w,h:s.h});const c=n.createPattern(o,s.rx&&s.ry?"repeat":s.rx?"repeat-x":"repeat-y");c.setTransform(new DOMMatrix([s.w/o.width,0,0,s.h/o.height,s.x,s.y])),n.fillStyle=c,n.fillRect(e.x,e.y,e.w,e.h)}function ic(n,e,{x:t,y:i,w:r,h:a}){const[,s,o,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const c=Zt(l),u=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let h="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(c[0])||!u.test(c[0]))&&(h=c.shift()),h=h.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,p;if(o==="linear"){let b=Math.PI;const M=/(-?[\d.]+)(deg|turn|rad)/.exec(h);if(M)b=Number(M[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[M[2]];else if(h.startsWith("to ")){const[T,A,L,U]=["right","left","top","bottom"].map(q=>h.includes(q)),F=T||A,D=L||U,k=F&&D?Math.atan2(a,r):0;F&&D?b=L?T?k:-k:T?Math.PI-k:Math.PI+k:b=T?Math.PI/2:A?-Math.PI/2:L?0:Math.PI}const[y,w]=[Math.sin(b),-Math.cos(b)];p=Math.abs(r*y)+Math.abs(a*w)||1;const[E,_]=[t+r/2,i+a/2];d=T=>n.createLinearGradient(E-y*p/2,_-w*p/2,E+y*p*(T-.5),_+w*p*(T-.5))}else{const[b,M="50% 50%"]=h.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),y=A=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[A]??A,[w,E="50%"]=hi(M).map(y),[_,T]=[t+St(w,r),i+St(E,a)];if(o==="conic"){const A=/from (-?[\d.]+)(deg|turn|rad)/.exec(h),L=A?Number(A[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[A[2]]:0;p=360,d=()=>n.createConicGradient(L-Math.PI/2,_,T)}else{const[A,L,U,F]=[_-t,t+r-_,T-i,i+a-T].map(Math.abs),D=/circle/.test(b)||/^[\d.]+px$/.test(b.trim())&&!/ellipse/.test(b);let[k,q]=[0,0];const z=b.includes("closest")?Math.min:Math.max;if(/side/.test(b))[k,q]=D?[z(A,L,U,F),z(A,L,U,F)]:[z(A,L),z(U,F)];else if(/\d/.test(b)){const[P,N=P]=hi(b.replace(/circle|ellipse/,""));[k,q]=[St(P,r),St(N,D?r:a)]}else{const[P,N]=[z(A,L),z(U,F)];[k,q]=D?[Math.hypot(P,N),Math.hypot(P,N)]:[P*Math.SQRT2,N*Math.SQRT2]}p=k||1;const C=q/(k||1);d=P=>Object.assign(n.createRadialGradient(_,T,0,_,T,Math.max(.01,p*P)),{squash:{cy:T,by:C}})}}const g=[];for(const b of c){const M=hi(b),y=M.filter(E=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(E)).map(E=>{const _=/(-?[\d.]+)(turn|rad)/.exec(E);return _?Number(_[1])*(_[2]==="turn"?1:1/(Math.PI*2)):St(E.replace("deg","px"),p)/p}),w=M.find(E=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(E));if(w){y.length||g.push({color:w,at:null});for(const E of y)g.push({color:w,at:E})}}if(!g.length)return"transparent";g[0].at??=0,g[g.length-1].at??=1;let v=-1/0;for(const b of g)b.at!==null&&(v=b.at=Math.max(b.at,v));for(let b=1;b<g.length;b++){if(g[b].at!==null)continue;let M=b;for(;g[M].at===null;)M++;const[y,w]=[g[b-1].at,g[M].at];for(let E=b;E<M;E++)g[E].at=y+(w-y)*(E-b+1)/(M-b+1)}let m=g;if(s){const b=m[m.length-1].at-m[0].at;if(b>5e-4){const M=m;m=[];for(let y=Math.floor(-M[0].at/b)-1;y*b<=1+b&&m.length<3e3;y++)for(const w of M)m.push({color:w.color,at:w.at+y*b});m=m.filter((y,w)=>(m[w+1]?.at??1)>=0&&(m[w-1]?.at??0)<=1)}}const f=o==="conic"?1:Math.max(1,m[m.length-1].at),x=d(f);return m.forEach((b,M)=>{let{color:y}=b;if(lt(y)){const w=m[M-1]&&!lt(m[M-1].color)?m[M-1]:m.slice(M+1).find(E=>!lt(E.color));y=w?up(w.color):"rgba(0,0,0,0)"}x.addColorStop(Math.min(1,Math.max(0,b.at/f)),y)}),x}const up=n=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(n);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${n} r g b / 0)`};function nc(n,e,t,i){const r=ic(n,e,t),a=r.squash;if(n.fillStyle=r,!a||Math.abs(a.by-1)<.001)return n.fillRect(i.x,i.y,i.w,i.h);const{cy:s,by:o}=a;o<5e-4||(n.save(),n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip(),n.transform(1,0,0,o,0,s-o*s),n.fillRect(i.x,s+(i.y-s)/o,i.w,i.h/o),n.restore())}function dp(n,e){if(n.turn||n.kind!=="fill"&&n.kind!=="image"||n.w<24||n.h<24||n.r.some(a=>a>0))return n;const t=a=>Math.round(a*e)/e,[i,r]=[t(n.x),t(n.y)];return{...n,x:i,y:r,w:t(n.x+n.w)-i,h:t(n.y+n.h)-r}}function pp(n,e,t,i){const r=dp(e,t),{x:a,y:s,w:o,h:l}=r;switch(r.kind){case"fill":return r.paint.includes("gradient(")?(n.beginPath(),Vt(n,r,r.r),n.clip(),vs(n,r,null,r.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(c,u)=>nc(c,r.paint,u,u))):(n.fillStyle=r.paint,n.beginPath(),Vt(n,r,r.r),n.fill());case"shadow":{const{spread:c,inset:u}=r,h=r.blur*2+Math.abs(r.dx)+Math.abs(r.dy)+Math.abs(c)+40,d=Math.ceil(r.w+h*4);n.shadowColor=r.color,n.shadowBlur=r.blur*t;const p=n.getTransform();n.shadowOffsetX=p.a*(r.dx+d)+p.c*r.dy,n.shadowOffsetY=p.b*(r.dx+d)+p.d*r.dy,n.fillStyle="#000";const g=new Path2D,v=_=>r.blur?_:Math.round(_*t)/t,[m,f]=[v(r.x),v(r.y)],[x,b]=[v(r.x+r.w)-m,v(r.y+r.h)-f];Vt(g,{x:m,y:f,w:x,h:b},r.r);const M=new Path2D,y=u?-c:c,w={x:m-y-d,y:f-y,w:x+y*2,h:b+y*2};if(w.w<=0||w.h<=0)return;const E=r.r.map(_=>_>0?Math.max(0,_+y):0);return u?(n.clip(g),M.rect(w.x-h,w.y-h,w.w+h*2,w.h+h*2),Vt(M,w,E),n.fill(M,"evenodd")):(g.rect(m-h,f-h,x+h*2,b+h*2),n.clip(g,"evenodd"),Vt(M,w,E),n.fill(M))}case"ring":{const c=new Path2D;Vt(c,r,r.r);const u=r.width;return o>u*2&&l>u*2&&Vt(c,{x:a+u,y:s+u,w:o-u*2,h:l-u*2},r.r.map(h=>Math.max(0,h-u))),n.fillStyle=r.color,n.fill(c,"evenodd")}case"sides":{const[c,u,h,d]=r.sides.map(m=>m.width),[p,g]=[a+o,s+l],v=[[[a,s],[p,s],[p-u,s+c],[a+d,s+c]],[[p,s],[p,g],[p-u,g-h],[p-u,s+c]],[[p,g],[a,g],[a+d,g-h],[p-u,g-h]],[[a,g],[a,s],[a+d,s+c],[a+d,g-h]]];r.sides.forEach((m,f)=>{if(m.width){if(m.style==="dashed"||m.style==="dotted"){const x=m.width/2,b=[[a,s+x,p,s+x],[p-x,s,p-x,g],[a,g-x,p,g-x],[a+x,s,a+x,g]][f];return n.strokeStyle=m.color,n.lineWidth=m.width,n.lineCap=m.style==="dotted"&&m.width>1.5?"round":"butt",n.setLineDash(m.style==="dotted"?m.width>1.5?[.01,m.width*2]:[m.width,m.width]:[Math.max(3,m.width*2),Math.max(3,m.width*2)]),n.beginPath(),n.moveTo(b[0],b[1]),n.lineTo(b[2],b[3]),n.stroke()}n.fillStyle=m.color,n.beginPath(),v[f].forEach(([x,b],M)=>M?n.lineTo(x,b):n.moveTo(x,b)),n.fill()}});return}case"image":{const c=r.live?cd(r.live):i.get(r.src);if(!c||r.live&&!Wr(r.live))return;n.beginPath(),Vt(n,r,r.r),n.clip();const u=r.live?{w:r.live.videoWidth||r.live.width,h:r.live.videoHeight||r.live.height}:rc(c,r);return vs(n,r,u,r.fit,t,(h,d)=>h.drawImage(c,d.x,d.y,d.w,d.h))}case"text":{if(n.font=r.font,"letterSpacing"in n&&(n.letterSpacing=r.spacing),n.direction=r.rtl?"rtl":"ltr",n.textAlign="left",n.fillStyle=r.over?ic(n,r.paint,r.over):r.paint,r.stroke&&(n.strokeStyle=r.stroke.color,n.lineWidth=r.stroke.width,n.lineJoin="miter",n.miterLimit=4,n.strokeText(r.text,a,r.baseline)),r.places)[...r.text].forEach((c,u)=>n.fillText(c,a+r.places[u],r.baseline));else if("letterSpacing"in n||r.spacing==="0px")n.fillText(r.text,a,r.baseline);else{let c=a;for(const u of r.text)n.fillText(u,c,r.baseline),c+=n.measureText(u).width+parseFloat(r.spacing)}for(const c of r.lines)n.fillStyle=c.color,n.fillRect(a,c.y,c.w??o,c.h)}}}const rc=(n,e)=>{const{naturalWidth:t,naturalHeight:i}=n;if(!t)return{w:e.w,h:e.h};const r=ac.has(n)?Math.min(e.w/t,e.h/i):1;return{w:t*r,h:i*r}},ac=new WeakSet;async function fp(n,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(n))return!1;const[t,...i]=n.startsWith("data:")?n.split(","):[];let r=null;try{r=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(n).then(s=>s.ok?s.text():null)}catch{r=t?i.join(","):null}const a=r&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(r)?.[0];return!!a&&/\sviewBox\s*=/.test(a)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(a)}const mp=n=>xs.get(n)===!1||gp(n);function gp(n){const{currentSrc:e,crossOrigin:t}=n;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const xs=new WeakMap;function Wr(n){let e=xs.get(n);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(n,0,0,1,1);const[,,,r]=i.getImageData(0,0,1,1).data;if("readyState"in n&&!r)return!1;e=!0}catch{e=!1}xs.set(n,e)}return e}function sc(n,{items:e,w:t,h:i},r,a){n.width=Math.ceil(t*r),n.height=Math.ceil(i*r);const s=n.getContext("2d");Zn(s);for(const{cut:o,x:l,y:c,pad:u}of e){const{op:h}=o;s.setTransform(n.width/t,0,0,n.height/i,0,0),s.beginPath(),s.save(),s.rect(l,c,h.w+u*2,h.h+u*2),s.clip(),s.translate(l+u-h.x,c+u-h.y),Qi(s,{...h,clips:h.clips.filter(d=>!!d.path)},r,a),s.restore()}}const vp=9,xp=40,oc=(n,e,t=0)=>n.x<e.x+e.w+t&&n.x+n.w+t>e.x&&n.y<e.y+e.h+t&&n.y+n.h+t>e.y,_s=(n,e)=>{const[t,i]=[Math.max(n.x,e.x),Math.max(n.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(n.x+n.w,e.x+e.w)-t),h:Math.max(0,Math.min(n.y+n.h,e.y+e.h)-i)}},_p=(n,e)=>{const[t,i]=[Math.min(n.x,e.x),Math.min(n.y,e.y)];return{x:t,y:i,w:Math.max(n.x+n.w,e.x+e.w)-t,h:Math.max(n.y+n.h,e.y+e.h)-i}};function lc({x:n,y:e,w:t,h:i},r){const a=Math.min(t,i)/2,[s,o,l,c]=r.map(h=>Math.min(h,a)),u=h=>+h.toFixed(1);return`M${u(n+s)} ${u(e)}H${u(n+t-o)}A${u(o)} ${u(o)} 0 0 1 ${u(n+t)} ${u(e+o)}V${u(e+i-l)}A${u(l)} ${u(l)} 0 0 1 ${u(n+t-l)} ${u(e+i)}H${u(n+c)}A${u(c)} ${u(c)} 0 0 1 ${u(n)} ${u(e+i-c)}V${u(e+s)}A${u(s)} ${u(s)} 0 0 1 ${u(n+s)} ${u(e)}Z`}function yp(n,e){if(n.kind!=="image"||n.w<24||n.h<24||n.alpha<.5||n.turn||n.blend||n.masks)return!1;const{live:t}=n;if(!t)return/^https?:/.test(n.src)&&e.has(n.src)&&!e.get(n.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!Wr(i)&&mp(i)}function Mp({ops:n,solids:e,cuts:t},i){const r=[];return n.forEach((a,s)=>{if(r.length>=xp||!yp(a,i))return;const o=a.clips.reduce((x,b)=>b.turn?x:_s(x,b),a);if(o.w<24||o.h<24)return;const l=e.filter(x=>o.x>=x.x-2&&o.y>=x.y-2&&o.x+o.w<=x.x+x.w+2&&o.y+o.h<=x.y+x.h+2),c=Math.max(0,...l.map(x=>x.top)),u=[a.r,...a.clips.filter(x=>Math.abs(x.x-o.x)+Math.abs(x.y-o.y)+Math.abs(x.w-o.w)+Math.abs(x.h-o.h)<8).map(x=>x.r),...l.filter(x=>Math.abs(x.w-o.w)+Math.abs(x.h-o.h)<12).map(x=>typeof x.r=="number"?[x.r,x.r,x.r,x.r]:x.r)],h=[0,1,2,3].map(x=>Math.max(...u.map(b=>b[x]))),d=x=>oc(x,o)&&x.w*x.h<o.w*o.h*.5,p=x=>x.kind==="fill"&&x.w>o.w*.9&&(x.paint.includes("gradient(")||!x.paint.startsWith("rgb(")),g=[...n.slice(s+1).filter(x=>x.kind!=="shadow"&&x.alpha>.1&&!x.mover&&d(x)&&!p(x)).map(x=>x.clips.reduce((b,M)=>M.turn?b:_s(b,M),x)).filter(x=>x.w>1&&x.h>1),...e.filter(x=>x.top>c+.1&&d(x)),...t.filter(x=>d(x.op)).map(x=>x.op)],v=[];for(const x of g){let b=_s({x:x.x-5,y:x.y-3,w:x.w+10,h:x.h+6},o);for(let M=0;M<v.length;M++)oc(v[M],b,2)&&(b=_p(b,v[M]),v.splice(M,1),M=-1);b.w>0&&b.h>0&&v.push(b)}if(v.reduce((x,b)=>x+b.w*b.h,0)>o.w*o.h*.6)return;const m=x=>({...x,x:x.x-a.x,y:x.y-a.y}),f=[lc(m(o),h),...v.map(x=>{const b=e.some(M=>Math.abs(M.w-M.h)<4&&(typeof M.r=="number"?M.r:M.r[0])>M.w*.4&&Math.abs(M.x+M.w/2-x.x-x.w/2)<4&&Math.abs(M.y+M.h/2-x.y-x.h/2)<6&&x.w<M.w+14)?x.w/2:6;return lc(m(x),[b,b,b,b])})].join("");r.push({op:a,box:o,h:c,outline:f,key:`${a.live?a.live.currentSrc:a.src} ${Math.round(a.x)} ${Math.round(a.w)} ${Math.round(a.h)}`})}),r}class wp{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=bd}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,r=document.createElement(i?"video":"img"),a=document.createElement("div"),s={frame:a,own:r,twin:e,seen:0,ready:!1},{size:o,position:l}=t.fit;if(r.style.objectFit=/cover|contain/.exec(o)?.[0]??(o.startsWith("100%")?"fill":"none"),r.style.objectPosition=l,i){const c=r;Object.assign(c,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),c.addEventListener("loadeddata",()=>s.ready=!0)}else r.addEventListener("load",()=>s.ready=!0),r.src=t.src;return a.append(r),this.room.append(a),s}draw({scan:e,path:t,scroll:i,open:r}){const a=performance.now(),s=Math.min(50,a-this.last);if(this.last=a,e!==this.of||a-this.looked>700){this.of=e,this.looked=a,this.twins=r>.98?Mp(e,this.pictures):this.twins;const l=new Set(this.twins.map(c=>c.key));for(const[c,u]of this.prints)l.has(c)||this.drop(c,u)}let o=0;for(const l of this.twins){const{op:c,box:u,h,key:d}=l,p=u.y+u.h>i+t.top&&u.y<i+t.bottom;let g=this.prints.get(d);const v=!!c.live;if(v&&p&&o++,!p||v&&o>vp){g&&(g.frame.style.visibility="hidden",g.seen=0,v&&g.own.pause());continue}g||this.prints.set(d,g=this.make(l));const{style:m}=g.frame;(g.twin.outline!==l.outline||!m.clipPath)&&(m.width=`${c.w}px`,m.height=`${c.h}px`,m.clipPath=`path(evenodd, "${l.outline}")`),g.twin=l;const f=g.own;v&&!this.still&&f.paused&&f.play().catch(()=>{}),g.seen=g.ready&&r>.98?Math.min(1,g.seen+s/260):r<1?Math.max(0,g.seen-s/120):g.seen,m.opacity=(g.seen*c.alpha).toFixed(3),m.visibility=g.seen>0?"visible":"hidden";const[x,b]=[Math.max(c.y,i+t.top-60),Math.min(c.y+c.h,i+t.bottom+60)],M=(y,w)=>t.project(y-e.width/2,w-i,h);m.transform=Bl(c.w,x-c.y,b-x,[M(c.x,x),M(c.x+c.w,x),M(c.x+c.w,b),M(c.x,b)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const ys="186",Sp=0,cc=1,bp=2,Xr=1,Ep=2,Jn=3,en=0,Nt=1,Ft=2,Ri=0,Qn=1,hc=2,uc=3,dc=4,er=5,ui=100,Tp=101,Rp=102,Ap=103,Cp=104,Pp=200,Ai=201,Lp=202,Ip=203,pc=204,di=205,Up=206,Np=207,Dp=208,Op=209,Fp=210,kp=211,Bp=212,zp=213,Hp=214,Ms=0,ws=1,Ss=2,tr=3,bs=4,Es=5,Ts=6,Rs=7,fc=0,Gp=1,Vp=2,pi=0,mc=1,gc=2,vc=3,xc=4,_c=5,yc=6,Mc=7,wc=300,tn=301,Mn=302,As=303,Cs=304,qr=306,Ps=1e3,Ci=1001,Ls=1002,bt=1003,Wp=1004,jr=1005,Mt=1006,Is=1007,Pi=1008,Wt=1009,Sc=1010,bc=1011,ir=1012,Us=1013,fi=1014,mi=1015,gi=1016,Ns=1017,Ds=1018,nr=1020,Ec=35902,Tc=35899,Rc=1021,Ac=1022,ei=1023,Li=1026,nn=1027,Cc=1028,Os=1029,rn=1030,Fs=1031,ks=1033,$r=33776,Yr=33777,Kr=33778,Zr=33779,Bs=35840,zs=35841,Hs=35842,Gs=35843,Vs=36196,Ws=37492,Xs=37496,qs=37488,js=37489,Jr=37490,$s=37491,Ys=37808,Ks=37809,Zs=37810,Js=37811,Qs=37812,eo=37813,to=37814,io=37815,no=37816,ro=37817,ao=37818,so=37819,oo=37820,lo=37821,co=36492,ho=36494,uo=36495,po=36283,fo=36284,Qr=36285,mo=36286,Xp=3200,Pc=0,qp=1,Gi="",Xt="srgb",rr="srgb-linear",ea="linear",tt="srgb",go=7680,Lc=7682,Ic=514,jp=519,$p=512,Yp=513,Kp=514,vo=515,Zp=516,Jp=517,xo=518,Qp=519,ef=35044,wn="300 es",vi=2e3,ta=2001;function tf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nf(){const n=ia("canvas");return n.style.display="block",n}const Uc={};function Nc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Dc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=Dc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Dc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Sn(...n){const e=n.join(" ");e in Uc||(Uc[e]=!0,Ne(...n))}function rf(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const af={[Ms]:ws,[Ss]:Ts,[bs]:Rs,[tr]:Es,[ws]:Ms,[Ts]:Ss,[Rs]:bs,[Es]:tr};class an{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_o=Math.PI/180,yo=180/Math.PI;function ar(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function sf(n,e){return(n%e+e)%e}function Mo(n,e,t){return(1-t)*n+t*e}function sr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class qe{static{qe.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=a[s+0],p=a[s+1],g=a[s+2],v=a[s+3];if(h!==v||l!==d||c!==p||u!==g){let m=l*d+c*p+u*g+h*v;m<0&&(d=-d,p=-p,g=-g,v=-v,m=-m);let f=1-o;if(m<.9995){const x=Math.acos(m),b=Math.sin(x);f=Math.sin(f*x)/b,o=Math.sin(o*x)/b,l=l*f+d*o,c=c*f+p*o,u=u*f+g*o,h=h*f+v*o}else{l=l*f+d*o,c=c*f+p*o,u=u*f+g*o,h=h*f+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=a[s],d=a[s+1],p=a[s+2],g=a[s+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(a/2),d=l(i/2),p=l(r/2),g=l(a/2);switch(s){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{static{K.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+l*c+s*h-o*u,this.y=i+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wo=new K,Oc=new bn;class ke{static{ke.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],v=r[0],m=r[3],f=r[6],x=r[1],b=r[4],M=r[7],y=r[2],w=r[5],E=r[8];return a[0]=s*v+o*x+l*y,a[3]=s*m+o*b+l*w,a[6]=s*f+o*M+l*E,a[1]=c*v+u*x+h*y,a[4]=c*m+u*b+h*w,a[7]=c*f+u*M+h*E,a[2]=d*v+p*x+g*y,a[5]=d*m+p*b+g*w,a[8]=d*f+p*M+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,d=o*l-u*a,p=c*a-s*l,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const So=new ke,Fc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const n={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===tt&&(r.r=Ii(r.r),r.g=Ii(r.g),r.b=Ii(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===tt&&(r.r=En(r.r),r.g=En(r.g),r.b=En(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Sn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Sn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rr]:{primaries:e,whitePoint:i,transfer:ea,toXYZ:Fc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:Fc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}const Xe=of();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function En(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Tn;class lf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tn===void 0&&(Tn=ia("canvas")),Tn.width=e.width,Tn.height=e.height;const r=Tn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Tn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ia("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ii(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cf=0;class bo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Eo(r[s].image)):a.push(Eo(r[s]))}else a=Eo(r);i.url=a}return t||(e.images[this.uuid]=i),i}}function Eo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let hf=0;const To=new K;class Ct extends an{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,i=Ci,r=Ci,a=Mt,s=Pi,o=ei,l=Wt,c=Ct.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ar(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null,Ct.DEFAULT_MAPPING=wc,Ct.DEFAULT_ANISOTROPY=1;class Qe{static{Qe.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a;const s=e.elements,o=s[0],l=s[4],c=s[8],u=s[1],h=s[5],d=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(l-u)<.01&&Math.abs(c-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(c+p)<.1&&Math.abs(d+g)<.1&&Math.abs(o+h+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const f=(o+1)/2,x=(h+1)/2,b=(v+1)/2,M=(l+u)/4,y=(c+p)/4,w=(d+g)/4;return f>x&&f>b?f<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(f),r=M/i,a=y/i):x>b?x<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),i=M/r,a=w/r):b<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),i=y/a,r=w/a),this.set(i,r,a,t),this}let m=Math.sqrt((g-d)*(g-d)+(c-p)*(c-p)+(u-l)*(u-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(c-p)/m,this.z=(u-l)/m,this.w=Math.acos((o+h+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends an{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},a=new Ct(r),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends uf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Bc extends Ct{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Ct{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class dt{static{dt.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,l,c,u,h,d,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,h,d,p,g,v,m)}set(e,t,i,r,a,s,o,l,c,u,h,d,p,g,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Rn.setFromMatrixColumn(e,0).length(),a=1/Rn.setFromMatrixColumn(e,1).length(),s=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const d=s*u,p=s*h,g=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=s*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,v=c*h;t[0]=d+v*o,t[4]=g*o-p,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,v=c*h;t[0]=d-v*o,t[4]=-s*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*u,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const d=s*u,p=s*h,g=o*u,v=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const d=s*l,p=s*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+p,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-v*h}else if(e.order==="XZY"){const d=s*l,p=s*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=s*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pf,e,ff)}lookAt(e,t,i){const r=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Vi.crossVectors(i,kt),Vi.lengthSq()===0&&(Math.abs(i.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Vi.crossVectors(i,kt)),Vi.normalize(),na.crossVectors(kt,Vi),r[0]=Vi.x,r[4]=na.x,r[8]=kt.x,r[1]=Vi.y,r[5]=na.y,r[9]=kt.y,r[2]=Vi.z,r[6]=na.z,r[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],x=i[3],b=i[7],M=i[11],y=i[15],w=r[0],E=r[4],_=r[8],T=r[12],A=r[1],L=r[5],U=r[9],F=r[13],D=r[2],k=r[6],q=r[10],z=r[14],C=r[3],P=r[7],N=r[11],O=r[15];return a[0]=s*w+o*A+l*D+c*C,a[4]=s*E+o*L+l*k+c*P,a[8]=s*_+o*U+l*q+c*N,a[12]=s*T+o*F+l*z+c*O,a[1]=u*w+h*A+d*D+p*C,a[5]=u*E+h*L+d*k+p*P,a[9]=u*_+h*U+d*q+p*N,a[13]=u*T+h*F+d*z+p*O,a[2]=g*w+v*A+m*D+f*C,a[6]=g*E+v*L+m*k+f*P,a[10]=g*_+v*U+m*q+f*N,a[14]=g*T+v*F+m*z+f*O,a[3]=x*w+b*A+M*D+y*C,a[7]=x*E+b*L+M*k+y*P,a[11]=x*_+b*U+M*q+y*N,a[15]=x*T+b*F+M*z+y*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15],x=l*p-c*d,b=o*p-c*h,M=o*d-l*h,y=s*p-c*u,w=s*d-l*u,E=s*h-o*u;return t*(v*x-m*b+f*M)-i*(g*x-m*y+f*w)+r*(g*b-v*y+f*E)-a*(g*M-v*w+m*E)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(a*u-o*l)+r*(a*c-s*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],x=t*o-i*s,b=t*l-r*s,M=t*c-a*s,y=i*l-r*o,w=i*c-a*o,E=r*c-a*l,_=u*v-h*g,T=u*m-d*g,A=u*f-p*g,L=h*m-d*v,U=h*f-p*v,F=d*f-p*m,D=x*F-b*U+M*L+y*A-w*T+E*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/D;return e[0]=(o*F-l*U+c*L)*k,e[1]=(r*U-i*F-a*L)*k,e[2]=(v*E-m*w+f*y)*k,e[3]=(d*w-h*E-p*y)*k,e[4]=(l*A-s*F-c*T)*k,e[5]=(t*F-r*A+a*T)*k,e[6]=(m*M-g*E-f*b)*k,e[7]=(u*E-d*M+p*b)*k,e[8]=(s*U-o*A+c*_)*k,e[9]=(i*A-t*U-a*_)*k,e[10]=(g*w-v*M+f*x)*k,e[11]=(h*M-u*w-p*x)*k,e[12]=(o*T-s*L-l*_)*k,e[13]=(t*L-i*T+r*_)*k,e[14]=(v*b-g*y-m*x)*k,e[15]=(u*y-h*b+d*x)*k,this}scale(e){const t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,d=a*c,p=a*u,g=a*h,v=s*u,m=s*h,f=o*h,x=l*c,b=l*u,M=l*h,y=i.x,w=i.y,E=i.z;return r[0]=(1-(v+f))*y,r[1]=(p+M)*y,r[2]=(g-b)*y,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(d+f))*w,r[6]=(m+x)*w,r[7]=0,r[8]=(g+b)*E,r[9]=(m-x)*E,r[10]=(1-(d+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=Rn.set(r[0],r[1],r[2]).length();const o=Rn.set(r[4],r[5],r[6]).length(),l=Rn.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ii.copy(this);const c=1/s,u=1/o,h=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=vi,l=!1){const c=this.elements,u=2*a/(t-e),h=2*a/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,v;if(l)g=a/(s-a),v=s*a/(s-a);else if(o===vi)g=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===ta)g=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=vi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,v;if(l)g=1/(s-a),v=s/(s-a);else if(o===vi)g=-2/(s-a),v=-(s+a)/(s-a);else if(o===ta)g=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Rn=new K,ii=new dt,pf=new K(0,0,0),ff=new K(1,1,1),Vi=new K,na=new K,kt=new K,zc=new dt,Hc=new bn;class pn{constructor(e=0,t=0,i=0,r=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class Gc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const Vc=new K,An=new bn,Ui=new dt,ra=new K,or=new K,gf=new K,vf=new bn,Wc=new K(1,0,0),Xc=new K(0,1,0),qc=new K(0,0,1),jc={type:"added"},xf={type:"removed"},Cn={type:"childadded",child:null},Ro={type:"childremoved",child:null};class Ot extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new K,t=new pn,i=new bn,r=new K(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new ke}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return An.setFromAxisAngle(e,t),this.quaternion.multiply(An),this}rotateOnWorldAxis(e,t){return An.setFromAxisAngle(e,t),this.quaternion.premultiply(An),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ra.copy(e):ra.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(or,ra,this.up):Ui.lookAt(ra,or,this.up),this.quaternion.setFromRotationMatrix(Ui),r&&(Ui.extractRotation(r.matrixWorld),An.setFromRotationMatrix(Ui),this.quaternion.premultiply(An.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),d=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ot.DEFAULT_UP=new K(0,1,0),Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class lr extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _f={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new lr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Co(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Xe.workingColorSpace){if(e=sf(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Co(s,a,e+1/3),this.g=Co(s,a,e),this.b=Co(s,a,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t=Xt){function i(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=$c[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Xe.workingToColorSpace(At.copy(this),e),Math.round(We(At.r*255,0,255))*65536+Math.round(We(At.g*255,0,255))*256+Math.round(We(At.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(At.copy(this),t);const i=At.r,r=At.g,a=At.b,s=Math.max(i,r,a),o=Math.min(i,r,a);let l,c;const u=(o+s)/2;if(o===s)l=0,c=0;else{const h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Xt){Xe.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,r=At.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(aa);const i=Mo(Wi.h,aa.h,t),r=Mo(Wi.s,aa.s,t),a=Mo(Wi.l,aa.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new $e;$e.NAMES=$c;class yf extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ni=new K,Ni=new K,Po=new K,Di=new K,Pn=new K,Ln=new K,Yc=new K,Lo=new K,Io=new K,Uo=new K,No=new Qe,Do=new Qe,Oo=new Qe;class si{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ni.subVectors(e,t),r.cross(ni);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ni.subVectors(r,t),Ni.subVectors(i,t),Po.subVectors(e,t);const s=ni.dot(ni),o=ni.dot(Ni),l=ni.dot(Po),c=Ni.dot(Ni),u=Ni.dot(Po),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(s*u-o*l)*d;return a.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Di.x),l.addScaledVector(s,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return No.setScalar(0),Do.setScalar(0),Oo.setScalar(0),No.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,i),Oo.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(No,a.x),s.addScaledVector(Do,a.y),s.addScaledVector(Oo,a.z),s}static isFrontFacing(e,t,i,r){return ni.subVectors(i,t),Ni.subVectors(e,t),ni.cross(Ni).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ni.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return si.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,a=this.c;let s,o;Pn.subVectors(r,i),Ln.subVectors(a,i),Lo.subVectors(e,i);const l=Pn.dot(Lo),c=Ln.dot(Lo);if(l<=0&&c<=0)return t.copy(i);Io.subVectors(e,r);const u=Pn.dot(Io),h=Ln.dot(Io);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(Pn,s);Uo.subVectors(e,a);const p=Pn.dot(Uo),g=Ln.dot(Uo);if(g>=0&&p<=g)return t.copy(a);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ln,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Yc.subVectors(a,r),o=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(Yc,o);const f=1/(m+v+d);return s=v*f,o=d*f,t.copy(i).addScaledVector(Pn,s).addScaledVector(Ln,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class cr{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ri):ri.fromBufferAttribute(a,s),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),oa.subVectors(this.max,hr),In.subVectors(e.a,hr),Un.subVectors(e.b,hr),Nn.subVectors(e.c,hr),Xi.subVectors(Un,In),qi.subVectors(Nn,Un),sn.subVectors(In,Nn);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-sn.z,sn.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,sn.z,0,-sn.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-sn.y,sn.x,0];return!Fo(t,In,Un,Nn,oa)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,In,Un,Nn,oa))?!1:(la.crossVectors(Xi,qi),t=[la.x,la.y,la.z],Fo(t,In,Un,Nn,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Oi=[new K,new K,new K,new K,new K,new K,new K,new K],ri=new K,sa=new cr,In=new K,Un=new K,Nn=new K,Xi=new K,qi=new K,sn=new K,hr=new K,oa=new K,la=new K,on=new K;function Fo(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){on.fromArray(n,a);const o=r.x*Math.abs(on.x)+r.y*Math.abs(on.y)+r.z*Math.abs(on.z),l=e.dot(on),c=t.dot(on),u=i.dot(on);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const vt=new K,ca=new qe;let Mf=0;class ct extends an{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ef,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=sr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array),a=Dt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Kc extends ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Zc extends ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ai extends ct{constructor(e,t,i){super(new Float32Array(e),t,i)}}const wf=new cr,ur=new K,ko=new K;class ha{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):wf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);const t=ur.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ur,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(ko)),this.expandByPoint(ur.copy(e.center).sub(ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sf=0;const qt=new dt,Bo=new Ot,Dn=new K,Bt=new cr,dr=new cr,wt=new K;class It extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?Zc:Kc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dn).negate(),this.translate(Dn.x,Dn.y,Dn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ai(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const a=t[i];Bt.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ha);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Bt.min,dr.min),Bt.expandByPoint(wt),wt.addVectors(Bt.max,dr.max),Bt.expandByPoint(wt)):(Bt.expandByPoint(dr.min),Bt.expandByPoint(dr.max))}Bt.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)wt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(wt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wt.fromBufferAttribute(o,c),l&&(Dn.fromBufferAttribute(e,c),wt.add(Dn)),r=Math.max(r,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new ct(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new K,l[_]=new K;const c=new K,u=new K,h=new K,d=new qe,p=new qe,g=new qe,v=new K,m=new K;function f(_,T,A){c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,A),d.fromBufferAttribute(a,_),p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,A),u.sub(c),h.sub(c),p.sub(d),g.sub(d);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(L),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),o[_].add(v),o[T].add(v),o[A].add(v),l[_].add(m),l[T].add(m),l[A].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let _=0,T=x.length;_<T;++_){const A=x[_],L=A.start,U=A.count;for(let F=L,D=L+U;F<D;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new K,M=new K,y=new K,w=new K;function E(_){y.fromBufferAttribute(r,_),w.copy(y);const T=o[_];b.copy(T),b.sub(y.multiplyScalar(y.dot(T))).normalize(),M.crossVectors(w,T);const A=M.dot(l[_])<0?-1:1;s.setXYZW(_,b.x,b.y,b.z,A)}for(let _=0,T=x.length;_<T;++_){const A=x[_],L=A.start,U=A.count;for(let F=L,D=L+U;F<D;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new K,a=new K,s=new K,o=new K,l=new K,c=new K,u=new K,h=new K;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new ct(d,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zo=new K,bf=new K,Ef=new ke;class ji{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=zo.subVectors(i,t).cross(bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(zo),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ef.getNormalMatrix(e),r=this.coplanarPoint(zo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Tf=0;class pr extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Qn,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=di,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Fi=new K,Ho=new K,ua=new K,da=new K;class Jc{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ho.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),da.copy(this.origin).sub(Ho);const a=e.distanceTo(t)*.5,s=-this.direction.dot(ua),o=da.dot(this.direction),l=-da.dot(ua),c=da.lengthSq(),u=Math.abs(1-s*s);let h,d,p,g;if(u>0)if(h=s*l-o,d=s*o-l,g=a*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,p=h*(h+s*d+2*o)+d*(s*h+d+2*l)+c}else d=a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-s*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(h=Math.max(0,-(s*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+d*(d+2*l)+c);else d=s>0?-a:a,h=Math.max(0,-(s*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ho).addScaledVector(ua,d),p}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);const i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,r,a){const s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-s.x,d=e.y-s.y,p=e.z-s.z,g=t.x-s.x,v=t.y-s.y,m=t.z-s.z,f=i.x-s.x,x=i.y-s.y,b=i.z-s.z,M=Math.abs(l),y=Math.abs(c),w=Math.abs(u);let E,_,T,A,L,U,F,D,k,q,z,C;if(M>=y&&M>=w?(T=l,U=h,k=g,C=f,l>=0?(E=c,_=u,A=d,L=p,F=v,D=m,q=x,z=b):(E=u,_=c,A=p,L=d,F=m,D=v,q=b,z=x)):y>=w?(T=c,U=d,k=v,C=x,c>=0?(E=u,_=l,A=p,L=h,F=m,D=g,q=b,z=f):(E=l,_=u,A=h,L=p,F=g,D=m,q=f,z=b)):(T=u,U=p,k=m,C=b,u>=0?(E=l,_=c,A=h,L=d,F=g,D=v,q=f,z=x):(E=c,_=l,A=d,L=h,F=v,D=g,q=x,z=f)),T===0)return null;const P=E/T,N=_/T,O=1/T,ee=A-P*U,J=L-N*U,re=F-P*k,ie=D-N*k,ne=q-P*C,H=z-N*C,$=ne*ie-H*re,se=ee*H-J*ne,ye=re*J-ie*ee;if(r){if($<0||se<0||ye<0)return null}else if(($<0||se<0||ye<0)&&($>0||se>0||ye>0))return null;const ge=$+se+ye;if(ge===0)return null;const ve=O*($*U+se*k+ye*C);return(ge>0?ve<0:ve>0)?null:this.at(ve/ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qc extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const eh=new dt,ln=new Jc,pa=new ha,th=new K,fa=new K,ma=new K,ga=new K,Go=new K,va=new K,ih=new K,xa=new K;class zt extends Ot{constructor(e=new It,t=new Qc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){va.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(Go.fromBufferAttribute(h,e),s?va.addScaledVector(Go,u):va.addScaledVector(Go.sub(t),u))}t.add(va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(a),ln.copy(e.ray).recast(e.near),!(pa.containsPoint(ln.origin)===!1&&(ln.intersectSphere(pa,th)===null||ln.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(a).invert(),ln.copy(e.ray).applyMatrix4(eh),!(i.boundingBox!==null&&ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ln)))}_computeIntersections(e,t,i){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=s[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=x,y=b;M<y;M+=3){const w=o.getX(M),E=o.getX(M+1),_=o.getX(M+2);r=_a(this,f,e,i,c,u,h,w,E,_),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);r=_a(this,s,e,i,c,u,h,x,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=s[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=x,y=b;M<y;M+=3){const w=M,E=M+1,_=M+2;r=_a(this,f,e,i,c,u,h,w,E,_),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=m,b=m+1,M=m+2;r=_a(this,s,e,i,c,u,h,x,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Rf(n,e,t,i,r,a,s,o){let l;if(e.side===Nt?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===en,o),l===null)return null;xa.copy(o),xa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:n}}function _a(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,fa),n.getVertexPosition(l,ma),n.getVertexPosition(c,ga);const u=Rf(n,e,t,i,fa,ma,ga,ih);if(u){const h=new K;si.getBarycoord(ih,fa,ma,ga,h),r&&(u.uv=si.getInterpolatedAttribute(r,o,l,c,h,new qe)),a&&(u.uv1=si.getInterpolatedAttribute(a,o,l,c,h,new qe)),s&&(u.normal=si.getInterpolatedAttribute(s,o,l,c,h,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new K,materialIndex:0};si.getNormal(fa,ma,ga,d.normal),u.face=d,u.barycoord=h}return u}class Af extends Ct{constructor(e=null,t=1,i=1,r,a,s,o,l,c=bt,u=bt,h,d){super(null,s,o,l,c,u,r,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cn=new ha,Cf=new qe(.5,.5),ya=new K;class nh{constructor(e=new ji,t=new ji,i=new ji,r=new ji,a=new ji,s=new ji){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],d=a[6],p=a[7],g=a[8],v=a[9],m=a[10],f=a[11],x=a[12],b=a[13],M=a[14],y=a[15];if(r[0].setComponents(c-s,p-u,f-g,y-x).normalize(),r[1].setComponents(c+s,p+u,f+g,y+x).normalize(),r[2].setComponents(c+o,p+h,f+v,y+b).normalize(),r[3].setComponents(c-o,p-h,f-v,y-b).normalize(),i)r[4].setComponents(l,d,m,M).normalize(),r[5].setComponents(c-l,p-d,f-m,y-M).normalize();else if(r[4].setComponents(c-l,p-d,f-m,y-M).normalize(),t===vi)r[5].setComponents(c+l,p+d,f+m,y+M).normalize();else if(t===ta)r[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cn)}intersectsSprite(e){cn.center.set(0,0,0);const t=Cf.distanceTo(e.center);return cn.radius=.7071067811865476+t,cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(cn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ya.x=r.normal.x>0?e.max.x:e.min.x,ya.y=r.normal.y>0?e.max.y:e.min.y,ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pf extends pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ma=new K,wa=new K,rh=new dt,fr=new Jc,Sa=new ha,Vo=new K,ah=new K;class Lf extends Ot{constructor(e=new It,t=new Pf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Ma.fromBufferAttribute(t,r-1),wa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ma.distanceTo(wa);e.setAttribute("lineDistance",new ai(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),Sa.radius+=a,e.ray.intersectsSphere(Sa)===!1)return;rh.copy(r).invert(),fr.copy(e.ray).applyMatrix4(rh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let g=d,v=p-1;g<v;g+=c){const m=u.getX(g),f=u.getX(g+1),x=ba(this,e,fr,l,m,f,g);x&&t.push(x)}if(this.isLineLoop){const g=u.getX(p-1),v=u.getX(d),m=ba(this,e,fr,l,g,v,p-1);m&&t.push(m)}}else{const d=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let g=d,v=p-1;g<v;g+=c){const m=ba(this,e,fr,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){const g=ba(this,e,fr,l,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}}function ba(n,e,t,i,r,a,s){const o=n.geometry.attributes.position;if(Ma.fromBufferAttribute(o,r),wa.fromBufferAttribute(o,a),t.distanceSqToSegment(Ma,wa,Vo,ah)>i)return;Vo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Vo);if(!(l<e.near||l>e.far))return{distance:l,point:ah.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const sh=new K,oh=new K;class lh extends Lf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)sh.fromBufferAttribute(t,r),oh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+sh.distanceTo(oh);e.setAttribute("lineDistance",new ai(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ch extends Ct{constructor(e=[],t=tn,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hh extends Ct{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mr extends Ct{constructor(e,t,i=fi,r,a,s,o=bt,l=bt,c,u=Li,h=1){if(u!==Li&&u!==nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class If extends mr{constructor(e,t=fi,i=tn,r,a,s=bt,o=bt,l,c=Li){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class uh extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wr extends It{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,s,a,0),g("z","y","x",1,-1,i,t,-e,s,a,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,a,4),g("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new ai(c,3)),this.setAttribute("normal",new ai(u,3)),this.setAttribute("uv",new ai(h,2));function g(v,m,f,x,b,M,y,w,E,_,T){const A=M/E,L=y/_,U=M/2,F=y/2,D=w/2,k=E+1,q=_+1;let z=0,C=0;const P=new K;for(let N=0;N<q;N++){const O=N*L-F;for(let ee=0;ee<k;ee++){const J=ee*A-U;P[v]=J*x,P[m]=O*b,P[f]=D,c.push(P.x,P.y,P.z),P[v]=0,P[m]=0,P[f]=w>0?1:-1,u.push(P.x,P.y,P.z),h.push(ee/E),h.push(1-N/_),z+=1}}for(let N=0;N<_;N++)for(let O=0;O<E;O++){const ee=d+O+k*N,J=d+O+k*(N+1),re=d+(O+1)+k*(N+1),ie=d+(O+1)+k*N;l.push(ee,J,ie),l.push(J,re,ie),C+=6}o.addGroup(p,C,T),p+=C,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ga extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){const x=f*d-s;for(let b=0;b<c;b++){const M=b*h-a;g.push(M,-x,0),v.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const b=x+c*f,M=x+c*(f+1),y=x+1+c*(f+1),w=x+1+c*f;p.push(b,M,w),p.push(M,y,w)}this.setIndex(p),this.setAttribute("position",new ai(g,3)),this.setAttribute("normal",new ai(v,3)),this.setAttribute("uv",new ai(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.width,e.height,e.widthSegments,e.heightSegments)}}function On(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(dh(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(dh(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Lt(n){const e={};for(let t=0;t<n.length;t++){const i=On(n[t]);for(const r in i)e[r]=i[r]}return e}function dh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Uf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ph(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Nf={clone:On,merge:Lt};var Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=On(e.uniforms),this.uniformsGroups=Uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new K().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gr extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ff extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kf extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ea=new K,Ta=new bn,_i=new K;class fh extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ea,Ta,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ea,Ta,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new K,mh=new qe,gh=new qe;class jt extends fh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_o*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vh extends fh{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Fn=-90,kn=1;class Bf extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jt(Fn,kn,e,t);r.layers=this.layers,this.add(r);const a=new jt(Fn,kn,e,t);a.layers=this.layers,this.add(a);const s=new jt(Fn,kn,e,t);s.layers=this.layers,this.add(s);const o=new jt(Fn,kn,e,t);o.layers=this.layers,this.add(o);const l=new jt(Fn,kn,e,t);l.layers=this.layers,this.add(l);const c=new jt(Fn,kn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class zf extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Lu{static{Lu.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}}function xh(n,e,t,i){const r=Hf(i);switch(t){case Rc:return n*e;case Cc:return n*e/r.components*r.byteLength;case Os:return n*e/r.components*r.byteLength;case rn:return n*e*2/r.components*r.byteLength;case Fs:return n*e*2/r.components*r.byteLength;case Ac:return n*e*3/r.components*r.byteLength;case ei:return n*e*4/r.components*r.byteLength;case ks:return n*e*4/r.components*r.byteLength;case $r:case Yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kr:case Zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zs:case Gs:return Math.max(n,16)*Math.max(e,8)/4;case Bs:case Hs:return Math.max(n,8)*Math.max(e,8)/2;case Vs:case Ws:case qs:case js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xs:case Jr:case $s:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ys:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ks:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zs:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Js:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qs:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case io:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ao:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case co:case ho:case uo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case po:case fo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qr:case mo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hf(n){switch(n){case Wt:case Sc:return{byteLength:1,components:1};case ir:case bc:case gi:return{byteLength:2,components:1};case Ns:case Ds:return{byteLength:2,components:4};case fi:case Us:case mi:return{byteLength:4,components:1};case Ec:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ys}})),typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ys);function _h(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Gf(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,Hm=`uniform sampler2D dfgLUT;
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
}`,Gm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Vf,alphahash_pars_fragment:Wf,alphamap_fragment:Xf,alphamap_pars_fragment:qf,alphatest_fragment:jf,alphatest_pars_fragment:$f,aomap_fragment:Yf,aomap_pars_fragment:Kf,batching_pars_vertex:Zf,batching_vertex:Jf,begin_vertex:Qf,beginnormal_vertex:em,bsdfs:tm,iridescence_fragment:im,bumpmap_pars_fragment:nm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:sm,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:fm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:vm,emissivemap_pars_fragment:xm,colorspace_fragment:_m,colorspace_pars_fragment:ym,envmap_fragment:Mm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Sm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:Em,fog_vertex:Tm,fog_pars_vertex:Rm,fog_fragment:Am,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Um,lights_pars_begin:Nm,lights_toon_fragment:Om,lights_toon_pars_fragment:Fm,lights_phong_fragment:km,lights_phong_pars_fragment:Bm,lights_physical_fragment:zm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Gm,lights_fragment_maps:Vm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Ym,map_fragment:Km,map_pars_fragment:Zm,map_particle_fragment:Jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ig,morphcolor_vertex:ng,morphnormal_vertex:rg,morphtarget_pars_vertex:ag,morphtarget_vertex:sg,normal_fragment_begin:og,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:vg,packing:xg,premultiplied_alpha_fragment:_g,project_vertex:yg,dithering_fragment:Mg,dithering_pars_fragment:wg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Ag,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Ig,specularmap_fragment:Ug,specularmap_pars_fragment:Ng,tonemapping_fragment:Dg,tonemapping_pars_fragment:Og,transmission_fragment:Fg,transmission_pars_fragment:kg,uv_pars_fragment:Bg,uv_pars_vertex:zg,uv_vertex:Hg,worldpos_vertex:Gg,background_vert:Vg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:jg,cube_frag:$g,depth_vert:Yg,depth_frag:Kg,distance_vert:Zg,distance_frag:Jg,equirect_vert:Qg,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:i0,meshbasic_vert:n0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:s0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:f0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:v0,points_frag:x0,shadow_vert:_0,shadow_frag:y0,sprite_vert:M0,sprite_frag:w0},_e={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},yi={basic:{uniforms:Lt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Lt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Lt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Lt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Lt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new $e(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Lt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Lt([_e.points,_e.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Lt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Lt([_e.common,_e.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Lt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Lt([_e.sprite,_e.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Lt([_e.common,_e.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Lt([_e.lights,_e.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};yi.physical={uniforms:Lt([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Ra={r:0,b:0,g:0},S0=new dt,yh=new ke;yh.set(-1,0,0,0,1,0,0,0,1);function b0(n,e,t,i,r,a){const s=new $e(0);let o=r===!0?0:1,l,c,u=null,h=0,d=null;function p(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){const M=x.backgroundBlurriness>0;b=e.get(b,M)}return b}function g(x){let b=!1;const M=p(x);M===null?m(s,o):M&&M.isColor&&(m(M,1),b=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,b){const M=p(b);M&&(M.isCubeTexture||M.mapping===qr)?(c===void 0&&(c=new zt(new wr(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:On(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yh),c.material.toneMapped=Xe.getTransfer(M.colorSpace)!==tt,(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new zt(new Ga(2,2),new xi({name:"BackgroundMaterial",uniforms:On(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(M.colorSpace)!==tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(Ra,ph(n)),t.buffers.color.setClear(Ra.r,Ra.g,Ra.b,b,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,b=1){s.set(x),o=b,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(s,o)},render:g,addToRenderList:v,dispose:f}}function E0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let a=r,s=!1;function o(L,U,F,D,k){let q=!1;const z=h(L,D,F,U);a!==z&&(a=z,c(a.object)),q=p(L,D,F,k),q&&g(L,D,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,M(L,U,F,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function h(L,U,F,D){const k=D.wireframe===!0;let q=i[U.id];q===void 0&&(q={},i[U.id]=q);const z=L.isInstancedMesh===!0?L.id:0;let C=q[z];C===void 0&&(C={},q[z]=C);let P=C[F.id];P===void 0&&(P={},C[F.id]=P);let N=P[k];return N===void 0&&(N=d(l()),P[k]=N),N}function d(L){const U=[],F=[],D=[];for(let k=0;k<t;k++)U[k]=0,F[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:D,object:L,attributes:{},index:null}}function p(L,U,F,D){const k=a.attributes,q=U.attributes;let z=0;const C=F.getAttributes();for(const P in C)if(C[P].location>=0){const N=k[P];let O=q[P];if(O===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(O=L.instanceColor)),N===void 0||N.attribute!==O||O&&N.data!==O.data)return!0;z++}return a.attributesNum!==z||a.index!==D}function g(L,U,F,D){const k={},q=U.attributes;let z=0;const C=F.getAttributes();for(const P in C)if(C[P].location>=0){let N=q[P];N===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(N=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(N=L.instanceColor));const O={};O.attribute=N,N&&N.data&&(O.data=N.data),k[P]=O,z++}a.attributes=k,a.attributesNum=z,a.index=D}function v(){const L=a.newAttributes;for(let U=0,F=L.length;U<F;U++)L[U]=0}function m(L){f(L,0)}function f(L,U){const F=a.newAttributes,D=a.enabledAttributes,k=a.attributeDivisors;F[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),k[L]!==U&&(n.vertexAttribDivisor(L,U),k[L]=U)}function x(){const L=a.newAttributes,U=a.enabledAttributes;for(let F=0,D=U.length;F<D;F++)U[F]!==L[F]&&(n.disableVertexAttribArray(F),U[F]=0)}function b(L,U,F,D,k,q,z){z===!0?n.vertexAttribIPointer(L,U,F,k,q):n.vertexAttribPointer(L,U,F,D,k,q)}function M(L,U,F,D){v();const k=D.attributes,q=F.getAttributes(),z=U.defaultAttributeValues;for(const C in q){const P=q[C];if(P.location>=0){let N=k[C];if(N===void 0&&(C==="instanceMatrix"&&L.instanceMatrix&&(N=L.instanceMatrix),C==="instanceColor"&&L.instanceColor&&(N=L.instanceColor)),N!==void 0){const O=N.normalized,ee=N.itemSize,J=e.get(N);if(J===void 0)continue;const re=J.buffer,ie=J.type,ne=J.bytesPerElement,H=ie===n.INT||ie===n.UNSIGNED_INT||N.gpuType===Us;if(N.isInterleavedBufferAttribute){const $=N.data,se=$.stride,ye=N.offset;if($.isInstancedInterleavedBuffer){for(let ge=0;ge<P.locationSize;ge++)f(P.location+ge,$.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<P.locationSize;ge++)m(P.location+ge);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ge=0;ge<P.locationSize;ge++)b(P.location+ge,ee/P.locationSize,ie,O,se*ne,(ye+ee/P.locationSize*ge)*ne,H)}else{if(N.isInstancedBufferAttribute){for(let $=0;$<P.locationSize;$++)f(P.location+$,N.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let $=0;$<P.locationSize;$++)m(P.location+$);n.bindBuffer(n.ARRAY_BUFFER,re);for(let $=0;$<P.locationSize;$++)b(P.location+$,ee/P.locationSize,ie,O,ee*ne,ee/P.locationSize*$*ne,H)}}else if(z!==void 0){const O=z[C];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(P.location,O);break;case 3:n.vertexAttrib3fv(P.location,O);break;case 4:n.vertexAttrib4fv(P.location,O);break;default:n.vertexAttrib1fv(P.location,O)}}}}x()}function y(){T();for(const L in i){const U=i[L];for(const F in U){const D=U[F];for(const k in D){const q=D[k];for(const z in q)u(q[z].object),delete q[z];delete D[k]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;const U=i[L.id];for(const F in U){const D=U[F];for(const k in D){const q=D[k];for(const z in q)u(q[z].object),delete q[z];delete D[k]}}delete i[L.id]}function E(L){for(const U in i){const F=i[U];for(const D in F){const k=F[D];if(k[L.id]===void 0)continue;const q=k[L.id];for(const z in q)u(q[z].object),delete q[z];delete k[L.id]}}}function _(L){for(const U in i){const F=i[U],D=L.isInstancedMesh===!0?L.id:0,k=F[D];if(k!==void 0){for(const q in k){const z=k[q];for(const C in z)u(z[C].object),delete z[C];delete k[q]}delete F[D],Object.keys(F).length===0&&delete i[U]}}}function T(){A(),s=!0,a!==r&&(a=r,c(a.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function T0(n,e,t){let i;function r(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function R0(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(E){return!(E!==ei&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const _=E===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Wt&&E!==mi&&!_&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:y,samples:w}}function A0(n){const e=this;let t=null,i=0,r=!1,a=!1;const s=new ji,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||a&&!m)a?u(null):c();else{const x=a?0:i,b=x*4;let M=f.clippingState||null;l.value=M,M=u(g,d,b,p);for(let y=0;y!==b;++y)M[y]=t[y];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,M=p;b!==v;++b,M+=4)s.copy(h[b]).applyMatrix4(x,o),s.normal.toArray(m,M),m[M+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Bn=4,C0=6,P0=20,L0=256,vr=new vh,Mh=new $e;let Wo=null,Xo=0,qo=0,jo=!1;const I0=new K,hn=new K;class wh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){const{size:s=256,position:o=I0}=a;Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,qo),this._renderer.xr.enabled=jo,e.scissorTest=!1,zn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tn||e.mapping===Mn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:gi,format:ei,colorSpace:rr,depthBuffer:!1},r=Sh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=U0(a)),this._blurMaterial=D0(a,e,t),this._ggxMaterial=N0(a,e,t)}return r}_compileMaterial(e){const t=new zt(new It,e);this._renderer.compile(t,vr)}_sceneToCubeUV(e,t,i,r,a){const s=new jt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,h=c.toneMapping;c.getClearColor(Mh),c.toneMapping=pi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new wr,new Qc({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,p=d.material;let g=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,g=!0):(p.color.copy(Mh),g=!0);for(let m=0;m<6;m++){const f=m%3;f===0?(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+l[m],a.y,a.z)):f===1?(s.up.set(0,0,o[m]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+l[m],a.z)):(s.up.set(0,o[m],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+l[m]));const x=this._cubeSize;zn(r,f*x,m>2?x:0,x,x),c.setRenderTarget(r),g&&c.render(d,s),c.render(e,s)}c.toneMapping=h,c.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===tn||e.mapping===Mn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());const a=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;zn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,vr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const l=s.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=c*1.25,p=h*d,{_lodMax:g}=this,v=this._sizeLods[i],m=3*v*(i>g-Bn?i-g+Bn:0),f=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,zn(a,m,f,3*v,2*v),r.setRenderTarget(a),r.render(o,vr),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-i,zn(e,m,f,3*v,2*v),r.setRenderTarget(e),r.render(o,vr)}_blur(e,t,i,r){const a=this._pingPongRenderTarget,s=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,s),this._blurPass(a,e,i,i,s)}_blurPass(e,t,i,r,a){const s=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-i;const u=this._sizeLods[r],h=3*u*(r>this._lodMax-Bn?r-this._lodMax+Bn:0),d=4*(this._cubeSize-u);zn(t,h,d,3*u,2*u),s.setRenderTarget(t),s.render(l,vr)}}function U0(n){const e=[],t=[];let i=n;const r=n-Bn+1+C0;for(let a=0;a<r;a++){const s=Math.pow(2,i);e.push(s);const o=1/(s-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,d=6,p=3,g=new Float32Array(p*d*h),v=new Float32Array(p*d*h);for(let f=0;f<h;f++){const x=f%3*2/3-1,b=f>2?0:-1,M=[x,b,0,x+2/3,b,0,x+2/3,b+1,0,x,b,0,x+2/3,b+1,0,x,b+1,0];g.set(M,p*d*f);for(let y=0;y<d;y++){const w=u[y*2]*2-1,E=u[y*2+1]*2-1;f===0?hn.set(1,E,w):f===1?hn.set(-w,1,-E):f===2?hn.set(-w,E,1):f===3?hn.set(-1,E,-w):f===4?hn.set(-w,-1,E):hn.set(w,E,-1),hn.toArray(v,(f*d+y)*p)}}const m=new It;m.setAttribute("position",new ct(g,p)),m.setAttribute("outputDirection",new ct(v,p)),t.push(new zt(m,null)),i>Bn&&i--}return{lodMeshes:t,sizeLods:e}}function Sh(n,e,t){const i=new ti(n,e,t);return i.texture.mapping=qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zn(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function N0(n,e,t){return new xi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:L0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function D0(n,e,t){return new xi({name:"SphericalGaussianBlur",defines:{SAMPLES:P0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function bh(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Eh(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Aa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Th extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ch(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wr(5,5,5),a=new xi({name:"CubemapFromEquirect",uniforms:On(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:Ri});a.uniforms.tEquirect.value=t;const s=new zt(r,a),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Mt),new Bf(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}}function O0(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?s(d):a(d)}function a(d){if(d&&d.isTexture){const p=d.mapping;if(p===As||p===Cs)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new Th(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture){const p=d.mapping,g=p===As||p===Cs,v=p===tn||p===Mn;if(g||v){let m=t.get(d);const f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new wh(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const x=d.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new wh(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,p){return p===As?d.mapping=tn:p===Cs&&(d.mapping=Mn),d}function l(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function F0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Sn("WebGLRenderer: "+i+" extension not supported."),r}}}function k0(n,e,t,i){const r={},a=new WeakMap;function s(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete r[d.id];const p=a.get(d);p&&(e.remove(p),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,g=h.attributes.position;let v=0;if(g===void 0)return;if(p!==null){const x=p.array;v=p.version;for(let b=0,M=x.length;b<M;b+=3){const y=x[b+0],w=x[b+1],E=x[b+2];d.push(y,w,w,E,E,y)}}else{const x=g.array;v=g.version;for(let b=0,M=x.length/3-1;b<M;b+=3){const y=b+0,w=b+1,E=b+2;d.push(y,w,w,E,E,y)}}const m=new(g.count>=65535?Zc:Kc)(d,1);m.version=v;const f=a.get(h);f&&e.remove(f),a.set(h,m)}function u(h){const d=a.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function B0(n,e,t){let i;function r(h){i=h}let a,s;function o(h){a=h.type,s=h.bytesPerElement}function l(h,d){n.drawElements(i,d,a,h*s),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,a,h*s,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,h,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v];t.update(g,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function z0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ke("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function H0(n,e,t){const i=new WeakMap,r=new Qe;function a(s,o,l){const c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let p=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*w*4*h),_=new Bc(E,y,w,h);_.type=mi,_.needsUpdate=!0;const T=M*4;for(let A=0;A<h;A++){const L=f[A],U=x[A],F=b[A],D=y*w*4*A;for(let k=0;k<L.count;k++){const q=k*T;g===!0&&(r.fromBufferAttribute(L,k),E[D+q+0]=r.x,E[D+q+1]=r.y,E[D+q+2]=r.z,E[D+q+3]=0),v===!0&&(r.fromBufferAttribute(U,k),E[D+q+4]=r.x,E[D+q+5]=r.y,E[D+q+6]=r.z,E[D+q+7]=0),m===!0&&(r.fromBufferAttribute(F,k),E[D+q+8]=r.x,E[D+q+9]=r.y,E[D+q+10]=r.z,E[D+q+11]=F.itemSize===4?r.w:1)}}d={count:h,texture:_,size:new qe(y,w)},i.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function G0(n,e,t,i,r){let a=new WeakMap;function s(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==u&&(p.update(),a.set(p,u))}return d}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}const V0={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[xc]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function W0(n,e,t,i,r,a){const s=new ti(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new It;c.setAttribute("position",new ai([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ai([0,2,0,0,2,0],2));const u=new gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new zt(c,u),d=new vh(-1,1,1,-1,0,1);let p=null,g=null,v=!1,m,f=null,x=[],b=!1;this.setSize=function(M,y){s.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let w=0;w<x.length;w++){const E=x[w];E.setSize&&E.setSize(M,y)}},this.setEffects=function(M){x=M,b=x.length>0&&x[0].isRenderPass===!0;const y=s.width,w=s.height;x.length>0&&o===null&&(o=new ti(y,w,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new ti(y,w,{type:gi,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<x.length;E++){const _=x[E];_.setSize&&_.setSize(y,w)}},this.begin=function(M,y){if(v||M.toneMapping===pi&&x.length===0)return!1;if(f=y,y!==null){const w=y.width,E=y.height;(s.width!==w||s.height!==E)&&this.setSize(w,E)}return b===!1&&M.setRenderTarget(s),m=M.toneMapping,M.toneMapping=pi,!0},this.hasRenderPass=function(){return b},this.end=function(M,y){M.toneMapping=m,v=!0;let w=s,E=o;for(let _=0;_<x.length;_++){const T=x[_];T.enabled!==!1&&(T.render(M,E,w,y),T.needsSwap!==!1&&(w=E,E=E===o?l:o))}if(p!==M.outputColorSpace||g!==M.toneMapping){p=M.outputColorSpace,g=M.toneMapping,u.defines={},Xe.getTransfer(p)===tt&&(u.defines.SRGB_TRANSFER="");const _=V0[g];_&&(u.defines[_]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(f),M.render(h,d),f=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const Rh=new Ct,$o=new mr(1,1),Ah=new Bc,Ch=new df,Ph=new ch,Lh=[],Ih=[],Uh=new Float32Array(16),Nh=new Float32Array(9),Dh=new Float32Array(4);function Hn(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=Lh[r];if(a===void 0&&(a=new Float32Array(r),Lh[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function _t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ca(n,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2fv(this.addr,e),yt(t,e)}}function j0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;n.uniform3fv(this.addr,e),yt(t,e)}}function $0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4fv(this.addr,e),yt(t,e)}}function Y0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;Dh.set(i),n.uniformMatrix2fv(this.addr,!1,Dh),yt(t,i)}}function K0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;Nh.set(i),n.uniformMatrix3fv(this.addr,!1,Nh),yt(t,i)}}function Z0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;Uh.set(i),n.uniformMatrix4fv(this.addr,!1,Uh),yt(t,i)}}function J0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Q0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2iv(this.addr,e),yt(t,e)}}function ev(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3iv(this.addr,e),yt(t,e)}}function tv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4iv(this.addr,e),yt(t,e)}}function iv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2uiv(this.addr,e),yt(t,e)}}function rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3uiv(this.addr,e),yt(t,e)}}function av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4uiv(this.addr,e),yt(t,e)}}function sv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?($o.compareFunction=t.isReversedDepthBuffer()?xo:vo,a=$o):a=Rh,t.setTexture2D(e||a,r)}function ov(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ch,r)}function lv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ph,r)}function cv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ah,r)}function hv(n){switch(n){case 5126:return X0;case 35664:return q0;case 35665:return j0;case 35666:return $0;case 35674:return Y0;case 35675:return K0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return Q0;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return iv;case 36294:return nv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function uv(n,e){n.uniform1fv(this.addr,e)}function dv(n,e){const t=Hn(e,this.size,2);n.uniform2fv(this.addr,t)}function pv(n,e){const t=Hn(e,this.size,3);n.uniform3fv(this.addr,t)}function fv(n,e){const t=Hn(e,this.size,4);n.uniform4fv(this.addr,t)}function mv(n,e){const t=Hn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gv(n,e){const t=Hn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vv(n,e){const t=Hn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xv(n,e){n.uniform1iv(this.addr,e)}function _v(n,e){n.uniform2iv(this.addr,e)}function yv(n,e){n.uniform3iv(this.addr,e)}function Mv(n,e){n.uniform4iv(this.addr,e)}function wv(n,e){n.uniform1uiv(this.addr,e)}function Sv(n,e){n.uniform2uiv(this.addr,e)}function bv(n,e){n.uniform3uiv(this.addr,e)}function Ev(n,e){n.uniform4uiv(this.addr,e)}function Tv(n,e,t){const i=this.cache,r=e.length,a=Ca(t,r);_t(i,a)||(n.uniform1iv(this.addr,a),yt(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=$o:s=Rh;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function Rv(n,e,t){const i=this.cache,r=e.length,a=Ca(t,r);_t(i,a)||(n.uniform1iv(this.addr,a),yt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Ch,a[s])}function Av(n,e,t){const i=this.cache,r=e.length,a=Ca(t,r);_t(i,a)||(n.uniform1iv(this.addr,a),yt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Ph,a[s])}function Cv(n,e,t){const i=this.cache,r=e.length,a=Ca(t,r);_t(i,a)||(n.uniform1iv(this.addr,a),yt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Ah,a[s])}function Pv(n){switch(n){case 5126:return uv;case 35664:return dv;case 35665:return pv;case 35666:return fv;case 35674:return mv;case 35675:return gv;case 35676:return vv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return wv;case 36294:return Sv;case 36295:return bv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}class Lv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hv(t.type)}}class Iv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pv(t.type)}}class Uv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],i)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function Oh(n,e){n.seq.push(e),n.map[e.id]=e}function Nv(n,e,t){const i=n.name,r=i.length;for(Yo.lastIndex=0;;){const a=Yo.exec(i),s=Yo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){Oh(t,c===void 0?new Lv(o,n,e):new Iv(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Uv(o),Oh(t,u)),t=u}}}class Pa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);Nv(o,l,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function Fh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Dv=37297;let Ov=0;function Fv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const kh=new ke;function kv(n){Xe._getMatrix(kh,Xe.workingColorSpace,n);const e=`mat3( ${kh.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(n)){case ea:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fv(n.getShaderSource(e),s)}else return r}function Bv(n,e){const t=kv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const zv={[mc]:"Linear",[gc]:"Reinhard",[vc]:"Cineon",[xc]:"ACESFilmic",[yc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function Hv(n,e){const t=zv[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const La=new K;function Gv(){Xe.getLuminanceCoefficients(La);const n=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Wv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),s=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function xr(n){return n!==""}function zh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(n){return n.replace(qv,$v)}const jv=new Map;function $v(n,e){let t=ze[e];if(t===void 0){const i=jv.get(e);if(i!==void 0)t=ze[i],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ko(t)}const Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(n){return n.replace(Yv,Kv)}function Kv(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Vh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Zv={[Xr]:"SHADOWMAP_TYPE_PCF",[Jn]:"SHADOWMAP_TYPE_VSM"};function Jv(n){return Zv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Qv={[tn]:"ENVMAP_TYPE_CUBE",[Mn]:"ENVMAP_TYPE_CUBE",[qr]:"ENVMAP_TYPE_CUBE_UV"};function ex(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Qv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const tx={[Mn]:"ENVMAP_MODE_REFRACTION"};function ix(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const nx={[fc]:"ENVMAP_BLENDING_MULTIPLY",[Gp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};function rx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":nx[n.combine]||"ENVMAP_BLENDING_NONE"}function ax(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function sx(n,e,t,i){const r=n.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=Jv(t),c=ex(t),u=ix(t),h=rx(t),d=ax(t),p=Vv(t),g=Wv(a),v=r.createProgram();let m,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xr).join(`
`),f.length>0&&(f+=`
`)):(m=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),f=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?ze.tonemapping_pars_fragment:"",t.toneMapping!==pi?Hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Bv("linearToOutputTexel",t.outputColorSpace),Gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),s=Ko(s),s=zh(s,t),s=Hh(s,t),o=Ko(o),o=zh(o,t),o=Hh(o,t),s=Gh(s),o=Gh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===wn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=x+m+s,M=x+f+o,y=Fh(r,r.VERTEX_SHADER,b),w=Fh(r,r.FRAGMENT_SHADER,M);r.attachShader(v,y),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(L){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(y)||"",D=r.getShaderInfoLog(w)||"",k=U.trim(),q=F.trim(),z=D.trim();let C=!0,P=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,y,w);else{const N=Bh(r,y,"vertex"),O=Bh(r,w,"fragment");Ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+N+`
`+O)}else k!==""?Ne("WebGLProgram: Program Info Log:",k):(q===""||z==="")&&(P=!1);P&&(L.diagnostics={runnable:C,programLog:k,vertexShader:{log:q,prefix:m},fragmentShader:{log:z,prefix:f}})}r.deleteShader(y),r.deleteShader(w),_=new Pa(r,v),T=Xv(r,v)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(v,Dv)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ov++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=w,this}let ox=0;class lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new cx(e),t.set(e,i)),i}}class cx{constructor(e){this.id=ox++,this.code=e,this.usedTimes=0}}function hx(n){return n===rn||n===Jr||n===Qr}function ux(n,e,t,i,r,a){const s=new Gc,o=new lx,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,T,A,L,U,F){const D=L.fog,k=U.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,C=e.get(_.envMap||q,z),P=C&&C.mapping===qr?C.image.height:null,N=p[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&Ne("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const O=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ee=O!==void 0?O.length:0;let J=0;k.morphAttributes.position!==void 0&&(J=1),k.morphAttributes.normal!==void 0&&(J=2),k.morphAttributes.color!==void 0&&(J=3);let re,ie,ne,H;if(N){const xt=yi[N];re=xt.vertexShader,ie=xt.fragmentShader}else{re=_.vertexShader,ie=_.fragmentShader;const xt=o.getVertexShaderStage(_),Je=o.getFragmentShaderStage(_);o.update(_,xt,Je),ne=xt.id,H=Je.id}const $=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ye=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,ve=!!_.map,Ve=!!_.matcap,Ge=!!C,oe=!!_.aoMap,pe=!!_.lightMap,Ye=!!_.bumpMap&&_.wireframe===!1,Ze=!!_.normalMap,it=!!_.displacementMap,Ut=!!_.emissiveMap,ht=!!_.metalnessMap,mt=!!_.roughnessMap,V=_.anisotropy>0,Et=_.clearcoat>0,et=_.dispersion>0,I=_.retroreflectivity>0,S=_.iridescence>0,X=_.sheen>0,Z=_.transmission>0,te=V&&!!_.anisotropyMap,fe=Et&&!!_.clearcoatMap,xe=Et&&!!_.clearcoatNormalMap,W=Et&&!!_.clearcoatRoughnessMap,de=S&&!!_.iridescenceMap,me=S&&!!_.iridescenceThicknessMap,Re=X&&!!_.sheenColorMap,ce=X&&!!_.sheenRoughnessMap,De=!!_.specularMap,Pe=!!_.specularColorMap,Oe=!!_.specularIntensityMap,Be=Z&&!!_.transmissionMap,G=Z&&!!_.thicknessMap,ae=!!_.gradientMap,he=!!_.alphaMap,we=_.alphaTest>0,Ee=!!_.alphaHash,le=!!_.extensions;let Le=pi;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Le=n.toneMapping);const Se={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:ie,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:H,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:ye,instancingColor:ye&&U.instanceColor!==null,instancingMorph:ye&&U.morphTexture!==null,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:Ve,envMap:Ge,envMapMode:Ge&&C.mapping,envMapCubeUVHeight:P,aoMap:oe,lightMap:pe,bumpMap:Ye,normalMap:Ze,displacementMap:it,emissiveMap:Ut,normalMapObjectSpace:Ze&&_.normalMapType===qp,normalMapTangentSpace:Ze&&_.normalMapType===Pc,packedNormalMap:Ze&&_.normalMapType===Pc&&hx(_.normalMap.format),metalnessMap:ht,roughnessMap:mt,anisotropy:V,anisotropyMap:te,clearcoat:Et,clearcoatMap:fe,clearcoatNormalMap:xe,clearcoatRoughnessMap:W,dispersion:et,retroreflection:I,iridescence:S,iridescenceMap:de,iridescenceThicknessMap:me,sheen:X,sheenColorMap:Re,sheenRoughnessMap:ce,specularMap:De,specularColorMap:Pe,specularIntensityMap:Oe,transmission:Z,transmissionMap:Be,thicknessMap:G,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Qn&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:we,alphaHash:Ee,combine:_.combine,mapUv:ve&&g(_.map.channel),aoMapUv:oe&&g(_.aoMap.channel),lightMapUv:pe&&g(_.lightMap.channel),bumpMapUv:Ye&&g(_.bumpMap.channel),normalMapUv:Ze&&g(_.normalMap.channel),displacementMapUv:it&&g(_.displacementMap.channel),emissiveMapUv:Ut&&g(_.emissiveMap.channel),metalnessMapUv:ht&&g(_.metalnessMap.channel),roughnessMapUv:mt&&g(_.roughnessMap.channel),anisotropyMapUv:te&&g(_.anisotropyMap.channel),clearcoatMapUv:fe&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&g(_.sheenRoughnessMap.channel),specularMapUv:De&&g(_.specularMap.channel),specularColorMapUv:Pe&&g(_.specularColorMap.channel),specularIntensityMapUv:Oe&&g(_.specularIntensityMap.channel),transmissionMapUv:Be&&g(_.transmissionMap.channel),thicknessMapUv:G&&g(_.thicknessMap.channel),alphaMapUv:he&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ze||V),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(ve||he),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&Ze===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:J,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&Xe.getTransfer(_.map.colorSpace)===tt,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(_.emissiveMap.colorSpace)===tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===Nt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function m(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)T.push(A),T.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(f(T,_),x(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function f(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function x(_,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function b(_){const T=p[_.type];let A;if(T){const L=yi[T];A=Nf.clone(L.uniforms)}else A=_.uniforms;return A}function M(_,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new sx(n,T,_,r),c.push(A),u.set(T,A)),A}function y(_){if(--_.usedTimes===0){const T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:b,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:E}}function dx(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function px(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xh(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,v,m,f){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:p,material:g,materialVariant:s(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:f},n[e]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=g,x.materialVariant=s(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=f),e++,x}function l(d,p,g,v,m,f,x){x.reversedDepth===!0&&(m=-m);const b=o(d,p,g,v,m,f);g.transmission>0?i.push(b):g.transparent===!0?r.push(b):t.push(b)}function c(d,p,g,v,m,f){const x=o(d,p,g,v,m,f);g.transmission>0?i.unshift(x):g.transparent===!0?r.unshift(x):t.unshift(x)}function u(d,p){t.length>1&&t.sort(d||px),i.length>1&&i.sort(p||Wh),r.length>1&&r.sort(p||Wh)}function h(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:l,unshift:c,finish:h,sort:u}}function fx(){let n=new WeakMap;function e(i,r){const a=n.get(i);let s;return a===void 0?(s=new Xh,n.set(i,[s])):r>=a.length?(s=new Xh,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function mx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new $e};break;case"SpotLight":t={position:new K,direction:new K,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function gx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let vx=0;function xx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _x(n){const e=new mx,t=gx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);const r=new K,a=new dt,s=new dt;function o(c){let u=0,h=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,b=0,M=0,y=0,w=0,E=0,_=0,T=0,A=0;c.sort(xx);for(let U=0,F=c.length;U<F;U++){const D=c[U],k=D.color,q=D.intensity,z=D.distance;let C=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===rn?C=D.shadow.map.texture:C=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*q,h+=k.g*q,d+=k.b*q;else if(D.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(D.sh.coefficients[P],q);A++}else if(D.isSunLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,O=t.get(D);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[g]=O,i.sunShadowMap[g]=C;const ee=N.getViewportCount();for(let J=0;J<ee;J++)i.sunShadowMatrix[v+J]=N.getMatrix(J),i.sunShadowCascade[v+J]=N._cascadeData[J];v+=ee,g++}i.sun[p]=P,p++}else if(D.isDirectionalLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const N=D.shadow,O=t.get(D);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=C,i.directionalShadowMatrix[m]=D.shadow.matrix,y++}i.directional[m]=P,m++}else if(D.isSpotLight){const P=e.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(k).multiplyScalar(q),P.distance=z,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,i.spot[x]=P;const N=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,N.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[x]=N.matrix,D.castShadow){const O=t.get(D);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=C,E++}x++}else if(D.isRectAreaLight){const P=e.get(D);P.color.copy(k).multiplyScalar(q),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=P,b++}else if(D.isPointLight){const P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),P.distance=D.distance,P.decay=D.decay,D.castShadow){const N=D.shadow,O=t.get(D);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,O.shadowCameraNear=N.camera.near,O.shadowCameraFar=N.camera.far,i.pointShadow[f]=O,i.pointShadowMap[f]=C,i.pointShadowMatrix[f]=D.shadow.matrix,w++}i.point[f]=P,f++}else if(D.isHemisphereLight){const P=e.get(D);P.skyColor.copy(D.color).multiplyScalar(q),P.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[M]=P,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const L=i.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==f||L.spotLength!==x||L.rectAreaLength!==b||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==y||L.numPointShadows!==w||L.numSpotShadows!==E||L.numSpotMaps!==_||L.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=m,i.spot.length=x,i.rectArea.length=b,i.point.length=f,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=E,i.spotShadowMap.length=E,i.spotLightMatrix.length=E+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,L.sunLength=p,L.directionalLength=m,L.pointLength=f,L.spotLength=x,L.rectAreaLength=b,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=y,L.numPointShadows=w,L.numSpotShadows=E,L.numSpotMaps=_,L.numLightProbes=A,i.version=vx++)}function l(c,u){let h=0,d=0,p=0,g=0,v=0,m=0;const f=u.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){const M=c[x];if(M.isSunLight){const y=i.sun[h];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),d++}else if(M.isSpotLight){const y=i.spot[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),g++}else if(M.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),s.identity(),a.copy(M.matrixWorld),a.premultiply(f),s.extractRotation(a),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),v++}else if(M.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const y=i.hemi[m];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function qh(n){const e=new _x(n),t=[],i=[],r=[];function a(d){h.camera=d,t.length=0,i.length=0,r.length=0}function s(d){t.push(d)}function o(d){i.push(d)}function l(d){r.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function yx(n){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new qh(n),e.set(r,[o])):a>=s.length?(o=new qh(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Sx=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],bx=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],jh=new dt,_r=new K,Zo=new K;function Ex(n,e,t){let i=new nh;const r=new qe,a=new qe,s=new Qe,o=new Ff,l=new kf,c={},u=t.maxTextureSize,h={[en]:Nt,[Nt]:en,[Ft]:Ft},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Mx,fragmentShader:wx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new zt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let f=this.type;this.render=function(w,E,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ep&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);const T=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ri),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=f!==this.type;F&&E.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=w.length;D<k;D++){const q=w[D],z=q.shadow;if(z===void 0){Ne("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const C=z.getFrameExtents();r.multiply(C),a.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/C.x),r.x=a.x*C.x,z.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/C.y),r.y=a.y*C.y,z.mapSize.y=a.y));const P=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=P,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Jn){if(q.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ti(r.x,r.y,{format:rn,type:gi,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new mr(r.x,r.y,mi),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Li,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bt,z.map.depthTexture.magFilter=bt}else q.isPointLight?(z.map=new Th(r.x),z.map.depthTexture=new If(r.x,fi)):(z.map=new ti(r.x,r.y),z.map.depthTexture=new mr(r.x,r.y,fi)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Li,this.type===Xr?(z.map.depthTexture.compareFunction=P?xo:vo,z.map.depthTexture.minFilter=Mt,z.map.depthTexture.magFilter=Mt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bt,z.map.depthTexture.magFilter=bt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const N=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,_);for(let O=0;O<N;O++){const ee=z.getCamera(O);if(q.isPointLight){const J=z.camera,re=z.matrix,ie=q.distance||J.far;ie!==J.far&&(J.far=ie,J.updateProjectionMatrix()),_r.setFromMatrixPosition(q.matrixWorld),J.position.copy(_r),Zo.copy(J.position),Zo.add(Sx[O]),J.up.copy(bx[O]),J.lookAt(Zo),J.updateMatrixWorld(),re.makeTranslation(-_r.x,-_r.y,-_r.z),jh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jh,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,O),n.clear();else{O===0&&(n.setRenderTarget(z.map),n.clear());const J=z.getViewport(O);s.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),U.viewport(s)}i=z.getFrustum(O),M(E,_,ee,q,this.type)}z.isPointLightShadow!==!0&&this.type===Jn&&x(z,_),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(T,A,L)};function x(w,E){const _=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ti(r.x,r.y,{format:rn,type:gi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,_,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,_,p,v,null)}function b(w,E,_,T){let A=null;const L=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)A=L;else if(A=_.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const U=A.uuid,F=E.uuid;let D=c[U];D===void 0&&(D={},c[U]=D);let k=D[F];k===void 0&&(k=A.clone(),D[F]=k,E.addEventListener("dispose",y)),A=k}if(A.visible=E.visible,A.wireframe=E.wireframe,T===Jn?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:h[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=n.properties.get(A);U.light=_}return A}function M(w,E,_,T,A){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Jn)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);const U=e.update(w),F=w.material;if(Array.isArray(F)){const D=U.groups;for(let k=0,q=D.length;k<q;k++){const z=D[k],C=F[z.materialIndex];if(C&&C.visible){const P=b(w,C,T,A);w.onBeforeShadow(n,w,E,_,U,P,z),n.renderBufferDirect(_,null,U,P,w,z),w.onAfterShadow(n,w,E,_,U,P,z)}}}else if(F.visible){const D=b(w,F,T,A);w.onBeforeShadow(n,w,E,_,U,D,null),n.renderBufferDirect(_,null,U,D,w,null),w.onAfterShadow(n,w,E,_,U,D,null)}}const L=w.children;for(let U=0,F=L.length;U<F;U++)M(L[U],E,_,T,A)}function y(w){w.target.removeEventListener("dispose",y);for(const E in c){const _=c[E],T=w.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}function Tx(n,e){function t(){let G=!1;const ae=new Qe;let he=null;const we=new Qe(0,0,0,0);return{setMask:function(Ee){he!==Ee&&!G&&(n.colorMask(Ee,Ee,Ee,Ee),he=Ee)},setLocked:function(Ee){G=Ee},setClear:function(Ee,le,Le,Se,xt){xt===!0&&(Ee*=Se,le*=Se,Le*=Se),ae.set(Ee,le,Le,Se),we.equals(ae)===!1&&(n.clearColor(Ee,le,Le,Se),we.copy(ae))},reset:function(){G=!1,he=null,we.set(-1,0,0,0)}}}function i(){let G=!1,ae=!1,he=null,we=null,Ee=null;return{setReversed:function(le){if(ae!==le){const Le=e.get("EXT_clip_control");le?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ae=le;const Se=Ee;Ee=null,this.setClear(Se)}},getReversed:function(){return ae},setTest:function(le){le?$(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(le){he!==le&&!G&&(n.depthMask(le),he=le)},setFunc:function(le){if(ae&&(le=af[le]),we!==le){switch(le){case Ms:n.depthFunc(n.NEVER);break;case ws:n.depthFunc(n.ALWAYS);break;case Ss:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case bs:n.depthFunc(n.EQUAL);break;case Es:n.depthFunc(n.GEQUAL);break;case Ts:n.depthFunc(n.GREATER);break;case Rs:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=le}},setLocked:function(le){G=le},setClear:function(le){Ee!==le&&(Ee=le,ae&&(le=1-le),n.clearDepth(le))},reset:function(){G=!1,he=null,we=null,Ee=null,ae=!1}}}function r(){let G=!1,ae=null,he=null,we=null,Ee=null,le=null,Le=null,Se=null,xt=null;return{setTest:function(Je){G||(Je?$(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(Je){ae!==Je&&!G&&(n.stencilMask(Je),ae=Je)},setFunc:function(Je,Yt,oi){(he!==Je||we!==Yt||Ee!==oi)&&(n.stencilFunc(Je,Yt,oi),he=Je,we=Yt,Ee=oi)},setOp:function(Je,Yt,oi){(le!==Je||Le!==Yt||Se!==oi)&&(n.stencilOp(Je,Yt,oi),le=Je,Le=Yt,Se=oi)},setLocked:function(Je){G=Je},setClear:function(Je){xt!==Je&&(n.clearStencil(Je),xt=Je)},reset:function(){G=!1,ae=null,he=null,we=null,Ee=null,le=null,Le=null,Se=null,xt=null}}}const a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d={},p=new WeakMap,g=[],v=null,m=!1,f=null,x=null,b=null,M=null,y=null,w=null,E=null,_=new $e(0,0,0),T=0,A=!1,L=null,U=null,F=null,D=null,k=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,C=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(P)[1]),z=C>=1):P.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),z=C>=2);let N=null,O={};const ee=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),re=new Qe().fromArray(ee),ie=new Qe().fromArray(J);function ne(G,ae,he,we){const Ee=new Uint8Array(4),le=n.createTexture();n.bindTexture(G,le),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<he;Le++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ae+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return le}const H={};H[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),$(n.DEPTH_TEST),s.setFunc(tr),Ye(!1),Ze(cc),$(n.CULL_FACE),oe(Ri);function $(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function se(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function ye(G,ae){return d[G]!==ae?(n.bindFramebuffer(G,ae),d[G]=ae,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ae),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ge(G,ae){let he=g,we=!1;if(G){he=p.get(ae),he===void 0&&(he=[],p.set(ae,he));const Ee=G.textures;if(he.length!==Ee.length||he[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Le=Ee.length;le<Le;le++)he[le]=n.COLOR_ATTACHMENT0+le;he.length=Ee.length,we=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,we=!0);we&&n.drawBuffers(he)}function ve(G){return v!==G?(n.useProgram(G),v=G,!0):!1}const Ve={[ui]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Rp]:n.FUNC_REVERSE_SUBTRACT};Ve[Ap]=n.MIN,Ve[Cp]=n.MAX;const Ge={[Pp]:n.ZERO,[Ai]:n.ONE,[Lp]:n.SRC_COLOR,[pc]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[Dp]:n.DST_COLOR,[Up]:n.DST_ALPHA,[Ip]:n.ONE_MINUS_SRC_COLOR,[di]:n.ONE_MINUS_SRC_ALPHA,[Op]:n.ONE_MINUS_DST_COLOR,[Np]:n.ONE_MINUS_DST_ALPHA,[kp]:n.CONSTANT_COLOR,[Bp]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Hp]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(G,ae,he,we,Ee,le,Le,Se,xt,Je){if(G===Ri){m===!0&&(se(n.BLEND),m=!1);return}if(m===!1&&($(n.BLEND),m=!0),G!==er){if(G!==f||Je!==A){if((x!==ui||y!==ui)&&(n.blendEquation(n.FUNC_ADD),x=ui,y=ui),Je)switch(G){case Qn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFunc(n.ONE,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",G);break}else switch(G){case Qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uc:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",G);break}b=null,M=null,w=null,E=null,_.set(0,0,0),T=0,f=G,A=Je}return}Ee=Ee||ae,le=le||he,Le=Le||we,(ae!==x||Ee!==y)&&(n.blendEquationSeparate(Ve[ae],Ve[Ee]),x=ae,y=Ee),(he!==b||we!==M||le!==w||Le!==E)&&(n.blendFuncSeparate(Ge[he],Ge[we],Ge[le],Ge[Le]),b=he,M=we,w=le,E=Le),(Se.equals(_)===!1||xt!==T)&&(n.blendColor(Se.r,Se.g,Se.b,xt),_.copy(Se),T=xt),f=G,A=!1}function pe(G,ae){G.side===Ft?se(n.CULL_FACE):$(n.CULL_FACE);let he=G.side===Nt;ae&&(he=!he),Ye(he),G.blending===Qn&&G.transparent===!1?oe(Ri):oe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),a.setMask(G.colorWrite);const we=G.stencilWrite;o.setTest(we),we&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ut(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(G){L!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),L=G)}function Ze(G){G!==Sp?($(n.CULL_FACE),G!==U&&(G===cc?n.cullFace(n.BACK):G===bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),U=G}function it(G){G!==F&&(z&&n.lineWidth(G),F=G)}function Ut(G,ae,he){G?($(n.POLYGON_OFFSET_FILL),(D!==ae||k!==he)&&(D=ae,k=he,s.getReversed()&&(ae=-ae),n.polygonOffset(ae,he))):se(n.POLYGON_OFFSET_FILL)}function ht(G){G?$(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function mt(G){G===void 0&&(G=n.TEXTURE0+q-1),N!==G&&(n.activeTexture(G),N=G)}function V(G,ae,he){he===void 0&&(N===null?he=n.TEXTURE0+q-1:he=N);let we=O[he];we===void 0&&(we={type:void 0,texture:void 0},O[he]=we),(we.type!==G||we.texture!==ae)&&(N!==he&&(n.activeTexture(he),N=he),n.bindTexture(G,ae||H[G]),we.type=G,we.texture=ae)}function Et(){const G=O[N];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function S(){try{n.texSubImage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function X(){try{n.texSubImage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function fe(){try{n.texStorage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function xe(){try{n.texStorage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function W(){try{n.texImage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function de(){try{n.texImage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function me(G){return h[G]!==void 0?h[G]:n.getParameter(G)}function Re(G,ae){h[G]!==ae&&(n.pixelStorei(G,ae),h[G]=ae)}function ce(G){re.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),re.copy(G))}function De(G){ie.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ie.copy(G))}function Pe(G,ae){let he=c.get(ae);he===void 0&&(he=new WeakMap,c.set(ae,he));let we=he.get(G);we===void 0&&(we=n.getUniformBlockIndex(ae,G.name),he.set(G,we))}function Oe(G,ae){const he=c.get(ae).get(G);l.get(ae)!==he&&(n.uniformBlockBinding(ae,he,G.__bindingPointIndex),l.set(ae,he))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},N=null,O={},d={},p=new WeakMap,g=[],v=null,m=!1,f=null,x=null,b=null,M=null,y=null,w=null,E=null,_=new $e(0,0,0),T=0,A=!1,L=null,U=null,F=null,D=null,k=null,re.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:$,disable:se,bindFramebuffer:ye,drawBuffers:ge,useProgram:ve,setBlending:oe,setMaterial:pe,setFlipSided:Ye,setCullFace:Ze,setLineWidth:it,setPolygonOffset:Ut,setScissorTest:ht,activeTexture:mt,bindTexture:V,unbindTexture:Et,compressedTexImage2D:et,compressedTexImage3D:I,texImage2D:W,texImage3D:de,pixelStorei:Re,getParameter:me,updateUBOMapping:Pe,uniformBlockBinding:Oe,texStorage2D:fe,texStorage3D:xe,texSubImage2D:S,texSubImage3D:X,compressedTexSubImage2D:Z,compressedTexSubImage3D:te,scissor:ce,viewport:De,reset:Be}}function Rx(n,e,t,i,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,h=new Set;let d;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,S){return g?new OffscreenCanvas(I,S):ia("canvas")}function m(I,S,X){let Z=1;const te=et(I);if((te.width>X||te.height>X)&&(Z=X/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const fe=Math.floor(Z*te.width),xe=Math.floor(Z*te.height);d===void 0&&(d=v(fe,xe));const W=S?v(fe,xe):d;return W.width=fe,W.height=xe,W.getContext("2d").drawImage(I,0,0,fe,xe),Ne("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+xe+")."),W}else return"data"in I&&Ne("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function f(I){return I.generateMipmaps}function x(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,S,X,Z,te,fe=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xe;Z&&(xe=e.get("EXT_texture_norm16"),xe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=S;if(S===n.RED&&(X===n.FLOAT&&(W=n.R32F),X===n.HALF_FLOAT&&(W=n.R16F),X===n.UNSIGNED_BYTE&&(W=n.R8),X===n.UNSIGNED_SHORT&&xe&&(W=xe.R16_EXT),X===n.SHORT&&xe&&(W=xe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(W=n.R8UI),X===n.UNSIGNED_SHORT&&(W=n.R16UI),X===n.UNSIGNED_INT&&(W=n.R32UI),X===n.BYTE&&(W=n.R8I),X===n.SHORT&&(W=n.R16I),X===n.INT&&(W=n.R32I)),S===n.RG&&(X===n.FLOAT&&(W=n.RG32F),X===n.HALF_FLOAT&&(W=n.RG16F),X===n.UNSIGNED_BYTE&&(W=n.RG8),X===n.UNSIGNED_SHORT&&xe&&(W=xe.RG16_EXT),X===n.SHORT&&xe&&(W=xe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(W=n.RG8UI),X===n.UNSIGNED_SHORT&&(W=n.RG16UI),X===n.UNSIGNED_INT&&(W=n.RG32UI),X===n.BYTE&&(W=n.RG8I),X===n.SHORT&&(W=n.RG16I),X===n.INT&&(W=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(W=n.RGB8UI),X===n.UNSIGNED_SHORT&&(W=n.RGB16UI),X===n.UNSIGNED_INT&&(W=n.RGB32UI),X===n.BYTE&&(W=n.RGB8I),X===n.SHORT&&(W=n.RGB16I),X===n.INT&&(W=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),X===n.UNSIGNED_INT&&(W=n.RGBA32UI),X===n.BYTE&&(W=n.RGBA8I),X===n.SHORT&&(W=n.RGBA16I),X===n.INT&&(W=n.RGBA32I)),S===n.RGB&&(X===n.UNSIGNED_SHORT&&xe&&(W=xe.RGB16_EXT),X===n.SHORT&&xe&&(W=xe.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),S===n.RGBA){const de=fe?ea:Xe.getTransfer(te);X===n.FLOAT&&(W=n.RGBA32F),X===n.HALF_FLOAT&&(W=n.RGBA16F),X===n.UNSIGNED_BYTE&&(W=de===tt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xe&&(W=xe.RGBA16_EXT),X===n.SHORT&&xe&&(W=xe.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function y(I,S){let X;return I?S===null||S===fi||S===nr?X=n.DEPTH24_STENCIL8:S===mi?X=n.DEPTH32F_STENCIL8:S===ir&&(X=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fi||S===nr?X=n.DEPTH_COMPONENT24:S===mi?X=n.DEPTH_COMPONENT32F:S===ir&&(X=n.DEPTH_COMPONENT16),X}function w(I,S){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==bt&&I.minFilter!==Mt?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){const S=I.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&h.delete(S)}function _(I){const S=I.target;S.removeEventListener("dispose",_),L(S)}function T(I){const S=i.get(I);if(S.__webglInit===void 0)return;const X=I.source,Z=p.get(X);if(Z){const te=Z[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&A(I),Object.keys(Z).length===0&&p.delete(X)}i.remove(I)}function A(I){const S=i.get(I);n.deleteTexture(S.__webglTexture);const X=I.source,Z=p.get(X);delete Z[S.__cacheKey],s.memory.textures--}function L(I){const S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let te=0;te<S.__webglFramebuffer[Z].length;te++)n.deleteFramebuffer(S.__webglFramebuffer[Z][te]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=I.textures;for(let Z=0,te=X.length;Z<te;Z++){const fe=i.get(X[Z]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),s.memory.textures--),i.remove(X[Z])}i.remove(I)}let U=0;function F(){U=0}function D(){return U}function k(I){U=I}function q(){const I=U;return I>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),U+=1,I}function z(I){const S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function C(I,S){const X=i.get(I);if(I.isVideoTexture&&V(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){const Z=I.image;if(Z===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{se(X,I,S);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function P(I,S){const X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){se(X,I,S);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function N(I,S){const X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){se(X,I,S);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function O(I,S){const X=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&X.__version!==I.version){ye(X,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}const ee={[Ps]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[Ls]:n.MIRRORED_REPEAT},J={[bt]:n.NEAREST,[Wp]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[Mt]:n.LINEAR,[Is]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},re={[$p]:n.NEVER,[Qp]:n.ALWAYS,[Yp]:n.LESS,[vo]:n.LEQUAL,[Kp]:n.EQUAL,[xo]:n.GEQUAL,[Zp]:n.GREATER,[Jp]:n.NOTEQUAL};function ie(I,S){if(S.type===mi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Mt||S.magFilter===Is||S.magFilter===jr||S.magFilter===Pi||S.minFilter===Mt||S.minFilter===Is||S.minFilter===jr||S.minFilter===Pi)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ee[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ee[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ee[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,J[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,J[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bt||S.minFilter!==jr&&S.minFilter!==Pi||S.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ne(I,S){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",E));const Z=S.source;let te=p.get(Z);te===void 0&&(te={},p.set(Z,te));const fe=z(S);if(fe!==I.__cacheKey){te[fe]===void 0&&(te[fe]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,X=!0),te[fe].usedTimes++;const xe=te[I.__cacheKey];xe!==void 0&&(te[I.__cacheKey].usedTimes--,xe.usedTimes===0&&A(S)),I.__cacheKey=fe,I.__webglTexture=te[fe].texture}return X}function H(I,S,X){return Math.floor(Math.floor(I/X)/S)}function $(I,S,X,Z){const te=I.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,X,Z,S.data);else{te.sort((me,Re)=>me.start-Re.start);let fe=0;for(let me=1;me<te.length;me++){const Re=te[fe],ce=te[me],De=Re.start+Re.count,Pe=H(ce.start,S.width,4),Oe=H(Re.start,S.width,4);ce.start<=De+1&&Pe===Oe&&H(ce.start+ce.count-1,S.width,4)===Pe?Re.count=Math.max(Re.count,ce.start+ce.count-Re.start):(++fe,te[fe]=ce)}te.length=fe+1;const xe=t.getParameter(n.UNPACK_ROW_LENGTH),W=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let me=0,Re=te.length;me<Re;me++){const ce=te[me],De=Math.floor(ce.start/4),Pe=Math.ceil(ce.count/4),Oe=De%S.width,Be=Math.floor(De/S.width),G=Pe;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,Oe,Be,G,1,X,Z,S.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,xe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,W),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function se(I,S,X){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);const te=ne(I,S),fe=S.source;t.bindTexture(Z,I.__webglTexture,n.TEXTURE0+X);const xe=i.get(fe);if(fe.version!==xe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+X),!(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)){const ae=Xe.getPrimaries(Xe.workingColorSpace),he=S.colorSpace===Gi?null:Xe.getPrimaries(S.colorSpace),we=S.colorSpace===Gi||ae===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let W=m(S.image,!1,r.maxTextureSize);W=Et(S,W);const de=a.convert(S.format,S.colorSpace),me=a.convert(S.type);let Re=M(S.internalFormat,de,me,S.normalized,S.colorSpace,S.isVideoTexture);ie(Z,S);let ce;const De=S.mipmaps,Pe=S.isVideoTexture!==!0,Oe=xe.__version===void 0||te===!0,Be=fe.dataReady,G=w(S,W);if(S.isDepthTexture)Re=y(S.format===nn,S.type),Oe&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,Re,W.width,W.height):t.texImage2D(n.TEXTURE_2D,0,Re,W.width,W.height,0,de,me,null));else if(S.isDataTexture)if(De.length>0){Pe&&Oe&&t.texStorage2D(n.TEXTURE_2D,G,Re,De[0].width,De[0].height);for(let ae=0,he=De.length;ae<he;ae++)ce=De[ae],Pe?Be&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ce.width,ce.height,de,me,ce.data):t.texImage2D(n.TEXTURE_2D,ae,Re,ce.width,ce.height,0,de,me,ce.data);S.generateMipmaps=!1}else Pe?(Oe&&t.texStorage2D(n.TEXTURE_2D,G,Re,W.width,W.height),Be&&$(S,W,de,me)):t.texImage2D(n.TEXTURE_2D,0,Re,W.width,W.height,0,de,me,W.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Pe&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,G,Re,De[0].width,De[0].height,W.depth);for(let ae=0,he=De.length;ae<he;ae++)if(ce=De[ae],S.format!==ei)if(de!==null)if(Pe){if(Be)if(S.layerUpdates.size>0){const we=xh(ce.width,ce.height,S.format,S.type);for(const Ee of S.layerUpdates){const le=ce.data.subarray(Ee*we/ce.data.BYTES_PER_ELEMENT,(Ee+1)*we/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ee,ce.width,ce.height,1,de,le)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ce.width,ce.height,W.depth,de,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Re,ce.width,ce.height,W.depth,0,ce.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ce.width,ce.height,W.depth,de,me,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Re,ce.width,ce.height,W.depth,0,de,me,ce.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Pe&&Oe&&t.texStorage2D(n.TEXTURE_2D,G,Re,De[0].width,De[0].height);for(let ae=0,he=De.length;ae<he;ae++)ce=De[ae],S.format!==ei?de!==null?Pe?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,ce.width,ce.height,de,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Re,ce.width,ce.height,0,ce.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?Be&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ce.width,ce.height,de,me,ce.data):t.texImage2D(n.TEXTURE_2D,ae,Re,ce.width,ce.height,0,de,me,ce.data)}else if(S.isDataArrayTexture)if(Pe){if(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,G,Re,W.width,W.height,W.depth),Be)if(S.layerUpdates.size>0){const ae=xh(W.width,W.height,S.format,S.type);for(const he of S.layerUpdates){const we=W.data.subarray(he*ae/W.data.BYTES_PER_ELEMENT,(he+1)*ae/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,W.width,W.height,1,de,me,we)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,de,me,W.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,W.width,W.height,W.depth,0,de,me,W.data);else if(S.isData3DTexture)Pe?(Oe&&t.texStorage3D(n.TEXTURE_3D,G,Re,W.width,W.height,W.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,de,me,W.data)):t.texImage3D(n.TEXTURE_3D,0,Re,W.width,W.height,W.depth,0,de,me,W.data);else if(S.isFramebufferTexture){if(Oe)if(Pe)t.texStorage2D(n.TEXTURE_2D,G,Re,W.width,W.height);else{let ae=W.width,he=W.height;for(let we=0;we<G;we++)t.texImage2D(n.TEXTURE_2D,we,Re,ae,he,0,de,me,null),ae>>=1,he>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),W.parentNode!==ae){ae.appendChild(W),h.add(S),ae.onpaint=he=>{const we=he.changedElements;for(const Ee of h)we.includes(Ee.image)&&(Ee.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,W);else{const he=n.RGBA,we=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,he,we,Ee,W)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(De.length>0){if(Pe&&Oe){const ae=et(De[0]);t.texStorage2D(n.TEXTURE_2D,G,Re,ae.width,ae.height)}for(let ae=0,he=De.length;ae<he;ae++)ce=De[ae],Pe?Be&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de,me,ce):t.texImage2D(n.TEXTURE_2D,ae,Re,de,me,ce);S.generateMipmaps=!1}else if(Pe){if(Oe){const ae=et(W);t.texStorage2D(n.TEXTURE_2D,G,Re,ae.width,ae.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,me,W)}else t.texImage2D(n.TEXTURE_2D,0,Re,de,me,W);f(S)&&x(Z),xe.__version=fe.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ye(I,S,X){if(S.image.length!==6)return;const Z=ne(I,S),te=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+X);const fe=i.get(te);if(te.version!==fe.__version||Z===!0){t.activeTexture(n.TEXTURE0+X);const xe=Xe.getPrimaries(Xe.workingColorSpace),W=S.colorSpace===Gi?null:Xe.getPrimaries(S.colorSpace),de=S.colorSpace===Gi||xe===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const me=S.isCompressedTexture||S.image[0].isCompressedTexture,Re=S.image[0]&&S.image[0].isDataTexture,ce=[];for(let le=0;le<6;le++)!me&&!Re?ce[le]=m(S.image[le],!0,r.maxCubemapSize):ce[le]=Re?S.image[le].image:S.image[le],ce[le]=Et(S,ce[le]);const De=ce[0],Pe=a.convert(S.format,S.colorSpace),Oe=a.convert(S.type),Be=M(S.internalFormat,Pe,Oe,S.normalized,S.colorSpace),G=S.isVideoTexture!==!0,ae=fe.__version===void 0||Z===!0,he=te.dataReady;let we=w(S,De);ie(n.TEXTURE_CUBE_MAP,S);let Ee;if(me){G&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Be,De.width,De.height);for(let le=0;le<6;le++){Ee=ce[le].mipmaps;for(let Le=0;Le<Ee.length;Le++){const Se=Ee[Le];S.format!==ei?Pe!==null?G?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,Se.width,Se.height,Pe,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,Be,Se.width,Se.height,0,Se.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,Se.width,Se.height,Pe,Oe,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,Be,Se.width,Se.height,0,Pe,Oe,Se.data)}}}else{if(Ee=S.mipmaps,G&&ae){Ee.length>0&&we++;const le=et(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Be,le.width,le.height)}for(let le=0;le<6;le++)if(Re){G?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ce[le].width,ce[le].height,Pe,Oe,ce[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Be,ce[le].width,ce[le].height,0,Pe,Oe,ce[le].data);for(let Le=0;Le<Ee.length;Le++){const Se=Ee[Le].image[le].image;G?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,Se.width,Se.height,Pe,Oe,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,Be,Se.width,Se.height,0,Pe,Oe,Se.data)}}else{G?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Pe,Oe,ce[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Be,Pe,Oe,ce[le]);for(let Le=0;Le<Ee.length;Le++){const Se=Ee[Le];G?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,Pe,Oe,Se.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,Be,Pe,Oe,Se.image[le])}}}f(S)&&x(n.TEXTURE_CUBE_MAP),fe.__version=te.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ge(I,S,X,Z,te,fe){const xe=a.convert(X.format,X.colorSpace),W=a.convert(X.type),de=M(X.internalFormat,xe,W,X.normalized,X.colorSpace),me=i.get(S),Re=i.get(X);if(Re.__renderTarget=S,!me.__hasExternalTextures){const ce=Math.max(1,S.width>>fe),De=Math.max(1,S.height>>fe);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,de,ce,De,S.depth,0,xe,W,null):t.texImage2D(te,fe,de,ce,De,0,xe,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,te,Re.__webglTexture,0,ht(S)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,te,Re.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(I,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){const Z=S.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,fe=y(S.stencilBuffer,te),xe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(S),fe,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(S),fe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,fe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,I)}else{const Z=S.textures;for(let te=0;te<Z.length;te++){const fe=Z[te],xe=a.convert(fe.format,fe.colorSpace),W=a.convert(fe.type),de=M(fe.internalFormat,xe,W,fe.normalized,fe.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(S),de,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(S),de,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,de,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(I,S,X){const Z=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(S.depthTexture);if(te.__renderTarget=S,(!te.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z){if(te.__webglInit===void 0&&(te.__webglInit=!0,S.depthTexture.addEventListener("dispose",E)),te.__webglTexture===void 0){te.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),ie(n.TEXTURE_CUBE_MAP,S.depthTexture);const me=a.convert(S.depthTexture.format),Re=a.convert(S.depthTexture.type);let ce;S.depthTexture.format===Li?ce=n.DEPTH_COMPONENT24:S.depthTexture.format===nn&&(ce=n.DEPTH24_STENCIL8);for(let De=0;De<6;De++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ce,S.width,S.height,0,me,Re,null)}}else C(S.depthTexture,0);const fe=te.__webglTexture,xe=ht(S),W=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,de=S.depthTexture.format===nn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Li)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,W,fe,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,de,W,fe,0);else if(S.depthTexture.format===nn)mt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,W,fe,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,de,W,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(I){const S=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){const Z=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=Z}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let Z=0;Z<6;Z++)Ve(S.__webglFramebuffer[Z],I,Z);else{const Z=I.texture.mipmaps;Z&&Z.length>0?Ve(S.__webglFramebuffer[0],I,0):Ve(S.__webglFramebuffer,I,0)}else if(X){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),ve(S.__webglDepthbuffer[Z],I,!1);else{const te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,fe)}}else{const Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ve(S.__webglDepthbuffer,I,!1);else{const te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,fe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(I,S,X){const Z=i.get(I);S!==void 0&&ge(Z.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ge(I)}function pe(I){const S=I.texture,X=i.get(I),Z=i.get(S);I.addEventListener("dispose",_);const te=I.textures,fe=I.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,s.memory.textures++),fe){X.__webglFramebuffer=[];for(let W=0;W<6;W++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[W]=[];for(let de=0;de<S.mipmaps.length;de++)X.__webglFramebuffer[W][de]=n.createFramebuffer()}else X.__webglFramebuffer[W]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let W=0;W<S.mipmaps.length;W++)X.__webglFramebuffer[W]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xe)for(let W=0,de=te.length;W<de;W++){const me=i.get(te[W]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),s.memory.textures++)}if(I.samples>0&&mt(I)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let W=0;W<te.length;W++){const de=te[W];X.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[W]);const me=a.convert(de.format,de.colorSpace),Re=a.convert(de.type),ce=M(de.internalFormat,me,Re,de.normalized,de.colorSpace,I.isXRRenderTarget===!0),De=ht(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,ce,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,X.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ie(n.TEXTURE_CUBE_MAP,S);for(let W=0;W<6;W++)if(S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)ge(X.__webglFramebuffer[W][de],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,de);else ge(X.__webglFramebuffer[W],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);f(S)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let W=0,de=te.length;W<de;W++){const me=te[W],Re=i.get(me);let ce=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Re.__webglTexture),ie(ce,me),ge(X.__webglFramebuffer,I,me,n.COLOR_ATTACHMENT0+W,ce,0),f(me)&&x(ce)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(W=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,Z.__webglTexture),ie(W,S),S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)ge(X.__webglFramebuffer[de],I,S,n.COLOR_ATTACHMENT0,W,de);else ge(X.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,W,0);f(S)&&x(W),t.unbindTexture()}I.depthBuffer&&Ge(I)}function Ye(I){const S=I.textures;for(let X=0,Z=S.length;X<Z;X++){const te=S[X];if(f(te)){const fe=b(I),xe=i.get(te).__webglTexture;t.bindTexture(fe,xe),x(fe),t.unbindTexture()}}}const Ze=[],it=[];function Ut(I){if(I.samples>0){if(mt(I)===!1){const S=I.textures,X=I.width,Z=I.height;let te=n.COLOR_BUFFER_BIT;const fe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(I),W=S.length>1;if(W)for(let me=0;me<S.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);const de=I.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<S.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const Re=i.get(S[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,X,Z,0,0,X,Z,te,n.NEAREST),l===!0&&(Ze.length=0,it.length=0,Ze.push(n.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(Ze.push(fe),it.push(fe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,it)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let me=0;me<S.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const Re=i.get(S[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ht(I){return Math.min(r.maxSamples,I.samples)}function mt(I){const S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function V(I){const S=s.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function Et(I,S){const X=I.colorSpace,Z=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==rr&&X!==Gi&&(Xe.getTransfer(X)===tt?(Z!==ei||te!==Wt)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",X)),S}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=F,this.getTextureUnits=D,this.setTextureUnits=k,this.setTexture2D=C,this.setTexture2DArray=P,this.setTexture3D=N,this.setTextureCube=O,this.rebindTextures=oe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=mt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ax(n,e){function t(i,r=Gi){let a;const s=Xe.getTransfer(r);if(i===Wt)return n.UNSIGNED_BYTE;if(i===Ns)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ds)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ec)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sc)return n.BYTE;if(i===bc)return n.SHORT;if(i===ir)return n.UNSIGNED_SHORT;if(i===Us)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===Rc)return n.ALPHA;if(i===Ac)return n.RGB;if(i===ei)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===nn)return n.DEPTH_STENCIL;if(i===Cc)return n.RED;if(i===Os)return n.RED_INTEGER;if(i===rn)return n.RG;if(i===Fs)return n.RG_INTEGER;if(i===ks)return n.RGBA_INTEGER;if(i===$r||i===Yr||i===Kr||i===Zr)if(s===tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===$r)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===$r)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bs||i===zs||i===Hs||i===Gs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Bs)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vs||i===Ws||i===Xs||i===qs||i===js||i===Jr||i===$s)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Vs||i===Ws)return s===tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Xs)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===qs)return a.COMPRESSED_R11_EAC;if(i===js)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return a.COMPRESSED_RG11_EAC;if(i===$s)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ys||i===Ks||i===Zs||i===Js||i===Qs||i===eo||i===to||i===io||i===no||i===ro||i===ao||i===so||i===oo||i===lo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ys)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ks)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zs)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Js)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qs)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===io)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===no)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ro)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ao)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===so)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oo)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lo)return s===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===co||i===ho||i===uo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===co)return s===tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ho)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===po||i===fo||i===Qr||i===mo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===po)return a.COMPRESSED_RED_RGTC1_EXT;if(i===fo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`;class Lx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new uh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new xi({vertexShader:Cx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Ga(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ix extends an{constructor(e,t){super();const i=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Lx,f={},x=t.getContextAttributes();let b=null,M=null;const y=[],w=[],E=new qe;let _=null,T=null;const A=new jt;A.viewport=new Qe;const L=new jt;L.viewport=new Qe;const U=[A,L],F=new zf;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let $=y[H];return $===void 0&&($=new Ao,y[H]=$),$.getTargetRaySpace()},this.getControllerGrip=function(H){let $=y[H];return $===void 0&&($=new Ao,y[H]=$),$.getGripSpace()},this.getHand=function(H){let $=y[H];return $===void 0&&($=new Ao,y[H]=$),$.getHandSpace()};function q(H){const $=w.indexOf(H.inputSource);if($===-1)return;const se=y[$];se!==void 0&&(se.update(H.inputSource,H.frame,c||s),se.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",C);for(let H=0;H<y.length;H++){const $=w[H];$!==null&&(w[H]=null,y[H].disconnect($))}D=null,k=null,m.reset();for(const H in f)delete f[H];if(e.setRenderTarget(b),p=null,d=null,h=null,r=null,M=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(E.width,E.height,!1),T!==null){const H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",z),r.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,se=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=x.stencil?nn:Li,se=x.stencil?nr:fi);const ge={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ti(d.textureWidth,d.textureHeight,{format:ei,type:Wt,depthTexture:new mr(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const $={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ti(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Wt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(H){for(let $=0;$<H.removed.length;$++){const se=H.removed[$],ye=w.indexOf(se);ye>=0&&(w[ye]=null,y[ye].disconnect(se))}for(let $=0;$<H.added.length;$++){const se=H.added[$];let ye=w.indexOf(se);if(ye===-1){for(let ve=0;ve<y.length;ve++)if(ve>=w.length){w.push(se),ye=ve;break}else if(w[ve]===null){w[ve]=se,ye=ve;break}if(ye===-1)break}const ge=y[ye];ge&&ge.connect(se)}}const P=new K,N=new K;function O(H,$,se){P.setFromMatrixPosition($.matrixWorld),N.setFromMatrixPosition(se.matrixWorld);const ye=P.distanceTo(N),ge=$.projectionMatrix.elements,ve=se.projectionMatrix.elements,Ve=ge[14]/(ge[10]-1),Ge=ge[14]/(ge[10]+1),oe=(ge[9]+1)/ge[5],pe=(ge[9]-1)/ge[5],Ye=(ge[8]-1)/ge[0],Ze=(ve[8]+1)/ve[0],it=Ve*Ye,Ut=Ve*Ze,ht=ye/(-Ye+Ze),mt=ht*-Ye;if($.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(mt),H.translateZ(ht),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ge[10]===-1)H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const V=Ve+ht,Et=Ge+ht,et=it-mt,I=Ut+(ye-mt),S=oe*Ge/Et*V,X=pe*Ge/Et*V;H.projectionMatrix.makePerspective(et,I,S,X,V,Et),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ee(H,$){$===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices($.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let $=H.near,se=H.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(se=m.depthFar)),F.near=L.near=A.near=$,F.far=L.far=A.far=se,(D!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,k=F.far),F.layers.mask=H.layers.mask|6,A.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;const ye=H.parent,ge=F.cameras;ee(F,ye);for(let ve=0;ve<ge.length;ve++)ee(ge[ve],ye);ge.length===2?O(F,A,L):F.projectionMatrix.copy(A.projectionMatrix),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),J(H,F,ye)};function J(H,$,se){se===null?H.matrix.copy($.matrixWorld):(H.matrix.copy(se.matrixWorld),H.matrix.invert(),H.matrix.multiply($.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=yo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(H){return f[H]};let re=null;function ie(H,$){if(u=$.getViewerPose(c||s),g=$,u!==null){const se=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ye=!1;se.length!==F.cameras.length&&(F.cameras.length=0,ye=!0);for(let ve=0;ve<se.length;ve++){const Ve=se[ve];let Ge=null;if(p!==null)Ge=p.getViewport(Ve);else{const pe=h.getViewSubImage(d,Ve);Ge=pe.viewport,ve===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let oe=U[ve];oe===void 0&&(oe=new jt,oe.layers.enable(ve),oe.viewport=new Qe,U[ve]=oe),oe.matrix.fromArray(Ve.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ve.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ve===0&&(F.matrix.copy(oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ye===!0&&F.cameras.push(oe)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const ve=h.getDepthInformation(se[0]);ve&&ve.isValid&&ve.texture&&m.init(ve,r.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let ve=0;ve<se.length;ve++){const Ve=se[ve].camera;if(Ve){let Ge=f[Ve];Ge||(Ge=new uh,f[Ve]=Ge);const oe=h.getCameraImage(Ve);Ge.sourceTexture=oe}}}}for(let se=0;se<y.length;se++){const ye=w[se],ge=y[se];ye!==null&&ge!==void 0&&ge.update(ye,$,c||s)}re&&re(H,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const ne=new _h;ne.setAnimationLoop(ie),this.setAnimationLoop=function(H){re=H},this.dispose=function(){}}}const Ux=new dt,$h=new ke;$h.set(-1,0,0,0,1,0,0,0,1);function Nx(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,ph(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,x,b,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),h(m,f)):f.isMeshPhongMaterial?(a(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),v(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Nt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Nt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=e.get(f),b=x.envMap,M=x.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($h),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const x=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Dx(n,e,t,i){let r={},a={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const w=y.program;i.uniformBlockBinding(M,w)}function c(M,y){let w=r[M.id];w===void 0&&(m(M),w=u(M),r[M.id]=w,M.addEventListener("dispose",x));const E=y.program;i.updateUBOMapping(M,E);const _=e.render.frame;a[M.id]!==_&&(d(M),a[M.id]=_)}function u(M){const y=h();M.__bindingPointIndex=y;const w=n.createBuffer(),E=M.__size,_=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,w),w}function h(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=r[M.id],w=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let _=0,T=w.length;_<T;_++){const A=w[_];if(Array.isArray(A))for(let L=0,U=A.length;L<U;L++)p(A[L],_,L,E);else p(A,_,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,y,w,E){if(v(M,y,w,E)===!0){const _=M.__offset,T=M.value;if(Array.isArray(T)){let A=0;for(let L=0;L<T.length;L++){const U=T[L],F=f(U);g(U,M.__data,A),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(A+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,M.__data)}}function g(M,y,w){typeof M=="number"||typeof M=="boolean"?y[0]=M:M.isMatrix3?(y[0]=M.elements[0],y[1]=M.elements[1],y[2]=M.elements[2],y[3]=0,y[4]=M.elements[3],y[5]=M.elements[4],y[6]=M.elements[5],y[7]=0,y[8]=M.elements[6],y[9]=M.elements[7],y[10]=M.elements[8],y[11]=0):ArrayBuffer.isView(M)?y.set(new M.constructor(M.buffer,M.byteOffset,y.length)):M.toArray(y,w)}function v(M,y,w,E){const _=M.value,T=y+"_"+w;if(E[T]===void 0)return typeof _=="number"||typeof _=="boolean"?E[T]=_:ArrayBuffer.isView(_)?E[T]=_.slice():E[T]=_.clone(),!0;{const A=E[T];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(M){const y=M.uniforms;let w=0;const E=16;for(let T=0,A=y.length;T<A;T++){const L=Array.isArray(y[T])?y[T]:[y[T]];for(let U=0,F=L.length;U<F;U++){const D=L[U],k=Array.isArray(D.value)?D.value:[D.value];for(let q=0,z=k.length;q<z;q++){const C=k[q],P=f(C),N=w%E,O=N%P.boundary,ee=N+O;w+=O,ee!==0&&E-ee<P.storage&&(w+=E-ee),D.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=w,w+=P.storage}}}const _=w%E;return _>0&&(w+=E-_),M.__size=w,M.__cache={},this}function f(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",M),y}function x(M){const y=M.target;y.removeEventListener("dispose",x);const w=s.indexOf(y.__bindingPointIndex);s.splice(w,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete a[y.id]}function b(){for(const M in r)n.deleteBuffer(r[M]);s=[],r={},a={}}return{bind:l,update:c,dispose:b}}const Ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function Fx(){return Mi===null&&(Mi=new Af(Ox,16,16,rn,gi),Mi.name="DFG_LUT",Mi.minFilter=Mt,Mi.magFilter=Mt,Mi.wrapS=Ci,Mi.wrapT=Ci,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class kx{constructor(e={}){const{canvas:t=nf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Wt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=s;const v=p,m=new Set([ks,Fs,Os]),f=new Set([Wt,fi,ir,nr,Ns,Ds]),x=new Uint32Array(4),b=new Int32Array(4),M=new K;let y=null,w=null;const E=[],_=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,U=null,F=null,D=null,k=null;this._outputColorSpace=Xt;let q=0,z=0,C=null,P=-1,N=null;const O=new Qe,ee=new Qe;let J=null;const re=new $e(0);let ie=0,ne=t.width,H=t.height,$=1,se=null,ye=null;const ge=new Qe(0,0,ne,H),ve=new Qe(0,0,ne,H);let Ve=!1;const Ge=new nh;let oe=!1,pe=!1;const Ye=new dt,Ze=new K,it=new Qe,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function mt(){return C===null?$:1}let V=i;function Et(R,B){return t.getContext(R,B)}let et,I,S,X,Z,te,fe,xe,W,de,me,Re,ce,De,Pe,Oe,Be,G,ae,he,we,Ee,le;try{const R={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ys}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Yt,!1),V===null){const B="webgl2";if(V=Et(B,R),V===null)throw Et(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(R){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),Ke("WebGLRenderer: "+R.message),R}function Le(){et=new F0(V),et.init(),we=new Ax(V,et),I=new R0(V,et,e,we),S=new Tx(V,et),I.reversedDepthBuffer&&d&&S.buffers.depth.setReversed(!0),F=V.createFramebuffer(),D=V.createFramebuffer(),k=V.createFramebuffer(),X=new z0(V),Z=new dx,te=new Rx(V,et,S,Z,I,we,X),fe=new O0(A),xe=new Gf(V),Ee=new E0(V,xe),W=new k0(V,xe,X,Ee),de=new G0(V,W,xe,Ee,X),G=new H0(V,I,te),Pe=new A0(Z),me=new ux(A,fe,et,I,Ee,Pe),Re=new Nx(A,Z),ce=new fx,De=new yx(et),Be=new b0(A,fe,S,de,g,l),Oe=new Ex(A,de,I),le=new Dx(V,X,I,S),ae=new T0(V,et,X),he=new B0(V,et,X),X.programs=me.programs,A.capabilities=I,A.extensions=et,A.properties=Z,A.renderLists=ce,A.shadowMap=Oe,A.state=S,A.info=X}v!==Wt&&(T=new W0(v,t.width,t.height,o,r,a));const Se=new Ix(A,V);this.xr=Se,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(ne,H,!1))},this.getSize=function(R){return R.set(ne,H)},this.setSize=function(R,B,Q=!0){if(Se.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=R,H=B,t.width=Math.floor(R*$),t.height=Math.floor(B*$),Q===!0&&(t.style.width=R+"px",t.style.height=B+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(ne*$,H*$).floor()},this.setDrawingBufferSize=function(R,B,Q){ne=R,H=B,$=Q,t.width=Math.floor(R*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(v===Wt){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(ge)},this.setViewport=function(R,B,Q,Y){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,B,Q,Y),S.viewport(O.copy(ge).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,B,Q,Y){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,B,Q,Y),S.scissor(ee.copy(ve).multiplyScalar($).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(R){S.setScissorTest(Ve=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){ye=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Q=!0){let Y=0;if(R){let j=!1;if(C!==null){const ue=C.texture.format;j=m.has(ue)}if(j){const ue=C.texture.type,Me=f.has(ue),be=Be.getClearColor(),Te=Be.getClearAlpha(),Ie=be.r,He=be.g,je=be.b;Me?(x[0]=Ie,x[1]=He,x[2]=je,x[3]=Te,V.clearBufferuiv(V.COLOR,0,x)):(b[0]=Ie,b[1]=He,b[2]=je,b[3]=Te,V.clearBufferiv(V.COLOR,0,b))}else Y|=V.COLOR_BUFFER_BIT}B&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),Be.dispose(),ce.dispose(),De.dispose(),Z.dispose(),fe.dispose(),de.dispose(),Ee.dispose(),le.dispose(),me.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",pl),Se.removeEventListener("sessionend",fl),Yi.stop()};function xt(R){R.preventDefault(),Nc("WebGLRenderer: Context Lost."),L=!0}function Je(){Nc("WebGLRenderer: Context Restored."),L=!1;const R=X.autoReset,B=Oe.enabled,Q=Oe.autoUpdate,Y=Oe.needsUpdate,j=Oe.type;Le(),X.autoReset=R,Oe.enabled=B,Oe.autoUpdate=Q,Oe.needsUpdate=Y,Oe.type=j}function Yt(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oi(R){const B=R.target;B.removeEventListener("dispose",oi),Iu(B)}function Iu(R){Uu(R),Z.remove(R)}function Uu(R){const B=Z.get(R).programs;B!==void 0&&(B.forEach(function(Q){me.releaseProgram(Q)}),R.isShaderMaterial&&me.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Q,Y,j,ue){B===null&&(B=Ut);const Me=j.isMesh&&j.matrixWorld.determinantAffine()<0,be=Ou(R,B,Q,Y,j);S.setMaterial(Y,Me);let Te=Q.index,Ie=1;if(Y.wireframe===!0){if(Te=W.getWireframeAttribute(Q),Te===void 0)return;Ie=2}const He=Q.drawRange,je=Q.attributes.position;let Ce=He.start*Ie,nt=(He.start+He.count)*Ie;ue!==null&&(Ce=Math.max(Ce,ue.start*Ie),nt=Math.min(nt,(ue.start+ue.count)*Ie)),Te!==null?(Ce=Math.max(Ce,0),nt=Math.min(nt,Te.count)):je!=null&&(Ce=Math.max(Ce,0),nt=Math.min(nt,je.count));const gt=nt-Ce;if(gt<0||gt===1/0)return;Ee.setup(j,Y,be,Q,Te);let st,ot=ae;if(Te!==null&&(st=xe.get(Te),ot=he,ot.setIndex(st)),j.isMesh)Y.wireframe===!0?(S.setLineWidth(Y.wireframeLinewidth*mt()),ot.setMode(V.LINES)):ot.setMode(V.TRIANGLES);else if(j.isLine){let ut=Y.linewidth;ut===void 0&&(ut=1),S.setLineWidth(ut*mt()),j.isLineSegments?ot.setMode(V.LINES):j.isLineLoop?ot.setMode(V.LINE_LOOP):ot.setMode(V.LINE_STRIP)}else j.isPoints?ot.setMode(V.POINTS):j.isSprite&&ot.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(et.get("WEBGL_multi_draw"))ot.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const ut=j._multiDrawStarts,Ae=j._multiDrawCounts,Pt=j._multiDrawCount,Ki=Te?xe.get(Te).bytesPerElement:1,Ht=Z.get(Y).currentProgram.getUniforms();for(let li=0;li<Pt;li++)Ht.setValue(V,"_gl_DrawID",li),ot.render(ut[li]/Ki,Ae[li])}else if(j.isInstancedMesh)ot.renderInstances(Ce,gt,j.count);else if(Q.isInstancedBufferGeometry){const ut=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ae=Math.min(Q.instanceCount,ut);ot.renderInstances(Ce,gt,Ae)}else ot.render(Ce,gt)};function dl(R,B,Q,Y){U!==null&&R.isNodeMaterial&&U.setObject(Y,R),oe===!0&&Pe.setState(R,Q,!1),R.transparent===!0&&R.side===Ft&&R.forceSinglePass===!1?(R.side=Nt,R.needsUpdate=!0,br(R,B,Y),R.side=en,R.needsUpdate=!0,br(R,B,Y),R.side=Ft):br(R,B,Y)}this.compile=function(R,B,Q=null){Q===null&&(Q=R),U!==null&&U.renderStart(R,B,Q),w=De.get(Q),w.init(B),_.push(w),Q.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),R!==Q&&R.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),pe=this.localClippingEnabled,oe=Pe.init(this.clippingPlanes,pe),oe===!0&&Pe.setGlobalState(this.clippingPlanes,B),U!==null&&Oe.render(w.state.shadowsArray,Q,B);const Y=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const ue=j.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){const be=ue[Me];dl(be,Q,B,j),Y.add(be)}else dl(ue,Q,B,j),Y.add(ue)}),w=_.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(R,B,Q=null){const Y=this.compile(R,B,Q);return new Promise(j=>{function ue(){if(Y.forEach(function(Me){const be=Z.get(Me).currentProgram;(be===void 0||be.isReady())&&Y.delete(Me)}),Y.size===0){j(R);return}setTimeout(ue,10)}et.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Va=null;function Nu(R){Va&&Va(R)}function pl(){Yi.stop()}function fl(){Yi.start()}const Yi=new _h;Yi.setAnimationLoop(Nu),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(R){Va=R,Se.setAnimationLoop(R),R===null?Yi.stop():Yi.start()},Se.addEventListener("sessionstart",pl),Se.addEventListener("sessionend",fl),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(R,B);const Q=Se.enabled===!0&&Se.isPresenting===!0,Y=T!==null&&(C===null||Q)&&T.begin(A,C);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(B),B=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,B,C),w=De.get(R,_.length),w.init(B),w.state.textureUnits=te.getTextureUnits(),_.push(w),Ye.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ge.setFromProjectionMatrix(Ye,vi,B.reversedDepth),pe=this.localClippingEnabled,oe=Pe.init(this.clippingPlanes,pe),y=ce.get(R,E.length),y.init(),E.push(y),Se.enabled===!0&&Se.isPresenting===!0){const ue=A.xr.getDepthSensingMesh();ue!==null&&Wa(ue,B,-1/0,A.sortObjects)}Wa(R,B,0,A.sortObjects),y.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&y.sort(se,ye),ht=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,ht&&Be.addToRenderList(y,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&Pe.beginShadows();const j=w.state.shadowsArray;if(Oe.render(j,R,B),oe===!0&&Pe.endShadows(),(Y&&T.hasRenderPass())===!1){const ue=y.opaque,Me=y.transmissive;if(w.setupLights(),B.isArrayCamera){const be=B.cameras;if(Me.length>0)for(let Te=0,Ie=be.length;Te<Ie;Te++){const He=be[Te];gl(ue,Me,R,He)}ht&&Be.render(R);for(let Te=0,Ie=be.length;Te<Ie;Te++){const He=be[Te];ml(y,R,He,He.viewport)}}else Me.length>0&&gl(ue,Me,R,B),ht&&Be.render(R),ml(y,R,B)}C!==null&&z===0&&(te.updateMultisampleRenderTarget(C),te.updateRenderTargetMipmap(C)),Y&&T.end(A),R.isScene===!0&&R.onAfterRender(A,R,B),Ee.resetDefaultState(),P=-1,N=null,_.pop(),_.length>0?(w=_[_.length-1],te.setTextureUnits(w.state.textureUnits),oe===!0&&Pe.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,U!==null&&U.renderEnd()};function Wa(R,B,Q,Y){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLightProbeGrid)w.pushLightProbeGrid(R);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(Ge)){Y&&it.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ye);const ue=de.update(R),Me=R.material;Me.visible&&y.push(R,ue,Me,Q,it.z,null,B)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(Ge))){const ue=de.update(R),Me=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),it.copy(R.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),it.copy(ue.boundingSphere.center)),it.applyMatrix4(R.matrixWorld).applyMatrix4(Ye)),Array.isArray(Me)){const be=ue.groups;for(let Te=0,Ie=be.length;Te<Ie;Te++){const He=be[Te],je=Me[He.materialIndex];je&&je.visible&&y.push(R,ue,je,Q,it.z,He,B)}}else Me.visible&&y.push(R,ue,Me,Q,it.z,null,B)}}const j=R.children;for(let ue=0,Me=j.length;ue<Me;ue++)Wa(j[ue],B,Q,Y)}function ml(R,B,Q,Y){const{opaque:j,transmissive:ue,transparent:Me}=R;w.setupLightsView(Q),oe===!0&&Pe.setGlobalState(A.clippingPlanes,Q),Y&&S.viewport(O.copy(Y)),j.length>0&&Sr(j,B,Q),ue.length>0&&Sr(ue,B,Q),Me.length>0&&Sr(Me,B,Q),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function gl(R,B,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){const je=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new ti(1,1,{generateMipmaps:!0,type:je?gi:Wt,minFilter:Pi,samples:Math.max(4,I.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const j=w.state.transmissionRenderTarget[Y.id],ue=Y.viewport||O;j.setSize(ue.z*A.transmissionResolutionScale,ue.w*A.transmissionResolutionScale);const Me=A.getRenderTarget(),be=A.getActiveCubeFace(),Te=A.getActiveMipmapLevel();A.setRenderTarget(j),A.getClearColor(re),ie=A.getClearAlpha(),ie<1&&A.setClearColor(16777215,.5),A.clear(),ht&&Be.render(Q);const Ie=A.toneMapping;A.toneMapping=pi;const He=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),oe===!0&&Pe.setGlobalState(A.clippingPlanes,Y),Sr(R,Q,Y),te.updateMultisampleRenderTarget(j),te.updateRenderTargetMipmap(j),et.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ce=0,nt=B.length;Ce<nt;Ce++){const gt=B[Ce],{object:st,geometry:ot,material:ut,group:Ae}=gt;if(ut.side===Ft&&st.layers.test(Y.layers)){const Pt=ut.side;ut.side=Nt,ut.needsUpdate=!0,vl(st,Q,Y,ot,ut,Ae),ut.side=Pt,ut.needsUpdate=!0,je=!0}}je===!0&&(te.updateMultisampleRenderTarget(j),te.updateRenderTargetMipmap(j))}A.setRenderTarget(Me,be,Te),A.setClearColor(re,ie),He!==void 0&&(Y.viewport=He),A.toneMapping=Ie}function Sr(R,B,Q){const Y=B.isScene===!0?B.overrideMaterial:null;for(let j=0,ue=R.length;j<ue;j++){const Me=R[j],{object:be,geometry:Te,group:Ie}=Me;let He=Me.material;He.allowOverride===!0&&Y!==null&&(He=Y),be.layers.test(Q.layers)&&vl(be,B,Q,Te,He,Ie)}}function vl(R,B,Q,Y,j,ue){U!==null&&j.isNodeMaterial&&U.setObject(R,j),R.onBeforeRender(A,B,Q,Y,j,ue),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(A,B,Q,Y,R,ue),j.transparent===!0&&j.side===Ft&&j.forceSinglePass===!1?(j.side=Nt,j.needsUpdate=!0,A.renderBufferDirect(Q,B,Y,j,R,ue),j.side=en,j.needsUpdate=!0,A.renderBufferDirect(Q,B,Y,j,R,ue),j.side=Ft):A.renderBufferDirect(Q,B,Y,j,R,ue),R.onAfterRender(A,B,Q,Y,j,ue)}function br(R,B,Q){B.isScene!==!0&&(B=Ut);const Y=Z.get(R),j=w.state.lights,ue=w.state.shadowsArray,Me=j.state.version,be=me.getParameters(R,j.state,ue,B,Q,w.state.lightProbeGridArray),Te=me.getProgramCacheKey(be);let Ie=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;const He=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=fe.get(R.envMap||Y.environment,He),Y.envMapRotation=Y.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Ie===void 0&&(R.addEventListener("dispose",oi),Ie=new Map,Y.programs=Ie);let je=Ie.get(Te);if(je!==void 0){if(Y.currentProgram===je&&Y.lightsStateVersion===Me)return _l(R,be),je}else be.uniforms=me.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,Q,be),R.onBeforeCompile(be,A),je=me.acquireProgram(be,Te),Ie.set(Te,je),Y.uniforms=be.uniforms;const Ce=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ce.clippingPlanes=Pe.uniform),_l(R,be),Y.needsLights=ku(R),Y.lightsStateVersion=Me,Y.needsLights&&(Ce.ambientLightColor.value=j.state.ambient,Ce.lightProbe.value=j.state.probe,Ce.sunLights.value=j.state.sun,Ce.sunLightShadows.value=j.state.sunShadow,Ce.directionalLights.value=j.state.directional,Ce.directionalLightShadows.value=j.state.directionalShadow,Ce.spotLights.value=j.state.spot,Ce.spotLightShadows.value=j.state.spotShadow,Ce.rectAreaLights.value=j.state.rectArea,Ce.ltc_1.value=j.state.rectAreaLTC1,Ce.ltc_2.value=j.state.rectAreaLTC2,Ce.pointLights.value=j.state.point,Ce.pointLightShadows.value=j.state.pointShadow,Ce.hemisphereLights.value=j.state.hemi,Ce.sunShadowMatrix.value=j.state.sunShadowMatrix,Ce.sunShadowCascade.value=j.state.sunShadowCascade,Ce.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ce.spotLightMatrix.value=j.state.spotLightMatrix,Ce.spotLightMap.value=j.state.spotLightMap,Ce.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.lightProbeGrid=w.state.lightProbeGridArray.length>0,Y.currentProgram=je,Y.uniformsList=null,je}function xl(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=Pa.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function _l(R,B){const Q=Z.get(R);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Du(R,B){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;M.setFromMatrixPosition(B.matrixWorld);for(let Q=0,Y=R.length;Q<Y;Q++){const j=R[Q];if(j.texture!==null&&j.boundingBox.containsPoint(M))return j}return null}function Ou(R,B,Q,Y,j){B.isScene!==!0&&(B=Ut),te.resetTextureUnits();const ue=B.fog,Me=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,be=C===null?A.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xe.workingColorSpace,Te=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ie=fe.get(Y.envMap||Me,Te),He=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ce=!!Q.morphAttributes.position,nt=!!Q.morphAttributes.normal,gt=!!Q.morphAttributes.color;let st=pi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(st=A.toneMapping);const ot=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ut=ot!==void 0?ot.length:0,Ae=Z.get(Y),Pt=w.state.lights;if(oe===!0&&(pe===!0||R!==N)){const at=R===N&&Y.id===P;Pe.setState(Y,R,at)}let Ki=!1;Y.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Pt.state.version||Ae.outputColorSpace!==be||j.isBatchedMesh&&Ae.batching===!1||!j.isBatchedMesh&&Ae.batching===!0||j.isBatchedMesh&&Ae.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ae.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ae.instancing===!1||!j.isInstancedMesh&&Ae.instancing===!0||j.isSkinnedMesh&&Ae.skinning===!1||!j.isSkinnedMesh&&Ae.skinning===!0||j.isInstancedMesh&&Ae.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ae.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ae.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ae.instancingMorph===!1&&j.morphTexture!==null||Ae.envMap!==Ie||Y.fog===!0&&Ae.fog!==ue||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Pe.numPlanes||Ae.numIntersection!==Pe.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==je||Ae.morphTargets!==Ce||Ae.morphNormals!==nt||Ae.morphColors!==gt||Ae.toneMapping!==st||Ae.morphTargetsCount!==ut||!!Ae.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Ki=!0):(Ki=!0,Ae.__version=Y.version);let Ht=Ae.currentProgram;Ki===!0&&(Ht=br(Y,B,j),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,Ht,Ae));let li=!1,Bi=!1,fn=!1;const rt=Ht.getUniforms(),pt=Ae.uniforms;if(S.useProgram(Ht.program)&&(li=!0,Bi=!0,fn=!0),Y.id!==P&&(P=Y.id,Bi=!0),Ae.needsLights){const at=Du(w.state.lightProbeGridArray,j);Ae.lightProbeGrid!==at&&(Ae.lightProbeGrid=at,Bi=!0)}if(li||N!==R){S.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),rt.setValue(V,"projectionMatrix",R.projectionMatrix),rt.setValue(V,"viewMatrix",R.matrixWorldInverse);const at=rt.map.cameraPosition;at!==void 0&&at.setValue(V,Ze.setFromMatrixPosition(R.matrixWorld)),I.logarithmicDepthBuffer&&rt.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&rt.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),N!==R&&(N=R,Bi=!0,fn=!0)}if(Ae.needsLights&&(Pt.state.sunShadowMap.length>0&&rt.setValue(V,"sunShadowMap",Pt.state.sunShadowMap,te),Pt.state.directionalShadowMap.length>0&&rt.setValue(V,"directionalShadowMap",Pt.state.directionalShadowMap,te),Pt.state.spotShadowMap.length>0&&rt.setValue(V,"spotShadowMap",Pt.state.spotShadowMap,te),Pt.state.pointShadowMap.length>0&&rt.setValue(V,"pointShadowMap",Pt.state.pointShadowMap,te)),j.isSkinnedMesh){rt.setOptional(V,j,"bindMatrix"),rt.setOptional(V,j,"bindMatrixInverse");const at=j.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),rt.setValue(V,"boneTexture",at.boneTexture,te))}j.isBatchedMesh&&(rt.setOptional(V,j,"batchingTexture"),rt.setValue(V,"batchingTexture",j._matricesTexture,te),rt.setOptional(V,j,"batchingIdTexture"),rt.setValue(V,"batchingIdTexture",j._indirectTexture,te),rt.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&rt.setValue(V,"batchingColorTexture",j._colorsTexture,te));const zi=Q.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&G.update(j,Q,Ht),(Bi||Ae.receiveShadow!==j.receiveShadow)&&(Ae.receiveShadow=j.receiveShadow,rt.setValue(V,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(pt.envMapIntensity.value=B.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=Fx()),Bi){if(rt.setValue(V,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&Fu(pt,fn),ue&&Y.fog===!0&&Re.refreshFogUniforms(pt,ue),Re.refreshMaterialUniforms(pt,Y,$,H,w.state.transmissionRenderTarget[R.id]),Ae.needsLights&&Ae.lightProbeGrid){const at=Ae.lightProbeGrid;pt.probesSH.value=at.texture,pt.probesMin.value.copy(at.boundingBox.min),pt.probesMax.value.copy(at.boundingBox.max),pt.probesResolution.value.copy(at.resolution)}Pa.upload(V,xl(Ae),pt,te)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pa.upload(V,xl(Ae),pt,te),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&rt.setValue(V,"center",j.center),rt.setValue(V,"modelViewMatrix",j.modelViewMatrix),rt.setValue(V,"normalMatrix",j.normalMatrix),rt.setValue(V,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){const at=Y.uniformsGroups;for(let qn=0,mn=at.length;qn<mn;qn++){const Ml=at[qn];le.update(Ml,Ht),le.bind(Ml,Ht)}}return Ht}function Fu(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function ku(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,B,Q){const Y=Z.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Z.get(R.texture).__webglTexture=B,Z.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){const Q=Z.get(R);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Q=0){C=R,q=B,z=Q;let Y=null,j=!1,ue=!1;if(R){const Me=Z.get(R);if(Me.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(V.FRAMEBUFFER,Me.__webglFramebuffer),O.copy(R.viewport),ee.copy(R.scissor),J=R.scissorTest,S.viewport(O),S.scissor(ee),S.setScissorTest(J),P=-1;return}else if(Me.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(Me.__hasExternalTextures)te.rebindTextures(R,Z.get(R.texture).__webglTexture,Z.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ie=R.depthTexture;if(Me.__boundDepthTexture!==Ie){if(Ie!==null&&Z.has(Ie)&&(R.width!==Ie.image.width||R.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}const be=R.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ue=!0);const Te=Z.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Te[B])?Y=Te[B][Q]:Y=Te[B],j=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?Y=Z.get(R).__webglMultisampledFramebuffer:Array.isArray(Te)?Y=Te[Q]:Y=Te,O.copy(R.viewport),ee.copy(R.scissor),J=R.scissorTest}else O.copy(ge).multiplyScalar($).floor(),ee.copy(ve).multiplyScalar($).floor(),J=Ve;if(Q!==0&&(Y=F),S.bindFramebuffer(V.FRAMEBUFFER,Y)&&S.drawBuffers(R,Y),S.viewport(O),S.scissor(ee),S.setScissorTest(J),j){const Me=Z.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,Q)}else if(ue){const Me=B;for(let be=0;be<R.textures.length;be++){const Te=Z.get(R.textures[be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+be,Te.__webglTexture,Q,Me)}}else if(R!==null&&Q!==0){const Me=Z.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Me.__webglTexture,Q)}P=-1};function yl(R){const B=Z.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=I.textureFormatReadable(R.format),B.__typeReadable=I.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Q,Y,j,ue,Me,be=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){S.bindFramebuffer(V.FRAMEBUFFER,Te);try{const Ie=R.textures[be],He=Ie.format,je=Ie.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+be);const Ce=yl(Ie);if(Ce.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Y&&Q>=0&&Q<=R.height-j&&V.readPixels(B,Q,Y,j,we.convert(He),we.convert(je),ue)}finally{const Ie=C!==null?Z.get(C).__webglFramebuffer:null;S.bindFramebuffer(V.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(R,B,Q,Y,j,ue,Me,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(B>=0&&B<=R.width-Y&&Q>=0&&Q<=R.height-j){S.bindFramebuffer(V.FRAMEBUFFER,Te);const Ie=R.textures[be],He=Ie.format,je=Ie.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+be);const Ce=yl(Ie);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,nt),V.bufferData(V.PIXEL_PACK_BUFFER,ue.byteLength,V.STREAM_READ),V.readPixels(B,Q,Y,j,we.convert(He),we.convert(je),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const gt=C!==null?Z.get(C).__webglFramebuffer:null;S.bindFramebuffer(V.FRAMEBUFFER,gt);const st=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await rf(V,st,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,nt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ue),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(nt),V.deleteSync(st),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Q=0){const Y=Math.pow(2,-Q),j=Math.floor(R.image.width*Y),ue=Math.floor(R.image.height*Y),Me=B!==null?B.x:0,be=B!==null?B.y:0;te.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Me,be,j,ue),S.unbindTexture()},this.copyTextureToTexture=function(R,B,Q=null,Y=null,j=0,ue=0){let Me,be,Te,Ie,He,je,Ce,nt,gt;const st=R.isCompressedTexture?R.mipmaps[ue]:R.image;if(Q!==null)Me=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,Te=Q.isBox3?Q.max.z-Q.min.z:1,Ie=Q.min.x,He=Q.min.y,je=Q.isBox3?Q.min.z:0;else{const pt=Math.pow(2,-j);Me=Math.floor(st.width*pt),be=Math.floor(st.height*pt),R.isDataArrayTexture?Te=st.depth:R.isData3DTexture?Te=Math.floor(st.depth*pt):Te=1,Ie=0,He=0,je=0}Y!==null?(Ce=Y.x,nt=Y.y,gt=Y.z):(Ce=0,nt=0,gt=0);const ot=we.convert(B.format),ut=we.convert(B.type);let Ae;B.isData3DTexture?(te.setTexture3D(B,0),Ae=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(te.setTexture2DArray(B,0),Ae=V.TEXTURE_2D_ARRAY):(te.setTexture2D(B,0),Ae=V.TEXTURE_2D),S.activeTexture(V.TEXTURE0),S.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),S.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),S.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);const Pt=S.getParameter(V.UNPACK_ROW_LENGTH),Ki=S.getParameter(V.UNPACK_IMAGE_HEIGHT),Ht=S.getParameter(V.UNPACK_SKIP_PIXELS),li=S.getParameter(V.UNPACK_SKIP_ROWS),Bi=S.getParameter(V.UNPACK_SKIP_IMAGES);S.pixelStorei(V.UNPACK_ROW_LENGTH,st.width),S.pixelStorei(V.UNPACK_IMAGE_HEIGHT,st.height),S.pixelStorei(V.UNPACK_SKIP_PIXELS,Ie),S.pixelStorei(V.UNPACK_SKIP_ROWS,He),S.pixelStorei(V.UNPACK_SKIP_IMAGES,je);const fn=R.isDataArrayTexture||R.isData3DTexture,rt=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){const pt=Z.get(R),zi=Z.get(B),at=Z.get(pt.__renderTarget),qn=Z.get(zi.__renderTarget);S.bindFramebuffer(V.READ_FRAMEBUFFER,at.__webglFramebuffer),S.bindFramebuffer(V.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let mn=0;mn<Te;mn++)fn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Z.get(R).__webglTexture,j,je+mn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Z.get(B).__webglTexture,ue,gt+mn)),V.blitFramebuffer(Ie,He,Me,be,Ce,nt,Me,be,V.DEPTH_BUFFER_BIT,V.NEAREST);S.bindFramebuffer(V.READ_FRAMEBUFFER,null),S.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Z.has(R)){const pt=Z.get(R),zi=Z.get(B);S.bindFramebuffer(V.READ_FRAMEBUFFER,D),S.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let at=0;at<Te;at++)fn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.__webglTexture,j,je+at):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pt.__webglTexture,j),rt?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zi.__webglTexture,ue,gt+at):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,zi.__webglTexture,ue),j!==0?V.blitFramebuffer(Ie,He,Me,be,Ce,nt,Me,be,V.COLOR_BUFFER_BIT,V.NEAREST):rt?V.copyTexSubImage3D(Ae,ue,Ce,nt,gt+at,Ie,He,Me,be):V.copyTexSubImage2D(Ae,ue,Ce,nt,Ie,He,Me,be);S.bindFramebuffer(V.READ_FRAMEBUFFER,null),S.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else rt?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Ae,ue,Ce,nt,gt,Me,be,Te,ot,ut,st.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Ae,ue,Ce,nt,gt,Me,be,Te,ot,st.data):V.texSubImage3D(Ae,ue,Ce,nt,gt,Me,be,Te,ot,ut,st):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ue,Ce,nt,Me,be,ot,ut,st.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ue,Ce,nt,st.width,st.height,ot,st.data):V.texSubImage2D(V.TEXTURE_2D,ue,Ce,nt,Me,be,ot,ut,st);S.pixelStorei(V.UNPACK_ROW_LENGTH,Pt),S.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ki),S.pixelStorei(V.UNPACK_SKIP_PIXELS,Ht),S.pixelStorei(V.UNPACK_SKIP_ROWS,li),S.pixelStorei(V.UNPACK_SKIP_IMAGES,Bi),ue===0&&B.generateMipmaps&&V.generateMipmap(Ae),S.unbindTexture()},this.initRenderTarget=function(R){Z.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),S.unbindTexture()},this.resetState=function(){q=0,z=0,C=null,S.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const Jo=32,Bx=n=>-10-n,Yh=8,zx=.15,Hx=34,Gx=.17,Vx=220;function Wx(...n){const e=[];for(const{position:t,seeds:i,spins:r}of n)for(let a=0;a*3<t.length;a++){const s=-10-i[a*3+2];if(s<0)continue;const o=e[s]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,c,u]=[t[a*3],t[a*3+1],t[a*3+2]],[h,d,p,g]=[r[a*4],r[a*4+1],r[a*4+2],r[a*4+3]],v=g>5e5,m=g!==0&&!v,f=m?Math.hypot(l-h,c-d):0,[x,b]=m?[h,d]:[l,c];o.x0=Math.min(o.x0,x-f),o.x1=Math.max(o.x1,x+f),o.y0=Math.min(o.y0,b-f),o.y1=Math.max(o.y1,b+f),o.h=Math.max(o.h,u+(v?Math.max(0,p):0))}return e}const Xx=(n,e)=>Math.max(n.x0-e.x1,e.x0-n.x1,n.y0-e.y1,e.y0-n.y1),Ia=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},qx=240,Ua=10;class jx{shown=new Float32Array(Jo).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Jo),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,r){const a=(e.y1-e.y0)/2,s={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const c of[e.x0,e.x1])for(const u of[t-a,t+a])for(const h of[0,e.h]){const d=i.project(c,u,h);s.x0=Math.min(s.x0,d.x),s.x1=Math.max(s.x1,d.x),s.y0=Math.min(s.y0,d.y),s.y1=Math.max(s.y1,d.y)}const o=Math.min(s.x0,r.width-s.x1);let l=Ia(0,r.height*Gx,s.y1);for(const c of this.taken){const u=c.y1-c.y0>100?r.height*zx:Hx;l=Math.min(l,Ia(Yh,Yh+u,Xx(s,c)))}return l*=r.width>=1024?Ia(-30,4,o):Ia(-2,10,o),{box:s,free:l}}plan(e,t,i){const{yaw:r,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const s=e.top-300;this.stays=this.bounds.map(o=>{const l=[];for(let u=s;u<=e.bottom+300;u+=Ua){const h=this.at(o,u,e,t);l.push(h.box.y1>0&&h.box.y0<t.height?h.free:0)}let c=[0,0];for(let u=0;u<l.length;u++){let h=u;for(;l[h]>.3;)h++;h-u>c[1]-c[0]&&(c=[u,h]),u=h}if((c[1]-c[0])*Ua<qx)return[0,0];for(;c[0]>0&&l[c[0]]>0&&l[c[0]-1]<=l[c[0]];)c[0]--;for(;c[1]<l.length-1&&l[c[1]]>0&&l[c[1]+1]<=l[c[1]];)c[1]++;return[s+c[0]*Ua,s+c[1]*Ua]}),Object.assign(e,{yaw:r,pitch:a}),e.bend(i)}update(e,t,i,r,a){this.stays.length!==this.bounds.length&&this.plan(e,i,r);const s=this.fresh?1:1-Math.exp(-a/Vx);this.fresh=!1,this.bounds.forEach((o,l)=>{const c=(o.y0+o.y1)/2-t,[u,h]=this.stays[l];if(c<=u||c>=h){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:p}=this.at(o,c,e,i);this.boxes[l]=d;const g=this.wire.some(v=>v.x>d.x0-10&&v.x<d.x1+10&&v.y>d.y0-10&&v.y<d.y1+10);this.shown[l]=Math.min(p,this.shown[l]+((g?0:p)-this.shown[l])*s)})}}class Kh{position=[];uv=[];shade=[];seed=[];vertex(e,t,i,r,a,s,o,l){this.position.push(e,t,i),this.uv.push(r,a),this.shade.push(s,o),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new It;return e.setAttribute("position",new ct(new Float32Array(this.position),3)),e.setAttribute("uv",new ct(new Float32Array(this.uv),2)),e.setAttribute("shade",new ct(new Float32Array(this.shade),2)),e.setAttribute("seed",new ct(new Float32Array(this.seed),3)),e}}class Zh{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;thing(e,t){this.seed=[e,t,Bx(this.things++)]}segment(e,t,i=1){const r=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<r;a++)for(const s of[a/r,(a+1)/r])this.position.push(e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s,e[2]+(t[2]-e[2])*s),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let r=0;r+1<e.length;r++)this.segment(e[r],e[r+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new It;return e.setAttribute("position",new ct(new Float32Array(this.position),3)),e.setAttribute("alpha",new ct(new Float32Array(this.alpha),1)),e.setAttribute("seed",new ct(new Float32Array(this.seeds),3)),e.setAttribute("spin",new ct(new Float32Array(this.spins),4)),e}}const $x=(n,e)=>.44+.2*e-.18*n;function Yx(n,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let s=0;s<=i&&i;s++){const o=s/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const r=n.h-2*e,a=Math.max(1,Math.ceil(r/20));if(r>.01)for(let s=1;s<=a;s++)t.push({y:e+r*s/a,inset:0});for(let s=1;s<=i;s++){const o=s/i*(Math.PI/2);t.push({y:n.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function Jh(n,e,t,i,r){const a=[t.cy,t.delay,r],s=[a[0],a[1],-1],o=Yx(t,t.r),l=t.x-i,c=l+t.w,{top:u,base:h}=t,d=t.x+t.w/2,p=t.y+t.h/2,g=[...o.map(({y:f,inset:x})=>[c-x,t.y+f]),...o.toReversed().map(({y:f,inset:x})=>[l+x,t.y+f])];for(let f=0;f+1<o.length;f++){const x=o[f],b=o[f+1],M=[[l+x.inset,t.y+x.y],[l+b.inset,t.y+b.y],[c-b.inset,t.y+b.y],[c-x.inset,t.y+x.y]];for(const y of[0,1,2,0,2,3])n.vertex(M[y][0],M[y][1],u,M[y][0],M[y][1],1,1,a)}for(let f=0;f<g.length;f++){const[x,b]=g[f],[M,y]=g[(f+1)%g.length],w=Math.hypot(M-x,y-b);if(w<.01)continue;const E=$x((y-b)/w,-(M-x)/w),_=L=>L+Math.sign(d-i-L)*Math.min(3,Math.abs(d-i-L)),T=L=>L+Math.sign(p-L)*Math.min(3,Math.abs(p-L)),A=[[x,b,u],[x,b,h],[M,y,h],[M,y,u]];for(const L of[0,1,2,0,2,3]){const[U,F,D]=A[L];n.vertex(U,F,D,_(U),T(F),E*(D===h?.72:1),1,D===h?s:a)}}e.seed=a;const v=t.top-t.base>5,m=(f,x)=>e.path(g.map(([b,M])=>[b,M,f]),!0,x);if(m(u,v?.42:.3),v){e.seed=s,m(h,.2),e.seed=a;for(const f of[l+t.r*.3,c-t.r*.3])e.segment([f,t.y+t.h-t.r*.3,h],[f,t.y+t.h-t.r*.3,u],.3)}}const Qo=9,Kx=.16;function Qh(n,e){const t=n.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*Kx)+2:2})).sort((o,l)=>l.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,l)=>o+(l.cut.op.w+l.pad*2)*(l.cut.op.h+l.pad*2),0))*1.3));let[r,a,s]=[1,1,0];for(const o of t){const[l,c]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];r+l+1>i&&r>1&&([r,a,s]=[1,a+s+1,0]),[o.x,o.y]=[r,a],r+=l+1,s=Math.max(s,c)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+s+1)}}function eu(n,e,t,i){const r=[],a=[],s=[],o=[],l=[];for(let u=-1;u<Qo;u++){const h=u<0?-1:(u+1)/Qo;for(const{cut:d,x:p,y:g,pad:v}of n.items){const{op:m}=d,f=d.low;if(d.lift<2.6&&!f&&u>=0&&u%3!==2||f&&u>=0&&u<Qo-1)continue;const[x,b]=[m.x-v-e,m.x+m.w+v-e],M=m.h+v*2,y=Math.max(1,Math.ceil(M/22)),w=d.on?.top??0,E=t(d);for(let _=0;_<y;_++){const[T,A]=[M*_/y,M*(_+1)/y];for(const[L,U]of[[0,T],[0,A],[1,A],[0,T],[1,A],[1,T]])a.push(L?b:x,m.y-v+U,d.lift),s.push((p+(L?m.w+v*2:0))/n.w,(g+U)/n.h),o.push(d.cy,d.delay,E),l.push(w,f?u<0?-2:2:h),i&&r.push(...i(d))}}}const c=new It;return c.setAttribute("position",new ct(new Float32Array(a),3)),c.setAttribute("uv",new ct(new Float32Array(s),2)),c.setAttribute("seed",new ct(new Float32Array(o),3)),c.setAttribute("slab",new ct(new Float32Array(l),2)),i&&c.setAttribute("span",new ct(new Float32Array(r),4)),c}const $t=121,Gn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),el=n=>n*n*(3-2*n);class Zx{table=new Float32Array($t*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array($t);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,r=i*(1-1/t.near),a=i*(1-1/t.far),s=M=>t.lean*(1-el(Gn(M)));let o=0;const l=400;for(let M=0;M<l;M++)o+=Math.sin(s((M+.5)/l))/l;const c=(r-a)/o;let u=-e.height/2*(1-r/i),h=r;const d=c/l,p=e.height*(.5-t.anchor);let g=-1,v=-1;for(let M=0;M<l*3&&v<0;M++){const y=s((M+.5)/l);u+=Math.cos(y)*d,h-=Math.sin(y)*d;const w=u*i/(i-h);g<0&&w>=p&&(g=(M+1)*d,this.rest={y:u,z:h}),w>=e.height/2&&(v=(M+1)*d)}v<0&&(v=l*3*d),this.bottom=g,this.top=g-v;const m=Math.min(this.top-160,-e.height*.7),f=Math.max(this.bottom+320,e.height*.7);this.start=m,this.step=(f-m)/($t-1);for(let M=0;M<$t;M++)this.lean[M]=s((g-(m+M*this.step))/c);this.bend(1);const{yaw:x,pitch:b}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:x,pitch:b}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:r}=this,a=i*($t-1),s=h=>{const d=h*i/a;return this.lean[h]*el(Gn(e*1.35-d*.35))},o=el(Gn(e)),l=Math.round(-r/i),c=l*i+r,u=s(l);t[l*3]=this.rest.y*o-Math.cos(u)*c,t[l*3+1]=this.rest.z*o+Math.sin(u)*c,t[l*3+2]=u;for(const h of[1,-1])for(let d=l+h;d>=0&&d<$t;d+=h){const p=s(d),g=(p+t[(d-h)*3+2])/2;t[d*3]=t[(d-h)*3]-Math.cos(g)*i*h,t[d*3+1]=t[(d-h)*3+1]+Math.sin(g)*i*h,t[d*3+2]=p}}project(e,t,i=0){const r=(t-this.start)/this.step,a=Math.min($t-2,Math.max(0,Math.floor(r))),s=r-a,o=this.table,l=o[a*3+2]+(o[a*3+5]-o[a*3+2])*Gn(s),c=o[a*3]+(o[a*3+3]-o[a*3])*s+Math.sin(l)*i;let u=o[a*3+1]+(o[a*3+4]-o[a*3+1])*s+Math.cos(l)*i;const h=e*Math.cos(this.yaw)+u*Math.sin(this.yaw);u=-e*Math.sin(this.yaw)+u*Math.cos(this.yaw);const d=c*Math.cos(this.pitch)-u*Math.sin(this.pitch);u=c*Math.sin(this.pitch)+u*Math.cos(this.pitch);const p=this.distance,g=p/Math.max(1,p-u);return{x:this.view.width/2+h*g,y:this.view.height/2-d*g,scale:g}}unproject(e,t,i=0){let r=0,a=0;for(let s=0;s<3;s++){let o=this.start,l=this.start+this.step*($t-1);for(let h=0;h<24;h++)a=(o+l)/2,this.project(r,a,i).y<t?o=a:l=a;const c=this.project(0,a,i),u=(this.project(100,a,i).x-c.x)/100;r=(e-c.x)/(u||1)}return{x:r,s:a}}}function Jx(n,e){const t=n.width>=768,i=t?Math.min(1.75,Math.max(.74,n.width*.86/e)):1.12;return{lean:(t?69+5*Gn((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*Gn((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const tl=6,un=`
  #define HOVER 2.2
  #define HOVERS ${tl}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${$t}];
  uniform float uStart;
  uniform float uStep;
  uniform float uScroll;
  uniform float uOpen;
  uniform vec2 uRange;
  uniform vec2 uHover[HOVERS];

  float leanAt(float s) {
    float at = clamp((s - uStart) / uStep, 0.0, ${($t-1).toFixed(1)});
    int i = min(int(at), ${$t-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${($t-2).toFixed(1)}));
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
`,il=`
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
`,nl=`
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
`,Qx=`
  uniform float uTime;
  uniform float uThings[${Jo}];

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
`,Na=`${un}${il}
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
    vec3 at = bend(p.x, p.y - uScroll, h);
#ifdef RIDE
    vSeen = p;
    vUv = uv;
#else
    vUv = vec2(uv.x / uTile.x + 0.5, (uv.y - uTile.y) / uTile.z);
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
`,Vn=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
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
  ${Vn}${nl}
  void main() {
#ifdef RIDE
    seen();
    vec2 at = (vUv - uArea.xy + uPad) / (uArea.zw + uPad * 2.0);
#else
    vec2 at = vUv;
#endif
    if (uShadow > 0.5) {
      color = vec4(0.0, 0.0, 0.0, uDark * vUp * uOpen);
      return;
    }
    // A wall takes the colour of the piece's own edge, never quite black, so its form still reads.
    float wall = 1.0 - step(0.999, vShade.x);
    vec3 page = mix(pageAt(uMap, at, -1.0), pageAt(uMap, at, 4.0), wall);
    if (uMix < 1.0) page = mix(pageAt(uWas, at, -1.0), page, uMix);
    float pale = smoothstep(0.35, 0.75, dot(page, vec3(0.3, 0.59, 0.11)));
    vec3 top = page + mix(0.045, 0.0, pale) * vUp * uOpen;
    vec3 side = max(page, vec3(0.13)) * mix(vShade.x, 0.42 + 0.62 * vShade.x, pale) + 0.02;
    vec3 c = mix(top, side, wall) * (1.0 + mix(0.16, 0.05, pale) * vGlow);
    color = vec4(c * falloff(), 1.0);
  }
`,rl=`${un}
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
`,al=`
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
  ${Vn}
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
`,tu=`${un}${il}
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
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(p.x, p.y - uScroll, h), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,iu=`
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
  ${Vn}${nl}
  void main() {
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
      color = vec4(0.0, 0.0, 0.0, soft * uDark * (vLayer < -1.5 ? 0.8 : 1.1) * there * uOpen);
      return;
    }
    vec3 ground = pageAt(uMap, print, 6.0) * ink.a;
    vec3 wall = (ink.rgb * 0.36 + ground * 0.34) * (0.72 + 0.4 * vLayer) + 0.03 * ink.a;
    // Dark letters on a light page have light sides, or the two would run into one another.
    float light = dot(ground, vec3(0.333)) - dot(ink.rgb, vec3(0.333));
    wall = mix(wall, mix(ink.rgb, ground, 0.6 - 0.12 * vLayer), smoothstep(0.2, 0.45, light / max(ink.a, 0.01)));
    vec3 c = mix(wall, ink.rgb, step(0.99, vLayer)) * (1.0 + 0.12 * vGlow);
    color = vec4(c * falloff(), ink.a) * there;
#ifdef RIDE
    color *= uSolid;
#endif
  }
`,nu=`${un}${Qx}${il}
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
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(p.x, p.y - uScroll, h), 1.0);
    vFloor = step(seed.x, -9000.0);
    vAlpha *= there;
    gl_Position.z -= 0.00004 * gl_Position.w;
  }
`,ru=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Vn}${nl}
  void main() {
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,Oa=12,e_=26,t_=`${un}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,i_=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${Oa}];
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
    for (int i = 0; i < ${Oa}; i++) {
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
`,au=`${un}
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
`,su=`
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
  out vec4 color;
  ${Vn}
  void main() {
    vec2 at = (vPage - uPlace.xy - uOrigin) / uPlace.zw + uOrigin - uArea.xy;
    vec4 ink = texture(uMap, (at + uPad) / (uArea.zw + uPad * 2.0));
    if (at.x < 0.0 || at.y < 0.0 || at.x >= uArea.z || at.y >= uArea.w || ink.a < 0.003) discard;
    if (uFaded > 0.5) ink *= texture(uFade, vIn).a;
    ink *= uAlpha;
    // Lit as what it lies on is.
    vec3 page = ink.rgb / max(ink.a, 0.004);
    float pale = smoothstep(0.35, 0.65, dot(page, vec3(0.3, 0.59, 0.11)));
    float light = exp(-pow((vLean - 0.52) / 0.36, 2.0));
    vec3 lit = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    vec3 flat_ = mix(lit, page * (0.9 + 0.09 * light), pale);
    page = mix(page, uStand.x > 0.0 ? page + 0.045 * (1.0 - pale) : flat_, uOpen);
    color = vec4(page * falloff() * ink.a, ink.a);
  }
`,n_=`${un}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,r_=`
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
  ${Vn}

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
`,Wn=Math.PI*2,dn=(n,e)=>Array.from({length:n},(t,i)=>e(i));class a_{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,r=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,r),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const r=this.size;return[this.at[0]+e*r*this.mirror,this.at[1]+t*r,i*r]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(r=>this.to(r)),t,i)}box(e,t,i,r,a,s,o=.5){const l=h=>[[e-r/2,t-a/2,h],[e+r/2,t-a/2,h],[e+r/2,t+a/2,h],[e-r/2,t+a/2,h]],[c,u]=[l(i),l(i+s)];this.poly(c,!0,o*.7),this.poly(u,!0,o),c.forEach((h,d)=>this.line(h,u[d],o))}circle(e,t,i,r,a=28,s=.5){this.poly(Array.from({length:a},(o,l)=>[e+Math.cos(l/a*6.28318)*r,t+Math.sin(l/a*6.28318)*r,i]),!0,s)}disc(e,t,i,r,a=28,s=.5){this.poly(Array.from({length:a},(o,l)=>[e+Math.cos(l/a*6.28318)*r,t,i+Math.sin(l/a*6.28318)*r]),!0,s)}label(e,t,i,r,a=0){const[s,o,l]=this.to([t,i,r]);this.labels.push({text:e,x:s,y:o,h:l,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,r,a){this.still(),this.line([t,i,r],[t,i,a],.35);for(const s of[r,a])this.line([t-4,i,s],[t+4,i,s],.35);this.label(e,t+8,i,(r+a)/2,1)}}function s_(n,e,t=5){return n.flatMap(([i,r],a)=>{const[s,o]=n[(a+n.length-1)%n.length],[l,c]=n[(a+1)%n.length],u=Math.hypot(s-i,o-r),h=Math.hypot(l-i,c-r),d=Math.min(e,u/2)/u,p=Math.min(e,h/2)/h;return dn(t+1,g=>{const v=g/t,m=1-v;return[i+(s-i)*d*m*m+(l-i)*p*v*v,r+(o-r)*d*m*m+(c-r)*p*v*v]})})}const o_=(n,e)=>dn(n,t=>[Math.cos((t+.5)/n*Wn)*e,Math.sin((t+.5)/n*Wn)*e]);function ou(n){const e=(i,r,a)=>{for(let s=0;s<r;s++){const o=s/r*6.28318+.3;n.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,a,18,.55)}};n.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),n.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(r,a)=>{const s=-.9+a/15*1.8;return[Math.cos(s)*i,0,74+Math.sin(s)*i]});n.poly([...t(76),...t(84).reverse()],!0,.55),n.line([0,0,0],[0,0,10],.5),n.circle(0,0,0,26,24,.4)}function lu(n){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?n.box(i,0,22+t*15,12,12,12,.6):n.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}n.box(0,0,0,200,40,6,.45),n.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])n.line([e,6,78],[e,6,86],.4)}function cu(n){n.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,r]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let s=0;s<6;s++){const o=s_(o_(4,a*(1-s*.15)),24*(1-s*.12),7);n.poly(o.map(([l,c])=>[l*i-c*r,l*r+c*i,10+e*27]),!0,s?.34-s*.035:.9)}}}function hu(n,e,t){for(let i=0;i<4;i++)n.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const r=i/12*6.28318;n.line([e+Math.cos(r)*30,t+Math.sin(r)*30,0],[e+Math.cos(r)*30,t+Math.sin(r)*30,72],.22)}}function uu(n){n.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,r=Math.sqrt(1-i*i),a=t*2.39996,s=[Math.cos(a)*r,Math.sin(a)*r,i],o=c=>[s[0]*c,s[1]*c,98+s[2]*c],l=62+7*Math.sin(t*1.7);n.line(o(30),o(l),.2),n.line(o(l),o(l+3.5),1)}n.poly(dn(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function l_(n,e,t,i){n.seed=[-9999,0,-1];const r=-1400,a=e.height+1400;for(const s of[-1,1]){for(let o=0;o<=e.height;o+=50){const l=o%500===0?13:o%100===0?7:4;n.segment([s*(t+5),o,0],[s*(t+5+l),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,l)=>{let c=r+l*170;for(;c<a;){const u=520+(c*7+l*131)%460;n.segment([s*(t+o),c,0],[s*(t+o),Math.min(a,c+u),0],.15-l*.025),c+=u+180+c*3%160}});for(let o=r;o<a;o+=100)n.segment([s*(t+34),o,0],[s*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function du(n){n.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;n.poly(dn(56,i=>{const r=i/56*Wn;return[Math.cos(r)*70,Math.sin(r)*70*Math.cos(t),82+Math.sin(r)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function pu(n){n.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;n.poly(dn(46,i=>{const r=(i/45-.5)*150,a=Math.exp(-((r/40)**2))*(46+30*Math.sin(r/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(r/7+e);return[r,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function c_(n,e,t){const i="http://www.w3.org/2000/svg";let r=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const g=document.createElementNS(i,"path");g.setAttribute("d",e),a.append(g),document.body.append(a),r=[g]}else{const g=t.querySelector(e);r=[...(g?.closest("svg")??g?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const s=[];for(const g of r.slice(0,24)){const v=g.getTotalLength();if(!v)continue;const m=Math.min(260,Math.max(24,Math.round(v/2))),f=v/m;let x=[];for(let b=0;b<=m;b++){const M=g.getPointAtLength(b*f),y=x[x.length-1];y&&Math.hypot(M.x-y[0],M.y-y[1])>f*1.6&&(s.push(x),x=[]),x.push([M.x,M.y])}s.push(x)}a.remove();const o=s.flat();if(!o.length)return;const[l,c]=[Math.min(...o.map(g=>g[0])),Math.max(...o.map(g=>g[0]))],[u,h]=[Math.min(...o.map(g=>g[1])),Math.max(...o.map(g=>g[1]))],d=112/Math.max(c-l,h-u,.001);n.swaying(.5,66);const p=11;for(let g=0;g<p;g++){const v=(g/(p-1)-.5)*40,m=g===0||g===p-1?.85:.26;for(const f of s)f.length>2&&n.poly(f.map(([x,b])=>[(x-(l+c)/2)*d,v,(h-b)*d+14]),!0,m)}}function fu(n){n.turning(.3,40);const e=72,t=(i,r)=>{const a=i/e*Wn*1.6+r*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])n.poly(dn(e+1,r=>t(r,i)),!1,.9);for(let i=2;i<e;i+=4)n.line(t(i,0),t(i,1),.3)}function mu(n){n.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Wn;n.poly(dn(150,i=>{const r=i/150*Wn,a=46+18*Math.cos(3*r)+7*Math.cos(t);return[Math.cos(2*r)*a,Math.sin(2*r)*a,62+30*Math.sin(3*r)+7*Math.sin(t)]}),!0,e?.3:.9)}}const gu=n=>{hu(n,-30,0),hu(n,44,-26)},h_={layers:cu,burst:uu,blossom:ou,pixels:lu,rings:du,wave:pu,drums:gu,helix:fu,knot:mu};function u_(n,e,t,i){const r=e.width/2+e.gutter,a=r+(t?74:190);n.spin=[0,0,0,0],l_(n,e,r,t);const s=new a_(n,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:u,at:h,side:d,from:p},g)=>{const v=e.find(h);if(!v)return void e.remarks.push(`shape "${u}": nothing matches ${h}`);const m=d==="left"||!d&&g%2===0?-1:1;s.place(m*a,v.y+Math.min(v.h/2,260),m,m>0?.3:0),u==="logo"?c_(s,p??"header svg",document):h_[u]?.(s)}),s.labels;const o=[cu,ou,du,gu,mu],l=[uu,pu,fu,lu],c=(u,h,d,p)=>{const g=e.height-160-d,v=Math.min(u.length,Math.floor(g/p)+1),m=Math.max(p,g/Math.max(1,u.length-.5));for(let f=0;f<v;f++){let x=d+f*m;for(;e.notes.some(b=>b.side===h&&x>b.y-90&&x<b.y+210)&&x<e.height;)x+=30;if(f&&x>e.height-100)break;s.place(h*a,x,h,h>0?.3:0),u[f](s)}};return c(o,1,460,t?900:720),c(l,-1,900,t?1100:860),s.labels}const vu=1500,d_=800,ki=6,Fa=2,xu=2,p_=4,f_=60,m_=40,g_=14e5;let _u=0;const yu=new WeakMap,yr=n=>yu.get(n)??(yu.set(n,++_u),_u);class v_{constructor(e,t,i,r){this.renderer=e,this.pictures=t,this.view=i,this.quiet=r,this.films=new np(t)}renderer;pictures;view;quiet;all=[];films;density=Fa;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:r}=this.view();for(const a of wi(e.ops.filter(s=>!s.mover?.again)))t.size>=m_||a.w*a.h>i*r*1.5||!this.films.moves(a)||a.live&&!Wr(a.live)||t.set(a,{bare:!this.films.solid(a)});return t}build(e,t,i,r,a){const s=new Map(this.all.map(u=>[u.key,u]));this.all=[];const o=e.width/2,l=new Set(e.solids),c=new Set(e.cuts.map(u=>u.op));e.ops.forEach((u,h)=>{const{mover:d}=u,p=(y,w)=>e.ops.slice(h+1).filter(E=>!E.mover&&!r.has(E)&&E.alpha>.02&&!c.has(E)&&Ji(E,y)&&!e.solids.some(_=>_!==w&&_.top>(w?.top??0)&&E.x>=_.x-1&&E.y>=_.y-1&&E.x+E.w<=_.x+_.w+1&&E.y+E.h<=_.y+_.h+1));if(!d){if(!r.has(u))return;const y=Eu(u),w=a.get(u)??e.solids.reduce((T,A)=>A.top>(T?.top??0)&&bu(A,y)?A:T,null),E=this.film(s,u,null,w,t,o,e.width),_=E?p(E,w):[];_.length&&this.add(s,null,w,E,_,void 0,t,o,i);return}let g=d.on;for(;g&&!l.has(g);)g=g.on;const v=Math.max(0,d.box.x),m={...d.box,x:v,w:Math.min(e.width,d.box.x+d.box.w)-v};if(m.w<xu||m.h<xu)return;const{ride:f}=d;f&&(f.cuts=f.cuts.filter(y=>!r.has(y.op)));const x=new Set(f?.cuts.filter(y=>y.op.kind==="text").map(y=>y.op));if(this.add(s,d,g,m,d.ops.filter(y=>!r.get(y)?.bare&&!x.has(y)),d.masks,t,o,i),d.ops.forEach((y,w)=>{if(!r.has(y))return;const E=f?.solids.reduce((T,A)=>A.top>(T?.top??0)&&bu(A,Eu(y))?A:T,null)??null,_=this.film(s,y,d,E??g,t,o,e.width,E)?d.ops.slice(w+1).filter(T=>!r.has(T)&&!x.has(T)&&T.alpha>.02&&Ji(T,y)):[];_.length&&this.add(s,null,E??g,m,_,d.masks,t,o,i,d,E)}),f&&e.ops.slice(h+1).some(y=>y.mover?.ride?.window===f.window))return;const b=p(m,g),M=f?e.ops.reduce((y,{mover:w})=>(w?.ride?.window===f.window?w.ride.solids:[]).reduce((E,_)=>_.top>(E?.top??0)?_:E,y),null):null;b.length&&this.add(s,null,M?{...M,link:-1}:g,m,b,void 0,t,o,i)});for(const u of s.values())this.drop(u);return this.all.flatMap(u=>u.chunks.flatMap(h=>[h.mesh,...h.up]))}add(e,t,i,r,a,s,o,l,c,u=t,h=null){if(!a.length)return;const d=t?.again,p=u&&!d?{x:Math.min(...a.map(_=>_.x)),y:Math.min(...a.map(_=>_.y)),r:Math.max(...a.map(_=>_.x+_.w)),b:Math.max(...a.map(_=>_.y+_.h))}:{x:r.x,y:r.y,r:r.x+r.w,b:r.y+r.h};u&&!d&&([p.r,p.b]=[Math.min(p.r,p.x+14e3),Math.min(p.b,p.y+6e3)]);const g=t?.ride,v=`${g?`rides ${yr(u.element)} ${g.solids.length} ${g.cuts.length}`:t?"on":u?`along ${yr(u.element)}`:"over"} ${Object.values(r)} ${JSON.stringify(s??0)} ${d?`part ${yr(t.element)}`:c(a)}`,m=e.get(v);e.delete(v);const f={key:v,mover:t,rides:u,film:null,foot:h,box:r,ops:a,chunks:[],fade:m?.fade??null,stale:m?.stale??!1,next:m?.next??0,news:m?.news??0};m&&(m.fade=null),!f.fade&&s?.length&&(f.fade=this.fade(r,s));const x={...o,uBox:{value:new Qe(r.x-l,r.y,r.w,r.h)},uStand:{value:new Qe(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...Mu(u,l),uFade:{value:f.fade},uFaded:{value:f.fade?1:0},uNear:{value:t?3e-5:4e-5}},[b,M]=d?[1,1]:[Math.max(1,Math.ceil((p.r-p.x)/vu)),Math.max(1,Math.ceil((p.b-p.y)/vu))],[y,w]=[(p.r-p.x)/b,(p.b-p.y)/M],E=g?x_(g.slides,p):Array.from({length:M*b},(_,T)=>({x:p.x+T%b*y,y:p.y+Math.floor(T/b)*w,w:y,h:w}));for(const[_,T]of E.entries()){const A=g?`${Object.values(T)} ${this.density} ${c(a.filter(z=>Ji(z,wu(T))))} ${c(g.cuts.map(z=>z.op).filter(z=>Ji(z,T)))}`:"",L=m?.chunks[_]??(g?[...e.values()].flatMap(z=>z.rides?.ride?.window===g.window?z.chunks:[]).find(z=>z.key===A&&z.map):void 0),U=L?.map??null,F=L?.cuts??null;L&&(L.map=L.cuts=null);const D=new gr({glslVersion:wn,vertexShader:au,fragmentShader:su,side:Ft,transparent:!0,depthWrite:!1,blending:er,blendEquation:ui,blendSrc:Ai,blendDst:di,blendSrcAlpha:Ai,blendDstAlpha:di,uniforms:{...x,uMap:{value:U},uArea:{value:new Qe(T.x-l,T.y,T.w,T.h)},uPad:{value:ki}}}),k=new zt(Tu(r,l),D);k.frustumCulled=!1,k.renderOrder=3.5+Math.min(.4,this.all.length*.002);const q={key:A,area:T,map:U,mesh:k,up:[],packed:null,cuts:F};g&&this.raise(q,t,l,E),f.chunks.push(q)}this.all.push(f)}film(e,t,i,r,a,s,o,l=null){const c=(w,E)=>{const[_,T]=[Math.max(w.x,E.x),Math.max(w.y,E.y)];return{x:_,y:T,w:Math.min(w.x+w.w,E.x+E.w)-_,h:Math.min(w.y+w.h,E.y+E.h)-T}},u=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(w=>!w.turn).reduce(c,{x:t.x,y:t.y,w:t.w,h:t.h}),h=c(i?i.box:u,{x:0,y:-1e6,w:o,h:2e6});if(u.w<8||u.h<8||h.w<8||h.h<8)return null;const d=`plays ${t.live?`film ${yr(t.live)}`:t.src} ${i?yr(i.element):""} ${Object.values(u)} ${Object.values(h)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${r?r.top:0}`,p=e.get(d);e.delete(d);const g=p?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};g.op=t;const v=i?.masks,m={key:d,mover:null,rides:i,film:g,foot:l,box:h,ops:[t],chunks:[],fade:p?.fade??null,stale:!1,next:0,news:0};p&&(p.fade=null),!m.fade&&v?.length&&(m.fade=this.fade(h,v));const f=p?.chunks[0].map??null;p&&(p.chunks[0].map=null);const x=new gr({glslVersion:wn,vertexShader:au,fragmentShader:su,side:Ft,transparent:!0,depthWrite:!1,blending:er,blendEquation:ui,blendSrc:Ai,blendDst:di,blendSrcAlpha:Ai,blendDstAlpha:di,uniforms:{...a,uBox:{value:new Qe(h.x-s,h.y,h.w,h.h)},uStand:{value:new Qe(r?.top??0,r?.cy??0,r?.delay??0,r?r.link:-1)},...Mu(i,s),uFade:{value:m.fade},uFaded:{value:m.fade?1:0},uNear:{value:4e-5},uMap:{value:f},uArea:{value:new Qe(u.x-s,u.y,u.w,u.h)},uPad:{value:0}}}),b=new zt(Tu(h,s),x);b.frustumCulled=!1,b.renderOrder=3.5+Math.min(.4,this.all.length*.002);const M={key:"",area:u,map:f,mesh:b,up:[],packed:null,cuts:null};m.chunks.push(M);const y=Math.min(Fa,Math.max(1,this.films.fine(t)),Math.sqrt(g_/(u.w*u.h)));return g.paint=w=>{const E=performance.now(),_=M.map?.image??ka(u,y),T=Ba(_,u);T.clearRect(u.x,u.y,u.w,u.h),Qi(T,w,y,this.pictures),M.map?M.map.needsUpdate=!0:x.uniforms.uMap.value=M.map=this.texture(_,!0),g.ready=!0;const A=performance.now()-E;g.cost=g.cost?g.cost*.7+A*.3:Math.min(A,6)},f||(g.paint(t),t.live?.tagName==="CANVAS"&&(g.ready=!1)),this.all.push(m),h}update(e,t,i){const r=[];let a=!i,s=!1;for(const o of this.all){const{box:l,mover:c,rides:u}=o,h=Math.max(0,e-l.y-l.h,l.y-t);if(h>500){if(h>4e3&&!o.film)for(const g of o.chunks)this.empty(g);for(const g of o.chunks)Su(g,!1);continue}if(c?.again){i&&o.chunks[0].map?o.chunks[0].mesh.visible=!0:this.renew(o);continue}const d=u?.element.isConnected?qa(u):null,p=u?.ride?.slides[0]??{x:0,y:0};for(const g of o.chunks){const{area:v,mesh:m}=g,{uniforms:f}=m.material,x=f.uPlace.value;d&&(x.set(d.x,d.y,d.sx,d.sy),f.uAlpha.value=d.alpha,o.foot&&(f.uStand.value.x=Tl(o.foot,u)));const b={x:p.x+(v.x-p.x)*x.z+x.x,y:p.y+(v.y-p.y)*x.w+x.y,w:v.w*x.z,h:v.h*x.w},M=f.uAlpha.value<.004,y=E=>!(M&&!E)&&b.x<l.x+l.w+E&&b.x+b.w>l.x-E&&b.y<l.y+l.h+E&&b.y+b.h>l.y-E;if(o.film){o.stale&&o.film.time<0&&o.film.paint(o.film.op),m.visible=!!g.map&&y(0),y(0)&&!h&&r.push(o.film);continue}const w=!g.map||o.stale;w&&y(400)&&(y(0)||!s)?(s=!0,this.paint(o,g)):w&&a&&u?.slides&&(a=!1,this.paint(o,g)),Su(g,!!g.map&&y(0))}o.stale=!1}!i&&r.length&&this.films.update(r,performance.now())}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const r=performance.now();if(r<e.next||!t.element.isConnected||i.map&&(e.news>f_||!Id(t.element)))return;const{ops:a,x:s,y:o}=t.again();if(a.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>Xl(t.element)),e.next=r+30,i.map))return Xl(t.element);const{box:l,at:c}=t,u={x:l.x-ki,y:l.y-ki,w:l.w+ki*2,h:l.h+ki*2},h=Math.min(Fa,4096/u.w,4096/u.h),d=i.map?.image??ka(u,h),p=Ba(d,u);p.clearRect(u.x,u.y,u.w,u.h),p.translate(c.x-s,c.y-o);for(const v of a)Qi(p,v,h,this.pictures);i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(d,!0),i.mesh.visible=!0;const g=performance.now();e.next=Math.max(e.next,g+(g-r)*p_-14)}late(e){for(const t of this.all)wi(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=wu(t.area),r=Math.min(e.rides?.slides?this.density:Fa,4096/i.w,4096/i.h),a=ka(i,r),s=Ba(a,i);for(const l of e.ops)Ji(l,i)&&Qi(s,l,r,this.pictures);if(t.map=this.texture(a),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const o=document.createElement("canvas");sc(o,t.packed,this.density,this.pictures),t.cuts=this.texture(o);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,r){const a=t.ride,{area:s,mesh:o,cuts:l}=e,c=f=>r.findIndex(x=>f.x+f.w/2<x.x+x.w&&f.y+f.h/2<x.y+x.h)===r.indexOf(s),u=a.solids.filter(c),h=a.cuts.filter(f=>c(f.op)),d=__(a.ground),p={...o.material.uniforms,uSolid:o.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new Qe(1,0,1,0)},uCuts:{value:l}},g=f=>[f.x-i,f.y,f.x+f.w-i,f.y+f.h],v=f=>g(El(f)),m=(f,x,b,M,y,w={},E={},_=!1)=>{x&&f.setAttribute("span",new ct(new Float32Array(x.flat()),4));const T=new gr({glslVersion:wn,vertexShader:b,fragmentShader:M,uniforms:{...p,...E},defines:{RIDE:""},side:Ft,...w}),A=_?new lh(f,T):new zt(f,T);A.frustumCulled=!1,A.renderOrder=y,A.visible=!1,e.up.push(A)};if(u.length){const[f,x]=[new Kh,new Zh],[b,M]=[[],[]];for(const y of u){Jh(f,x,y,i,y.link);const w=v(y);for(;b.length<f.position.length/3;)b.push(w);for(;M.length<x.position.length/3;)M.push(w)}m(f.geometry(),b,Na,Da,3.45),m(f.geometry(),b,Na,Da,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Ic,stencilRef:0,stencilZPass:Lc},{uShadow:{value:1}}),m(x.geometry(),M,nu,ru,5,{transparent:!0,depthWrite:!1},{},!0)}if(h.length){e.packed=Qh(h,Math.min(2e3,3600/this.density));const f=eu(e.packed,i,x=>x.on&&x.on.link>=0?x.on.link:x.link,x=>x.on?.ride?v(x.on):g(x.op));m(f,null,tu,iu,4,{transparent:!0,depthWrite:!1,blending:er,blendEquation:ui,blendSrc:Ai,blendDst:di,blendSrcAlpha:Ai,blendDstAlpha:di})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),r=ka(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return Qi(Ba(r,e),a,i,this.pictures),this.texture(r)}texture(e,t=!1){const i=new hh(e);return i.generateMipmaps=!0,i.minFilter=Pi,i.magFilter=Mt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:r}of[t.mesh,...t.up])i.dispose(),r.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function Mu(n,e){const t=n?.ride?.slides[0];return{uPlace:{value:new Qe(0,0,1,1)},uOrigin:{value:new qe(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const wu=({x:n,y:e,w:t,h:i})=>({x:n-ki,y:e-ki,w:t+ki*2,h:i+ki*2});function Su({mesh:n,up:e},t){n.visible=t;for(const i of e)i.visible=t}const bu=(n,e)=>e.x>n.x-2&&e.y>n.y-2&&e.x+e.w<n.x+n.w+2&&e.y+e.h<n.y+n.h+2;function x_(n,e){const t=e.b-e.y>e.r-e.x&&n.length>1&&Math.abs(n[1].x-n[0].x)<24,[i,r]=t?[e.y,e.b]:[e.x,e.r],a=n.map(o=>t?[o.y,o.y+o.h]:[o.x,o.x+o.w]).sort((o,l)=>o[0]-l[0]),s=[i];return a.forEach(([,o],l)=>{const c=a[l+1],u=s[s.length-1];c&&c[0]>=o-1&&c[1]-u>d_&&o<r&&s.push((o+c[0])/2)}),s.push(r),s.slice(1).map((o,l)=>t?{x:e.x,y:s[l],w:e.r-e.x,h:o-s[l]}:{x:s[l],y:e.y,w:o-s[l],h:e.b-e.y})}function __(n){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=n,e.fillRect(0,0,1,1);const[t,i,r]=[...e.getImageData(0,0,1,1).data].map(a=>a/255);return{color:new $e().setRGB(t,i,r),light:t*.3+i*.59+r*.11}}function Eu(n){return n.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,r]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:r,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-r}},n)}function ka(n,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(n.w*e)),height:Math.max(1,Math.round(n.h*e))})}function Ba(n,e){const t=n.getContext("2d");return Zn(t),t.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Tu(n,e){const t=Math.max(1,Math.ceil(n.h/16)),[i,r]=[n.x-e,n.x+n.w-e],a=new Float32Array(t*18);for(let o=0;o<t;o++){const[l,c]=[n.y+n.h*o/t,n.y+n.h*(o+1)/t];a.set([i,l,0,i,c,0,r,c,0,i,l,0,r,c,0,r,l,0],o*18)}const s=new It;return s.setAttribute("position",new ct(a,3)),s}const y_=1450,M_=1e3,w_=85,S_=170,sl=1600,ol=15,b_=260,ll={link:-1,solid:null},E_=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,T_=n=>1-Math.pow(1-n,2.6);class R_{constructor(e,t,i,r,a,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=r,this.pictures=a,this.reduced=s,this.renderer=new kx({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=rr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new v_(this.renderer,a,()=>this.view,s),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new qe},uHover:{value:Array.from({length:tl},()=>new qe(-7,0))},uScreen:{value:new qe(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new K}}}canvas;settings;scroller;pages;pictures;reduced;scan;path;open=0;hit=ll;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new yf;root=new lr;camera=new jt;view={width:1,height:1};shared;labels=[];things=new jx;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),Jl(document,1500)]),jd(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(wi(t.ops),sl,this.late);const i=await zl(sl);return this.dead||((i||wi(t.ops).some(r=>r.kind==="image"&&r.src&&!r.src.startsWith("data:")&&(e.seeThrough(r.src)||e.ground(r.src))))&&(t=this.pages.read(this.scroller,e)??t),i&&await e.load(wi(t.ops),sl,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){let i=this.pages.read(this.scroller,this.pictures);if(await zl(700)){if(t())return null;i=this.pages.read(this.scroller,this.pictures)}return!i||this.dead?!1:!e&&Ru(i)===this.signature?(this.scan.links=i.links,this.follow(i),this.frames=Ol(i),!1):(await this.pictures.load(wi(i.ops),700,this.late),this.dead?!1:t()?null:(this.build(i),!0))}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},r)=>{const a=t[r]?.mover;if(!a)return;const{window:s,ref:o,rest:l,size:c,alone:u}=a.ride;i.element=a.element,Object.assign(i.ride,{window:s,ref:o,rest:l,size:c,alone:u})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=ja(t,e),{box:r}=e,[a,s]=[Math.max(i.x,r.x),Math.max(i.y,r.y)],[o,l]=[Math.min(i.x+i.w,r.x+r.w)-a,Math.min(i.y+i.h,r.y+r.h)-s];return o>4&&l>4?[{...t,x:a,y:s,w:o,h:l,top:Math.round(Tl(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}late=e=>{this.strips.late(e);for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)};build(e){const t={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.trash=[],this.tiles=[],this.scan=e,this.signature=Ru(e),this.frames=Ol(e),this.resize();const{shared:i,pictures:r}=this,a=e.width/2,s=e.width+e.gutter*2,o={...i,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},l=[],c=this.path.near,u=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*c),u/s),this.strips.density=this.density;const h=L_(e),d=({from:A,to:L},U,F)=>U+F/2>=A&&U+F/2<L,p=h.map(A=>{const L=[...e.solids,...e.cuts.map(U=>U.op)].filter(U=>d(A,U.y,U.h)&&U.h<hl);return{top:Math.min(A.from,...L.map(U=>U.y-3)),end:Math.max(A.to,...L.map(U=>U.y+U.h+3))}}),g=(A,L)=>h.some((U,F)=>d(U,A,L)&&A>=p[F].top&&A+L<=p[F].end);e.solids=e.solids.filter(A=>g(A.y,A.h));const v=new Set(e.solids);e.cuts=e.cuts.filter(A=>g(A.op.y,A.op.h)&&(!A.on||v.has(A.on)));const m=new Zh,f=new Map(t.tiles.map(A=>[A.key,A])),x=new Set(e.cuts.filter(A=>A.op.kind==="text").map(A=>A.op)),b=this.strips.pick(e),M=new Map;for(const{op:A,on:L,lift:U,cy:F,delay:D,link:k}of e.cuts)b.has(A)&&M.set(A,{...A,r:0,lift:U,base:L?.top??0,top:(L?.top??0)+U,cy:F,delay:D,link:k,kind:"image",on:L,element:document.body});e.cuts=e.cuts.filter(A=>!M.has(A.op));for(const[A,{bare:L}]of b)(L||M.has(A))&&x.add(A);for(const[A,{from:L,to:U,background:F,doc:D}]of h.entries()){const{top:k,end:q}=p[A],z={x:0,y:k-Au,w:e.width,h:q-k+Au*2},C=e.ops.filter(se=>Ji(se,z)&&!x.has(se)),P=e.cuts.filter(se=>se.op.y+se.op.h/2>=L&&se.op.y+se.op.h/2<U),N=P_(F,e),O=N[0]*.3+N[1]*.59+N[2]*.11>.5,ee={...o,uMap:{value:null},uCuts:{value:null},uGround:{value:new $e().setRGB(...N)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uDark:{value:O?.26:.5},uTile:{value:new K(z.w,z.y,z.h)}},J=P.length?Qh(P,Math.min(2e3,u/this.density)):null,re=`${L} ${U} ${z.y} ${z.h} ${e.width} ${this.density} ${F} ${cl(C)} ${P.length}`,ie={...z,from:L,to:U,background:F,doc:D,ops:C,key:re,packed:J,uniforms:ee,meshes:[],map:null,cuts:null,was:null,stale:!1},ne=f.get(re);if(ne&&!ne.stale)[ie.map,ie.cuts]=[ne.map,ne.cuts],[ne.map,ne.cuts]=[null,null],this.dress(ie);else if(!this.reduced&&this.open>.9&&!C.some(se=>se.mover)){const se=t.tiles.find(ye=>ye.map&&!ye.was&&ye.from===L&&ye.to===U&&ye.w===z.w&&ye.y===z.y&&ye.h===z.h&&!ye.ops.some(ge=>ge.mover));se&&([ie.was,se.map]=[se.map,null],ee.uWas.value=ie.was,ee.uMix.value=0)}const H=(se,ye,ge,ve,Ve,Ge={})=>{const oe=this.mesh(se,ye,ge,ve,Ve,Ge);return l.push(oe),oe};H(Mr(a+e.gutter,L,U),rl,al,ee,0);const $=new Kh;for(const se of e.solids)se.y+se.h/2>=L&&se.y+se.h/2<U&&Jh($,m,se,a,se.link);if($.position.length){const se=$.geometry();ie.meshes.push(H(se,Na,Da,ee,3)),ie.meshes.push(H(se,Na,Da,{...ee,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Ic,stencilRef:0,stencilZPass:Lc}))}if(J){const se=eu(J,a,ye=>ye.on&&ye.on.link>=0?ye.on.link:ye.link);ie.meshes.push(H(se,tu,iu,ee,4,{transparent:!0,depthWrite:!1,blending:er,blendEquation:ui,blendSrc:Ai,blendDst:di,blendSrcAlpha:Ai,blendDstAlpha:di}))}for(const se of ie.meshes)se.visible=!!ie.map;this.tiles.push(ie)}const[y,w]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],E=A=>({...o,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new K(1,0,1)},uGround:{value:new $e().setRGB(...A)}});l.push(this.mesh(Mr(a+e.gutter,-3200,0),rl,al,E(y),0)),l.push(this.mesh(Mr(a+e.gutter,e.height,e.height+3200),rl,al,E(w),0));const _=A=>new K(...A[0]*.3+A[1]*.59+A[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const A=e.sections.map(L=>L.y).slice(0,Oa);for(;A.length<Oa;)A.push(-9999);l.push(this.mesh(Mr(e_,-40,e.height+40),t_,i_,{...o,uDot:{value:_(e.ground)},uTrack:{value:this.track},uStops:{value:A},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const T=this.view.width<768;if(this.settings.stars!==!1){const A=(k,q,z,C,P)=>{const N={value:e.width/Math.round(e.width/z)};l.push(this.mesh(Mr(a,k,q),n_,r_,{...o,uPitch:N,uDot:{value:_(C)},...P},.5,{transparent:!0,depthWrite:!1}))},L=Math.max(1,1.2/c),U=this.path.top+this.view.height/2+this.path.lead;U<-40&&A(U-240,-4,(T?6.5:9)*L,y,{uTop:{value:U},uEnd:{value:-4}});const F=this.most+this.view.height/2+this.path.bottom,D=e.height+6;F-D>40&&A(D,F+240,(T?5:6.5)*L,w,{uTop:{value:F},uEnd:{value:D},uSince:this.arrived})}l.push(...this.strips.build(e,o,cl,b,M)),this.labels=u_(m,e,T,this.settings.shapes),this.things.set(Wx(m)),l.push(this.mesh(m.geometry(),nu,ru,o,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...l),this.renderer.compile(this.scene,this.camera),this.root.remove(...t.objects);for(const A of t.trash)A.dispose();for(const A of t.tiles)this.strip(A),this.fade(A);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,r,a,s={},o=!1){const l=new gr({glslVersion:wn,vertexShader:t,fragmentShader:i,uniforms:r,side:Ft,...s});this.trash.push(l,e);const c=o?new lh(e,l):new zt(e,l);return c.frustumCulled=!1,c.renderOrder=a,c}edgeColor(e,t){const i=document.createElement("canvas"),r=e.width/24,a=t>0?Math.max(0,t+1-r*1.5):0;if(gs(i,{x:0,y:a,w:e.width,h:r},24/e.width,e.ops.filter(h=>(h.kind==="fill"||h.kind==="image"&&h.alpha>.5)&&!h.mover&&h.w>e.width*.9&&h.y<=a+1&&h.y+h.h>=a+r-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:s}=i.getContext("2d").getImageData(0,0,i.width,1),o=h=>s.reduce((d,p,g)=>g%4===h?d+p:d,0)/i.width/255,l=[o(0),o(1),o(2)],c=Math.max(...l),u=c>.12&&c<.62&&e.ops.some(h=>h.kind==="image"&&h.w>e.width*.9&&h.y<=a+1&&h.y+h.h>=a+r-1)?.2:1;return l.map(h=>h*u)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t,i=!1){const{path:r,middle:a,tiles:s}=this,[o,l]=[a+r.top,a+r.bottom],c=v=>Math.max(0,o-v.to,v.from-l),u=performance.now(),h=s.filter(v=>(!v.map||v.stale)&&c(v)<=t).sort((v,m)=>c(v)-c(m));for(const v of h)if(this.paint(v),this.painted=performance.now(),this.painted-u>e)break;const d=s.filter(v=>v.map),p=(this.view.width<768?26e6:72e6)/(this.density*this.density);let g=d.reduce((v,m)=>v+m.w*m.h,0);if(i&&!h.length){const v=s.filter(m=>!m.map||m.stale).sort((m,f)=>c(m)-c(f))[0];v&&g+v.w*v.h<p*.9&&(this.paint(v),this.painted=performance.now())}if(!(g<=p))for(const v of d.sort((m,f)=>c(f)-c(m))){if(g<=p||c(v)<300)break;g-=v.w*v.h,this.strip(v),this.dress(v)}}paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h),r=e.doc.createElement("canvas");if(gs(r,e,i,e.ops,e.background,t),e.map=this.texture(r,!1),e.packed){const a=e.doc.createElement("canvas");sc(a,e.packed,i,t),e.cuts=this.texture(a,!0)}this.dress(e)}texture(e,t){const i=new hh(e);return i.generateMipmaps=!0,i.minFilter=Pi,i.magFilter=Mt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=Jx(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new Zx(e,t);const{path:i,camera:r,shared:a}=this;r.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,r.aspect=e.width/e.height,r.near=i.distance*.08,r.far=i.distance*6,r.position.set(0,0,i.distance),r.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}frames=[];painted=0;moved=-1e4;start(){this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick))}keepClear(e){this.things.keepClear(e)}close(){this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:r}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-r-12)-this.view.height/2-i)/(1-Math.min(.9,i/this.most))}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[r,a]=[t+this.scan.width/2,i+this.middle],s=this.scan.ops.find(({mover:o})=>o?.ride&&r>=o.box.x&&r<=o.box.x+o.box.w&&a>=o.box.y&&a<=o.box.y+o.box.h)?.mover.ride.window;return s&&s.scrollWidth>s.clientWidth+8&&/auto|scroll/.test(getComputedStyle(s).overflowX)?s:null}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e){const{left:t,top:i,right:r,bottom:a}=e.getBoundingClientRect();if(this.scan.ops.some(l=>l.mover?.slides&&e.contains(l.mover.element)))return!1;const s=this.scroller.top+this.scan.parts[0].shift,o=({x:l,y:c,w:u,h})=>l+u>t-this.scan.left&&l<r-this.scan.left&&c+h>i+s&&c<a+s;return!this.scan.cuts.some(l=>o(l.op))&&![...this.scan.solids,...this.riders()].some(l=>o(l)&&!(l.w>r-t&&l.h>a-i))}pick(e){if(this.open<.9)return ll;const{scan:t,path:i}=this,r=t.width/2,a=c=>{const{x:u,s:h}=i.unproject(e.x,e.y,c);return{x:u+r,y:h+this.middle}},s=a(0),o=[...t.solids,...this.riders()].filter(c=>Math.abs(c.y+c.h/2-s.y)<c.h/2+60),l=[...new Set(o.map(c=>c.top))].sort((c,u)=>u-c);for(const c of l){const u=a(c),h=o.find(p=>p.top===c&&u.x>=p.x&&u.x<=p.x+p.w&&u.y>=p.y&&u.y<=p.y+p.h);if(!h)continue;const d=this.linkAt(u);return{link:d>=0?d:h.link,solid:h.link>=0?h:null}}return{link:this.linkAt(s),solid:null}}linkAt(e){let t=-1,i=1/0;return this.scan.links.forEach((r,a)=>{const s=Ll(r);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[a,s.w*s.h])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+this.path.lead*this.open*(1-e),e}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now(),i=Math.min(50,e-this.last);this.last=e;const r=this.reduced?1:this.wanted?i/y_:-i/M_;this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+r)),this.open=this.wanted?T_(this.progress):E_(this.progress);const a=this.position(),s=this.reduced?1:1-Math.exp(-i/w_);this.scroll+=(a-this.scroll)*s,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/S_));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},c=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*c,this.lean.y+=(l.y-this.lean.y)*c,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const u=e-this.moved<140,h=A_(this.scan),d=this.progress===1&&!h&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:5,this.progress<1||h?0:this.view.height*(u?.6:1.4),d),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=u?ll:this.pick(this.pointer)),this.hover(i);for(const f of this.tiles)f.was&&(f.uniforms.uMix.value=Math.min(1,f.uniforms.uMix.value+i/b_),f.uniforms.uMix.value===1&&this.fade(f));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:p}=this;p.uOpen.value=this.open,this.reduced||(p.uTime.value=(e-this.started)/1e3),this.open>.45&&(p.uSince.value=this.reduced?99:p.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const g=p.uTouch.value,v=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;v&&g.set(v.x,v.s+this.middle,g.z),g.z+=((v?1:0)-g.z)*c,p.uDone.value=this.done*this.scan.height,p.uScroll.value=this.middle,this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const m=performance.now()-t;this.cost.frames++,this.cost.total+=m,this.cost.worst=Math.max(this.cost.worst,m),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<tl;t>=0&&i&&!this.hovers.some(r=>r.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const r of this.hovers){const a=r.id===t?1:0;if(this.reduced)r.amount=a;else for(let s=e/1e3;s>0;s-=.008){const o=Math.min(.008,s);r.speed+=((a-r.amount)*ol*ol-2*ol*r.speed)*o,r.amount+=r.speed*o}}this.hovers=this.hovers.filter(r=>r.id===t||r.amount>.004),this.shared.uHover.value.forEach((r,a)=>r.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,r=document.createElement("canvas");return gs(r,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,wi(t.ops).filter(a=>!a.mover),t.background,i),r.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const A_=n=>n.ops.some(e=>e.mover&&Cl(e.mover)),C_=(n,e)=>n==="mover"&&e?.again?e.at:n==="ride"||n==="live"||n==="pane"||n==="slides"||n==="element"||n==="on"?void 0:n==="turn"&&e?e.map(t=>Math.round(t*100)):e,cl=n=>JSON.stringify(n.filter(e=>!e.idle),C_),Ru=n=>`${n.width} ${n.height} ${n.links.length} ${cl(n.ops)}`;function P_(n,e){if(n===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=n,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const Au=24,hl=1100;function L_(n){const[e,t]=[260,620],i=[...n.solids.map(s=>[s.y-3,s.y+s.h+3]),...n.cuts.map(s=>[s.op.y-3,s.op.y+s.op.h+3])].sort((s,o)=>s[0]-o[0]),r=[];for(const[s,o]of i){const l=r[r.length-1];l&&s<=l[1]?l[1]=Math.max(l[1],o):r.push([s,o])}const a=[];for(const s of n.parts){let o=s.from;for(;o<s.to;){let l=Math.min(s.to,o+t);s.to-l<120&&(l=Math.min(s.to,o+hl));const c=l<s.to&&r.find(([u,h])=>l>u&&l<h);c&&(c[0]>=o+e?l=c[0]:c[1]<=o+hl&&(l=c[1])),l=Math.min(s.to,l),a.push({from:o,to:l,background:s.background,doc:s.doc}),o=l}}return a}function Mr(n,e,t){const i=Math.max(1,Math.ceil((t-e)/16)),r=new Float32Array(i*18);for(let s=0;s<i;s++){const o=e+(t-e)*s/i,l=e+(t-e)*(s+1)/i;r.set([-n,o,0,-n,l,0,n,l,0,-n,o,0,n,l,0,n,o,0],s*18)}const a=new It;return a.setAttribute("position",new ct(r,3)),a}const I_=`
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
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${Sd}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,Cu=n=>n.kind==="text"?n.text:n.kind==="image"?n.src:n.kind,Pu=420,U_=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Xn=new sp;let za=null;const N_=()=>{let n=document.querySelector("[data-curved-3d-pages]");return n||(n=document.createElement("div"),n.dataset.curved3dPages="",n.setAttribute("data-curved-3d-ignore",""),n.inert=!0,document.body.append(n)),n},Ha=n=>(za?.of!==n&&(za={of:n,is:new Qd(n,N_())}),za.is);async function D_(n){const e=Ha(n);await e.open();const t=e.read(new us(document,n),Xn);t&&await Xn.load(wi(t.ops),8e3,()=>{})}class O_{constructor(e){this.settings=e;const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new us(document,e);const i=this.host.attachShadow({mode:"open"}),r=new CSSStyleSheet;r.replaceSync(I_),i.adoptedStyleSheets=[r],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=o=>i.querySelector(o);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this}),this.stage=new R_(this.canvas,e,this.scroller,Ha(e),Xn,this.reduced),this.overlay=new Hu(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new wp(a(".twins"),Xn,this.reduced),this.panes=new Ed(i,this.back.parentElement,this.reduced),document.body.append(this.host);const s=Kt(document.body);s!==1&&this.host.style.setProperty("zoom",String(1/s))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;overlay;panes;twins;scroller;abort=new AbortController;observers=[];reduced=U_();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:r}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted?!1:(this.ready=!0,this.arrange(),i.scrollTop=r.top,e.onFrame=a=>{t.draw(a),this.twins.draw(a),this.panes.draw(a,e.frames),this.root.toggleAttribute("data-hot",a.hit.link>=0||!!this.over&&!!this.panes.at(this.over))},t.onActive=a=>{this.list.querySelectorAll("button").forEach((s,o)=>o===a?s.setAttribute("aria-current","true"):s.removeAttribute("aria-current"))},e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),e.start(),this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}woken=0;walked=-1e4;wake=async()=>{const{scroller:e}=this,t=performance.now();if(t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,r=e.top,a=Math.min(e.most,i*14);if(a<40)return;ts(2e3);const s=c=>{e.to(c),this.put=e.top,this.walked=performance.now()};this.waking=!0,r>i/2&&!this.gone&&(s(0),await new Promise(c=>setTimeout(c,400)));const o=c=>c.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(c=>{const{top:u,bottom:h,width:d,height:p}=c.getBoundingClientRect();return h>0&&u<window.innerHeight&&d>80&&p>60&&o(c)>3&&o(c)<200});for(const c of[!1,!0]){if(c&&l.filter(h=>!h.isConnected||o(h)<2).length<2)break;this.waking=!c;let u=c?i:Math.max(i,this.gone);for(;u<a+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.stirred>t||performance.now()-t>(c?9e3:1500));u+=i)if(s(Math.min(u,a)),await new Promise(h=>requestAnimationFrame(()=>requestAnimationFrame(h))),!!c){if(await new Promise(h=>setTimeout(h,320)),this.stirred>t)break;this.stage.glance(),this.again(!1,!0)}c||(this.gone=u<a+i?u:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),s(this.stirred>t?Math.min(this.track.scrollTop,e.most):r);for(const c of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0)},c))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),this.panes.dispose(),this.stage.dispose(),this.host.remove(),za?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,s)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=a,o.querySelector("button").addEventListener("click",()=>this.goTo(s)),s===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const r=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(r.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;again=(e=!1,t=!1,i=0)=>{if(!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const r=performance.now(),a=r+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-r):e?140:350*2**this.busy));this.timer&&this.due<=a&&!e||(clearTimeout(this.timer),this.due=a,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const s=performance.now()-this.moved,o=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<Pu;if(o()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,Pu-s),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const l=performance.now(),c=this.stage.refresh(e,o);this.watch?.takeRecords();const u=await c;if(u===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-l,this.busy=u&&!e&&!t?Math.min(5,this.busy+1):0,u&&this.arrange()},a-r))};settle(e){if(Yu(e)||this.stage.carries(e))return!1;const t=Pd(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"}answer(){ts(1500),this.pressed=performance.now(),this.waking=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),this.again(!1,!0);const{scan:e}=this.stage,t=new Set(e.ops.map(Cu));this.waits.push(window.setTimeout(()=>{const i=this.scroller.top+this.stage.scan.parts[0].shift;(this.stage.scan===e?[]:this.stage.scan.ops.filter(r=>!r.mover&&!t.has(Cu(r))&&(r.y>i+window.innerHeight||r.y+r.h<i))).length>3&&this.rewake()},1100));for(const i of[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),i))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&Cl(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&bl(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}held=0;watch;listen(){const{root:e,stage:t,overlay:i,track:r,scroller:a}=this,{signal:s}=this.abort;r.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,ts(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),(this.changed||document.getAnimations().some(y=>y.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:s,passive:!0}),(a.inner?a.root:window).addEventListener("scroll",()=>{if(Math.abs(a.top-this.put)<1||performance.now()-this.walked<500)return;this.put=-1;const y=performance.now(),w=Math.abs(a.top-Math.min(r.scrollTop,a.most));w<=1||y-this.hands<300||(w>140&&(this.gliding=y+900),r.scrollTo({top:a.top,behavior:y<this.gliding&&!this.reduced?"smooth":"instant"}))},{signal:s,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const y of["wheel","touchmove"])e.addEventListener(y,o,{signal:s,passive:!0});const l=y=>({x:y.clientX,y:y.clientY});let c=null,u=0;const h=(y,w)=>{const E=c??t.scrolls(w);E&&(c||E.style.setProperty("scroll-snap-type","none"),c=E,E.scrollBy({left:y,behavior:"instant"}),clearTimeout(u),u=window.setTimeout(()=>{c=null,E.style.removeProperty("scroll-snap-type")},180))};e.addEventListener("wheel",y=>{Math.abs(y.deltaX)>Math.abs(y.deltaY)*1.2&&h(y.deltaX,l(y))},{signal:s,passive:!0});let d=null;e.addEventListener("touchstart",({touches:[y]})=>d={x:y.clientX,y:y.clientY,sideways:!1},{signal:s,passive:!0}),e.addEventListener("touchmove",({touches:[y]})=>{if(!d)return;const[w,E]=[y.clientX-d.x,y.clientY-d.y];!d.sideways&&Math.abs(w)<Math.max(8,Math.abs(E)*1.5)||(h(-w,{x:d.x,y:d.y}),d={x:y.clientX,y:y.clientY,sideways:!0})},{signal:s,passive:!0}),r.addEventListener("pointerdown",o,{signal:s});let p=0,g=0;window.addEventListener("keydown",y=>{const w=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(y.key)&&(y.key!==" "||w)||(o(),y.ctrlKey||y.metaKey||y.altKey||y.defaultPrevented))return;y.preventDefault();const E=r.scrollHeight-r.clientHeight,_=r.clientHeight*.875,T=y.timeStamp-g<400?p:r.scrollTop,A={ArrowUp:-40,ArrowDown:40,PageUp:-_,PageDown:_," ":y.shiftKey?-_:_,Home:-E,End:E}[y.key];p=Math.max(0,Math.min(E,T+(y.key==="Home"||y.key==="End"?A*2:A))),g=y.timeStamp,r.scrollTo({top:p,behavior:this.reduced?"instant":"smooth"})},{signal:s,capture:!0});const v=y=>y.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",y=>{if(y.pointerType!=="mouse")return;this.stirred=performance.now();const w=l(y),E=i.noteAt(w);this.over=v(y)?null:w,t.setPointer(v(y)||E?null:w),E?t.point(E.link):v(y)&&t.point(-1)},{signal:s}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:s});for(const y of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(y,w=>w.stopPropagation(),{signal:s,passive:!0});for(const y of["click","auxclick"])e.addEventListener(y,w=>{if(v(w)||y==="auxclick"&&w.button!==1)return;const E=l(w),_=y==="click"&&this.panes.at(E);if(_)return this.panes.bring(_);this.press(i.noteAt(E)?.link??t.pick(E).link,w)},{signal:s});document.addEventListener("focusin",y=>{if(this.host.contains(y.target))return;t.setPointer(null);const w=t.scan.links.findIndex(_=>_.element===y.target);t.point(w);const E=t.scan.links[w]&&Ll(t.scan.links[w]);E?.w&&r.scrollTo({top:E.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:s}),window.addEventListener("keydown",y=>{y.key!=="Escape"||y.defaultPrevented||(this.panes.inFront?this.panes.release():this.close())},{signal:s});const m=new ResizeObserver(()=>{const y=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(y===f)return;const w=!f;f=y;const E=`${e.clientWidth} ${e.clientHeight}`;!w&&E!==x&&this.panes.dispose(),x=E,Ha(this.settings).resize(),w||this.again(!0)});let f="",x="";m.observe(e),m.observe(a.root),a.inner||m.observe(document.documentElement);const b=new MutationObserver(y=>{y.filter(w=>this.panes.own(w)?!1:w.attributeName!=="style"||w.target===document.documentElement?!0:this.host.contains(w.target)||ld(w.target)?!1:is(w.target)?!0:this.follows.has(w.target)?!1:(td(w.target)&&this.again(!1,!0),!id(w.target))).filter(w=>{const E=w.target.nodeType===1?w.target:w.target.parentElement;return!E||this.host.contains(E)||E===document.documentElement||E===document.body?!0:!this.settle(w.type==="childList"?E.firstElementChild??E:E)}).some(w=>!this.host.contains(w.target)&&!w.target.closest?.("[data-curved-3d-ignore]"))&&(this.address!==location.href&&(this.address=location.href,this.busy=0,this.rewake()),this.again())});this.watch=b,b.observe(a.root,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),b.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const M=window.setInterval(()=>{nd()&&this.again(!1,!0);for(const y of document.getAnimations()){const{effect:w}=y,{target:E,pseudoElement:_}=w??{};Cr(y)&&E&&!_&&!this.host.contains(E)&&w.getComputedTiming().iterations!==1/0&&this.settle(E)}},300);for(const y of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])a.root.addEventListener(y,w=>{this.host.contains(w.target)||is(w.target)||w instanceof TransitionEvent&&this.follows.has(w.target)&&/transform|translate|scale|opacity/.test(w.propertyName)||w instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(w.propertyName)||this.again(!1,!0)},{signal:s,passive:!0});a.root.addEventListener("scroll",y=>{const w=y.target;w.nodeType===1&&w!==a.root&&!this.host.contains(w)&&qu(w)&&this.again(!1,!0)},{signal:s,capture:!0,passive:!0}),a.root.addEventListener("transitionrun",y=>{const w=y.target;y.propertyName==="opacity"&&!this.host.contains(w)&&ju(w)&&this.again(!1,!0)},{signal:s,capture:!0,passive:!0}),a.root.addEventListener("load",y=>{const{currentSrc:w}=y.target;w&&Xn.retry(w)},{signal:s,capture:!0}),a.root.addEventListener("playing",y=>{!this.host.contains(y.target)&&!wi(t.scan.ops).some(w=>w.kind==="image"&&w.live===y.target)&&this.again(!1,!0)},{signal:s,capture:!0}),this.observers.push(m,b,{disconnect:()=>clearInterval(M)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:r,field:a}=i;if(a&&r.ownerDocument===document){this.close(),this.closed.then(()=>r.focus());return}const{ctrlKey:s,metaKey:o,shiftKey:l,altKey:c,button:u}=t;if(r.ownerDocument!==document){const h=r.closest("a[href]");if(!h)return r.click(),this.answer();const d=document.createElement("a");return d.href=h.href,d.target=h.target,d.rel=h.rel,document.body.append(d),d.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:s,metaKey:o,shiftKey:l,altKey:c,button:u})),d.remove()}this.tap(r,t),this.answer()}tap(e,{ctrlKey:t,metaKey:i,shiftKey:r,altKey:a,button:s}){const o=e.getBoundingClientRect(),l={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:r,altKey:a,button:s,clientX:o.x+o.width/2,clientY:o.y+o.height/2},c={...l,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...c,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...l,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",c)),e.dispatchEvent(new MouseEvent("mouseup",l)),e.dispatchEvent(new MouseEvent("click",l))}report(){const{stage:e}=this,{scan:t,cost:i}=e,r={};for(const s of t.solids)r[s.kind]=(r[s.kind]??0)+1;const a=Ha(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(s=>({name:s.name,at:Math.round(s.y),lines:s.targets.map(o=>[Math.round(o.x),Math.round(o.y)])})),raised:{...r,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...Xn.blocked]},notes:[...new Set(t.remarks),...a.map(s=>`page not opened: ${s}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{O_ as View,D_ as warm};
