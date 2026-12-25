/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Pr=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Bt=(r,e,t)=>{const i=Pr((r-e)/(t-e));return i*i*(3-2*i)},gh=([r,e,t])=>r+e+t>1.5,Po=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},vh=(r,e,t)=>{const{a:i,b:n}=Po(r,e),a=(s,o,c,l)=>(1-t)**3*s+3*(1-t)**2*t*o+3*(1-t)*t*t*c+t**3*l;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class _h{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,s=Math.min(2,window.devicePixelRatio||1),[o,c]=[Math.round(n.width*s),Math.round(n.height*s)];(t.width!==o||t.height!==c)&&(t.width=o,t.height=c),i.setTransform(s,0,0,s,0,0),i.clearRect(0,0,n.width,n.height);const l=Bt(a,.55,1);l<=0||(this.measures(e,l),this.passed=[],this.wires(e,l),this.areas=[],n.width>=1024&&this.notes(e,l),this.parts.progress&&this.progress(e,l),this.parts.rulers&&this.rulers(e,l))}fade(e,t){return Bt(e,-10,t*.08)*(1-Bt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},s){const{g:o}=this,c=e.width/2+e.gutter,l=t.project(c+25,a.y-i);this.head=l.y;const d=!this.areas.some(f=>f.note.side>0&&l.y>f.y-14&&l.y<f.y+f.h+14),h=l.x<n.width-44;this.readout+=((d&&h?1:0)-this.readout)*.16,this.inset+=((h?0:1)-this.inset)*.16,o.font=`500 ${Pr(12.5*l.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const u=.95*s*Bt(l.y,-10,24)*(1-Bt(l.y,n.height*.95,n.height)),p=`${Math.round(a.done*100)}%`;for(const[f,v,g]of[[this.readout,"left",l.x],[this.inset,"right",t.project(c-22,a.y-i).x]]){if(f<.01)continue;o.textAlign=v;const m=v==="right"&&gh(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${m},${u*f})`,o.fillText(p,g,l.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:s}=this,o=e.width/2+e.gutter;s.textBaseline="middle";const c=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let l=c;l<=Math.min(e.height,i+t.bottom);l+=500)for(const d of[-1,1]){const h=t.project(d*(o+25),l-i);if(this.areas.some(v=>v.note.side===d&&h.y>v.y-12&&h.y<v.y+v.h+12)||d>0&&Math.abs(h.y-this.head)<20)continue;s.font=`${Pr(11.5*h.scale,8,15)}px ${this.mono}`;const u=s.measureText(String(l)).width+4;if(d<0?h.x<u:h.x>n.width-u)continue;const p=this.dots,f=d<0?this.free(`${l}`,h.x-u,h.y-7,u,14)*(p.length&&h.x-u<p[0].x+12&&h.y>p[0].y-16&&h.y<p[p.length-1].y+16?0:1):1;s.textAlign=d<0?"right":"left",s.fillStyle=`rgba(255,255,255,${.5*f*a*this.fade(h.y,n.height)})`,s.fillText(String(l),h.x,h.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},s){const{g:o}=this;o.textBaseline="middle";for(const c of e){const l=a.shown[c.thing]??1,d=c.y-i;if(d<t.top-100||d>t.bottom+100)continue;const h=t.project(c.x,d,c.h),u=this.fade(h.y,n.height)*(1-Bt(d,t.bottom*.45,t.bottom*.8));u<=.01||h.x<56||h.x>n.width-56||(o.font=`${Pr(12*h.scale,8.5,14)}px ${this.mono}`,o.textAlign=c.align<0?"right":c.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*s*u*l*l})`,o.fillText(c.text,h.x,h.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:s,things:o},c){const{g:l,dots:d}=this,h=e.sections[0]?.y??0,u=h+(i-n+t.current-h)*Bt(s.done,0,.07),p=u+Math.max(0,e.height-u)*Bt(s.done,.8,1);let f=0;if(e.sections.forEach((S,w)=>{S.y<=p&&(f=w)}),e.sections[this.picked]&&(f=this.picked),f!==this.active&&(this.active=f,this.onActive(f)),o.wire=[],!d.length)return;e.sections.forEach((S,w)=>{this.strength[w]=(this.strength[w]??0)+((w===f?1:0)-(this.strength[w]??0))*.12});const v=-(e.width/2+e.gutter),g=e.sections.flatMap(({targets:S},w)=>S.map(y=>({target:y,i:w}))).flatMap(({target:S,i:w})=>{const y=d[w],b=this.strength[w];if(!y||b<.01)return[];const E=S.y-i;if(E<t.top||E>t.bottom)return[];const C=t.project(S.x,E,S.h),_=S.x-v>170?t.project(v,E,S.h):C,M=b*c*Bt(C.y,-10,50)*(1-Bt(C.y,a.height*.8,a.height*.95))*Bt(_.x-y.x,16,60);return M<=.01?[]:[{dot:y,rim:_,p:C,alpha:M,lit:b,pale:S.pale}]});for(const{dot:S,rim:w,alpha:y,lit:b}of g){if(y<.05)continue;const E=Array.from({length:33},(C,_)=>vh(S,w,_/32));this.passed.push(...E),b>.4&&o.wire.push(...E)}const m=[{ink:"255,255,255"}];if(g.some(S=>S.pale)){const S=new Path2D,[w,y]=[t.top,t.bottom];for(let E=0;E<=40;E++){const C=t.project(v,w+(y-w)*E/40);S.lineTo(C.x,C.y)}S.lineTo(a.width,a.height*2),S.lineTo(a.width,-a.height);const b=new Path2D(S);b.rect(-a.width,-a.height*4,a.width*4,a.height*12),m[0].area=b,m.push({ink:"20,20,24",area:S,pale:!0},{ink:"255,255,255",area:S,pale:!1})}for(const{ink:S,area:w,pale:y}of m){l.save(),w&&l.clip(w,"evenodd"),l.lineWidth=1;for(const{dot:b,rim:E,p:C,alpha:_,lit:M,pale:A}of g){if(y!==void 0&&y!==A)continue;const{a:R,b:U}=Po(b,E);l.strokeStyle=`rgba(${S},${.55*_})`;const I=Math.hypot(C.x-b.x,C.y-b.y)*1.3;l.setLineDash(M>.985?[]:[I*M,I*2]),l.beginPath(),l.moveTo(b.x,b.y),l.bezierCurveTo(R.x,R.y,U.x,U.y,E.x,E.y),l.lineTo(C.x,C.y),l.stroke(),l.setLineDash([]),l.fillStyle=`rgba(${S},${_})`,l.beginPath(),l.arc(C.x,C.y,2.2*M,0,6.2832),l.fill()}l.restore()}}free(e,t,i,n,a){const s=this.passed.some(l=>l.x>t-8&&l.x<t+n+8&&l.y>i-6&&l.y<i+a+6),o=this.room.get(e)??(s?0:1),c=o+((s?0:1)-o)*.16;return this.room.set(e,c),c}notes({scan:e,path:t,scroll:i,view:n,hit:a},s){const{g:o}=this,c=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const l of e.notes){const d=l.y-i;if(d<t.top||d>t.bottom)continue;const h=t.project(l.x,d,l.h),{side:u}=l,p=Pr(17*h.scale,11,21),f=20*h.scale,v=h.y-f,g=t.project(u*c,d).x+u*22*h.scale;o.font=`500 ${p}px ${this.sans}`;const m=o.measureText(l.text).width,S=u<0?g-m-200:n.width-24-g-m,w=s*this.fade(h.y,n.height)*Bt(S,-6,14)*(u<0?this.free(`${l.text} ${l.y}`,g-m,v-p*1.7,m,p*1.7+4):1);if(w<=.01)continue;const y=a.link===l.link?1:0,b=o.createLinearGradient(g,0,g+u*(m+40),0);b.addColorStop(0,`rgba(3,3,4,${.92*w})`),b.addColorStop(.75,`rgba(3,3,4,${.92*w})`),b.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=b,o.fillRect(u<0?g-m-40:g,v-p*1.7,m+40,p*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*y)*w})`,o.lineWidth=1,o.beginPath(),o.moveTo(h.x,h.y),o.lineTo(h.x+u*f,v),o.lineTo(g+u*(m+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${w})`,o.beginPath(),o.arc(h.x,h.y,2,0,6.2832),o.fill(),o.textAlign=u<0?"right":"left",o.fillText(l.text,g,v-p*.45),this.areas.push({note:l,x:u<0?g-m:g,y:v-p*1.7,w:m,h:p*2.1})}}}const Uo=14,xh=r=>r.ownerDocument.defaultView;function ma(r){const{transform:e,translate:t}=xh(r).getComputedStyle(r),i={x:0,y:0};if(e&&e!=="none"){const n=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!n)return null;const a=n[2].split(",").map(Number),[s,o,c,l,d,h]=n[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(s-1)>.001||Math.abs(l-1)>.001||Math.abs(o)>.001||Math.abs(c)>.001)return null;[i.x,i.y]=[d,h]}if(t&&t!=="none"){const{offsetWidth:n=0,offsetHeight:a=0}=r,[s,o="0"]=t.split(" "),c=(l,d)=>(parseFloat(l)||0)*(l.endsWith("%")?d/100:1);i.x+=c(s,n),i.y+=c(o,a)}return i}const Hi=new Map,ga=new WeakMap,Do=500;function yh(r){const{transform:e,translate:t,opacity:i,filter:n,scale:a}=r.style??{},s=`${e} ${t}`,o=`${i} ${n} ${a}`,c=performance.now(),l=ga.get(r);if(l?.at===s&&l.look===o)return!1;if(!l||c-l.since>Do||l.look!==o)return Hi.delete(r),ga.set(r,{at:s,look:o,since:c,times:1}),!1;if(Object.assign(l,{at:s,since:c,times:l.times+1}),l.times<4)return!1;const d=!Hi.has(r);return Hi.set(r,c),d}const Mh=r=>Hi.has(r)||(ga.get(r)?.times??0)>1;function Sh(){let r=!1;for(const[e,t]of Hi)performance.now()-t<Do&&e.isConnected||(Hi.delete(e),r=!0);return r}const va=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e);function bh(r){const e=new Set,t=new Set;for(const i of r.getAnimations?.()??[]){const n=i.effect;if(!va(i)||!n?.target||n.pseudoElement)continue;const a=n.getKeyframes(),s=a.some(l=>"transform"in l||"translate"in l),o=!a.some(l=>"scale"in l||"rotate"in l||/scale|rotate|skew/.test(String(l.transform??""))),c=n.getComputedTiming().iterations===1/0;s&&o&&(c||"transitionProperty"in i)?e.add(n.target):c&&t.add(n.target)}for(const i of Hi.keys())i.ownerDocument===r&&e.add(i);return{slides:e,idle:t}}const Ur=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function Io(r){if(!r.mover)return r;const e=ma(r.mover.element)??{x:0,y:0},{box:t}=r.mover,[i,n]=[Math.max(t.x,r.x+e.x),Math.max(t.y,r.y+e.y)];return{x:i,y:n,w:Math.max(0,Math.min(t.x+t.w,r.x+e.x+r.w)-i),h:Math.max(0,Math.min(t.y+t.h,r.y+e.y+r.h)-n)}}const _a=new WeakMap,Dr=new WeakSet,No=new WeakSet,wh=r=>[r,...r.children].some(e=>Dr.has(e)),Eh=r=>_a.get(r)??r,Th=420,Ah=6e3,Rh=[90,700,1600,3200];let hn=null;function Oo(r){hn??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),hn.clearRect(0,0,24,24);try{return hn.drawImage(r,0,0,24,24),hn.getImageData(0,0,24,24).data.every((e,t)=>t%4!==3||e===0)}catch{return!1}}function Ch(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||_a.has(t)||Dr.has(t)||No.has(t))return;Dr.add(t);const i=t;return!i.width||!i.height||!Oo(i)?void Dr.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let s=!1;const o=[i,i.parentElement].filter(g=>g!==null),c=o.map(g=>g.getAttribute("style")),l=()=>o.forEach((g,m)=>c[m]===null?g.removeAttribute("style"):g.setAttribute("style",c[m])),d=()=>{s||(s=!0,Dr.delete(i),p.disconnect(),l(),n())};let h=!0;const u=()=>{if(s||Oo(i))return;const g=document.createElement("canvas");[g.width,g.height]=[i.width,i.height],g.getContext("2d").drawImage(i,0,0),_a.set(i,g),h||e(i),d()},p=new a.ResizeObserver(()=>{u(),a.requestAnimationFrame(u)});o.forEach(g=>p.observe(g));const f=()=>{s||a.requestAnimationFrame(()=>{u(),setTimeout(f)})};f();const v=()=>{if(!s){a.dispatchEvent(new a.Event("resize"));for(const g of o)g!==i&&(g.style.width=`${g.getBoundingClientRect().width-1}px`);setTimeout(()=>!s&&l(),90)}};for(const g of Rh)setTimeout(v,g);setTimeout(()=>{h=!1,n()},Th),setTimeout(()=>{s||No.add(i),d()},Ah)})}))}const Et=new Map,Fo=new WeakMap,xa=new WeakSet,Lh=8,ko=260,Bo=2e4;let ya=0;const zo=r=>ya=Math.max(ya,performance.now()+r),Ho=(r,e)=>r.width>=4&&r.height>=4&&r.height<=420&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Ph(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||xa.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!Ho(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const a=n.getBoundingClientRect(),{backgroundColor:s,borderTopWidth:o,boxShadow:c}=e.getComputedStyle(n);if(!Ho(a,e)||a.height>i.height*1.25+8||c!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(s))break;[t,i]=[n,a]}return t}const Vo=r=>{for(let e=r;e&&Et.size;e=e.parentElement)if(Et.has(e))return e;return null},Uh=r=>Et.has(r);function Dh(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Vo(r);if(i){const c=Et.get(i),{width:l,height:d}=i.getBoundingClientRect();return Math.abs(l-c.w)<1.5&&Math.abs(d-c.h)<1.5?(t-c.last>ko&&c.bursts++,Object.assign(c,{dirty:!0,last:t}),"known"):(Et.delete(i),xa.add(i),"found")}if(t<ya)return null;const n=Ph(r);if(!n)return null;const{width:a,height:s}=n.getBoundingClientRect(),o=Fo.get(n);if(!o)return Fo.set(n,{since:t,last:t,bursts:1,w:a,h:s}),null;if(Math.abs(o.w-a)>1.5||Math.abs(o.h-s)>1.5)return o.bursts>1&&xa.add(n),Object.assign(o,{w:a,h:s,last:t}),null;if(t-o.last>ko&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<3&&!(t-o.since>200&&e(n)))return null;if(Et.size>=Lh){const[c]=[...Et].sort((l,d)=>l[1].last-d[1].last)[0];if(t-Et.get(c).last<Bo/2)return null;Et.delete(c)}for(const c of Et.keys())n.contains(c)&&Et.delete(c);return Et.set(n,{dirty:!0,w:a,h:s,last:t,bursts:o.bursts}),"found"}function Ih(){for(const[r,{last:e,bursts:t}]of Et)(!r.isConnected||t<3&&performance.now()-e>Bo)&&Et.delete(r)}function Nh(r){const e=Et.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(va)}const Go=r=>{const e=Et.get(r);e&&(e.dirty=!0)},Oh="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class Fh{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const s of i.querySelectorAll(n))this.raised.set(s,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",s=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!n&&!(a&&i>=15||s)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches(Oh)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const s=this.guess(e,t,i,n,a);if(!s||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let o=0;for(let c=a;c;c=c.on)o++;return o>2?null:[s[0],s[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:s},o){const{w:c,h:l}=i,d=n||a||s,h=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&c<this.view-10)&&c>this.view*.86;if(l>640||h||c<10||l<10)return null;const u=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?c<40||l<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(c,l)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?d?["field",3]:null:!d||t.display==="inline"?null:u&&l<=84&&c<=460?["button",l<26?3:5]:l<=34&&c<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:c<=96&&l<=96?Math.abs(c-l)<16?["tile",4]:null:c>=90&&l>=40?c/l>24?null:["card",o?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const Ci=[0,0,0,0],kh="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",Bh='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',Wo="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",lt=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function ni(r){const e=[];let t=0,i=0;for(let n=0;n<r.length;n++){const a=r[n];a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(r.slice(i,n).trim()),i=n+1)}return e.push(r.slice(i).trim()),e}const un=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,dn=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]??null;function Xo(r,e){const t=r&&(r.on?we.doc.querySelector(r.on):we.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),we.doc.adoptedStyleSheets=[...we.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),we.win.getComputedStyle(t).color,we.doc.adoptedStyleSheets=we.doc.adoptedStyleSheets.filter(a=>a!==n)}}function zh(r,e,t){const i=Math.min(...r.map(l=>l.reach.from)),n=Math.max(...r.map(l=>l.reach.to)),a=r.some(l=>l.anchor()),s=Math.abs(i+n-e)/2,o=!a&&s<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(o-e/2):0,width:e};const c=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,n-o)+40)*2));return{left:Math.round(a?o-c/2:Math.min(e-c,Math.max(0,o-c/2))),width:c}}function Hh(r,e){const t=[];Ih();for(const h of r){Ea(h.doc);const{dark:u}=h.settings,p=bh(h.doc),f=Xo(u,()=>{const v=Vh(h.scroller);try{const g=new yo(h,e,p);return g.collect()?g:null}finally{v()}});if(f)t.push(f);else if(h.first)return null}const i=r[0].scroller.width,{left:n,width:a}=zh(t,i,r[0].settings.width);let s=0;const o=t.map(h=>{Ea(h.source.doc);const u=h.finish(a,n,s);return s=u.to,u}),c=h=>o.flatMap(u=>u[h]),l=[];for(const h of o){const u=l.length;l.push(...h.links);for(const p of[...h.solids,...h.cuts,...h.notes])p.link>=0&&(p.link+=u)}let d=c("sections");for(;d.length>16;)d=d.filter((h,u)=>u%3!==2);return{left:n+t[0].anchor(),width:a,height:s,gutter:i>=768?24:8,parts:o.map(({from:h,to:u,background:p,doc:f,shift:v})=>({from:h,to:u,background:p,doc:f,shift:v})),background:o[0].background,ground:o[0].ground,ops:c("ops"),solids:c("solids"),cuts:c("cuts"),links:l,sections:d,notes:c("notes"),find:h=>{for(const u of o){const p=u.find(h);if(p)return p}return null},remarks:c("remarks")}}function Vh(r){const e=r.top<1,t=[];for(const i of r.root.querySelectorAll("*")){const n=we.win.getComputedStyle(i);if(n.position!=="sticky"||e&&n.bottom==="auto")continue;const a=i.getAttribute("style");i.style.setProperty("position","relative","important"),i.style.setProperty("inset","auto","important"),t.push(()=>a===null?i.removeAttribute("style"):i.setAttribute("style",a))}return()=>t.forEach(i=>i())}class Li{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const Gh=6,pn={most:110,kept:84,titleMost:52,titleKept:36};class yo{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new Fh(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Li(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i){if(this.mover||i.turn||this.movers>=Uo||t.position==="fixed")return!1;const n=ma(e),a=e.getBoundingClientRect();if(!n||a.width<24||a.height<8)return!1;const s=(t.position==="absolute"?i.held:i.clips).filter(g=>!g.turn),[o,c]=[Math.max(-1e4,...s.map(g=>g.x)),Math.max(-1e4,...s.map(g=>g.y))],l={x:o,y:c,w:Math.min(1e6,...s.map(g=>g.x+g.w))-o,h:Math.min(1e6,...s.map(g=>g.y+g.h))-c};if(l.w<8||l.h<8)return!1;const d={element:e,box:l,masks:i.masks,ops:[],on:i.solid},h=new Li(0);this.mover=d,this.slid=n,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:h,layer:h},{...i,context:h,layer:h},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},d.ops=h.flat([]).filter(g=>g.alpha>.02);const u=g=>Math.round(g*64)/64,p=new Set;for(const g of d.ops)for(const m of[g,...g.clips,...g.masks??[],...g.kind==="text"?[...g.lines,g.over]:[]])if(!(!m||p.has(m))){p.add(m);for(const S of["x","y","w","h","baseline"])typeof m[S]=="number"&&(m[S]=u(m[S]))}if(!d.ops.length)return!0;if(l.h>this.scroller.view*1.6){const[g,m]=[Math.min(...d.ops.map(w=>w.y)),Math.max(...d.ops.map(w=>w.y+w.h))],S=Math.max(l.y,g+n.y-160);[l.h,l.y]=[Math.min(l.y+l.h,m+n.y+160)-S,S]}this.movers++;const f=parseInt(t.zIndex),v=new Li(Number.isNaN(f)?0:f);return(v.z<0?i.context.under:i.context.over).push(v),v.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Ci,mover:d}),!0}beats(e){if(this.mover||this.movers>=Gh||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=Uo||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const a=Math.min(40,10+n.h*.5),s=[...t.position==="absolute"?i.held:i.clips].filter(w=>!w.turn),[o,c]=[Math.max(n.x-a,...s.map(w=>w.x)),Math.max(n.y-a,...s.map(w=>w.y))],l={x:o,y:c,w:Math.min(n.x+n.w+a,...s.map(w=>w.x+w.w))-o,h:Math.min(n.y+n.h+a,...s.map(w=>w.y+w.h))-c};if(l.w<4||l.h<4)return!1;const{source:d,pictures:h,moving:u}=this,p={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let f=null;const v={element:e,box:l,at:{...n},masks:i.masks,ops:[],on:i.solid,again:()=>(Ea(d.doc),f??=new yo(d,h,u),Xo(d.settings.dark,()=>f.part(e,p)))},g=new Li(0);this.mover=v,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:g,layer:g},{...i,context:g,layer:g},t.position!=="static",!1),this.mover=null,v.ops=g.flat([]),this.movers++;const m=parseInt(t.zIndex),S=new Li(Number.isNaN(m)?0:m);return(S.z<0?i.context.under:i.context.over).push(S),S.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Ci,mover:v}),!0}drawing(e,t){if(!this.drawn)return Ko(e,t);const i=`${we.win.getComputedStyle(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const a=Ko(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=we.win.getComputedStyle(e),n=this.boxOf(e.getBoundingClientRect()),a=new Li(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...n},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",!1),{ops:a.flat([]).filter(s=>s.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const n of this.raw)n.kind!=="fill"||n.paint.includes("gradient(")||n.masks||n.alpha<1||n.turn||n.w<t*.97||n.h<i*.92||n.clips.some(a=>a.h<i*.92)||(this.background=nr(n.paint,this.background));return this.raw.length>0}banner=[];finish(e,t,i){const{settings:n,scroller:a,scope:s,source:o}=this,c=this.boxOf(s.getBoundingClientRect());let l=Math.round(s===a.root?a.height:c.y+c.h),d=o.first||s===a.root?0:c.y;const h=o.first&&!o.last&&a.most<4;if(!o.first||!o.last){const w=this.raw.filter(E=>E.alpha>.1&&(E.kind==="text"||E.kind==="ring"||E.kind==="image"&&E.h<a.view*.9)),[y,b]=[Math.min(...w.map(E=>E.y)),Math.max(...w.map(E=>E.y+E.h))];(!o.first||h)&&Number.isFinite(y)&&(d=Math.max(d,y-72)),Number.isFinite(b)&&(l=Math.min(l,Math.round(b+(o.last?48:72))))}const u=i-Math.round(d);this.shift(this.raw,Math.round(t+this.anchor()),u);const p=o.first&&!h?l+u:this.fold(i,l+u);for(const w of this.banner){if(w.w<=e)continue;const y=(e-24)/w.w;Object.assign(w,{x:12,w:w.w*y,h:w.h*y})}const[f,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],g=this.raw.filter(w=>a.width>=768&&w.kind!=="fill"&&w.w<220&&w.h<220&&(w.x+w.w<=f+1||w.x>=v-1)),m=new Set(g.filter(w=>w.x<-2||w.x+w.w>e+2));for(const w of m)for(const y of g)Math.max(w.x-y.x-y.w,y.x-w.x-w.w)<30&&Math.max(w.y-y.y-y.h,y.y-w.y-w.h)<24&&m.add(y);const S=this.raw.filter(w=>w.x<e&&w.x+w.w>0&&w.y<p&&w.y+w.h>i&&!m.has(w));if(this.cuts=this.cuts.filter(w=>!m.has(w.op)),!o.first||!o.last){const w={x:-10,y:i,w:e+20,h:p-i,r:Ci,turn:null};for(const y of S)(y.y<i||y.y+y.h>p)&&(y.clips=[...y.clips,w])}return this.level(e,i,p),{from:i,to:p,shift:u,doc:o.doc,background:this.background,ground:ai(this.background),ops:S,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(s,e,i,p),notes:n.names===!1?[]:this.notes(s,e),find:w=>{const y=o.doc.querySelector(w),b=y&&this.boxOf(y.getBoundingClientRect());return b&&b.w>0?b:null},remarks:this.remarks}}ground(e){for(let i=e;i;i=i.parentElement){const n=we.win.getComputedStyle(i).backgroundColor;if(!lt(n))return n}const t=we.win.getComputedStyle(we.doc.body).backgroundColor;return lt(t)?we.win.getComputedStyle(we.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width,t=[];for(const u of this.raw){if(u.alpha<.25||u.w>e*.9||u.y+u.h<=0||u.kind!=="text"&&u.kind!=="image"&&u.kind!=="ring"&&!u.mover)continue;let[p,f]=[u.x,u.x+u.w];for(const g of u.clips)[p,f]=[Math.max(p,g.x),Math.min(f,g.x+g.w)];if(f-p<2)continue;const v=u.kind==="ring"?0:Math.min(u.h,400)*(f-p);t.push({from:p,to:f,y:u.y,much:v,text:u.kind==="text"})}if(!t.length)return{from:0,to:e};const i=(u,p)=>{let f=0;const v=u.reduce((m,S)=>m+S.much,0),g=[...u].sort((m,S)=>p(m)-p(S));return p(g.find(m=>(f+=m.much)>v*.02)??g[0])},n=t.filter(u=>u.text),a=n.length?-i(n,u=>-u.to)-i(n,u=>u.from):e;this.banner=this.raw.filter(u=>u.kind==="image"&&u.y>this.scroller.height-this.scroller.view&&u.w>a*1.35&&Math.abs(u.x+u.w/2-e/2)<20);for(const u of this.banner){const p=t.findIndex(f=>!f.text&&f.y===u.y&&f.to-f.from>a);p>=0&&t.splice(p,1)}let[s,o]=[i(t,u=>u.from),-i(t,u=>-u.to)];for(let u=0;u<3;u++)for(const p of t)p.from<s&&p.to>s+20&&(s=p.from),p.to>o&&p.from<o-20&&(o=p.to);const[c,l]=[s,o],d=u=>u<160?e*.06:4;for(const u of t)u.from<s&&u.from>c-d(u.y)&&(s=u.from),u.to>o&&u.to<l+d(u.y)&&(o=u.to);const h=this.anchor();return{from:Math.max(0,s)-h,to:Math.min(e,o)-h}}anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=s=>{!s||n.has(s)||(n.add(s),t(s))};for(const s of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(a(s),s.mover&&(a(s.mover.box),a(s.mover.at??null),s.mover.masks?.forEach(a)),s.clips.forEach(a),s.masks?.forEach(a),s.kind==="text"){a(s.over),s.baseline=i(s.baseline);for(const o of s.lines)o.y=i(o.y)}this.solids.forEach(a),this.links.forEach(a);for(const s of this.cuts)a(s.op),s.cy=s.op.y+s.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(c=>c.lift>=3).map(c=>c.op)),n=this.raw.filter(c=>c.alpha>.1&&c.y<t&&c.y+c.h>e&&(c.kind==="text"||c.h<this.scroller.view*.5||c.kind==="image"&&c.w<this.scroller.width*.9)).map(c=>({top:c.y,bottom:c.y+c.h,title:i.has(c)})).sort((c,l)=>c.top-l.top),a=[];let s=e,o=!1;for(const c of n){const[l,d]=o?[pn.titleMost,pn.titleKept]:[pn.most,pn.kept];c.top-s>l&&a.push({at:s+d/2,by:c.top-s-d}),c.bottom>s&&([s,o]=[c.bottom,c.title])}return a.length?(this.folded=c=>a.reduce((l,{at:d,by:h})=>l-Math.min(h,Math.max(0,c-d)),c),this.each(this.raw,c=>{const l=this.folded(c.y);c.h=this.folded(c.y+c.h)-l,c.y=l},this.folded),this.folded(t)):t}folded=e=>e;level(e,t,i){const n=h=>h.x>=-1&&h.x+h.w<=e+1&&h.y>=t-1&&h.y+h.h<=i+1;this.links=this.links.map(h=>h.y+h.h>t&&h.y<i?h:{...h,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),s=this.solids.filter(h=>h.kind==="cell"),[o,c]=[Math.min(...s.map(h=>h.lift)),Math.max(...s.map(h=>h.lift))];for(const h of this.solids)h.kind==="cell"&&(h.lift=c-o<.02?0:this.pieces.cell((h.lift-o)/(c-o),h.w)),h.lift*=a;for(const h of this.cuts)h.lift*=a;this.solids=this.solids.filter(h=>h.lift>.3&&n(h));const l=new Set(this.solids),d=h=>{for(;h&&!l.has(h);)h=h.on;return h};for(const h of this.solids){const u=h.on=d(h.on);h.base=u?.top??0,h.top=Math.round((h.base+h.lift)*4)/4,h.cy=u?.cy??h.y+h.h/2,h.delay=u?.delay??h.x/e*.8}this.cuts=this.cuts.filter(h=>n(h.op));for(const h of this.cuts)h.on=d(h.on),h.on?Object.assign(h,{cy:h.on.cy,delay:h.on.delay}):h.delay=h.op.x/e*1.1}walk(e,t){if(e.matches(kh)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=we.win.getComputedStyle(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);if(this.moving.slides.has(e)&&this.slide(e,i,t)||(Uh(e)||this.beats(e))&&this.patch(e,i,t))return;const n={...t};(this.moving.idle.has(e)||Ta(e)&&[...this.moving.idle,...this.moving.slides].some(d=>e.contains(d)))&&(n.idle=!0);const a=e.getBoundingClientRect(),s=this.boxOf(a),{position:o}=i,c=o!=="static",l=o==="absolute"||o==="fixed";if(o==="fixed"){if(a.top>8||a.height>180||a.width<200||i.visibility==="hidden"||!this.source.first)return;s.y=a.top;const d=this.offset.y;this.offset.y=0,this.place(e,i,s,n,t,c,l),this.offset.y=d;return}this.place(e,i,s,n,t,c,l)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,s,o){let c=parseFloat(t.opacity);const l=c<.98&&this.arriving(e,t,c,o);if(l&&(c=1),c<.02||o&&i.w<=1&&i.h<=1||o&&/rect\((0(px)?[ ,]*){4}\)/.test(t.clip))return;n.alpha*=c;const d=qo(t);d&&(n.turn=n.turn?fn(n.turn,d):d);const h=l?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;h!=="none"&&(n.filter=`${n.filter} ${h}`.trim()),t.mixBlendMode!=="normal"&&(n.blend=t.mixBlendMode),o&&(n.clips=n.held);const u=parseInt(t.zIndex),p=s||/flex|grid/.test(e.parentElement?we.win.getComputedStyle(e.parentElement).display:""),f=p&&!Number.isNaN(u)||c<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||jh(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(s||f){const E=new Li(p&&!Number.isNaN(u)?u:0);(E.z<0?a.context.under:a.context.over).push(E),n.layer=E,f&&(n.context=E)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const v=n.turn?this.sizeOf(e,t,i,n.turn):i,g=t.visibility==="visible",m=Ma(t,v),S=this.linkOf(e,t,i,g);S>=0&&(n.link=S);const w=l||v.w<=0||v.h<=0?[]:this.masksOf(t,v,m,n.turn);w.length&&(n.masks=[...n.masks??[],...w]);const y=this.surface(t,n.behind);if(g&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,m,n,y),lt(t.backgroundColor)||(n.behind=nr(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...v,r:Ci,turn:n.turn,path:t.clipPath}]),g&&v.w>0&&v.h>0&&e!==we.doc.documentElement){const E=e===we.doc.body&&!f?this.page.own:n.layer.own.length||!(s||f)?n.layer.flow:n.layer.own;this.paintBox(E,t,v,m,n,e)}const b=this.clipOf(t,v,m,n.turn);b&&(n.clips=[...n.clips,b]),(s||d)&&(n.held=n.clips),!(g&&this.replaced(e,t,v,m,n))&&this.inside(e,t,n)}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal)||ct(e,"IMG")||ct(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(n&&this.covers(e))return!1;if(a)return t.pointerEvents!=="none"||!n;if(n||this.doubled(e))return!1;const s=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s";return i<.05&&s}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=we.win.getComputedStyle(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const s=ct(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const o of s)n&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,idle:t.idle}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let s=a?e.offsetWidth:parseFloat(t.width),o=a?e.offsetHeight:parseFloat(t.height);return(!s||!o)&&([s,o]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-s)/2,y:i.y+(i.h-o)/2,w:s,h:o}}linkOf(e,t,i,n){if(!e.matches(Wo)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const s of e.querySelectorAll(":scope > span")){if(we.win.getComputedStyle(s).position!=="absolute")continue;const o=this.boxOf(s.getBoundingClientRect());o.w*o.h>a.w*a.h&&(a=o)}for(const s of["::before","::after"]){const o=we.win.getComputedStyle(e,s);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const c=Sa(e),l=c&&this.boxOf(c.getBoundingClientRect());l&&l.w*l.h>a.w*a.h&&(a=l)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(Bh),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[a,s]=[this.links[t.link],t.solid];return s&&a.w*a.h>s.w*s.h*.8?(s.link<0&&(s.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!lt(e.backgroundColor)&&nr(e.backgroundColor,t)!==nr(t,t)||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(s=>parseFloat(e[`border${s}Width`])>0&&e[`border${s}Style`]!=="none"&&!lt(e[`border${s}Color`])).length,a=e.boxShadow!=="none"&&ni(e.boxShadow).some(s=>!lt(un.exec(s)?.[0]??"")&&Wh(s));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,s){if(this.mover)return;const o=this.pieces.title(e,t);if(o&&(a.title=o),s.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,i,t.backgroundColor,a.alpha,a);const c=this.pieces.kind(e,t,i,s,a.solid);if(!c||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(Wo)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[l,d]=c;if(l==="image"&&this.seeThrough(e,s.filled)||l==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<3&&Math.abs(a.solid.h-i.h)<5)return;const h=!s.lined&&!s.shadow&&lt(t.backgroundColor),u=l!=="image"&&h?dn(ni(t.backgroundImage)[0]):null;if(u&&this.pictures.seeThrough(this.address(u)))return;const p=u?this.address(u):l==="image"&&ct(e,"IMG")&&!s.lined&&!s.shadow?this.address(this.sourceOf(e)):"",f=ct(e,"VIDEO")&&!s.lined&&!s.shadow?this.pictures.filmGround(e):p&&this.pictures.ground(p);if(f&&ai(a.behind).every((m,S)=>Math.abs(m-f[S])<.035)||l==="card"&&!s.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||l==="card"&&!s.filled&&!s.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const v=Math.min(Math.max(...n),i.w/2,i.h/2),g={...i,r:v,lift:d,top:d,base:0,cy:i.y+i.h/2,delay:0,kind:l,link:a.link,on:a.solid,element:e};this.solids.push(g),this.solidOf.set(e,g),a.solid=g}ruled(e,t){if(lt(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||ai(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-ai(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const s=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return s>-1.5&&s<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,s]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,n,a,s]=[Math.max(i,o.x),Math.max(n,o.y),Math.min(a,o.x+o.w),Math.min(s,o.y+o.h)]);return Math.max(0,a-i)*Math.max(0,s-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:Ta(e)?!0:ct(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ct(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=h=>parseFloat(e[`border${h}Width`])||0,[s,o,c,l]=[a("Top"),a("Right"),a("Bottom"),a("Left")],d={x:t.x+l,y:t.y+s,w:t.w-l-o,h:t.h-s-c};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(d,{y:d.y-1e4,h:d.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(d,{x:d.x-1e4,w:d.w+2e4}),{...d,r:i.map(h=>Math.max(0,h-Math.max(s,l))),turn:n}}paintBox(e,t,i,n,a,s){const o=this.common(i,a),c=t.boxShadow==="none"?[]:ni(t.boxShadow).reverse(),l=(h,u)=>{if(h.includes("inset")!==u)return;const p=un.exec(h)?.[0]??"",[f=0,v=0,g=0,m=0]=(h.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);lt(p)||!f&&!v&&!g&&!m||e.push({...o,kind:"shadow",color:p,r:n,dx:f,dy:v,blur:g,spread:m,inset:u})};if(c.forEach(h=>l(h,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const h=ni(t.backgroundImage)[0];h.includes("gradient(")?a.ink={paint:h,box:{...i}}:lt(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else lt(t.backgroundColor)||e.push({...o,kind:"fill",paint:t.backgroundColor,r:n}),t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,o,s);c.forEach(h=>l(h,!0)),this.borders(e,t,o,n);const d=parseFloat(t.outlineWidth);if(d&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!lt(t.outlineColor)){const h=d+(parseFloat(t.outlineOffset)||0);e.push({...o,...qh(i,h),kind:"ring",color:t.outlineColor,r:n.map(u=>u?u+h:0),width:d})}}masksOf(e,t,i,n){const a=e,s=ni(e.maskImage||a.webkitMaskImage||"none").filter(h=>h!=="none");if(!s.length)return[];const o={...t,r:i,turn:n},c=(h,u)=>{const p=ni(h);return p[u%p.length]},l=`${e.maskComposite} ${a.webkitMaskComposite}`;if(s.length>1&&/exclude|subtract|xor/.test(l)){const h=u=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${u}`])||0)+(parseFloat(a[`border${u}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:h("Top"),r:h("Right"),b:h("Bottom"),l:h("Left")}}]}const d=s.flatMap((h,u)=>{const p={size:c(e.maskSize||"auto",u),position:c(e.maskPosition||"0% 0%",u),repeat:c(e.maskRepeat||"repeat",u)},f=dn(h);return f?[{...o,src:this.address(f),fit:p}]:h.includes("gradient(")?[{...o,paint:h,fit:p}]:[]});return/intersect|source-in/.test(l)?d:d.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,we.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),we.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,s){const o=ni(t.backgroundImage),c=(l,d)=>{const h=ni(l);return h[d%h.length]};for(let l=o.length-1;l>=0;l--){const d=o[l];if(d==="none")continue;const h={size:c(t.backgroundSize,l),position:c(t.backgroundPosition,l),repeat:c(t.backgroundRepeat,l)};let u=a;c(t.backgroundAttachment,l)==="fixed"&&h.size==="auto"&&(h.size="cover");const p=dn(d);p?e.push({...u,kind:"image",src:this.address(p),fit:h,r:n}):d.includes("gradient(")?e.push({...u,kind:"fill",paint:d,r:n,fit:h}):s&&!this.remarks.includes(`background ${d.slice(0,24)}`)&&this.remarks.push(`background ${d.slice(0,24)}`)}}borders(e,t,i,n){const a=c=>{const[l,d]=[t[`border${c}Color`],t[`border${c}Style`]];return{width:d==="none"||d==="hidden"||lt(l)?0:parseFloat(t[`border${c}Width`]),color:l,style:d}},s=[a("Top"),a("Right"),a("Bottom"),a("Left")],[o]=s;if(s.every(c=>c.width===o.width&&c.color===o.color&&c.style===o.style)&&o.width&&(o.style==="solid"||n.some(c=>c>0)))e.push({...i,kind:"ring",color:o.color,r:n,width:o.width});else if(s.some(c=>c.width)){const c=n.some(l=>l>0)?[...i.clips,{x:i.x,y:i.y,w:i.w,h:i.h,r:n,turn:i.turn}]:i.clips;e.push({...i,clips:c,kind:"sides",sides:s})}}replaced(e,t,i,n,a){const s=a.layer.flow,o=()=>{const d=v=>parseFloat(t.getPropertyValue(v))||0,[h,u,p,f]=["top","right","bottom","left"].map(v=>d(`border-${v}-width`)+d(`padding-${v}`));return{x:i.x+f,y:i.y+h,w:i.w-f-u,h:i.h-h-p}},c=d=>{s.push(d),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(d,this.pieces.stands(e,t,i,a.solid),a)},l={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ct(e,"IMG")){const d=this.sourceOf(e),h=o();if(!d||h.w<1||h.h<1)return!0;const u={...this.common(h,a),kind:"image",src:this.address(d),fit:l,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(u.src)?s.push(u):c(u),!0}if(Ta(e)){const d=this.cells(e,a),h=o();return h.w>0&&h.h>0&&(d?u=>s.push(u):c)({...this.common(h,a),kind:"image",src:this.drawing(e,h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Ci}),!0}if(ct(e,"CANVAS")||ct(e,"VIDEO")){const d=ct(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",h={...this.common(o(),a),kind:"image",src:d?this.address(d):"",fit:l,r:n};return d||(h.live=e),s.push(h),!0}return ct(e,"IFRAME")?(s.push({...this.common(o(),a),kind:"fill",paint:"rgba(127, 127, 127, 0.18)",r:n}),this.remarks.push(`iframe ${e.src.slice(0,80)}`),!0):ct(e,"INPUT")||ct(e,"TEXTAREA")||ct(e,"SELECT")?(this.field(e,t,o(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const s=we.win.getComputedStyle(a),o=this.boxOf(a.getBoundingClientRect());Math.abs(o.w-n.width)>1||Math.abs(o.h-n.height)>1||this.cell(a,o,s.fill,parseFloat(s.fillOpacity)*parseFloat(s.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const s=Xh(i,a.behind)*n;this.solids.push({...t,r:0,lift:s,top:s,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){this.mover||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter)||this.cuts.push({op:e,lift:t,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ct(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const b=e.type==="radio",E=b?[50,50,50,50]:[2,2,2,2],C=this.common(i,n);if(e.type==="range")n.layer.flow.push({...C,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const _=(e.type==="checkbox"||b)&&e.checked;n.layer.flow.push({...C,kind:"fill",paint:_?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:E}),n.layer.flow.push({...C,kind:"ring",color:_?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:E,width:1})}return}const a=ct(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,s=!a&&!ct(e,"SELECT"),o=ct(e,"INPUT")&&e.type==="password",c=s?e.placeholder:o?"\u2022".repeat(a.length):a;if(!c)return;const l=Nr(c,s?we.win.getComputedStyle(e,"::placeholder").textTransform:t.textTransform),d=s?we.win.getComputedStyle(e,"::placeholder").letterSpacing:t.letterSpacing,h=s?we.win.getComputedStyle(e,"::placeholder").color:t.color,u=s&&parseFloat(we.win.getComputedStyle(e,"::placeholder").opacity)||1,p=mn(t),f=gn(p),v=ct(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),g=Vi(l,p,d),m=parseFloat(t.lineHeight)||f.ascent+f.descent,S=ct(e,"TEXTAREA")?i.y+m/2:i.y+i.h/2,w=v||t.textAlign==="center"?i.x+(i.w-g)/2:i.x,y={...i,r:Ci,turn:n.turn};n.layer.flow.push({...this.common({x:w,y:S-m/2,w:g,h:m},n),alpha:n.alpha*u,clips:[...n.clips,y],kind:"text",text:l,font:p,paint:h,over:null,spacing:d==="normal"?"0px":d,baseline:S+(f.ascent-f.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],s=we.doc.createRange();s.selectNodeContents(e);const o=s.getClientRects()[0];if(!o)return;const c=t.listStylePosition==="inside",l=we.win.getComputedStyle(e,"::marker"),d=mn(l.fontSize?l:t),h=gn(d),u=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(_=>_.tagName==="LI").indexOf(e),f=e.parentElement?.start??1,v=e.value||f+p,g=String.fromCharCode(97+(v-1)%26),m=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${g}.`,"upper-alpha":`${g.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${v}.`),S=parseFloat(t.fontSize),w=m==="\u2022"||m==="\u25E6"||m==="\u25AA",y=parseFloat(t.lineHeight)||h.ascent+h.descent,b=w?S*.36:Vi(m,d),E=this.boxOf(o).y,C=c?this.boxOf(o).x-b-S*(a?.12:.3):u.x-b-S*.3;if(w){const _=h.ascent*2/3,M=(_+1)/4,A=c?this.boxOf(o).x-M*2-8:u.x-_-8,[R,U]=[A+M,E+(o.height-h.ascent-h.descent)/2+(h.ascent-_)*1.5+M];i.layer.flow.push({...this.common({x:R-M,y:U-M,w:M*2,h:M*2},i),kind:"fill",paint:l.color||t.color,r:m==="\u25AA"?Ci:[M,M,M,M]});return}i.layer.flow.push({...this.common({x:C,y:E,w:b,h:o.height},i),kind:"text",text:m,font:d,paint:l.color||t.color,over:null,spacing:"0px",baseline:E+(Math.min(y,o.height)-h.ascent-h.descent)/2+h.ascent,lines:[],rtl:!1})}pseudo(e,t,i,n){const a=we.win.getComputedStyle(e,t),{content:s}=a;if(s==="none"||s==="normal"||a.display==="none"||a.visibility!=="visible")return;let o=parseFloat(a.opacity);if(o<.02)return;const c=[...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(O=>O[1].replace(/\\(.)/g,"$1")).join(""),l=dn(s.split(" / ")[0]),d=mn(a),h=gn(d),u=qo(a),p={...n,alpha:n.alpha*o};a.filter!=="none"&&(p.filter=`${p.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(p.blend=a.mixBlendMode);const f=O=>parseFloat(O)||0,v={t:f(a.paddingTop)+f(a.borderTopWidth),r:f(a.paddingRight)+f(a.borderRightWidth),b:f(a.paddingBottom)+f(a.borderBottomWidth),l:f(a.paddingLeft)+f(a.borderLeftWidth)},g=parseFloat(a.lineHeight)||h.ascent+h.descent,m=a.boxSizing==="border-box";let S=f(a.width)+(m?0:v.l+v.r),w=f(a.height)+(m?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(S=(c?Vi(c,d,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(w=(c?g:0)+v.t+v.b);let y,b;const E=a.position==="absolute"||a.position==="fixed";if(E){if(a.position==="fixed")return;const O=Sa(e)??we.doc.documentElement,q=this.boxOf(O.getBoundingClientRect()),G=we.win.getComputedStyle(O),$={x:q.x+f(G.borderLeftWidth),y:q.y+f(G.borderTopWidth)};O===we.doc.documentElement&&Object.assign($,{x:-this.left,y:0}),y=$.x+f(a.left)+f(a.marginLeft),b=$.y+f(a.top)+f(a.marginTop)}else{const O=this.boxOf(e.getBoundingClientRect()),q={x:O.x+f(i.borderLeftWidth)+f(i.paddingLeft),y:O.y+f(i.borderTopWidth)+f(i.paddingTop)},G={x:O.x+O.w-f(i.borderRightWidth)-f(i.paddingRight),y:O.y+O.h-f(i.borderBottomWidth)-f(i.paddingBottom)},$=i.display.includes("flex")||i.display.includes("grid"),Y=a.display.startsWith("inline")||$,fe=we.doc.createRange();fe.selectNodeContents(e);const de=[...fe.getClientRects()].filter(Le=>Le.width>0),ne=t==="::before"?de[0]:de.at(-1),Me=ne&&this.boxOf(ne),[ke,Z,Q,ve]=[f(a.marginLeft),f(a.marginRight),f(a.marginTop),f(a.marginBottom)];if(Y&&!($&&i.flexDirection.startsWith("column"))){const Le=$?f(i.columnGap):0;Me?y=t==="::before"?Me.x-S-Z-Le:Me.x+Me.w+ke+Le:y=i.textAlign==="center"||$&&i.justifyContent==="center"?q.x+(G.x-q.x-S)/2:q.x+ke,b=(Me&&!$?Me.y+Me.h/2:(q.y+G.y)/2)-w/2+(Q-ve)/2}else y=q.x+ke,b=t==="::before"?q.y+Q:G.y-w-ve}const C=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(C){const O=C[2].split(",").map(Number),[q,G]=C[1]?[O[12],O[13]]:[O[4],O[5]],[$,Y]=a.transformOrigin.split(" ").map(parseFloat),fe=u??[1,0,0,1],[de,ne]=[S/2-$,w/2-Y];y+=q+$+fe[0]*de+fe[2]*ne-S/2,b+=G+Y+fe[1]*de+fe[3]*ne-w/2}if(a.translate&&a.translate!=="none"){const[O,q="0"]=a.translate.split(" "),G=($,Y)=>f($)*($.endsWith("%")?Y/100:1);y+=G(O,S),b+=G(q,w)}u&&(p.turn=p.turn?fn(p.turn,u):u);const _={x:y,y:b,w:S,h:w};if(S<=0||w<=0)return;const M=parseInt(a.zIndex),A=E||a.position==="relative"?new Li(Number.isNaN(M)?0:M):null;A&&(A.z<0?n.context.under:n.context.over).push(A),E&&(p.clips=Sa(e)===e?n.clips:n.held);const R=A?A.flow:n.layer.flow,U=this.masksOf(a,_,Ma(a,_),p.turn);if(U.length&&(p.masks=[...p.masks??[],...U]),this.paintBox(R,a,_,Ma(a,_),p,null),l&&R.push({...this.common(_,p),kind:"image",src:this.address(l),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Ci}),!c.trim())return;const I=b+v.t+(w-v.t-v.b)/2,P=Vi(c,d,a.letterSpacing),D=S-v.l-v.r,F=y+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(D-P)/2:0);R.push({...this.common({x:F,y:I-g/2,w:P,h:g},p),kind:"text",text:Nr(c,a.textTransform),font:d,paint:ba(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:I+(h.ascent-h.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const s=mn(i),o=gn(s),c=we.doc.createRange(),l=i.letterSpacing==="normal"?"0px":i.letterSpacing,d=n.ink&&lt(ba(i))?n.ink:null,h=d?.paint??ba(i),{webkitTextStrokeWidth:u,webkitTextStrokeColor:p}=i,f=parseFloat(u)>0&&!lt(p)?{color:p,width:parseFloat(u)}:void 0;if(lt(h)&&!f)return;const v=parseFloat(i.fontSize),g=i.direction==="rtl",m=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth-(parseFloat(i.paddingRight)||0):1/0,S=n.title||n.link<0||v<9?0:this.worded(t,n);let w=null;const y=(b,E)=>{const C=this.boxOf(E);let _=C;if(n.turn){const U=Vi(Nr(b,i.textTransform),s,l),I=o.ascent+o.descent;_={x:C.x+(C.w-U)/2,y:C.y+(C.h-I)/2,w:U,h:I}}const M=_.y+(_.h-o.ascent-o.descent)/2+o.ascent;if(_.x+_.w>m){const U=m-_.x;for(;b&&Vi(`${b}\u2026`,s,l)>U;)b=b.slice(0,-1);b+="\u2026",_={..._,w:Vi(b,s,l)}}const A={...this.common(_,n),kind:"text",text:Nr(b,i.textTransform),font:s,paint:h,over:d?.box??null,stroke:f,spacing:l,baseline:M,lines:$h(n.deco??i,M,v),rtl:g};if(w?.lines.length&&A.lines.length&&Math.abs(w.baseline-M)<1&&_.x>w.x)for(const U of w.lines)U.w=_.x-w.x;w=A,n.layer.flow.push(A);const R=n.title||S;return R&&!n.turn&&!lt(h)&&n.alpha>.4&&this.cut(A,R,n),_.x+_.w<m};for(const b of a.matchAll(/\S+/gu)){c.setStart(e,b.index),c.setEnd(e,b.index+b[0].length);const E=c.getClientRects();if(!E.length)continue;if(E.length===1){if(E[0].width>0&&!y(b[0],E[0]))break;continue}let C="",_=null,M=b.index;for(const A of b[0]){c.setStart(e,M),c.setEnd(e,M+=A.length);const R=c.getClientRects()[0];if(!R)continue;_&&Math.abs(R.top-_.top)>2&&(y(C,_),C="",_=null),C+=A;const U=_??R;_=new DOMRect(Math.min(U.left,R.left),U.top,Math.max(U.right,R.right)-Math.min(U.left,R.left),U.height)}C&&_&&y(C,_)}}sections(e,t,i,n){const{settings:a}=this;let s=[];const o=M=>this.boxOf(M.getBoundingClientRect()).y,c=M=>{if(!/\p{L}/u.test(M))return"";const A=M.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim();if(A.length<=18)return A;const R=A.slice(0,18);return`${(R.lastIndexOf(" ")>7?R.slice(0,R.lastIndexOf(" ")):R).trim()}\u2026`};a.sections&&(s=a.sections.flatMap(({name:M,at:A})=>{const R=we.doc.querySelector(A);return R||this.remarks.push(`section "${M}": nothing matches ${A}`),R?[{name:M,y:o(R),at:R}]:[]}));const l=M=>{const A=we.win.getComputedStyle(M);return M.getClientRects().length&&A.visibility==="visible"&&M.getBoundingClientRect().height>8&&!M.closest("nav,footer,dialog,aside")},d=[...e.querySelectorAll("h1,h2")].filter(l),h=[...e.querySelectorAll("h3,h4,h5,h6")].filter(l);if(!a.sections){const M=new Set;for(const A of we.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')){if(A.pathname!==we.doc.location.pathname||A.hash.length<2)continue;const R=we.doc.getElementById(decodeURIComponent(A.hash.slice(1)));if(!R||M.has(R)||!e.contains(R)||!R.getClientRects().length)continue;M.add(R);const U=R.contains(e)||R.getBoundingClientRect().height>this.scroller.height*.8,I=U&&e.querySelector("h1"),P=U?I&&jo(I).trim().length<=18&&c(Ir(I))||"Top":c(Ir(A));P&&s.push({name:P,y:o(R),at:R})}if(s.length>=3){const A=new Set([...M].map(R=>(R.matches("h1,h2")?R:R.querySelector("h1,h2"))?.tagName));for(const R of d){const U=o(R)-24,I=c(Ir(R));I&&A.has(R.tagName)&&![...M].some(P=>P.contains(R)||R.contains(P))&&!s.some(P=>Math.abs(P.y-U)<90)&&s.push({name:I,y:U,at:R})}}else{s=d.map(I=>({name:c(Ir(I)),y:o(I)-24,at:I})).filter(I=>I.name);let A=[];const R=I=>I.length?I[I.length-1].y-I[0].y+1:0,U=[];for(const I of s.length>2?[]:["H3","H4","H5","H6"]){const P=h.filter(F=>F.tagName===I),D=[];for(const F of P.sort((O,q)=>o(O)-o(q))){const O=c(Ir(F));O&&(!D.length||o(F)-24-D[D.length-1].y>60)&&D.push({name:O,y:o(F)-24,at:F})}!D.length||P.length/D.length>2||new Set(D.map(F=>F.name)).size<D.length||(s.length+U.length<3&&U.push(...D.filter(F=>parseFloat(we.win.getComputedStyle(F.at).fontSize)>=19&&!U.some(O=>Math.abs(O.y-F.y)<90))),R(D)>R(A)*1.3&&(A=D))}s.push(...(U.length?U:A).filter(I=>!s.some(P=>Math.abs(P.y-I.y)<90)))}if(s.sort((A,R)=>A.y-R.y),s=s.filter((A,R)=>R===0||A.y-s[R-1].y>(s[R-1].at?.matches("h1")?90:60)),s=s.filter(A=>A.y>=i-40&&A.y<n),this.source.name&&!(this.source.first&&this.source.last)?s=[{name:this.source.name,y:i}]:(!s.length||s[0].y-i>500||s[0].y-i>100&&!s[0].at?.matches("h1")&&!s[0].at?.querySelector("h1"))&&s.unshift({name:this.source.name??"Top",y:i}),s.length>16){const A=(s.length-1)/15;s=Array.from({length:16},(R,U)=>s[Math.round(U*A)])}}s.sort((M,A)=>M.y-A.y);const u=[...this.raw,...this.cuts.map(M=>M.op)].filter(M=>M.kind==="text"&&M.alpha>.2),p=new Map(this.cuts.map(M=>[M.op,M.lift])),f=(M,A)=>M.x+M.w>A.x-2&&M.x<A.x+A.w+2&&M.y+M.h/2>A.y&&M.y+M.h/2<A.y+A.h,v=M=>M.reduce((A,R)=>!A||R.y+R.h/2<A.y||R.x<A.x&&R.y<A.y+A.h/2?R:A,null),g=[...u.map(M=>({x:M.x,y:M.y,w:M.w,h:M.h,top:p.get(M)??0,solid:!1})),...this.raw.filter(M=>M.kind!=="text"&&M.kind!=="shadow"&&M.alpha>.2&&M.w>3&&M.h>3&&Math.max(M.w,M.h)<(M.kind==="image"?240:48)).map(M=>({x:M.x,y:M.y,w:M.w,h:M.h,top:0,solid:!1})),...this.cuts.filter(M=>M.op.kind==="image"&&!M.on&&(M.op.w>=48||M.op.h>=48)).map(({op:M,lift:A})=>({x:M.x,y:M.y,w:M.w,h:M.h,top:A,solid:!0})),...this.solids.filter(M=>!M.on).map(M=>({x:M.x,y:M.y,w:M.w,h:M.h,top:M.top,solid:!0}))],m=(M,A)=>{const R=(D,F)=>ai(D,F).reduce((O,q)=>O+q,0)>1.5;let U=this.background,I=!1;for(const D of this.raw)D.kind!=="fill"&&D.kind!=="image"||D.alpha<.6||D.turn||D.w<60||D.h<30||D.x>M||D.x+D.w<M||D.y>A||D.y+D.h<A||D.clips.some(F=>M<F.x||M>F.x+F.w||A<F.y||A>F.y+F.h)||(D.kind==="image"?I=!0:D.paint.includes("gradient(")?[U,I]=[nr(un.exec(D.paint)?.[0]??U,U),!1]:[U,I]=[nr(D.paint,U),I&&ai(D.paint,"#000").join()!==ai(D.paint,"#fff").join()]);if(!I)return R(U,"#fff");const P=u.reduce((D,F)=>Math.abs(F.y+F.h/2-A)<60&&F.x>M-20&&(!D||F.x<D.x)?F:D,null);return P?.kind==="text"&&!P.paint.includes("gradient(")?!R(P.paint,U):R(U,"#fff")},S=M=>{const A=M.y+Math.min(M.h/2,150);let R=M;for(const U of g)U.x<R.x-1&&U.y+2<A&&U.y+U.h-2>A&&(R=U);return{x:R.x-(R.solid?0:10)-t/2,y:A,h:R.top/(R.solid?1:2),pale:m(R.x-14,A)}},w=M=>M.reduce((A,R)=>!A||R.x<A.x?R:A,null),y=(M,A)=>M.x+M.w/2>A.x-4&&M.x+M.w/2<A.x+A.w+4&&M.y+M.h/2>A.y&&M.y+M.h/2<A.y+A.h,b=M=>{const A=g.filter(P=>y(P,M)),R=A.reduce((P,D)=>!P||D.y+D.h/2<P.y?D:P,null);if(!R)return null;const U=w(A.filter(P=>P.y<R.y+R.h&&P.y+P.h>R.y)),I=w(A.filter(P=>P.solid));return S(I&&I.x<U.x-6?I:U)},E=M=>this.boxOf(M.getBoundingClientRect()),C=(M,A,R)=>{const U=new Map;for(const D of M.children){if(D.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||M.matches("pre,code")||!D.getClientRects().length)continue;const F=E(D);if(F.h<12||F.w<60||F.y<A||F.y+F.h>R+30||!g.some(q=>y(q,F)))continue;const O=`${D.tagName} ${M.matches("ul,ol,dl")?"":D.getAttribute("class")??""}`;U.set(O,[...U.get(O)??[],F])}const I=[...U].filter(([,D])=>D.length===1);for(const[D,[F]]of I){const O=I.find(([q,[G]])=>q!==D&&U.has(q)&&q.split(" ")[0]===D.split(" ")[0]&&Math.abs(G.x-F.x)<6&&Math.abs(G.w-F.w)<6&&Math.abs(G.h-F.h)<F.h*.3);O&&(U.get(O[0]).push(F),U.delete(D))}const P=[];for(const D of U.values()){const F=[];for(const O of D.sort((q,G)=>q.y-G.y||q.x-G.x)){const q=F[F.length-1];q&&O.y<q.y+q.h-4?O.x<q.x&&(F[F.length-1]=O):F.push(O)}F.length>1&&Math.max(...F.map(O=>O.x))-Math.min(...F.map(O=>O.x))<40&&P.push(F)}return P.length?P:[...M.children].flatMap(D=>{if(D.matches("nav,footer,dialog,aside,svg,pre"))return[];if(!D.getClientRects().length)return we.win.getComputedStyle(D).display==="contents"?C(D,A,R):[];const F=E(D);return F.y+F.h<A||F.y>R?[]:C(D,A,R)})},_=(M,A,R,U)=>{const I=M&&(M.matches("h1,h2,h3,h4,h5,h6")?M:M.querySelector("h1,h2,h3,h4,h5,h6")),P=d.filter(ne=>o(ne)>A-30&&o(ne)<R).sort((ne,Me)=>o(ne)-o(Me)),D=I?[I]:[P.find(ne=>ne.matches("h1")),...P].filter(ne=>ne!==void 0);let F=null,O=null;for(const ne of D)if(F=v(u.filter(Me=>f(Me,E(ne)))),F){O=ne;break}if(U&&F&&O?.matches("h1"))return[S({...F,top:p.get(F)??0,solid:!1})];const q=F?F.y+F.h:A,G=C(e,q-2,R),$=Math.max(1,Math.max(...g.filter(ne=>ne.y>=q-2&&ne.y+ne.h<=R).map(ne=>ne.y+ne.h),q)-q),Y=ne=>ne[ne.length-1].y+ne[ne.length-1].h-ne[0].y,fe=Math.min(...g.filter(ne=>ne.y>=q-2&&ne.y+ne.h<=R).map(ne=>ne.x)),de=G.filter(ne=>Y(ne)>$*.2).flat().flatMap(ne=>b(ne)??[]).filter(ne=>ne.x+t/2<fe+t*.2);if(!de.length){const ne=this.raw.find(Me=>Me.kind==="image"&&Me.w>t*.4&&Me.h>120&&Me.x<t*.2&&Me.y>=q-2&&Me.y+Me.h<=R+30);if(ne)return[{x:ne.x-4-t/2,y:ne.y+ne.h/2,h:0,pale:m(ne.x-14,ne.y+ne.h/2)}]}return(de.length?de:[b({x:0,y:q-2,w:t,h:R-q})].filter(ne=>ne!==null)).sort((ne,Me)=>ne.y-Me.y).filter((ne,Me,ke)=>Me===0||ne.y-ke[Me-1].y>8)};return s.map(({name:M,y:A,at:R},U)=>{const I=U===0?i:Math.max(i,A),P=s[U+1]?.y??n;return{name:M,x:0,y:I,w:t,h:P-I,targets:_(R,I,P,this.source.first&&U===0)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(s,o,c,l)=>{const d=(o??"").replace(/\s+/g," ").trim();if(!d||d.length>28||n.length>=40)return;const h=s.x+s.w/2<t/2-20?-1:1,u=h<0?s.x:s.x+s.w;(h<0?u>t*.2:u<t*.8)||n.some(p=>p.side===h&&Math.abs(p.y-s.y)<40)||n.push({text:d,x:u-t/2,y:s.y,h:l,side:h,link:c})};if(i){for(const s of e.querySelectorAll(i.at)){const o=this.solidOf.get(s),c=o&&this.solids.includes(o)?o:null,l=this.links.findIndex(d=>s.contains(d.element)||d.element.contains(s));a(c??this.boxOf(s.getBoundingClientRect()),(s.querySelector(i.name)??s).textContent,l,c?.top??0)}return n}for(const s of this.solids){if(s.kind!=="image"||s.w<140||s.w>t*.62)continue;let o=s.element.parentElement;for(let l=0;l<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");l++)o=o.parentElement;const c=o?.querySelectorAll("h2,h3,h4,h5,h6");!o||c?.length!==1||a(s,c[0].textContent,s.link>=0?s.link:this.links.findIndex(l=>o.contains(l.element)),s.top)}return n}}const nr=(r,e)=>`rgb(${ai(r,e).map(t=>Math.round(t*255)).join(", ")})`;function jo(r){const e=we.doc.createTreeWalker(r,4),t=we.doc.createRange();let i="",n=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}t.selectNodeContents(a);const s=t.getBoundingClientRect();n&&(s.left-n.right>2||s.top>=n.bottom-2)&&(i+=" "),i+=a.data,n=s}return i}const Ir=r=>Nr(jo(r),we.win.getComputedStyle(r).textTransform==="capitalize"?"capitalize":"none");function Wh(r){const[,,e=0,t=0]=r.replace(un,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function Xh(r,e){const[t,i]=[ai(r,e),ai(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const jh=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",qh=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),fn=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function qo(r){let e=[1,0,0,1];if(r.rotate&&r.rotate!=="none"){const i=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(r.scale&&r.scale!=="none"){const[i,n=i]=r.scale.split(" ").map(Number);e=fn(e,[i,0,0,n])}const t=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(t){const i=t[2].split(",").map(Number);e=fn(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Ma(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(c=>{const l=r[c],d=parseFloat(l)||0;return l.includes("%")?d/100*Math.min(e.w,e.h):d}),[i,n,a,s]=t,o=Math.min(1,e.w/(i+n||1),e.w/(a+s||1),e.h/(i+s||1),e.h/(n+a||1));return t.map(c=>c*o)}function Sa(r){for(let e=r;e;e=e.parentElement){const t=we.win.getComputedStyle(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const mn=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},ba=r=>r.webkitTextFillColor||r.color,Nr=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function $h(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,s=[],o=r.textDecorationColor||r.color;return lt(o)?[]:(i.includes("underline")&&s.push({y:e+a,h:n,color:o}),i.includes("line-through")&&s.push({y:e-t*.28,h:n,color:o}),s)}const wa=new WeakMap;let we;function Ea(r){let e=wa.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},wa.set(r,e)}we=e}const Kh=r=>wa.get(r)?.metrics.clear(),ct=(r,e)=>r.tagName===e,Ta=r=>r.tagName==="svg";function gn(r){let e=we.metrics.get(r);if(!e){we.g.font=r;const t=we.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},we.metrics.set(r,e)}return e}function Vi(r,e,t="0px"){const{g:i}=we;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const $o=new Map;function ai(r,e="#fff"){const t=`${r} ${e}`,i=$o.get(t);if(i)return i;const{g:n}=we;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),s=[a[0]/255,a[1]/255,a[2]/255];return $o.set(t,s),s}const Yh=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],Jh={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal"};function Ko(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((l,d)=>{const h=we.win.getComputedStyle(l),u=l.closest("defs,symbol")&&l.parentElement?we.win.getComputedStyle(l.parentElement):null,p=d>0&&h.display==="none"?[]:Yh;n[d].removeAttribute("class"),n[d].setAttribute("style",p.map(f=>[f,h.getPropertyValue(f)]).filter(([f,v])=>v&&!(u&&/^(fill|stroke)/.test(f)&&u.getPropertyValue(f)===v&&!l.hasAttribute(f))&&Jh[f]!==v&&!(d===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(f))&&!(f.startsWith("transform-")&&h.transform==="none")&&!(/^(font|text|letter|dominant)/.test(f)&&!/^t(ext|span)$/i.test(l.tagName))&&!(f.startsWith("stop")&&l.tagName!=="stop")).map(([f,v])=>`${f}:${v.replace(/url\("[^"#]*#/g,'url("#')}`).join(";"))}),i.forEach((l,d)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(l.tagName))return;const h=l.parentElement,u=l.getAttribute("attributeName")??"",p=h?.[u]?.animVal,f=n[i.indexOf(h)];p&&typeof p.value=="number"&&f?.setAttribute(u,String(p.value)),n[d].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),s=new Set,o=l=>{for(const d of l.querySelectorAll("use")){const h=(d.getAttribute("href")??d.getAttribute("xlink:href")??"").split("#")[1];if(!h||s.has(h)||t.querySelector(`[id="${CSS.escape(h)}"]`))continue;const u=we.doc.getElementById(h);if(!u)continue;s.add(h);const p=u.cloneNode(!0);a.append(p),o(p)}};o(t),a.childNodes.length&&t.prepend(a),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w} ${e.h}`);const c=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*c)),t.setAttribute("height",String(e.h*c)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=we.win.getComputedStyle(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}class Aa{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement;const i=(t.scroller?e.querySelector(t.scroller):null)??this.find();this.inner=!!i&&i!==e.documentElement&&i!==e.body,this.root=this.inner?i:e.body}doc;root;inner;win;page;find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+200||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!n||a.scrollHeight>n.scrollHeight)&&(n=a);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function Yo(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),ar(e)])}}const ar=r=>new Promise(e=>setTimeout(e,r));function Zh(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const s=a.scrollHeight-a.clientHeight;s<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=s)}return n}class Qh{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async s=>{const{at:o,name:c,open:l,settings:d={}}=typeof s=="string"?{at:s}:s,h=document.createElement("iframe");h.setAttribute("scrolling","no"),h.setAttribute("aria-hidden","true"),h.tabIndex=-1,h.dataset.curved3dPage="",h.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const u=new Promise(v=>h.addEventListener("load",v,{once:!0}));h.src=o,this.host.append(h),await Promise.race([u,ar(9e3)]);const p=h.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(o),h.remove(),null;if(await Promise.race([p.fonts.ready,ar(1500)]),await Promise.all([ar(350),Yo(p,2500)]),l){const v=p.querySelector(l);v?v.click():this.missing.push(`${o} ${l}`),await ar(1400)}let f=0;for(let v=0;v<3;v++){const g=Zh(p,d.content);if(g<8||f>6e3)break;f+=g,h.style.height=`${window.innerHeight+f}px`,await ar(500)}return{frame:h,more:f,name:c??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:n,...d}}}));this.joined=a.filter(s=>s!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:s,name:o,settings:c},l)=>{const d=s.contentDocument;a.push({doc:d,scroller:new Aa(d,c),settings:c,first:!1,last:l===n.length-1,name:o})}),Hh(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}async function Jo(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function eu(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await Jo(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}class tu{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=Ch(e.map(c=>c.kind==="image"?c.live:void 0),i),a=new Set;for(const c of e){c.kind==="image"&&c.src&&!this.found.has(c.src)&&a.add(c.src);for(const l of c.masks??[])l.src&&!this.found.has(l.src)&&a.add(l.src)}if(!a.size)return void await n;let s=!0;const o=Promise.all([...a].map(c=>{let l=this.coming.get(c);return l||this.coming.set(c,l=this.fetch(c)),l.then(()=>{s||i(c)})}));await Promise.race([o,new Promise(c=>setTimeout(c,t))]),s=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=await Jo(e,t)??(t?await eu(e):null);this.found.set(e,i),i||this.blocked.add(e.slice(0,160))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...s]=[[1,1],[22,1],[1,22],[22,22]].map(([o,c])=>[...i.getImageData(o,c,1,1).data]);s.every(o=>o.every((c,l)=>Math.abs(c-a[l])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const n=24,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d",{willReadFrequently:!0});let o=!1;try{s.drawImage(i,0,0,n,n);const{data:c}=s.getImageData(0,0,n,n),l=(h,u)=>c[(u*n+h)*4+3]<128,d=[0,n-1].flatMap(h=>[0,n-1].map(u=>[...c.slice((h*n+u)*4,(h*n+u)*4+4)]));d.every(h=>h[3]>250&&h.every((u,p)=>Math.abs(u-d[0][p])<5))&&this.grounds.set(e,[d[0][0]/255,d[0][1]/255,d[0][2]/255]),o=[l(1,1),l(n-2,1),l(1,n-2),l(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const Ra=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},Or=(r,e)=>{const t=Ra(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function Ca(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const s=r.getContext("2d",{alpha:!1});s.fillStyle=n,s.fillRect(0,0,r.width,r.height),s.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),s.translate(-e.x,-e.y),Fr(s);for(const o of i)Or(o,e)&&sr(s,o,t,a)}function Fr(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function iu(r,e,t,i){const n=r.getTransform(),a=Ra(e)+1,[s,o]=[Math.max(0,Math.floor(n.a*(e.x-a)+n.e)),Math.max(0,Math.floor(n.d*(e.y-a)+n.f))],c=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+a)+n.e))-s,l=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+a)+n.f))-o;if(c<=0||l<=0)return;const d=()=>{const u=Object.assign(document.createElement("canvas"),{width:c,height:l}).getContext("2d");return Fr(u),u.setTransform(n.a,0,0,n.d,n.e-s,n.f-o),u},h=d();sr(h,{...e,masks:void 0,blend:""},t,i);for(const u of e.masks){const p=d();u.turn&&Zo(p,u,u.turn),p.beginPath(),zt(p,u,u.r);const{hole:f}=u;if(f){const v={x:u.x+f.l,y:u.y+f.t,w:u.w-f.l-f.r,h:u.h-f.t-f.b};zt(p,v,u.r.map(g=>Math.max(0,g-f.t))),p.fill("evenodd")}else{p.clip();const v=u.src?i.get(u.src):null;if(u.src&&!v)return;try{La(p,u,v?tl(v,u):null,u.fit,t,(g,m)=>v?g.drawImage(v,m.x,m.y,m.w,m.h):el(g,u.paint,m,m))}catch{continue}}h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in",h.drawImage(p.canvas,0,0)}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=e.blend),r.drawImage(h.canvas,s,o),r.restore()}function sr(r,e,t,i){if(e.masks?.length)return iu(r,e,t,i);r.save();try{for(const n of e.clips){const a=Ra(e);!n.path&&!n.turn&&n.r.every(s=>!s)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(ru(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=e.blend),e.filter&&"filter"in r&&(r.filter=e.filter.replace(/(-?[\d.]+)px/g,(n,a)=>`${Number(a)*t}px`)),e.turn&&Zo(r,e,e.turn),lu(r,e,t,i)}catch{}r.restore()}function Zo(r,e,[t,i,n,a]){const[s,o]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,s-t*s-n*o,o-i*s-a*o)}function zt(r,{x:e,y:t,w:i,h:n},a){a.every(s=>s<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(s=>Math.max(0,s)))}function ru(r){const e=new Path2D;if(r.path?nu(e,r):zt(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[s,o]=[r.x+r.w/2,r.y+r.h/2],c=new Path2D;return c.addPath(e,new DOMMatrix([t,i,n,a,s-t*s-n*o,o-i*s-a*o])),c}const St=(r,e)=>{let t=0,i=!1;for(const[,n,a,s]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=s==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-o:o,i=!0}return i?t:e/2};function nu(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")ni(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[s,o]=si(n),c=[e.x+St(s,e.w),e.y+St(o,e.h)];a?r.lineTo(...c):r.moveTo(...c)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[s,o="50%"]=si(a),[c,l]=[e.x+St(s,e.w),e.y+St(o,e.h)],[d,h=d]=si(n),u=Math.min(c-e.x,e.x+e.w-c,l-e.y,e.y+e.h-l),p=(v,g)=>!v||/closest|farthest/.test(v)?u:St(v,g),f=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(c,l,p(d,f||e.w),p(h,f||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[s,o=s,c=s,l=o]=si(n),d={x:e.x+St(l,e.w),y:e.y+St(s,e.h),w:0,h:0};d.w=e.x+e.w-St(o,e.w)-d.x,d.h=e.y+e.h-St(c,e.h)-d.y;const h=a?Math.min(St(si(a)[0],Math.min(e.w,e.h)),d.w/2,d.h/2):0;zt(r,d,[h,h,h,h])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function si(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function au(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const h=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*h,e.h*h]}}else{const[h,u="auto"]=si(t.size||"auto"),[p,f]=[h==="auto",u==="auto"];i=p?e?.w??r.w:St(h,r.w),n=f?e?.h??r.h:St(u,r.h),p&&!f&&a&&(i=n*a),f&&!p&&a&&(n=i/a)}const s=(h,u,p)=>{const f={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[h]??h;let v=0;for(const[,g,m,S]of f.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const w=S==="%"?Number(m)/100*(u-p):Number(m);v+=g.startsWith("-")?-w:w}return v},[o,c="center"]=si(t.position||"0% 0%"),[l,d=l]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+s(o,r.w,i),y:r.y+s(c,r.h,n),w:i,h:n,rx:l!=="no-repeat",ry:d!=="no-repeat"}}function La(r,e,t,i,n,a){const s=au(e,t,i);if(s.w<.5||s.h<.5)return;if(s.x<=e.x+.5&&s.y<=e.y+.5&&s.x+s.w>=e.x+e.w-.5&&s.y+s.h>=e.y+e.h-.5||!s.rx&&!s.ry)return a(r,s);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(s.w*n))),o.height=Math.max(1,Math.min(4096,Math.round(s.h*n)));const c=o.getContext("2d");Fr(c),c.scale(o.width/s.w,o.height/s.h),a(c,{x:0,y:0,w:s.w,h:s.h});const l=r.createPattern(o,s.rx&&s.ry?"repeat":s.rx?"repeat-x":"repeat-y");l.setTransform(new DOMMatrix([s.w/o.width,0,0,s.h/o.height,s.x,s.y])),r.fillStyle=l,r.fillRect(e.x,e.y,e.w,e.h)}function Qo(r,e,{x:t,y:i,w:n,h:a}){const[,s,o,c]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const l=ni(c),d=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let h="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(l[0])||!d.test(l[0]))&&(h=l.shift()),h=h.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let u,p;if(o==="linear"){let w=Math.PI;const y=/(-?[\d.]+)(deg|turn|rad)/.exec(h);if(y)w=Number(y[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[y[2]];else if(h.startsWith("to ")){const[M,A,R,U]=["right","left","top","bottom"].map(F=>h.includes(F)),I=M||A,P=R||U,D=I&&P?Math.atan2(a,n):0;I&&P?w=R?M?D:-D:M?Math.PI-D:Math.PI+D:w=M?Math.PI/2:A?-Math.PI/2:R?0:Math.PI}const[b,E]=[Math.sin(w),-Math.cos(w)];p=Math.abs(n*b)+Math.abs(a*E)||1;const[C,_]=[t+n/2,i+a/2];u=M=>r.createLinearGradient(C-b*p/2,_-E*p/2,C+b*p*(M-.5),_+E*p*(M-.5))}else{const[w,y="50% 50%"]=h.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),b=A=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[A]??A,[E,C="50%"]=si(y).map(b),[_,M]=[t+St(E,n),i+St(C,a)];if(o==="conic"){const A=/from (-?[\d.]+)(deg|turn|rad)/.exec(h),R=A?Number(A[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[A[2]]:0;p=360,u=()=>r.createConicGradient(R-Math.PI/2,_,M)}else{const[A,R,U,I]=[_-t,t+n-_,M-i,i+a-M].map(Math.abs),P=/circle/.test(w)||/^[\d.]+px$/.test(w.trim())&&!/ellipse/.test(w);let[D,F]=[0,0];const O=w.includes("closest")?Math.min:Math.max;if(/side/.test(w))[D,F]=P?[O(A,R,U,I),O(A,R,U,I)]:[O(A,R),O(U,I)];else if(/\d/.test(w)){const[G,$=G]=si(w.replace(/circle|ellipse/,""));[D,F]=[St(G,n),St($,P?n:a)]}else{const[G,$]=[O(A,R),O(U,I)];[D,F]=P?[Math.hypot(G,$),Math.hypot(G,$)]:[G*Math.SQRT2,$*Math.SQRT2]}p=D||1;const q=F/(D||1);u=G=>Object.assign(r.createRadialGradient(_,M,0,_,M,Math.max(.01,p*G)),{squash:{cy:M,by:q}})}}const f=[];for(const w of l){const y=si(w),b=y.filter(C=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(C)).map(C=>{const _=/(-?[\d.]+)(turn|rad)/.exec(C);return _?Number(_[1])*(_[2]==="turn"?1:1/(Math.PI*2)):St(C.replace("deg","px"),p)/p}),E=y.find(C=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(C));if(E){b.length||f.push({color:E,at:null});for(const C of b)f.push({color:E,at:C})}}if(!f.length)return"transparent";f[0].at??=0,f[f.length-1].at??=1;let v=-1/0;for(const w of f)w.at!==null&&(v=w.at=Math.max(w.at,v));for(let w=1;w<f.length;w++){if(f[w].at!==null)continue;let y=w;for(;f[y].at===null;)y++;const[b,E]=[f[w-1].at,f[y].at];for(let C=w;C<y;C++)f[C].at=b+(E-b)*(C-w+1)/(y-w+1)}let g=f;if(s){const w=g[g.length-1].at-g[0].at;if(w>5e-4){const y=g;g=[];for(let b=Math.floor(-y[0].at/w)-1;b*w<=1+w&&g.length<3e3;b++)for(const E of y)g.push({color:E.color,at:E.at+b*w});g=g.filter((b,E)=>(g[E+1]?.at??1)>=0&&(g[E-1]?.at??0)<=1)}}const m=o==="conic"?1:Math.max(1,g[g.length-1].at),S=u(m);return g.forEach((w,y)=>{let{color:b}=w;if(lt(b)){const E=g[y-1]&&!lt(g[y-1].color)?g[y-1]:g.slice(y+1).find(C=>!lt(C.color));b=E?su(E.color):"rgba(0,0,0,0)"}S.addColorStop(Math.min(1,Math.max(0,w.at/m)),b)}),S}const su=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function el(r,e,t,i){const n=Qo(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:s,by:o}=a;o<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,o,0,s-o*s),r.fillRect(i.x,s+(i.y-s)/o,i.w,i.h/o),r.restore())}function ou(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function lu(r,e,t,i){const n=ou(e,t),{x:a,y:s,w:o,h:c}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),zt(r,n,n.r),r.clip(),La(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(l,d)=>el(l,n.paint,d,d))):(r.fillStyle=n.paint,r.beginPath(),zt(r,n,n.r),r.fill());case"shadow":{const{spread:l,inset:d}=n,h=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(l)+40,u=Math.ceil(n.w+h*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const p=r.getTransform();r.shadowOffsetX=p.a*(n.dx+u)+p.c*n.dy,r.shadowOffsetY=p.b*(n.dx+u)+p.d*n.dy,r.fillStyle="#000";const f=new Path2D,v=_=>n.blur?_:Math.round(_*t)/t,[g,m]=[v(n.x),v(n.y)],[S,w]=[v(n.x+n.w)-g,v(n.y+n.h)-m];zt(f,{x:g,y:m,w:S,h:w},n.r);const y=new Path2D,b=d?-l:l,E={x:g-b-u,y:m-b,w:S+b*2,h:w+b*2};if(E.w<=0||E.h<=0)return;const C=n.r.map(_=>_>0?Math.max(0,_+b):0);return d?(r.clip(f),y.rect(E.x-h,E.y-h,E.w+h*2,E.h+h*2),zt(y,E,C),r.fill(y,"evenodd")):(f.rect(g-h,m-h,S+h*2,w+h*2),r.clip(f,"evenodd"),zt(y,E,C),r.fill(y))}case"ring":{const l=new Path2D;zt(l,n,n.r);const d=n.width;return o>d*2&&c>d*2&&zt(l,{x:a+d,y:s+d,w:o-d*2,h:c-d*2},n.r.map(h=>Math.max(0,h-d))),r.fillStyle=n.color,r.fill(l,"evenodd")}case"sides":{const[l,d,h,u]=n.sides.map(g=>g.width),[p,f]=[a+o,s+c],v=[[[a,s],[p,s],[p-d,s+l],[a+u,s+l]],[[p,s],[p,f],[p-d,f-h],[p-d,s+l]],[[p,f],[a,f],[a+u,f-h],[p-d,f-h]],[[a,f],[a,s],[a+u,s+l],[a+u,f-h]]];n.sides.forEach((g,m)=>{if(g.width){if(g.style==="dashed"||g.style==="dotted"){const S=g.width/2,w=[[a,s+S,p,s+S],[p-S,s,p-S,f],[a,f-S,p,f-S],[a+S,s,a+S,f]][m];return r.strokeStyle=g.color,r.lineWidth=g.width,r.lineCap=g.style==="dotted"&&g.width>1.5?"round":"butt",r.setLineDash(g.style==="dotted"?g.width>1.5?[.01,g.width*2]:[g.width,g.width]:[Math.max(3,g.width*2),Math.max(3,g.width*2)]),r.beginPath(),r.moveTo(w[0],w[1]),r.lineTo(w[2],w[3]),r.stroke()}r.fillStyle=g.color,r.beginPath(),v[m].forEach(([S,w],y)=>y?r.lineTo(S,w):r.moveTo(S,w)),r.fill()}});return}case"image":{const l=n.live?Eh(n.live):i.get(n.src);if(!l||n.live&&!cu(n.live))return;r.beginPath(),zt(r,n,n.r),r.clip();const d=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:tl(l,n);return La(r,n,d,n.fit,t,(h,u)=>h.drawImage(l,u.x,u.y,u.w,u.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?Qo(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),"letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let l=a;for(const d of n.text)r.fillText(d,l,n.baseline),l+=r.measureText(d).width+parseFloat(n.spacing)}for(const l of n.lines)r.fillStyle=l.color,r.fillRect(a,l.y,l.w??o,l.h)}}}const tl=(r,e)=>r.naturalWidth?{w:r.naturalWidth,h:r.naturalHeight}:{w:e.w,h:e.h},il=new WeakMap;function cu(r){let e=il.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1),i.getImageData(0,0,1,1),e=!0}catch{e=!1}il.set(r,e)}return e}const Pa="186",hu=0,rl=1,uu=2,vn=1,du=2,kr=3,Gi=0,Dt=1,qt=2,gi=0,Br=1,nl=2,al=3,sl=4,Ua=5,Pi=100,pu=101,fu=102,mu=103,gu=104,vu=200,zr=201,_u=202,xu=203,ol=204,or=205,yu=206,Mu=207,Su=208,bu=209,wu=210,Eu=211,Tu=212,Au=213,Ru=214,Da=0,Ia=1,Na=2,Hr=3,Oa=4,Fa=5,ka=6,Ba=7,ll=0,Cu=1,Lu=2,oi=0,cl=1,hl=2,ul=3,dl=4,pl=5,fl=6,ml=7,gl=300,Wi=301,lr=302,za=303,Ha=304,_n=306,Va=1e3,vi=1001,Ga=1002,bt=1003,Pu=1004,xn=1005,xt=1006,Wa=1007,_i=1008,Ht=1009,vl=1010,_l=1011,Vr=1012,Xa=1013,li=1014,ci=1015,hi=1016,ja=1017,qa=1018,Gr=1020,xl=35902,yl=35899,Ml=1021,Sl=1022,$t=1023,xi=1026,Xi=1027,bl=1028,$a=1029,ji=1030,Ka=1031,Ya=1033,yn=33776,Mn=33777,Sn=33778,bn=33779,Ja=35840,Za=35841,Qa=35842,es=35843,ts=36196,is=37492,rs=37496,ns=37488,as=37489,wn=37490,ss=37491,os=37808,ls=37809,cs=37810,hs=37811,us=37812,ds=37813,ps=37814,fs=37815,ms=37816,gs=37817,vs=37818,_s=37819,xs=37820,ys=37821,Ms=36492,Ss=36494,bs=36495,ws=36283,Es=36284,En=36285,Ts=36286,Uu=3200,wl=0,Du=1,Ui="",Vt="srgb",Wr="srgb-linear",Tn="linear",Ke="srgb",As=7680,Iu=7682,Nu=514,Ou=519,Fu=512,ku=513,Bu=514,Rs=515,zu=516,Hu=517,Cs=518,Vu=519,Gu=35044,An="300 es",ui=2e3,Rn=2001;function Wu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Cn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xu(){const r=Cn("canvas");return r.style.display="block",r}const El={};function Tl(...r){const e="THREE."+r.shift();console.log(e,...r)}function Al(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Pe(...r){r=Al(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Xe(...r){r=Al(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function cr(...r){const e=r.join(" ");e in El||(El[e]=!0,Pe(...r))}function ju(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const qu={[Da]:Ia,[Na]:ka,[Oa]:Ba,[Hr]:Fa,[Ia]:Da,[ka]:Na,[Ba]:Oa,[Fa]:Hr};class qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ls=Math.PI/180,Ps=180/Math.PI;function Xr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function ze(r,e,t){return Math.max(e,Math.min(t,r))}function $u(r,e){return(r%e+e)%e}function Us(r,e,t){return(1-t)*r+t*e}function jr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function It(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Ve{static{Ve.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hr{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let c=i[n+0],l=i[n+1],d=i[n+2],h=i[n+3],u=a[s+0],p=a[s+1],f=a[s+2],v=a[s+3];if(h!==v||c!==u||l!==p||d!==f){let g=c*u+l*p+d*f+h*v;g<0&&(u=-u,p=-p,f=-f,v=-v,g=-g);let m=1-o;if(g<.9995){const S=Math.acos(g),w=Math.sin(S);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w,c=c*m+u*o,l=l*m+p*o,d=d*m+f*o,h=h*m+v*o}else{c=c*m+u*o,l=l*m+p*o,d=d*m+f*o,h=h*m+v*o;const S=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=S,l*=S,d*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,a,s){const o=i[n],c=i[n+1],l=i[n+2],d=i[n+3],h=a[s],u=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+d*h+c*p-l*u,e[t+1]=c*f+d*u+l*h-o*p,e[t+2]=l*f+d*p+o*u-c*h,e[t+3]=d*f-o*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(n/2),h=o(a/2),u=c(i/2),p=c(n/2),f=c(a/2);switch(s){case"XYZ":this._x=u*d*h+l*p*f,this._y=l*p*h-u*d*f,this._z=l*d*f+u*p*h,this._w=l*d*h-u*p*f;break;case"YXZ":this._x=u*d*h+l*p*f,this._y=l*p*h-u*d*f,this._z=l*d*f-u*p*h,this._w=l*d*h+u*p*f;break;case"ZXY":this._x=u*d*h-l*p*f,this._y=l*p*h+u*d*f,this._z=l*d*f+u*p*h,this._w=l*d*h-u*p*f;break;case"ZYX":this._x=u*d*h-l*p*f,this._y=l*p*h+u*d*f,this._z=l*d*f-u*p*h,this._w=l*d*h+u*p*f;break;case"YZX":this._x=u*d*h+l*p*f,this._y=l*p*h+u*d*f,this._z=l*d*f-u*p*h,this._w=l*d*h-u*p*f;break;case"XZY":this._x=u*d*h-l*p*f,this._y=l*p*h-u*d*f,this._z=l*d*f+u*p*h,this._w=l*d*h+u*p*f;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(a-l)*p,this._z=(s-n)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(d-c)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(a+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(a-l)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(s-n)/p,this._x=(a+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+s*o+n*l-a*c,this._y=n*d+s*c+a*o-i*l,this._z=a*d+s*l+i*c-n*o,this._w=s*d-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*n-o*i),d=2*(o*t-a*n),h=2*(a*i-s*t);return this.x=t+c*l+s*h-o*d,this.y=i+c*d+o*l-a*h,this.z=n+c*h+a*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=n*c-a*o,this.y=a*s-i*c,this.z=i*o-n*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ds.copy(this).projectOnVector(e),this.sub(Ds)}reflect(e){return this.sub(Ds.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ds=new X,Rl=new hr;class Ie{static{Ie.prototype.isMatrix3=!0}constructor(e,t,i,n,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l)}set(e,t,i,n,a,s,o,c,l){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],p=i[5],f=i[8],v=n[0],g=n[3],m=n[6],S=n[1],w=n[4],y=n[7],b=n[2],E=n[5],C=n[8];return a[0]=s*v+o*S+c*b,a[3]=s*g+o*w+c*E,a[6]=s*m+o*y+c*C,a[1]=l*v+d*S+h*b,a[4]=l*g+d*w+h*E,a[7]=l*m+d*y+h*C,a[2]=u*v+p*S+f*b,a[5]=u*g+p*w+f*E,a[8]=u*m+p*y+f*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-i*a*d+i*o*c+n*a*l-n*s*c}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*s-o*l,u=o*c-d*a,p=l*a-s*c,f=t*h+i*u+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/f;return e[0]=h*v,e[1]=(n*l-d*i)*v,e[2]=(o*i-n*s)*v,e[3]=u*v,e[4]=(d*t-n*c)*v,e[5]=(n*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-n*l,n*c,-n*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Is.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Is.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Is.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Is=new Ie,Cl=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){const r={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Ke&&(n.r=yi(n.r),n.g=yi(n.g),n.b=yi(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ke&&(n.r=ur(n.r),n.g=ur(n.g),n.b=ur(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ui?Tn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return cr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return cr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Wr]:{primaries:e,whitePoint:i,transfer:Tn,toXYZ:Cl,fromXYZ:Ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:Ke,toXYZ:Cl,fromXYZ:Ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),r}const He=Ku();function yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ur(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let dr;class Yu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{dr===void 0&&(dr=Cn("canvas")),dr.width=e.width,dr.height=e.height;const n=dr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=dr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cn("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=yi(a[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yi(t[i]/255)*255):t[i]=yi(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ju=0;class Ns{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(Os(n[s].image)):a.push(Os(n[s]))}else a=Os(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function Os(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Yu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let Zu=0;const Fs=new X;class Rt extends qi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=vi,n=vi,a=xt,s=_i,o=$t,c=Ht,l=Rt.DEFAULT_ANISOTROPY,d=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Xr(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fs).x}get height(){return this.source.getSize(Fs).y}get depth(){return this.source.getSize(Fs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Va:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Va:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=gl,Rt.DEFAULT_ANISOTROPY=1;class it{static{it.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const s=e.elements,o=s[0],c=s[4],l=s[8],d=s[1],h=s[5],u=s[9],p=s[2],f=s[6],v=s[10];if(Math.abs(c-d)<.01&&Math.abs(l-p)<.01&&Math.abs(u-f)<.01){if(Math.abs(c+d)<.1&&Math.abs(l+p)<.1&&Math.abs(u+f)<.1&&Math.abs(o+h+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(o+1)/2,S=(h+1)/2,w=(v+1)/2,y=(c+d)/4,b=(l+p)/4,E=(u+f)/4;return m>S&&m>w?m<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(m),n=y/i,a=b/i):S>w?S<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(S),i=y/n,a=E/n):w<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(w),i=b/a,n=E/a),this.set(i,n,a,t),this}let g=Math.sqrt((f-u)*(f-u)+(l-p)*(l-p)+(d-c)*(d-c));return Math.abs(g)<.001&&(g=1),this.x=(f-u)/g,this.y=(l-p)/g,this.z=(d-c)/g,this.w=Math.acos((o+h+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qu extends qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new Rt(n),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kt extends Qu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Pl extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ed extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class st{static{st.prototype.isMatrix4=!0}constructor(e,t,i,n,a,s,o,c,l,d,h,u,p,f,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l,d,h,u,p,f,v,g)}set(e,t,i,n,a,s,o,c,l,d,h,u,p,f,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=a,m[5]=s,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=p,m[7]=f,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/pr.setFromMatrixColumn(e,0).length(),a=1/pr.setFromMatrixColumn(e,1).length(),s=1/pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=s*d,p=s*h,f=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=p+f*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=f+p*l,t[10]=s*c}else if(e.order==="YXZ"){const u=c*d,p=c*h,f=l*d,v=l*h;t[0]=u+v*o,t[4]=f*o-p,t[8]=s*l,t[1]=s*h,t[5]=s*d,t[9]=-o,t[2]=p*o-f,t[6]=v+u*o,t[10]=s*c}else if(e.order==="ZXY"){const u=c*d,p=c*h,f=l*d,v=l*h;t[0]=u-v*o,t[4]=-s*h,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*d,t[9]=v-u*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const u=s*d,p=s*h,f=o*d,v=o*h;t[0]=c*d,t[4]=f*l-p,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=p*l-f,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const u=s*c,p=s*l,f=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=f*h+p,t[1]=h,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*h+f,t[10]=u-v*h}else if(e.order==="XZY"){const u=s*c,p=s*l,f=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=s*d,t[9]=p*h-f,t[2]=f*h-p,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(td,e,id)}lookAt(e,t,i){const n=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Di.crossVectors(i,Ot),Di.lengthSq()===0&&(Math.abs(i.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Di.crossVectors(i,Ot)),Di.normalize(),Ln.crossVectors(Ot,Di),n[0]=Di.x,n[4]=Ln.x,n[8]=Ot.x,n[1]=Di.y,n[5]=Ln.y,n[9]=Ot.y,n[2]=Di.z,n[6]=Ln.z,n[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],p=i[13],f=i[2],v=i[6],g=i[10],m=i[14],S=i[3],w=i[7],y=i[11],b=i[15],E=n[0],C=n[4],_=n[8],M=n[12],A=n[1],R=n[5],U=n[9],I=n[13],P=n[2],D=n[6],F=n[10],O=n[14],q=n[3],G=n[7],$=n[11],Y=n[15];return a[0]=s*E+o*A+c*P+l*q,a[4]=s*C+o*R+c*D+l*G,a[8]=s*_+o*U+c*F+l*$,a[12]=s*M+o*I+c*O+l*Y,a[1]=d*E+h*A+u*P+p*q,a[5]=d*C+h*R+u*D+p*G,a[9]=d*_+h*U+u*F+p*$,a[13]=d*M+h*I+u*O+p*Y,a[2]=f*E+v*A+g*P+m*q,a[6]=f*C+v*R+g*D+m*G,a[10]=f*_+v*U+g*F+m*$,a[14]=f*M+v*I+g*O+m*Y,a[3]=S*E+w*A+y*P+b*q,a[7]=S*C+w*R+y*D+b*G,a[11]=S*_+w*U+y*F+b*$,a[15]=S*M+w*I+y*O+b*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],p=e[14],f=e[3],v=e[7],g=e[11],m=e[15],S=c*p-l*u,w=o*p-l*h,y=o*u-c*h,b=s*p-l*d,E=s*u-c*d,C=s*h-o*d;return t*(v*S-g*w+m*y)-i*(f*S-g*b+m*E)+n*(f*w-v*b+m*C)-a*(f*y-v*E+g*C)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-i*(a*d-o*c)+n*(a*l-s*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],p=e[11],f=e[12],v=e[13],g=e[14],m=e[15],S=t*o-i*s,w=t*c-n*s,y=t*l-a*s,b=i*c-n*o,E=i*l-a*o,C=n*l-a*c,_=d*v-h*f,M=d*g-u*f,A=d*m-p*f,R=h*g-u*v,U=h*m-p*v,I=u*m-p*g,P=S*I-w*U+y*R+b*A-E*M+C*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return e[0]=(o*I-c*U+l*R)*D,e[1]=(n*U-i*I-a*R)*D,e[2]=(v*C-g*E+m*b)*D,e[3]=(u*E-h*C-p*b)*D,e[4]=(c*A-s*I-l*M)*D,e[5]=(t*I-n*A+a*M)*D,e[6]=(g*y-f*C-m*w)*D,e[7]=(d*C-u*y+p*w)*D,e[8]=(s*U-o*A+l*_)*D,e[9]=(i*A-t*U-a*_)*D,e[10]=(f*E-v*y+m*S)*D,e[11]=(h*y-d*E-p*S)*D,e[12]=(o*M-s*R-c*_)*D,e[13]=(t*R-i*M+n*_)*D,e[14]=(v*w-f*b-g*S)*D,e[15]=(d*b-h*w+u*S)*D,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,d=a*o;return this.set(l*s+i,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+i,d*c-n*s,0,l*c-n*o,d*c+n*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,d=s+s,h=o+o,u=a*l,p=a*d,f=a*h,v=s*d,g=s*h,m=o*h,S=c*l,w=c*d,y=c*h,b=i.x,E=i.y,C=i.z;return n[0]=(1-(v+m))*b,n[1]=(p+y)*b,n[2]=(f-w)*b,n[3]=0,n[4]=(p-y)*E,n[5]=(1-(u+m))*E,n[6]=(g+S)*E,n[7]=0,n[8]=(f+w)*C,n[9]=(g-S)*C,n[10]=(1-(u+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=pr.set(n[0],n[1],n[2]).length();const o=pr.set(n[4],n[5],n[6]).length(),c=pr.set(n[8],n[9],n[10]).length();a<0&&(s=-s),Yt.copy(this);const l=1/s,d=1/o,h=1/c;return Yt.elements[0]*=l,Yt.elements[1]*=l,Yt.elements[2]*=l,Yt.elements[4]*=d,Yt.elements[5]*=d,Yt.elements[6]*=d,Yt.elements[8]*=h,Yt.elements[9]*=h,Yt.elements[10]*=h,t.setFromRotationMatrix(Yt),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,n,a,s,o=ui,c=!1){const l=this.elements,d=2*a/(t-e),h=2*a/(i-n),u=(t+e)/(t-e),p=(i+n)/(i-n);let f,v;if(c)f=a/(s-a),v=s*a/(s-a);else if(o===ui)f=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===Rn)f=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=ui,c=!1){const l=this.elements,d=2/(t-e),h=2/(i-n),u=-(t+e)/(t-e),p=-(i+n)/(i-n);let f,v;if(c)f=1/(s-a),v=s/(s-a);else if(o===ui)f=-2/(s-a),v=-(s+a)/(s-a);else if(o===Rn)f=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const pr=new X,Yt=new st,td=new X(0,0,0),id=new X(1,1,1),Di=new X,Ln=new X,Ot=new X,Ul=new st,Dl=new hr;class tr{constructor(e=0,t=0,i=0,n=tr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],s=n[4],o=n[8],c=n[1],l=n[5],d=n[9],h=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tr.DEFAULT_ORDER="XYZ";class Il{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rd=0;const Nl=new X,fr=new hr,Mi=new st,Pn=new X,qr=new X,nd=new X,ad=new hr,Ol=new X(1,0,0),Fl=new X(0,1,0),kl=new X(0,0,1),Bl={type:"added"},sd={type:"removed"},mr={type:"childadded",child:null},ks={type:"childremoved",child:null};class Nt extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new X,t=new tr,i=new hr,n=new X(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new st},normalMatrix:{value:new Ie}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(Ol,e)}rotateY(e){return this.rotateOnAxis(Fl,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return Nl.copy(e).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ol,e)}translateY(e){return this.translateOnAxis(Fl,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pn.copy(e):Pn.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(qr,Pn,this.up):Mi.lookAt(Pn,qr,this.up),this.quaternion.setFromRotationMatrix(Mi),n&&(Mi.extractRotation(n.matrixWorld),fr.setFromRotationMatrix(Mi),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bl),mr.child=e,this.dispatchEvent(mr),mr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),ks.child=e,this.dispatchEvent(ks),ks.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bl),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),h=s(e.shapes),u=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function s(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nt.DEFAULT_UP=new X(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $r extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const od={type:"move"};class Bs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $r,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $r,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $r,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,f=.005;l.inputState.pinching&&u>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(od)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new $r;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Un={h:0,s:0,l:0};function zs(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=He.workingColorSpace){return this.r=e,this.g=t,this.b=i,He.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=He.workingColorSpace){if(e=$u(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=zs(s,a,e+1/3),this.g=zs(s,a,e),this.b=zs(s,a,e-1/3)}return He.colorSpaceToWorking(this,n),this}setStyle(e,t=Vt){function i(a){a!==void 0&&parseFloat(a)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const i=zl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return He.workingToColorSpace(At.copy(this),e),Math.round(ze(At.r*255,0,255))*65536+Math.round(ze(At.g*255,0,255))*256+Math.round(ze(At.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(At.copy(this),t);const i=At.r,n=At.g,a=At.b,s=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const d=(o+s)/2;if(o===s)c=0,l=0;else{const h=s-o;switch(l=d<=.5?h/(s+o):h/(2-s-o),s){case i:c=(n-a)/h+(n<a?6:0);break;case n:c=(a-i)/h+2;break;case a:c=(i-n)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Vt){He.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,n=At.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Un);const i=Us(Ii.h,Un.h,t),n=Us(Ii.s,Un.s,t),a=Us(Ii.l,Un.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new We;We.NAMES=zl;class ld extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tr,this.environmentIntensity=1,this.environmentRotation=new tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jt=new X,Si=new X,Hs=new X,bi=new X,gr=new X,vr=new X,Hl=new X,Vs=new X,Gs=new X,Ws=new X,Xs=new it,js=new it,qs=new it;class ti{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Jt.subVectors(e,t),n.cross(Jt);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Jt.subVectors(n,t),Si.subVectors(i,t),Hs.subVectors(e,t);const s=Jt.dot(Jt),o=Jt.dot(Si),c=Jt.dot(Hs),l=Si.dot(Si),d=Si.dot(Hs),h=s*l-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,p=(l*c-o*d)*u,f=(s*d-o*c)*u;return a.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,n,a,s,o,c){return this.getBarycoord(e,t,i,n,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,bi.x),c.addScaledVector(s,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(e,t,i,n,a,s){return Xs.setScalar(0),js.setScalar(0),qs.setScalar(0),Xs.fromBufferAttribute(e,t),js.fromBufferAttribute(e,i),qs.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Xs,a.x),s.addScaledVector(js,a.y),s.addScaledVector(qs,a.z),s}static isFrontFacing(e,t,i,n){return Jt.subVectors(i,t),Si.subVectors(e,t),Jt.cross(Si).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Jt.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return ti.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let s,o;gr.subVectors(n,i),vr.subVectors(a,i),Vs.subVectors(e,i);const c=gr.dot(Vs),l=vr.dot(Vs);if(c<=0&&l<=0)return t.copy(i);Gs.subVectors(e,n);const d=gr.dot(Gs),h=vr.dot(Gs);if(d>=0&&h<=d)return t.copy(n);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(gr,s);Ws.subVectors(e,a);const p=gr.dot(Ws),f=vr.dot(Ws);if(f>=0&&p<=f)return t.copy(a);const v=p*l-c*f;if(v<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(vr,o);const g=d*f-p*h;if(g<=0&&h-d>=0&&p-f>=0)return Hl.subVectors(a,n),o=(h-d)/(h-d+(p-f)),t.copy(n).addScaledVector(Hl,o);const m=1/(g+v+u);return s=v*m,o=u*m,t.copy(i).addScaledVector(gr,s).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Kr{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Zt):Zt.fromBufferAttribute(a,s),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dn.copy(i.boundingBox)),Dn.applyMatrix4(e.matrixWorld),this.union(Dn)}const n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),In.subVectors(this.max,Yr),_r.subVectors(e.a,Yr),xr.subVectors(e.b,Yr),yr.subVectors(e.c,Yr),Ni.subVectors(xr,_r),Oi.subVectors(yr,xr),$i.subVectors(_r,yr);let t=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-$i.z,$i.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,$i.z,0,-$i.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-$i.y,$i.x,0];return!$s(t,_r,xr,yr,In)||(t=[1,0,0,0,1,0,0,0,1],!$s(t,_r,xr,yr,In))?!1:(Nn.crossVectors(Ni,Oi),t=[Nn.x,Nn.y,Nn.z],$s(t,_r,xr,yr,In))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wi=[new X,new X,new X,new X,new X,new X,new X,new X],Zt=new X,Dn=new Kr,_r=new X,xr=new X,yr=new X,Ni=new X,Oi=new X,$i=new X,Yr=new X,In=new X,Nn=new X,Ki=new X;function $s(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){Ki.fromArray(r,a);const o=n.x*Math.abs(Ki.x)+n.y*Math.abs(Ki.y)+n.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),d=i.dot(Ki);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const pt=new X,On=new Ve;let cd=0;class nt extends qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gu,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXY(t,On.x,On.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array),a=It(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Vl extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gl extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qt extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const hd=new Kr,Jr=new X,Ks=new X;class Fn{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):hd.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);const t=Jr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Jr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ks.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Ks)),this.expandByPoint(Jr.copy(e.center).sub(Ks))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ud=0;const Gt=new st,Ys=new Nt,Mr=new X,Ft=new Kr,Zr=new Kr,yt=new X;class Pt extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?Gl:Vl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ie().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,i){return Gt.makeTranslation(e,t,i),this.applyMatrix4(Gt),this}scale(e,t,i){return Gt.makeScale(e,t,i),this.applyMatrix4(Gt),this}lookAt(e){return Ys.lookAt(e),Ys.updateMatrix(),this.applyMatrix4(Ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Qt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];Ft.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Ft.min,Zr.min),Ft.expandByPoint(yt),yt.addVectors(Ft.max,Zr.max),Ft.expandByPoint(yt)):(Ft.expandByPoint(Zr.min),Ft.expandByPoint(Zr.max))}Ft.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)yt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(yt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)yt.fromBufferAttribute(o,l),c&&(Mr.fromBufferAttribute(e,l),yt.add(Mr)),n=Math.max(n,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new X,c[_]=new X;const l=new X,d=new X,h=new X,u=new Ve,p=new Ve,f=new Ve,v=new X,g=new X;function m(_,M,A){l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,M),h.fromBufferAttribute(i,A),u.fromBufferAttribute(a,_),p.fromBufferAttribute(a,M),f.fromBufferAttribute(a,A),d.sub(l),h.sub(l),p.sub(u),f.sub(u);const R=1/(p.x*f.y-f.x*p.y);isFinite(R)&&(v.copy(d).multiplyScalar(f.y).addScaledVector(h,-p.y).multiplyScalar(R),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-f.x).multiplyScalar(R),o[_].add(v),o[M].add(v),o[A].add(v),c[_].add(g),c[M].add(g),c[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let _=0,M=S.length;_<M;++_){const A=S[_],R=A.start,U=A.count;for(let I=R,P=R+U;I<P;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const w=new X,y=new X,b=new X,E=new X;function C(_){b.fromBufferAttribute(n,_),E.copy(b);const M=o[_];w.copy(M),w.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(E,M);const A=y.dot(c[_])<0?-1:1;s.setXYZW(_,w.x,w.y,w.z,A)}for(let _=0,M=S.length;_<M;++_){const A=S[_],R=A.start,U=A.count;for(let I=R,P=R+U;I<P;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const n=new X,a=new X,s=new X,o=new X,c=new X,l=new X,d=new X,h=new X;if(e)for(let u=0,p=e.count;u<p;u+=3){const f=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);n.fromBufferAttribute(t,f),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),d.subVectors(s,a),h.subVectors(n,a),d.cross(h),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),h.subVectors(n,a),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let p=0,f=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let m=0;m<d;m++)u[f++]=l[p++]}return new nt(u,d,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=e(c,i);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const p=l[h];d.push(p.toJSON(e.data))}d.length>0&&(n[c]=d,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const l in n){const d=n[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,d=s.length;l<d;l++){const h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Js=new X,dd=new X,pd=new Ie;class Fi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Js.subVectors(i,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Js),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||pd.getNormalMatrix(e),n=this.coplanarPoint(Js).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let fd=0;class Qr extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Br,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=or,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const s=[];for(const o in a){const c=a[o];delete c.metadata,s.push(c)}return s}if(t){const a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ei=new X,Zs=new X,kn=new X,Bn=new X;class Wl{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Zs.copy(e).add(t).multiplyScalar(.5),kn.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(Zs);const a=e.distanceTo(t)*.5,s=-this.direction.dot(kn),o=Bn.dot(this.direction),c=-Bn.dot(kn),l=Bn.lengthSq(),d=Math.abs(1-s*s);let h,u,p,f;if(d>0)if(h=s*c-o,u=s*o-c,f=a*d,h>=0)if(u>=-f)if(u<=f){const v=1/d;h*=v,u*=v,p=h*(h+s*u+2*o)+u*(s*h+u+2*c)+l}else u=a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*c)+l;else u<=-f?(h=Math.max(0,-(-s*a+o)),u=h>0?-a:Math.min(Math.max(-a,-c),a),p=-h*h+u*(u+2*c)+l):u<=f?(h=0,u=Math.min(Math.max(-a,-c),a),p=u*(u+2*c)+l):(h=Math.max(0,-(s*a+o)),u=h>0?a:Math.min(Math.max(-a,-c),a),p=-h*h+u*(u+2*c)+l);else u=s>0?-a:a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Zs).addScaledVector(kn,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),n=Ei.dot(Ei)-i*i,a=e.radius*e.radius;if(n>a)return null;const s=Math.sqrt(a-n),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),i>s||a>n||((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,n,a){const s=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-s.x,u=e.y-s.y,p=e.z-s.z,f=t.x-s.x,v=t.y-s.y,g=t.z-s.z,m=i.x-s.x,S=i.y-s.y,w=i.z-s.z,y=Math.abs(c),b=Math.abs(l),E=Math.abs(d);let C,_,M,A,R,U,I,P,D,F,O,q;if(y>=b&&y>=E?(M=c,U=h,D=f,q=m,c>=0?(C=l,_=d,A=u,R=p,I=v,P=g,F=S,O=w):(C=d,_=l,A=p,R=u,I=g,P=v,F=w,O=S)):b>=E?(M=l,U=u,D=v,q=S,l>=0?(C=d,_=c,A=p,R=h,I=g,P=f,F=w,O=m):(C=c,_=d,A=h,R=p,I=f,P=g,F=m,O=w)):(M=d,U=p,D=g,q=w,d>=0?(C=c,_=l,A=h,R=u,I=f,P=v,F=m,O=S):(C=l,_=c,A=u,R=h,I=v,P=f,F=S,O=m)),M===0)return null;const G=C/M,$=_/M,Y=1/M,fe=A-G*U,de=R-$*U,ne=I-G*D,Me=P-$*D,ke=F-G*q,Z=O-$*q,Q=ke*Me-Z*ne,ve=fe*Z-de*ke,Le=ne*de-Me*fe;if(n){if(Q<0||ve<0||Le<0)return null}else if((Q<0||ve<0||Le<0)&&(Q>0||ve>0||Le>0))return null;const _e=Q+ve+Le;if(_e===0)return null;const Ae=Y*(Q*U+ve*D+Le*q);return(_e>0?Ae<0:Ae>0)?null:this.at(Ae/_e,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xl extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jl=new st,Yi=new Wl,zn=new Fn,ql=new X,Hn=new X,Vn=new X,Gn=new X,Qs=new X,Wn=new X,$l=new X,Xn=new X;class ei extends Nt{constructor(e=new Pt,t=new Xl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(a&&o){Wn.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],h=a[c];d!==0&&(Qs.fromBufferAttribute(h,e),s?Wn.addScaledVector(Qs,d):Wn.addScaledVector(Qs.sub(t),d))}t.add(Wn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zn.copy(i.boundingSphere),zn.applyMatrix4(a),Yi.copy(e.ray).recast(e.near),!(zn.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(zn,ql)===null||Yi.origin.distanceToSquared(ql)>(e.far-e.near)**2))&&(jl.copy(a).invert(),Yi.copy(e.ray).applyMatrix4(jl),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,i){let n;const a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,v=u.length;f<v;f++){const g=u[f],m=s[g.materialIndex],S=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,b=w;y<b;y+=3){const E=o.getX(y),C=o.getX(y+1),_=o.getX(y+2);n=jn(this,m,e,i,l,d,h,E,C,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=f,m=v;g<m;g+=3){const S=o.getX(g),w=o.getX(g+1),y=o.getX(g+2);n=jn(this,s,e,i,l,d,h,S,w,y),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(s))for(let f=0,v=u.length;f<v;f++){const g=u[f],m=s[g.materialIndex],S=Math.max(g.start,p.start),w=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,b=w;y<b;y+=3){const E=y,C=y+1,_=y+2;n=jn(this,m,e,i,l,d,h,E,C,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const f=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=f,m=v;g<m;g+=3){const S=g,w=g+1,y=g+2;n=jn(this,s,e,i,l,d,h,S,w,y),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}}function md(r,e,t,i,n,a,s,o){let c;if(e.side===Dt?c=i.intersectTriangle(s,a,n,!0,o):c=i.intersectTriangle(n,a,s,e.side===Gi,o),c===null)return null;Xn.copy(o),Xn.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Xn);return l<t.near||l>t.far?null:{distance:l,point:Xn.clone(),object:r}}function jn(r,e,t,i,n,a,s,o,c,l){r.getVertexPosition(o,Hn),r.getVertexPosition(c,Vn),r.getVertexPosition(l,Gn);const d=md(r,e,t,i,Hn,Vn,Gn,$l);if(d){const h=new X;ti.getBarycoord($l,Hn,Vn,Gn,h),n&&(d.uv=ti.getInterpolatedAttribute(n,o,c,l,h,new Ve)),a&&(d.uv1=ti.getInterpolatedAttribute(a,o,c,l,h,new Ve)),s&&(d.normal=ti.getInterpolatedAttribute(s,o,c,l,h,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new X,materialIndex:0};ti.getNormal(Hn,Vn,Gn,u.normal),d.face=u,d.barycoord=h}return d}class gd extends Rt{constructor(e=null,t=1,i=1,n,a,s,o,c,l=bt,d=bt,h,u){super(null,s,o,c,l,d,n,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ji=new Fn,vd=new Ve(.5,.5),qn=new X;class Kl{constructor(e=new Fi,t=new Fi,i=new Fi,n=new Fi,a=new Fi,s=new Fi){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){const n=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],d=a[4],h=a[5],u=a[6],p=a[7],f=a[8],v=a[9],g=a[10],m=a[11],S=a[12],w=a[13],y=a[14],b=a[15];if(n[0].setComponents(l-s,p-d,m-f,b-S).normalize(),n[1].setComponents(l+s,p+d,m+f,b+S).normalize(),n[2].setComponents(l+o,p+h,m+v,b+w).normalize(),n[3].setComponents(l-o,p-h,m-v,b-w).normalize(),i)n[4].setComponents(c,u,g,y).normalize(),n[5].setComponents(l-c,p-u,m-g,b-y).normalize();else if(n[4].setComponents(l-c,p-u,m-g,b-y).normalize(),t===ui)n[5].setComponents(l+c,p+u,m+g,b+y).normalize();else if(t===Rn)n[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=vd.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(qn.x=n.normal.x>0?e.max.x:e.min.x,qn.y=n.normal.y>0?e.max.y:e.min.y,qn.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(qn)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _d extends Qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $n=new X,Kn=new X,Yl=new st,en=new Wl,Yn=new Fn,eo=new X,Jl=new X;class xd extends Nt{constructor(e=new Pt,t=new _d){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)$n.fromBufferAttribute(t,n-1),Kn.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=$n.distanceTo(Kn);e.setAttribute("lineDistance",new Qt(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yn.copy(i.boundingSphere),Yn.applyMatrix4(n),Yn.radius+=a,e.ray.intersectsSphere(Yn)===!1)return;Yl.copy(n).invert(),en.copy(e.ray).applyMatrix4(Yl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const u=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let f=u,v=p-1;f<v;f+=l){const g=d.getX(f),m=d.getX(f+1),S=Jn(this,e,en,c,g,m,f);S&&t.push(S)}if(this.isLineLoop){const f=d.getX(p-1),v=d.getX(u),g=Jn(this,e,en,c,f,v,p-1);g&&t.push(g)}}else{const u=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let f=u,v=p-1;f<v;f+=l){const g=Jn(this,e,en,c,f,f+1,f);g&&t.push(g)}if(this.isLineLoop){const f=Jn(this,e,en,c,p-1,u,p-1);f&&t.push(f)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}}function Jn(r,e,t,i,n,a,s){const o=r.geometry.attributes.position;if($n.fromBufferAttribute(o,n),Kn.fromBufferAttribute(o,a),t.distanceSqToSegment($n,Kn,eo,Jl)>i)return;eo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(eo);if(!(c<e.near||c>e.far))return{distance:c,point:Jl.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}const Zl=new X,Ql=new X;class yd extends xd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)Zl.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Zl.distanceTo(Ql);e.setAttribute("lineDistance",new Qt(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ec extends Rt{constructor(e=[],t=Wi,i,n,a,s,o,c,l,d){super(e,t,i,n,a,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tc extends Rt{constructor(e,t,i,n,a,s,o,c,l){super(e,t,i,n,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tn extends Rt{constructor(e,t,i=li,n,a,s,o=bt,c=bt,l,d=xi,h=1){if(d!==xi&&d!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,n,a,s,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Md extends tn{constructor(e,t=li,i=Wi,n,a,s=bt,o=bt,c,l=xi){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,n,a,s,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ic extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class on extends Pt{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};const o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);const c=[],l=[],d=[],h=[];let u=0,p=0;f("z","y","x",-1,-1,i,t,e,s,a,0),f("z","y","x",1,-1,i,t,-e,s,a,1),f("x","z","y",1,1,e,i,t,n,s,2),f("x","z","y",1,-1,e,i,-t,n,s,3),f("x","y","z",1,-1,e,t,i,n,a,4),f("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2));function f(v,g,m,S,w,y,b,E,C,_,M){const A=y/C,R=b/_,U=y/2,I=b/2,P=E/2,D=C+1,F=_+1;let O=0,q=0;const G=new X;for(let $=0;$<F;$++){const Y=$*R-I;for(let fe=0;fe<D;fe++){const de=fe*A-U;G[v]=de*S,G[g]=Y*w,G[m]=P,l.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[m]=E>0?1:-1,d.push(G.x,G.y,G.z),h.push(fe/C),h.push(1-$/_),O+=1}}for(let $=0;$<_;$++)for(let Y=0;Y<C;Y++){const fe=u+Y+D*$,de=u+Y+D*($+1),ne=u+(Y+1)+D*($+1),Me=u+(Y+1)+D*$;c.push(fe,de,Me),c.push(de,ne,Me),q+=6}o.addGroup(p,q,M),p+=q,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class da extends Pt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,d=c+1,h=e/o,u=t/c,p=[],f=[],v=[],g=[];for(let m=0;m<d;m++){const S=m*u-s;for(let w=0;w<l;w++){const y=w*h-a;f.push(y,-S,0),v.push(0,0,1),g.push(w/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){const w=S+l*m,y=S+l*(m+1),b=S+1+l*(m+1),E=S+1+l*m;p.push(w,y,E),p.push(y,b,E)}this.setIndex(p),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.widthSegments,e.heightSegments)}}function Sr(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(rc(n))n.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(rc(n[0])){const a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Lt(r){const e={};for(let t=0;t<r.length;t++){const i=Sr(r[t]);for(const n in i)e[n]=i[n]}return e}function rc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Sd(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function nc(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const bd={clone:Sr,merge:Lt};var wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new it().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new st().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class to extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Td extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ad extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zn=new X,Qn=new hr,pi=new X;class ac extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zn,Qn,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zn,Qn,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zn,Qn,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zn,Qn,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ki=new X,sc=new Ve,oc=new Ve;class Wt extends ac{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,sc,oc),t.subVectors(oc,sc)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*n/c,t-=s.offsetY*i/l,n*=s.width/c,i*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class lc extends ac{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const br=-90,wr=1;class Rd extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Wt(br,wr,e,t);n.layers=this.layers,this.add(n);const a=new Wt(br,wr,e,t);a.layers=this.layers,this.add(a);const s=new Wt(br,wr,e,t);s.layers=this.layers,this.add(s);const o=new Wt(br,wr,e,t);o.layers=this.layers,this.add(o);const c=new Wt(br,wr,e,t);c.layers=this.layers,this.add(c);const l=new Wt(br,wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,c]=t;for(const l of t)this.remove(l);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}}class Cd extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class lh{static{lh.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function cc(r,e,t,i){const n=Ld(i);switch(t){case Ml:return r*e;case bl:return r*e/n.components*n.byteLength;case $a:return r*e/n.components*n.byteLength;case ji:return r*e*2/n.components*n.byteLength;case Ka:return r*e*2/n.components*n.byteLength;case Sl:return r*e*3/n.components*n.byteLength;case $t:return r*e*4/n.components*n.byteLength;case Ya:return r*e*4/n.components*n.byteLength;case yn:case Mn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Sn:case bn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Za:case es:return Math.max(r,16)*Math.max(e,8)/4;case Ja:case Qa:return Math.max(r,8)*Math.max(e,8)/2;case ts:case is:case ns:case as:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case rs:case wn:case ss:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case os:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ls:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case cs:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case hs:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case us:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ds:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ps:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case fs:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ms:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case gs:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case vs:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case _s:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case xs:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ys:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ms:case Ss:case bs:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ws:case Es:return Math.ceil(r/4)*Math.ceil(e/4)*8;case En:case Ts:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(r){switch(r){case Ht:case vl:return{byteLength:1,components:1};case Vr:case _l:case hi:return{byteLength:2,components:1};case ja:case qa:return{byteLength:2,components:4};case li:case Xa:case ci:return{byteLength:4,components:1};case xl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}})),typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);function hc(){let r=null,e=!1,t=null,i=null;function n(a,s){i=r.requestAnimationFrame(n),t(a,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Pd(r){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(r.bindBuffer(l,o),h.length===0)r.bufferSubData(l,0,d);else{h.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<h.length;p++){const f=h[u],v=h[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++u,h[u]=v)}h.length=u+1;for(let p=0,f=h.length;p<f;p++){const v=h[p];r.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:s}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,Bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xd=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Pp=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tf=`#ifdef USE_NORMALMAP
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
#endif`,rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_f=`float getShadowMask() {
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
}`,xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,Mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ef=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Af=`#ifdef USE_TRANSMISSION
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
#endif`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Df=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,If=`uniform sampler2D t2D;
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`#include <common>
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
}`,zf=`#if DEPTH_PACKING == 3200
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
}`,Hf=`#define DISTANCE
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
}`,Vf=`#define DISTANCE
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`uniform float scale;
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
}`,jf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,$f=`uniform vec3 diffuse;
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
}`,Kf=`#define LAMBERT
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
}`,Yf=`#define LAMBERT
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
}`,Jf=`#define MATCAP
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
}`,Zf=`#define MATCAP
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
}`,Qf=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,am=`#define TOON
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
}`,sm=`#define TOON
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
}`,om=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Ud,alphahash_pars_fragment:Dd,alphamap_fragment:Id,alphamap_pars_fragment:Nd,alphatest_fragment:Od,alphatest_pars_fragment:Fd,aomap_fragment:kd,aomap_pars_fragment:Bd,batching_pars_vertex:zd,batching_vertex:Hd,begin_vertex:Vd,beginnormal_vertex:Gd,bsdfs:Wd,iridescence_fragment:Xd,bumpmap_pars_fragment:jd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:$d,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:Yd,color_fragment:Jd,color_pars_fragment:Zd,color_pars_vertex:Qd,color_vertex:ep,common:tp,cube_uv_reflection_fragment:ip,defaultnormal_vertex:rp,displacementmap_pars_vertex:np,displacementmap_vertex:ap,emissivemap_fragment:sp,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:wp,envmap_vertex:fp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:vp,fog_pars_fragment:_p,gradientmap_pars_fragment:xp,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:bp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Pp,lights_fragment_maps:Up,lights_fragment_end:Dp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:kp,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:Hp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:jp,morphnormal_vertex:qp,morphtarget_pars_vertex:$p,morphtarget_vertex:Kp,normal_fragment_begin:Yp,normal_fragment_maps:Jp,normal_pars_fragment:Zp,normal_pars_vertex:Qp,normal_vertex:ef,normalmap_pars_fragment:tf,clearcoat_normal_fragment_begin:rf,clearcoat_normal_fragment_maps:nf,clearcoat_pars_fragment:af,iridescence_pars_fragment:sf,opaque_fragment:of,packing:lf,premultiplied_alpha_fragment:cf,project_vertex:hf,dithering_fragment:uf,dithering_pars_fragment:df,roughnessmap_fragment:pf,roughnessmap_pars_fragment:ff,shadowmap_pars_fragment:mf,shadowmap_pars_vertex:gf,shadowmap_vertex:vf,shadowmask_pars_fragment:_f,skinbase_vertex:xf,skinning_pars_vertex:yf,skinning_vertex:Mf,skinnormal_vertex:Sf,specularmap_fragment:bf,specularmap_pars_fragment:wf,tonemapping_fragment:Ef,tonemapping_pars_fragment:Tf,transmission_fragment:Af,transmission_pars_fragment:Rf,uv_pars_fragment:Cf,uv_pars_vertex:Lf,uv_vertex:Pf,worldpos_vertex:Uf,background_vert:Df,background_frag:If,backgroundCube_vert:Nf,backgroundCube_frag:Of,cube_vert:Ff,cube_frag:kf,depth_vert:Bf,depth_frag:zf,distance_vert:Hf,distance_frag:Vf,equirect_vert:Gf,equirect_frag:Wf,linedashed_vert:Xf,linedashed_frag:jf,meshbasic_vert:qf,meshbasic_frag:$f,meshlambert_vert:Kf,meshlambert_frag:Yf,meshmatcap_vert:Jf,meshmatcap_frag:Zf,meshnormal_vert:Qf,meshnormal_frag:em,meshphong_vert:tm,meshphong_frag:im,meshphysical_vert:rm,meshphysical_frag:nm,meshtoon_vert:am,meshtoon_frag:sm,points_vert:om,points_frag:lm,shadow_vert:cm,shadow_frag:hm,sprite_vert:um,sprite_frag:dm},he={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},fi={basic:{uniforms:Lt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Lt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Lt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Lt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Lt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new We(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Lt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Lt([he.points,he.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Lt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Lt([he.common,he.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Lt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Lt([he.sprite,he.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Lt([he.common,he.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Lt([he.lights,he.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};fi.physical={uniforms:Lt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const ea={r:0,b:0,g:0},pm=new st,uc=new Ie;uc.set(-1,0,0,0,1,0,0,0,1);function fm(r,e,t,i,n,a){const s=new We(0);let o=n===!0?0:1,c,l,d=null,h=0,u=null;function p(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){const y=S.backgroundBlurriness>0;w=e.get(w,y)}return w}function f(S){let w=!1;const y=p(S);y===null?g(s,o):y&&y.isColor&&(g(y,1),w=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(S,w){const y=p(w);y&&(y.isCubeTexture||y.mapping===_n)?(l===void 0&&(l=new ei(new on(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Sr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uc),l.material.toneMapped=He.getTransfer(y.colorSpace)!==Ke,(d!==y||h!==y.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,d=y,h=y.version,u=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ei(new da(2,2),new di({name:"BackgroundMaterial",uniforms:Sr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=He.getTransfer(y.colorSpace)!==Ke,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||h!==y.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,d=y,h=y.version,u=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function g(S,w){S.getRGB(ea,nc(r)),t.buffers.color.setClear(ea.r,ea.g,ea.b,w,a)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,w=1){s.set(S),o=w,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(s,o)},render:f,addToRenderList:v,dispose:m}}function mm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,s=!1;function o(R,U,I,P,D){let F=!1;const O=h(R,P,I,U);a!==O&&(a=O,l(a.object)),F=p(R,P,I,D),F&&f(R,P,I,D),D!==null&&e.update(D,r.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,y(R,U,I,P),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return r.createVertexArray()}function l(R){return r.bindVertexArray(R)}function d(R){return r.deleteVertexArray(R)}function h(R,U,I,P){const D=P.wireframe===!0;let F=i[U.id];F===void 0&&(F={},i[U.id]=F);const O=R.isInstancedMesh===!0?R.id:0;let q=F[O];q===void 0&&(q={},F[O]=q);let G=q[I.id];G===void 0&&(G={},q[I.id]=G);let $=G[D];return $===void 0&&($=u(c()),G[D]=$),$}function u(R){const U=[],I=[],P=[];for(let D=0;D<t;D++)U[D]=0,I[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:P,object:R,attributes:{},index:null}}function p(R,U,I,P){const D=a.attributes,F=U.attributes;let O=0;const q=I.getAttributes();for(const G in q)if(q[G].location>=0){const $=D[G];let Y=F[G];if(Y===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),$===void 0||$.attribute!==Y||Y&&$.data!==Y.data)return!0;O++}return a.attributesNum!==O||a.index!==P}function f(R,U,I,P){const D={},F=U.attributes;let O=0;const q=I.getAttributes();for(const G in q)if(q[G].location>=0){let $=F[G];$===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&($=R.instanceColor));const Y={};Y.attribute=$,$&&$.data&&(Y.data=$.data),D[G]=Y,O++}a.attributes=D,a.attributesNum=O,a.index=P}function v(){const R=a.newAttributes;for(let U=0,I=R.length;U<I;U++)R[U]=0}function g(R){m(R,0)}function m(R,U){const I=a.newAttributes,P=a.enabledAttributes,D=a.attributeDivisors;I[R]=1,P[R]===0&&(r.enableVertexAttribArray(R),P[R]=1),D[R]!==U&&(r.vertexAttribDivisor(R,U),D[R]=U)}function S(){const R=a.newAttributes,U=a.enabledAttributes;for(let I=0,P=U.length;I<P;I++)U[I]!==R[I]&&(r.disableVertexAttribArray(I),U[I]=0)}function w(R,U,I,P,D,F,O){O===!0?r.vertexAttribIPointer(R,U,I,D,F):r.vertexAttribPointer(R,U,I,P,D,F)}function y(R,U,I,P){v();const D=P.attributes,F=I.getAttributes(),O=U.defaultAttributeValues;for(const q in F){const G=F[q];if(G.location>=0){let $=D[q];if($===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){const Y=$.normalized,fe=$.itemSize,de=e.get($);if(de===void 0)continue;const ne=de.buffer,Me=de.type,ke=de.bytesPerElement,Z=Me===r.INT||Me===r.UNSIGNED_INT||$.gpuType===Xa;if($.isInterleavedBufferAttribute){const Q=$.data,ve=Q.stride,Le=$.offset;if(Q.isInstancedInterleavedBuffer){for(let _e=0;_e<G.locationSize;_e++)m(G.location+_e,Q.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<G.locationSize;_e++)g(G.location+_e);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let _e=0;_e<G.locationSize;_e++)w(G.location+_e,fe/G.locationSize,Me,Y,ve*ke,(Le+fe/G.locationSize*_e)*ke,Z)}else{if($.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q,$.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let Q=0;Q<G.locationSize;Q++)w(G.location+Q,fe/G.locationSize,Me,Y,fe*ke,fe/G.locationSize*Q*ke,Z)}}else if(O!==void 0){const Y=O[q];if(Y!==void 0)switch(Y.length){case 2:r.vertexAttrib2fv(G.location,Y);break;case 3:r.vertexAttrib3fv(G.location,Y);break;case 4:r.vertexAttrib4fv(G.location,Y);break;default:r.vertexAttrib1fv(G.location,Y)}}}}S()}function b(){M();for(const R in i){const U=i[R];for(const I in U){const P=U[I];for(const D in P){const F=P[D];for(const O in F)d(F[O].object),delete F[O];delete P[D]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;const U=i[R.id];for(const I in U){const P=U[I];for(const D in P){const F=P[D];for(const O in F)d(F[O].object),delete F[O];delete P[D]}}delete i[R.id]}function C(R){for(const U in i){const I=i[U];for(const P in I){const D=I[P];if(D[R.id]===void 0)continue;const F=D[R.id];for(const O in F)d(F[O].object),delete F[O];delete D[R.id]}}}function _(R){for(const U in i){const I=i[U],P=R.isInstancedMesh===!0?R.id:0,D=I[P];if(D!==void 0){for(const F in D){const O=D[F];for(const q in O)d(O[q].object),delete O[q];delete D[F]}delete I[P],Object.keys(I).length===0&&delete i[U]}}}function M(){A(),s=!0,a!==n&&(a=n,l(a.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:M,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function gm(r,e,t){let i;function n(c){i=c}function a(c,l){r.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,d){d!==0&&(r.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let h=0;for(let u=0;u<d;u++)h+=l[u];t.update(h,i,1)}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function vm(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(C){return!(C!==$t&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const _=C===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ht&&C!==ci&&!_&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Pe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:y,maxSamples:b,samples:E}}function _m(r){const e=this;let t=null,i=0,n=!1,a=!1;const s=new Fi,o=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||n;return n=u,i=h.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){const f=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!n||f===null||f.length===0||a&&!g)a?d(null):l();else{const S=a?0:i,w=S*4;let y=m.clippingState||null;c.value=y,y=d(f,u,w,p);for(let b=0;b!==w;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,p,f){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,f!==!0||g===null){const m=p+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,y=p;w!==v;++w,y+=4)s.copy(h[w]).applyMatrix4(S,o),s.normal.toArray(g,y),g[y+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const Er=4,xm=6,ym=20,Mm=256,rn=new lc,dc=new We;let io=null,ro=0,no=0,ao=!1;const Sm=new X,Zi=new X;class pc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:s=256,position:o=Sm}=a;io=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(io,ro,no),this._renderer.xr.enabled=ao,e.scissorTest=!1,Tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),io=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:hi,format:$t,colorSpace:Wr,depthBuffer:!1},n=fc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=bm(a)),this._blurMaterial=Em(a,e,t),this._ggxMaterial=wm(a,e,t)}return n}_compileMaterial(e){const t=new ei(new Pt,e);this._renderer.compile(t,rn)}_sceneToCubeUV(e,t,i,n,a){const s=new Wt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,h=l.toneMapping;l.getClearColor(dc),l.toneMapping=oi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ei(new on,new Xl({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1})));const u=this._backgroundBox,p=u.material;let f=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,f=!0):(p.color.copy(dc),f=!0);for(let g=0;g<6;g++){const m=g%3;m===0?(s.up.set(0,o[g],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[g],a.y,a.z)):m===1?(s.up.set(0,0,o[g]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[g],a.z)):(s.up.set(0,o[g],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[g]));const S=this._cubeSize;Tr(n,m*S,g>2?S:0,S,S),l.setRenderTarget(n),f&&l.render(u,s),l.render(e,s)}l.toneMapping=h,l.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Wi||e.mapping===lr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());const a=n?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;Tr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,rn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const c=s.uniforms,l=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-d*d),u=l*1.25,p=h*u,{_lodMax:f}=this,v=this._sizeLods[i],g=3*v*(i>f-Er?i-f+Er:0),m=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=f-t,Tr(a,g,m,3*v,2*v),n.setRenderTarget(a),n.render(o,rn),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=f-i,Tr(e,g,m,3*v,2*v),n.setRenderTarget(e),n.render(o,rn)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,s=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,s),this._blurPass(a,e,i,i,s)}_blurPass(e,t,i,n,a){const s=this._renderer,o=this._blurMaterial,c=this._lodMeshes[n];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;const d=this._sizeLods[n],h=3*d*(n>this._lodMax-Er?n-this._lodMax+Er:0),u=4*(this._cubeSize-d);Tr(t,h,u,3*d,2*d),s.setRenderTarget(t),s.render(c,rn)}}function bm(r){const e=[],t=[];let i=r;const n=r-Er+1+xm;for(let a=0;a<n;a++){const s=Math.pow(2,i);e.push(s);const o=1/(s-2),c=-o,l=1+o,d=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,u=6,p=3,f=new Float32Array(p*u*h),v=new Float32Array(p*u*h);for(let m=0;m<h;m++){const S=m%3*2/3-1,w=m>2?0:-1,y=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];f.set(y,p*u*m);for(let b=0;b<u;b++){const E=d[b*2]*2-1,C=d[b*2+1]*2-1;m===0?Zi.set(1,C,E):m===1?Zi.set(-E,1,-C):m===2?Zi.set(-E,C,1):m===3?Zi.set(-1,C,-E):m===4?Zi.set(-E,-1,C):Zi.set(E,C,-1),Zi.toArray(v,(m*u+b)*p)}}const g=new Pt;g.setAttribute("position",new nt(f,p)),g.setAttribute("outputDirection",new nt(v,p)),t.push(new ei(g,null)),i>Er&&i--}return{lodMeshes:t,sizeLods:e}}function fc(r,e,t){const i=new Kt(r,e,t);return i.texture.mapping=_n,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function wm(r,e,t){return new di({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Mm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ta(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Em(r,e,t){return new di({name:"SphericalGaussianBlur",defines:{SAMPLES:ym,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ta(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function mc(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ta(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function gc(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ta(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class vc extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ec(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new on(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:gi});a.uniforms.tEquirect.value=t;const s=new ei(n,a),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=xt),new Rd(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}}function Tm(r){let e=new WeakMap,t=new WeakMap,i=null;function n(u,p=!1){return u==null?null:p?s(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===za||p===Ha)if(e.has(u)){const f=e.get(u).texture;return o(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const v=new vc(f.height);return v.fromEquirectangularTexture(r,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){const p=u.mapping,f=p===za||p===Ha,v=p===Wi||p===lr;if(f||v){let g=t.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new pc(r)),g=f?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const S=u.image;return f&&S&&S.height>0||v&&S&&c(S)?(i===null&&(i=new pc(r)),g=f?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,p){return p===za?u.mapping=Wi:p===Ha&&(u.mapping=lr),u}function c(u){let p=0;const f=6;for(let v=0;v<f;v++)u[v]!==void 0&&p++;return p===f}function l(u){const p=u.target;p.removeEventListener("dispose",l);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(u){const p=u.target;p.removeEventListener("dispose",d);const f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function Am(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&cr("WebGLRenderer: "+i+" extension not supported."),n}}}function Rm(r,e,t,i){const n={},a=new WeakMap;function s(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",s),delete n[u.id];const p=a.get(u);p&&(e.remove(p),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return n[u.id]===!0||(u.addEventListener("dispose",s),n[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const p in u)e.update(u[p],r.ARRAY_BUFFER)}function l(h){const u=[],p=h.index,f=h.attributes.position;let v=0;if(f===void 0)return;if(p!==null){const S=p.array;v=p.version;for(let w=0,y=S.length;w<y;w+=3){const b=S[w+0],E=S[w+1],C=S[w+2];u.push(b,E,E,C,C,b)}}else{const S=f.array;v=f.version;for(let w=0,y=S.length/3-1;w<y;w+=3){const b=w+0,E=w+1,C=w+2;u.push(b,E,E,C,C,b)}}const g=new(f.count>=65535?Gl:Vl)(u,1);g.version=v;const m=a.get(h);m&&e.remove(m),a.set(h,g)}function d(h){const u=a.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return a.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function Cm(r,e,t){let i;function n(h){i=h}let a,s;function o(h){a=h.type,s=h.bytesPerElement}function c(h,u){r.drawElements(i,u,a,h*s),t.update(u,i,1)}function l(h,u,p){p!==0&&(r.drawElementsInstanced(i,u,a,h*s,p),t.update(u,i,p))}function d(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,h,0,p);let f=0;for(let v=0;v<p;v++)f+=u[v];t.update(f,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Lm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:Xe("WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Pm(r,e,t){const i=new WeakMap,n=new it;function a(s,o,c){const l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let p=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let b=o.attributes.position.count*y,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const C=new Float32Array(b*E*4*h),_=new Pl(C,b,E,h);_.type=ci,_.needsUpdate=!0;const M=y*4;for(let A=0;A<h;A++){const R=m[A],U=S[A],I=w[A],P=b*E*4*A;for(let D=0;D<R.count;D++){const F=D*M;f===!0&&(n.fromBufferAttribute(R,D),C[P+F+0]=n.x,C[P+F+1]=n.y,C[P+F+2]=n.z,C[P+F+3]=0),v===!0&&(n.fromBufferAttribute(U,D),C[P+F+4]=n.x,C[P+F+5]=n.y,C[P+F+6]=n.z,C[P+F+7]=0),g===!0&&(n.fromBufferAttribute(I,D),C[P+F+8]=n.x,C[P+F+9]=n.y,C[P+F+10]=n.z,C[P+F+11]=I.itemSize===4?n.w:1)}}u={count:h,texture:_,size:new Ve(b,E)},i.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const f=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",f),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:a}}function Um(r,e,t,i,n){let a=new WeakMap;function s(l){const d=n.render.frame,h=l.geometry,u=e.get(l,h);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return u}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const Dm={[cl]:"LINEAR_TONE_MAPPING",[hl]:"REINHARD_TONE_MAPPING",[ul]:"CINEON_TONE_MAPPING",[dl]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[ml]:"NEUTRAL_TONE_MAPPING",[pl]:"CUSTOM_TONE_MAPPING"};function Im(r,e,t,i,n,a){const s=new Kt(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new Pt;l.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Qt([0,2,0,0,2,0],2));const d=new to({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ei(l,d),u=new lc(-1,1,1,-1,0,1);let p=null,f=null,v=!1,g,m=null,S=[],w=!1;this.setSize=function(y,b){s.setSize(y,b),o!==null&&o.setSize(y,b),c!==null&&c.setSize(y,b);for(let E=0;E<S.length;E++){const C=S[E];C.setSize&&C.setSize(y,b)}},this.setEffects=function(y){S=y,w=S.length>0&&S[0].isRenderPass===!0;const b=s.width,E=s.height;S.length>0&&o===null&&(o=new Kt(b,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(b,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<S.length;C++){const _=S[C];_.setSize&&_.setSize(b,E)}},this.begin=function(y,b){if(v||y.toneMapping===oi&&S.length===0)return!1;if(m=b,b!==null){const E=b.width,C=b.height;(s.width!==E||s.height!==C)&&this.setSize(E,C)}return w===!1&&y.setRenderTarget(s),g=y.toneMapping,y.toneMapping=oi,!0},this.hasRenderPass=function(){return w},this.end=function(y,b){y.toneMapping=g,v=!0;let E=s,C=o;for(let _=0;_<S.length;_++){const M=S[_];M.enabled!==!1&&(M.render(y,C,E,b),M.needsSwap!==!1&&(E=C,C=C===o?c:o))}if(p!==y.outputColorSpace||f!==y.toneMapping){p=y.outputColorSpace,f=y.toneMapping,d.defines={},He.getTransfer(p)===Ke&&(d.defines.SRGB_TRANSFER="");const _=Dm[f];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(m),y.render(h,u),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}const _c=new Rt,so=new tn(1,1),xc=new Pl,yc=new ed,Mc=new ec,Sc=[],bc=[],wc=new Float32Array(16),Ec=new Float32Array(9),Tc=new Float32Array(4);function Ar(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=Sc[n];if(a===void 0&&(a=new Float32Array(n),Sc[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function gt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function ia(r,e){let t=bc[e];t===void 0&&(t=new Int32Array(e),bc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Nm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Om(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2fv(this.addr,e),gt(t,e)}}function Fm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;r.uniform3fv(this.addr,e),gt(t,e)}}function km(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4fv(this.addr,e),gt(t,e)}}function Bm(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Tc.set(i),r.uniformMatrix2fv(this.addr,!1,Tc),gt(t,i)}}function zm(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Ec.set(i),r.uniformMatrix3fv(this.addr,!1,Ec),gt(t,i)}}function Hm(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;wc.set(i),r.uniformMatrix4fv(this.addr,!1,wc),gt(t,i)}}function Vm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Gm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2iv(this.addr,e),gt(t,e)}}function Wm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3iv(this.addr,e),gt(t,e)}}function Xm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4iv(this.addr,e),gt(t,e)}}function jm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function qm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2uiv(this.addr,e),gt(t,e)}}function $m(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3uiv(this.addr,e),gt(t,e)}}function Km(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4uiv(this.addr,e),gt(t,e)}}function Ym(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(so.compareFunction=t.isReversedDepthBuffer()?Cs:Rs,a=so):a=_c,t.setTexture2D(e||a,n)}function Jm(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||yc,n)}function Zm(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Mc,n)}function Qm(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||xc,n)}function eg(r){switch(r){case 5126:return Nm;case 35664:return Om;case 35665:return Fm;case 35666:return km;case 35674:return Bm;case 35675:return zm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return jm;case 36294:return qm;case 36295:return $m;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Qm}}function tg(r,e){r.uniform1fv(this.addr,e)}function ig(r,e){const t=Ar(e,this.size,2);r.uniform2fv(this.addr,t)}function rg(r,e){const t=Ar(e,this.size,3);r.uniform3fv(this.addr,t)}function ng(r,e){const t=Ar(e,this.size,4);r.uniform4fv(this.addr,t)}function ag(r,e){const t=Ar(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function sg(r,e){const t=Ar(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function og(r,e){const t=Ar(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function lg(r,e){r.uniform1iv(this.addr,e)}function cg(r,e){r.uniform2iv(this.addr,e)}function hg(r,e){r.uniform3iv(this.addr,e)}function ug(r,e){r.uniform4iv(this.addr,e)}function dg(r,e){r.uniform1uiv(this.addr,e)}function pg(r,e){r.uniform2uiv(this.addr,e)}function fg(r,e){r.uniform3uiv(this.addr,e)}function mg(r,e){r.uniform4uiv(this.addr,e)}function gg(r,e,t){const i=this.cache,n=e.length,a=ia(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));let s;this.type===r.SAMPLER_2D_SHADOW?s=so:s=_c;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||s,a[o])}function vg(r,e,t){const i=this.cache,n=e.length,a=ia(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||yc,a[s])}function _g(r,e,t){const i=this.cache,n=e.length,a=ia(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Mc,a[s])}function xg(r,e,t){const i=this.cache,n=e.length,a=ia(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||xc,a[s])}function yg(r){switch(r){case 5126:return tg;case 35664:return ig;case 35665:return rg;case 35666:return ng;case 35674:return ag;case 35675:return sg;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return pg;case 36295:return fg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}class Mg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eg(t.type)}}class Sg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}}class bg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,s=n.length;a!==s;++a){const o=n[a];o.setValue(e,t[o.id],i)}}}const oo=/(\w+)(\])?(\[|\.)?/g;function Ac(r,e){r.seq.push(e),r.map[e.id]=e}function wg(r,e,t){const i=r.name,n=i.length;for(oo.lastIndex=0;;){const a=oo.exec(i),s=oo.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===n){Ac(t,l===void 0?new Mg(o,r,e):new Sg(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new bg(o),Ac(t,d)),t=d}}}class ra{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);wg(o,c,this)}const n=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const s=e[n];s.id in t&&i.push(s)}return i}}function Rc(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const Eg=37297;let Tg=0;function Ag(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const Cc=new Ie;function Rg(r){He._getMatrix(Cc,He.workingColorSpace,r);const e=`mat3( ${Cc.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(r)){case Tn:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Lc(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Ag(r.getShaderSource(e),s)}else return n}function Cg(r,e){const t=Rg(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Lg={[cl]:"Linear",[hl]:"Reinhard",[ul]:"Cineon",[dl]:"ACESFilmic",[fl]:"AgX",[ml]:"Neutral",[pl]:"Custom"};function Pg(r,e){const t=Lg[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const na=new X;function Ug(){He.getLuminanceCoefficients(na);const r=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nn).join(`
`)}function Ig(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ng(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),s=a.name;let o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function nn(r){return r!==""}function Pc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(r){return r.replace(Og,kg)}const Fg=new Map;function kg(r,e){let t=Fe[e];if(t===void 0){const i=Fg.get(e);if(i!==void 0)t=Fe[i],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return lo(t)}const Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(r){return r.replace(Bg,zg)}function zg(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Ic(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const Hg={[vn]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function Vg(r){return Hg[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gg={[Wi]:"ENVMAP_TYPE_CUBE",[lr]:"ENVMAP_TYPE_CUBE",[_n]:"ENVMAP_TYPE_CUBE_UV"};function Wg(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Gg[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const Xg={[lr]:"ENVMAP_MODE_REFRACTION"};function jg(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qg={[ll]:"ENVMAP_BLENDING_MULTIPLY",[Cu]:"ENVMAP_BLENDING_MIX",[Lu]:"ENVMAP_BLENDING_ADD"};function $g(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":qg[r.combine]||"ENVMAP_BLENDING_NONE"}function Kg(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Yg(r,e,t,i){const n=r.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=Vg(t),l=Wg(t),d=jg(t),h=$g(t),u=Kg(t),p=Dg(t),f=Ig(a),v=n.createProgram();let g,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nn).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nn).join(`
`),m.length>0&&(m+=`
`)):(g=[Ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nn).join(`
`),m=[Ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Fe.tonemapping_pars_fragment:"",t.toneMapping!==oi?Pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nn).join(`
`)),s=lo(s),s=Pc(s,t),s=Uc(s,t),o=lo(o),o=Pc(o,t),o=Uc(o,t),s=Dc(s),o=Dc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===An?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===An?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=S+g+s,y=S+m+o,b=Rc(n,n.VERTEX_SHADER,w),E=Rc(n,n.FRAGMENT_SHADER,y);n.attachShader(v,b),n.attachShader(v,E),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(R){if(r.debug.checkShaderErrors){const U=n.getProgramInfoLog(v)||"",I=n.getShaderInfoLog(b)||"",P=n.getShaderInfoLog(E)||"",D=U.trim(),F=I.trim(),O=P.trim();let q=!0,G=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,b,E);else{const $=Lc(n,b,"vertex"),Y=Lc(n,E,"fragment");Xe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+$+`
`+Y)}else D!==""?Pe("WebGLProgram: Program Info Log:",D):(F===""||O==="")&&(G=!1);G&&(R.diagnostics={runnable:q,programLog:D,vertexShader:{log:F,prefix:g},fragmentShader:{log:O,prefix:m}})}n.deleteShader(b),n.deleteShader(E),_=new ra(n,v),M=Ng(n,v)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(v,Eg)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}let Jg=0;class Zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Qg(e),t.set(e,i)),i}}class Qg{constructor(e){this.id=Jg++,this.code=e,this.usedTimes=0}}function e0(r){return r===ji||r===wn||r===En}function t0(r,e,t,i,n,a){const s=new Il,o=new Zg,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,M,A,R,U,I){const P=R.fog,D=U.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||F,O),G=q&&q.mapping===_n?q.image.height:null,$=p[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,fe=Y!==void 0?Y.length:0;let de=0;D.morphAttributes.position!==void 0&&(de=1),D.morphAttributes.normal!==void 0&&(de=2),D.morphAttributes.color!==void 0&&(de=3);let ne,Me,ke,Z;if($){const ft=fi[$];ne=ft.vertexShader,Me=ft.fragmentShader}else{ne=_.vertexShader,Me=_.fragmentShader;const ft=o.getVertexShaderStage(_),qe=o.getFragmentShaderStage(_);o.update(_,ft,qe),ke=ft.id,Z=qe.id}const Q=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),Le=U.isInstancedMesh===!0,_e=U.isBatchedMesh===!0,Ae=!!_.map,Ye=!!_.matcap,je=!!q,Ne=!!_.aoMap,vt=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,_t=!!_.displacementMap,Ut=!!_.emissiveMap,rt=!!_.metalnessMap,ut=!!_.roughnessMap,B=_.anisotropy>0,wt=_.clearcoat>0,$e=_.dispersion>0,L=_.retroreflectivity>0,x=_.iridescence>0,H=_.sheen>0,j=_.transmission>0,J=B&&!!_.anisotropyMap,oe=wt&&!!_.clearcoatMap,ce=wt&&!!_.clearcoatNormalMap,z=wt&&!!_.clearcoatRoughnessMap,se=x&&!!_.iridescenceMap,le=x&&!!_.iridescenceThicknessMap,Se=H&&!!_.sheenColorMap,ie=H&&!!_.sheenRoughnessMap,Ue=!!_.specularMap,Te=!!_.specularColorMap,De=!!_.specularIntensityMap,Oe=j&&!!_.transmissionMap,k=j&&!!_.thicknessMap,ee=!!_.gradientMap,re=!!_.alphaMap,pe=_.alphaTest>0,xe=!!_.alphaHash,te=!!_.extensions;let Re=oi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Re=r.toneMapping);const me={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:ne,fragmentShader:Me,defines:_.defines,customVertexShaderID:ke,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:_e,batchingColor:_e&&U._colorsTexture!==null,instancing:Le,instancingColor:Le&&U.instanceColor!==null,instancingMorph:Le&&U.morphTexture!==null,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:Ye,envMap:je,envMapMode:je&&q.mapping,envMapCubeUVHeight:G,aoMap:Ne,lightMap:vt,bumpMap:Mt,normalMap:ht,displacementMap:_t,emissiveMap:Ut,normalMapObjectSpace:ht&&_.normalMapType===Du,normalMapTangentSpace:ht&&_.normalMapType===wl,packedNormalMap:ht&&_.normalMapType===wl&&e0(_.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:B,anisotropyMap:J,clearcoat:wt,clearcoatMap:oe,clearcoatNormalMap:ce,clearcoatRoughnessMap:z,dispersion:$e,retroreflection:L,iridescence:x,iridescenceMap:se,iridescenceThicknessMap:le,sheen:H,sheenColorMap:Se,sheenRoughnessMap:ie,specularMap:Ue,specularColorMap:Te,specularIntensityMap:De,transmission:j,transmissionMap:Oe,thicknessMap:k,gradientMap:ee,opaque:_.transparent===!1&&_.blending===Br&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:xe,combine:_.combine,mapUv:Ae&&f(_.map.channel),aoMapUv:Ne&&f(_.aoMap.channel),lightMapUv:vt&&f(_.lightMap.channel),bumpMapUv:Mt&&f(_.bumpMap.channel),normalMapUv:ht&&f(_.normalMap.channel),displacementMapUv:_t&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:rt&&f(_.metalnessMap.channel),roughnessMapUv:ut&&f(_.roughnessMap.channel),anisotropyMapUv:J&&f(_.anisotropyMap.channel),clearcoatMapUv:oe&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:ce&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(_.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(_.sheenRoughnessMap.channel),specularMapUv:Ue&&f(_.specularMap.channel),specularColorMapUv:Te&&f(_.specularColorMap.channel),specularIntensityMapUv:De&&f(_.specularIntensityMap.channel),transmissionMapUv:Oe&&f(_.transmissionMap.channel),thicknessMapUv:k&&f(_.thicknessMap.channel),alphaMapUv:re&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ht||B),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Ae||re),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:de,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===Ke,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&He.getTransfer(_.emissiveMap.colorSpace)===Ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qt,flipSided:_.side===Dt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function g(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)M.push(A),M.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(M,_),S(M,_),M.push(r.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function S(_,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function w(_){const M=p[_.type];let A;if(M){const R=fi[M];A=bd.clone(R.uniforms)}else A=_.uniforms;return A}function y(_,M){let A=d.get(M);return A!==void 0?++A.usedTimes:(A=new Yg(r,M,_,n),l.push(A),d.set(M,A)),A}function b(_){if(--_.usedTimes===0){const M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function C(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:w,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:l,dispose:C}}function i0(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function i(s){r.delete(s)}function n(s,o,c){r.get(s)[o]=c}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function r0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Nc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Oc(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,v,g,m){let S=r[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:f,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},r[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=f,S.materialVariant=s(u),S.groupOrder=v,S.renderOrder=u.renderOrder,S.z=g,S.group=m),e++,S}function c(u,p,f,v,g,m,S){S.reversedDepth===!0&&(g=-g);const w=o(u,p,f,v,g,m);f.transmission>0?i.push(w):f.transparent===!0?n.push(w):t.push(w)}function l(u,p,f,v,g,m){const S=o(u,p,f,v,g,m);f.transmission>0?i.unshift(S):f.transparent===!0?n.unshift(S):t.unshift(S)}function d(u,p){t.length>1&&t.sort(u||r0),i.length>1&&i.sort(p||Nc),n.length>1&&n.sort(p||Nc)}function h(){for(let u=e,p=r.length;u<p;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:h,sort:d}}function n0(){let r=new WeakMap;function e(i,n){const a=r.get(i);let s;return a===void 0?(s=new Oc,r.set(i,[s])):n>=a.length?(s=new Oc,a.push(s)):s=a[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function a0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return r[e.id]=t,t}}}function s0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let o0=0;function l0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function c0(r){const e=new a0,t=s0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const n=new X,a=new st,s=new st;function o(l){let d=0,h=0,u=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,f=0,v=0,g=0,m=0,S=0,w=0,y=0,b=0,E=0,C=0,_=0,M=0,A=0;l.sort(l0);for(let U=0,I=l.length;U<I;U++){const P=l[U],D=P.color,F=P.intensity,O=P.distance;let q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ji?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=D.r*F,h+=D.g*F,u+=D.b*F;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],F);A++}else if(P.isSunLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,Y=t.get(P);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[f]=Y,i.sunShadowMap[f]=q;const fe=$.getViewportCount();for(let de=0;de<fe;de++)i.sunShadowMatrix[v+de]=$.getMatrix(de),i.sunShadowCascade[v+de]=$._cascadeData[de];v+=fe,f++}i.sun[p]=G,p++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,Y=t.get(P);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=P.shadow.matrix,b++}i.directional[g]=G,g++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(D).multiplyScalar(F),G.distance=O,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[S]=G;const $=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,$.updateMatrices(P),P.castShadow&&M++),i.spotLightMatrix[S]=$.matrix,P.castShadow){const Y=t.get(P);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,i.spotShadow[S]=Y,i.spotShadowMap[S]=q,C++}S++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(D).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=G,w++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const $=P.shadow,Y=t.get(P);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=G,m++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(F),G.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[y]=G,y++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const R=i.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==S||R.rectAreaLength!==w||R.hemiLength!==y||R.numSunShadows!==f||R.numDirectionalShadows!==b||R.numPointShadows!==E||R.numSpotShadows!==C||R.numSpotMaps!==_||R.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=g,i.spot.length=S,i.rectArea.length=w,i.point.length=m,i.hemi.length=y,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+_-M,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,R.sunLength=p,R.directionalLength=g,R.pointLength=m,R.spotLength=S,R.rectAreaLength=w,R.hemiLength=y,R.numSunShadows=f,R.numDirectionalShadows=b,R.numPointShadows=E,R.numSpotShadows=C,R.numSpotMaps=_,R.numLightProbes=A,i.version=o0++)}function c(l,d){let h=0,u=0,p=0,f=0,v=0,g=0;const m=d.matrixWorldInverse;for(let S=0,w=l.length;S<w;S++){const y=l[S];if(y.isSunLight){const b=i.sun[h];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),h++}else if(y.isDirectionalLight){const b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),u++}else if(y.isSpotLight){const b=i.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const b=i.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),s.identity(),a.copy(y.matrixWorld),a.premultiply(m),s.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),v++}else if(y.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Fc(r){const e=new c0(r),t=[],i=[],n=[];function a(u){h.camera=u,t.length=0,i.length=0,n.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function c(u){n.push(u)}function l(){e.setup(t)}function d(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function h0(r){let e=new WeakMap;function t(n,a=0){const s=e.get(n);let o;return s===void 0?(o=new Fc(r),e.set(n,[o])):a>=s.length?(o=new Fc(r),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`,p0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],f0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],kc=new st,an=new X,co=new X;function m0(r,e,t){let i=new Kl;const n=new Ve,a=new Ve,s=new it,o=new Td,c=new Ad,l={},d=t.maxTextureSize,h={[Gi]:Dt,[Dt]:Gi,[qt]:qt},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const f=new Pt;f.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ei(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vn;let m=this.type;this.render=function(E,C,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===du&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vn);const M=r.getRenderTarget(),A=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),U=r.state;U.setBlending(gi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=m!==this.type;I&&C.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=E.length;P<D;P++){const F=E[P],O=F.shadow;if(O===void 0){Pe("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);const q=O.getFrameExtents();n.multiply(q),a.copy(O.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(a.x=Math.floor(d/q.x),n.x=a.x*q.x,O.mapSize.x=a.x),n.y>d&&(a.y=Math.floor(d/q.y),n.y=a.y*q.y,O.mapSize.y=a.y));const G=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===kr){if(F.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Kt(n.x,n.y,{format:ji,type:hi,minFilter:xt,magFilter:xt,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new tn(n.x,n.y,ci),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=xi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt}else F.isPointLight?(O.map=new vc(n.x),O.map.depthTexture=new Md(n.x,li)):(O.map=new Kt(n.x,n.y),O.map.depthTexture=new tn(n.x,n.y,li)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=xi,this.type===vn?(O.map.depthTexture.compareFunction=G?Cs:Rs,O.map.depthTexture.minFilter=xt,O.map.depthTexture.magFilter=xt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);const $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,_);for(let Y=0;Y<$;Y++){const fe=O.getCamera(Y);if(F.isPointLight){const de=O.camera,ne=O.matrix,Me=F.distance||de.far;Me!==de.far&&(de.far=Me,de.updateProjectionMatrix()),an.setFromMatrixPosition(F.matrixWorld),de.position.copy(an),co.copy(de.position),co.add(p0[Y]),de.up.copy(f0[Y]),de.lookAt(co),de.updateMatrixWorld(),ne.makeTranslation(-an.x,-an.y,-an.z),kc.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),O._frustum.setFromProjectionMatrix(kc,de.coordinateSystem,de.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,Y),r.clear();else{Y===0&&(r.setRenderTarget(O.map),r.clear());const de=O.getViewport(Y);s.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),U.viewport(s)}i=O.getFrustum(Y),y(C,_,fe,F,this.type)}O.isPointLightShadow!==!0&&this.type===kr&&S(O,_),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(M,A,R)};function S(E,C){const _=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Kt(n.x,n.y,{format:ji,type:hi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(C,null,_,u,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(C,null,_,p,v,null)}function w(E,C,_,M){let A=null;const R=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)A=R;else if(A=_.isPointLight===!0?c:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=A.uuid,I=C.uuid;let P=l[U];P===void 0&&(P={},l[U]=P);let D=P[I];D===void 0&&(D=A.clone(),P[I]=D,C.addEventListener("dispose",b)),A=D}if(A.visible=C.visible,A.wireframe=C.wireframe,M===kr?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:h[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=r.properties.get(A);U.light=_}return A}function y(E,C,_,M,A){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===kr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);const U=e.update(E),I=E.material;if(Array.isArray(I)){const P=U.groups;for(let D=0,F=P.length;D<F;D++){const O=P[D],q=I[O.materialIndex];if(q&&q.visible){const G=w(E,q,M,A);E.onBeforeShadow(r,E,C,_,U,G,O),r.renderBufferDirect(_,null,U,G,E,O),E.onAfterShadow(r,E,C,_,U,G,O)}}}else if(I.visible){const P=w(E,I,M,A);E.onBeforeShadow(r,E,C,_,U,P,null),r.renderBufferDirect(_,null,U,P,E,null),E.onAfterShadow(r,E,C,_,U,P,null)}}const R=E.children;for(let U=0,I=R.length;U<I;U++)y(R[U],C,_,M,A)}function b(E){E.target.removeEventListener("dispose",b);for(const C in l){const _=l[C],M=E.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function g0(r,e){function t(){let k=!1;const ee=new it;let re=null;const pe=new it(0,0,0,0);return{setMask:function(xe){re!==xe&&!k&&(r.colorMask(xe,xe,xe,xe),re=xe)},setLocked:function(xe){k=xe},setClear:function(xe,te,Re,me,ft){ft===!0&&(xe*=me,te*=me,Re*=me),ee.set(xe,te,Re,me),pe.equals(ee)===!1&&(r.clearColor(xe,te,Re,me),pe.copy(ee))},reset:function(){k=!1,re=null,pe.set(-1,0,0,0)}}}function i(){let k=!1,ee=!1,re=null,pe=null,xe=null;return{setReversed:function(te){if(ee!==te){const Re=e.get("EXT_clip_control");te?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ee=te;const me=xe;xe=null,this.setClear(me)}},getReversed:function(){return ee},setTest:function(te){te?Q(r.DEPTH_TEST):ve(r.DEPTH_TEST)},setMask:function(te){re!==te&&!k&&(r.depthMask(te),re=te)},setFunc:function(te){if(ee&&(te=qu[te]),pe!==te){switch(te){case Da:r.depthFunc(r.NEVER);break;case Ia:r.depthFunc(r.ALWAYS);break;case Na:r.depthFunc(r.LESS);break;case Hr:r.depthFunc(r.LEQUAL);break;case Oa:r.depthFunc(r.EQUAL);break;case Fa:r.depthFunc(r.GEQUAL);break;case ka:r.depthFunc(r.GREATER);break;case Ba:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pe=te}},setLocked:function(te){k=te},setClear:function(te){xe!==te&&(xe=te,ee&&(te=1-te),r.clearDepth(te))},reset:function(){k=!1,re=null,pe=null,xe=null,ee=!1}}}function n(){let k=!1,ee=null,re=null,pe=null,xe=null,te=null,Re=null,me=null,ft=null;return{setTest:function(qe){k||(qe?Q(r.STENCIL_TEST):ve(r.STENCIL_TEST))},setMask:function(qe){ee!==qe&&!k&&(r.stencilMask(qe),ee=qe)},setFunc:function(qe,jt,ii){(re!==qe||pe!==jt||xe!==ii)&&(r.stencilFunc(qe,jt,ii),re=qe,pe=jt,xe=ii)},setOp:function(qe,jt,ii){(te!==qe||Re!==jt||me!==ii)&&(r.stencilOp(qe,jt,ii),te=qe,Re=jt,me=ii)},setLocked:function(qe){k=qe},setClear:function(qe){ft!==qe&&(r.clearStencil(qe),ft=qe)},reset:function(){k=!1,ee=null,re=null,pe=null,xe=null,te=null,Re=null,me=null,ft=null}}}const a=new t,s=new i,o=new n,c=new WeakMap,l=new WeakMap;let d={},h={},u={},p=new WeakMap,f=[],v=null,g=!1,m=null,S=null,w=null,y=null,b=null,E=null,C=null,_=new We(0,0,0),M=0,A=!1,R=null,U=null,I=null,P=null,D=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=q>=2);let $=null,Y={};const fe=r.getParameter(r.SCISSOR_BOX),de=r.getParameter(r.VIEWPORT),ne=new it().fromArray(fe),Me=new it().fromArray(de);function ke(k,ee,re,pe){const xe=new Uint8Array(4),te=r.createTexture();r.bindTexture(k,te),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<re;Re++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,pe,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage2D(ee+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe);return te}const Z={};Z[r.TEXTURE_2D]=ke(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=ke(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=ke(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=ke(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Q(r.DEPTH_TEST),s.setFunc(Hr),Mt(!1),ht(rl),Q(r.CULL_FACE),Ne(gi);function Q(k){d[k]!==!0&&(r.enable(k),d[k]=!0)}function ve(k){d[k]!==!1&&(r.disable(k),d[k]=!1)}function Le(k,ee){return u[k]!==ee?(r.bindFramebuffer(k,ee),u[k]=ee,k===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ee),k===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function _e(k,ee){let re=f,pe=!1;if(k){re=p.get(ee),re===void 0&&(re=[],p.set(ee,re));const xe=k.textures;if(re.length!==xe.length||re[0]!==r.COLOR_ATTACHMENT0){for(let te=0,Re=xe.length;te<Re;te++)re[te]=r.COLOR_ATTACHMENT0+te;re.length=xe.length,pe=!0}}else re[0]!==r.BACK&&(re[0]=r.BACK,pe=!0);pe&&r.drawBuffers(re)}function Ae(k){return v!==k?(r.useProgram(k),v=k,!0):!1}const Ye={[Pi]:r.FUNC_ADD,[pu]:r.FUNC_SUBTRACT,[fu]:r.FUNC_REVERSE_SUBTRACT};Ye[mu]=r.MIN,Ye[gu]=r.MAX;const je={[vu]:r.ZERO,[zr]:r.ONE,[_u]:r.SRC_COLOR,[ol]:r.SRC_ALPHA,[wu]:r.SRC_ALPHA_SATURATE,[Su]:r.DST_COLOR,[yu]:r.DST_ALPHA,[xu]:r.ONE_MINUS_SRC_COLOR,[or]:r.ONE_MINUS_SRC_ALPHA,[bu]:r.ONE_MINUS_DST_COLOR,[Mu]:r.ONE_MINUS_DST_ALPHA,[Eu]:r.CONSTANT_COLOR,[Tu]:r.ONE_MINUS_CONSTANT_COLOR,[Au]:r.CONSTANT_ALPHA,[Ru]:r.ONE_MINUS_CONSTANT_ALPHA};function Ne(k,ee,re,pe,xe,te,Re,me,ft,qe){if(k===gi){g===!0&&(ve(r.BLEND),g=!1);return}if(g===!1&&(Q(r.BLEND),g=!0),k!==Ua){if(k!==m||qe!==A){if((S!==Pi||b!==Pi)&&(r.blendEquation(r.FUNC_ADD),S=Pi,b=Pi),qe)switch(k){case Br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case nl:r.blendFunc(r.ONE,r.ONE);break;case al:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case Br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case nl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case al:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}w=null,y=null,E=null,C=null,_.set(0,0,0),M=0,m=k,A=qe}return}xe=xe||ee,te=te||re,Re=Re||pe,(ee!==S||xe!==b)&&(r.blendEquationSeparate(Ye[ee],Ye[xe]),S=ee,b=xe),(re!==w||pe!==y||te!==E||Re!==C)&&(r.blendFuncSeparate(je[re],je[pe],je[te],je[Re]),w=re,y=pe,E=te,C=Re),(me.equals(_)===!1||ft!==M)&&(r.blendColor(me.r,me.g,me.b,ft),_.copy(me),M=ft),m=k,A=!1}function vt(k,ee){k.side===qt?ve(r.CULL_FACE):Q(r.CULL_FACE);let re=k.side===Dt;ee&&(re=!re),Mt(re),k.blending===Br&&k.transparent===!1?Ne(gi):Ne(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);const pe=k.stencilWrite;o.setTest(pe),pe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ut(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(k){R!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),R=k)}function ht(k){k!==hu?(Q(r.CULL_FACE),k!==U&&(k===rl?r.cullFace(r.BACK):k===uu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ve(r.CULL_FACE),U=k}function _t(k){k!==I&&(O&&r.lineWidth(k),I=k)}function Ut(k,ee,re){k?(Q(r.POLYGON_OFFSET_FILL),(P!==ee||D!==re)&&(P=ee,D=re,s.getReversed()&&(ee=-ee),r.polygonOffset(ee,re))):ve(r.POLYGON_OFFSET_FILL)}function rt(k){k?Q(r.SCISSOR_TEST):ve(r.SCISSOR_TEST)}function ut(k){k===void 0&&(k=r.TEXTURE0+F-1),$!==k&&(r.activeTexture(k),$=k)}function B(k,ee,re){re===void 0&&($===null?re=r.TEXTURE0+F-1:re=$);let pe=Y[re];pe===void 0&&(pe={type:void 0,texture:void 0},Y[re]=pe),(pe.type!==k||pe.texture!==ee)&&($!==re&&(r.activeTexture(re),$=re),r.bindTexture(k,ee||Z[k]),pe.type=k,pe.texture=ee)}function wt(){const k=Y[$];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $e(){try{r.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function L(){try{r.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function x(){try{r.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function H(){try{r.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function J(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function oe(){try{r.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ce(){try{r.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function z(){try{r.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function se(){try{r.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function le(k){return h[k]!==void 0?h[k]:r.getParameter(k)}function Se(k,ee){h[k]!==ee&&(r.pixelStorei(k,ee),h[k]=ee)}function ie(k){ne.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),ne.copy(k))}function Ue(k){Me.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Me.copy(k))}function Te(k,ee){let re=l.get(ee);re===void 0&&(re=new WeakMap,l.set(ee,re));let pe=re.get(k);pe===void 0&&(pe=r.getUniformBlockIndex(ee,k.name),re.set(k,pe))}function De(k,ee){const re=l.get(ee).get(k);c.get(ee)!==re&&(r.uniformBlockBinding(ee,re,k.__bindingPointIndex),c.set(ee,re))}function Oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),d={},h={},$=null,Y={},u={},p=new WeakMap,f=[],v=null,g=!1,m=null,S=null,w=null,y=null,b=null,E=null,C=null,_=new We(0,0,0),M=0,A=!1,R=null,U=null,I=null,P=null,D=null,ne.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Q,disable:ve,bindFramebuffer:Le,drawBuffers:_e,useProgram:Ae,setBlending:Ne,setMaterial:vt,setFlipSided:Mt,setCullFace:ht,setLineWidth:_t,setPolygonOffset:Ut,setScissorTest:rt,activeTexture:ut,bindTexture:B,unbindTexture:wt,compressedTexImage2D:$e,compressedTexImage3D:L,texImage2D:z,texImage3D:se,pixelStorei:Se,getParameter:le,updateUBOMapping:Te,uniformBlockBinding:De,texStorage2D:oe,texStorage3D:ce,texSubImage2D:x,texSubImage3D:H,compressedTexSubImage2D:j,compressedTexSubImage3D:J,scissor:ie,viewport:Ue,reset:Oe}}function v0(r,e,t,i,n,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,d=new WeakMap,h=new Set;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,x){return f?new OffscreenCanvas(L,x):Cn("canvas")}function g(L,x,H){let j=1;const J=$e(L);if((J.width>H||J.height>H)&&(j=H/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const oe=Math.floor(j*J.width),ce=Math.floor(j*J.height);u===void 0&&(u=v(oe,ce));const z=x?v(oe,ce):u;return z.width=oe,z.height=ce,z.getContext("2d").drawImage(L,0,0,oe,ce),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+oe+"x"+ce+")."),z}else return"data"in L&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function m(L){return L.generateMipmaps}function S(L){r.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(L,x,H,j,J,oe=!1){if(L!==null){if(r[L]!==void 0)return r[L];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ce;j&&(ce=e.get("EXT_texture_norm16"),ce||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=x;if(x===r.RED&&(H===r.FLOAT&&(z=r.R32F),H===r.HALF_FLOAT&&(z=r.R16F),H===r.UNSIGNED_BYTE&&(z=r.R8),H===r.UNSIGNED_SHORT&&ce&&(z=ce.R16_EXT),H===r.SHORT&&ce&&(z=ce.R16_SNORM_EXT)),x===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(z=r.R8UI),H===r.UNSIGNED_SHORT&&(z=r.R16UI),H===r.UNSIGNED_INT&&(z=r.R32UI),H===r.BYTE&&(z=r.R8I),H===r.SHORT&&(z=r.R16I),H===r.INT&&(z=r.R32I)),x===r.RG&&(H===r.FLOAT&&(z=r.RG32F),H===r.HALF_FLOAT&&(z=r.RG16F),H===r.UNSIGNED_BYTE&&(z=r.RG8),H===r.UNSIGNED_SHORT&&ce&&(z=ce.RG16_EXT),H===r.SHORT&&ce&&(z=ce.RG16_SNORM_EXT)),x===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(z=r.RG8UI),H===r.UNSIGNED_SHORT&&(z=r.RG16UI),H===r.UNSIGNED_INT&&(z=r.RG32UI),H===r.BYTE&&(z=r.RG8I),H===r.SHORT&&(z=r.RG16I),H===r.INT&&(z=r.RG32I)),x===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(z=r.RGB8UI),H===r.UNSIGNED_SHORT&&(z=r.RGB16UI),H===r.UNSIGNED_INT&&(z=r.RGB32UI),H===r.BYTE&&(z=r.RGB8I),H===r.SHORT&&(z=r.RGB16I),H===r.INT&&(z=r.RGB32I)),x===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(z=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(z=r.RGBA16UI),H===r.UNSIGNED_INT&&(z=r.RGBA32UI),H===r.BYTE&&(z=r.RGBA8I),H===r.SHORT&&(z=r.RGBA16I),H===r.INT&&(z=r.RGBA32I)),x===r.RGB&&(H===r.UNSIGNED_SHORT&&ce&&(z=ce.RGB16_EXT),H===r.SHORT&&ce&&(z=ce.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(z=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(z=r.R11F_G11F_B10F)),x===r.RGBA){const se=oe?Tn:He.getTransfer(J);H===r.FLOAT&&(z=r.RGBA32F),H===r.HALF_FLOAT&&(z=r.RGBA16F),H===r.UNSIGNED_BYTE&&(z=se===Ke?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&ce&&(z=ce.RGBA16_EXT),H===r.SHORT&&ce&&(z=ce.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(z=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(z=r.RGB5_A1)}return(z===r.R16F||z===r.R32F||z===r.RG16F||z===r.RG32F||z===r.RGBA16F||z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function b(L,x){let H;return L?x===null||x===li||x===Gr?H=r.DEPTH24_STENCIL8:x===ci?H=r.DEPTH32F_STENCIL8:x===Vr&&(H=r.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===li||x===Gr?H=r.DEPTH_COMPONENT24:x===ci?H=r.DEPTH_COMPONENT32F:x===Vr&&(H=r.DEPTH_COMPONENT16),H}function E(L,x){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==bt&&L.minFilter!==xt?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function C(L){const x=L.target;x.removeEventListener("dispose",C),M(x),x.isVideoTexture&&d.delete(x),x.isHTMLTexture&&h.delete(x)}function _(L){const x=L.target;x.removeEventListener("dispose",_),R(x)}function M(L){const x=i.get(L);if(x.__webglInit===void 0)return;const H=L.source,j=p.get(H);if(j){const J=j[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&A(L),Object.keys(j).length===0&&p.delete(H)}i.remove(L)}function A(L){const x=i.get(L);r.deleteTexture(x.__webglTexture);const H=L.source,j=p.get(H);delete j[x.__cacheKey],s.memory.textures--}function R(L){const x=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let J=0;J<x.__webglFramebuffer[j].length;J++)r.deleteFramebuffer(x.__webglFramebuffer[j][J]);else r.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)r.deleteFramebuffer(x.__webglFramebuffer[j]);else r.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&r.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&r.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const H=L.textures;for(let j=0,J=H.length;j<J;j++){const oe=i.get(H[j]);oe.__webglTexture&&(r.deleteTexture(oe.__webglTexture),s.memory.textures--),i.remove(H[j])}i.remove(L)}let U=0;function I(){U=0}function P(){return U}function D(L){U=L}function F(){const L=U;return L>=n.maxTextures&&Pe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),U+=1,L}function O(L){const x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function q(L,x){const H=i.get(L);if(L.isVideoTexture&&B(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){const j=L.image;if(j===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(H,L,x);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+x)}function G(L,x){const H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){ve(H,L,x);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+x)}function $(L,x){const H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){ve(H,L,x);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+x)}function Y(L,x){const H=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&H.__version!==L.version){Le(H,L,x);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+x)}const fe={[Va]:r.REPEAT,[vi]:r.CLAMP_TO_EDGE,[Ga]:r.MIRRORED_REPEAT},de={[bt]:r.NEAREST,[Pu]:r.NEAREST_MIPMAP_NEAREST,[xn]:r.NEAREST_MIPMAP_LINEAR,[xt]:r.LINEAR,[Wa]:r.LINEAR_MIPMAP_NEAREST,[_i]:r.LINEAR_MIPMAP_LINEAR},ne={[Fu]:r.NEVER,[Vu]:r.ALWAYS,[ku]:r.LESS,[Rs]:r.LEQUAL,[Bu]:r.EQUAL,[Cs]:r.GEQUAL,[zu]:r.GREATER,[Hu]:r.NOTEQUAL};function Me(L,x){if(x.type===ci&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===xt||x.magFilter===Wa||x.magFilter===xn||x.magFilter===_i||x.minFilter===xt||x.minFilter===Wa||x.minFilter===xn||x.minFilter===_i)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,fe[x.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,fe[x.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,fe[x.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,de[x.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,de[x.minFilter]),x.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,ne[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bt||x.minFilter!==xn&&x.minFilter!==_i||x.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ke(L,x){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",C));const j=x.source;let J=p.get(j);J===void 0&&(J={},p.set(j,J));const oe=O(x);if(oe!==L.__cacheKey){J[oe]===void 0&&(J[oe]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,H=!0),J[oe].usedTimes++;const ce=J[L.__cacheKey];ce!==void 0&&(J[L.__cacheKey].usedTimes--,ce.usedTimes===0&&A(x)),L.__cacheKey=oe,L.__webglTexture=J[oe].texture}return H}function Z(L,x,H){return Math.floor(Math.floor(L/H)/x)}function Q(L,x,H,j){const J=L.updateRanges;if(J.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,x.width,x.height,H,j,x.data);else{J.sort((le,Se)=>le.start-Se.start);let oe=0;for(let le=1;le<J.length;le++){const Se=J[oe],ie=J[le],Ue=Se.start+Se.count,Te=Z(ie.start,x.width,4),De=Z(Se.start,x.width,4);ie.start<=Ue+1&&Te===De&&Z(ie.start+ie.count-1,x.width,4)===Te?Se.count=Math.max(Se.count,ie.start+ie.count-Se.start):(++oe,J[oe]=ie)}J.length=oe+1;const ce=t.getParameter(r.UNPACK_ROW_LENGTH),z=t.getParameter(r.UNPACK_SKIP_PIXELS),se=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,x.width);for(let le=0,Se=J.length;le<Se;le++){const ie=J[le],Ue=Math.floor(ie.start/4),Te=Math.ceil(ie.count/4),De=Ue%x.width,Oe=Math.floor(Ue/x.width),k=Te;t.pixelStorei(r.UNPACK_SKIP_PIXELS,De),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,De,Oe,k,1,H,j,x.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ce),t.pixelStorei(r.UNPACK_SKIP_PIXELS,z),t.pixelStorei(r.UNPACK_SKIP_ROWS,se)}}function ve(L,x,H){let j=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=r.TEXTURE_3D);const J=ke(L,x),oe=x.source;t.bindTexture(j,L.__webglTexture,r.TEXTURE0+H);const ce=i.get(oe);if(oe.version!==ce.__version||J===!0){if(t.activeTexture(r.TEXTURE0+H),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){const ee=He.getPrimaries(He.workingColorSpace),re=x.colorSpace===Ui?null:He.getPrimaries(x.colorSpace),pe=x.colorSpace===Ui||ee===re?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment);let z=g(x.image,!1,n.maxTextureSize);z=wt(x,z);const se=a.convert(x.format,x.colorSpace),le=a.convert(x.type);let Se=y(x.internalFormat,se,le,x.normalized,x.colorSpace,x.isVideoTexture);Me(j,x);let ie;const Ue=x.mipmaps,Te=x.isVideoTexture!==!0,De=ce.__version===void 0||J===!0,Oe=oe.dataReady,k=E(x,z);if(x.isDepthTexture)Se=b(x.format===Xi,x.type),De&&(Te?t.texStorage2D(r.TEXTURE_2D,1,Se,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,Se,z.width,z.height,0,se,le,null));else if(x.isDataTexture)if(Ue.length>0){Te&&De&&t.texStorage2D(r.TEXTURE_2D,k,Se,Ue[0].width,Ue[0].height);for(let ee=0,re=Ue.length;ee<re;ee++)ie=Ue[ee],Te?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,ie.width,ie.height,se,le,ie.data):t.texImage2D(r.TEXTURE_2D,ee,Se,ie.width,ie.height,0,se,le,ie.data);x.generateMipmaps=!1}else Te?(De&&t.texStorage2D(r.TEXTURE_2D,k,Se,z.width,z.height),Oe&&Q(x,z,se,le)):t.texImage2D(r.TEXTURE_2D,0,Se,z.width,z.height,0,se,le,z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Te&&De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,Se,Ue[0].width,Ue[0].height,z.depth);for(let ee=0,re=Ue.length;ee<re;ee++)if(ie=Ue[ee],x.format!==$t)if(se!==null)if(Te){if(Oe)if(x.layerUpdates.size>0){const pe=cc(ie.width,ie.height,x.format,x.type);for(const xe of x.layerUpdates){const te=ie.data.subarray(xe*pe/ie.data.BYTES_PER_ELEMENT,(xe+1)*pe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,xe,ie.width,ie.height,1,se,te)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,ie.width,ie.height,z.depth,se,ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ee,Se,ie.width,ie.height,z.depth,0,ie.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,ie.width,ie.height,z.depth,se,le,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ee,Se,ie.width,ie.height,z.depth,0,se,le,ie.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Te&&De&&t.texStorage2D(r.TEXTURE_2D,k,Se,Ue[0].width,Ue[0].height);for(let ee=0,re=Ue.length;ee<re;ee++)ie=Ue[ee],x.format!==$t?se!==null?Te?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ee,0,0,ie.width,ie.height,se,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,ee,Se,ie.width,ie.height,0,ie.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,ie.width,ie.height,se,le,ie.data):t.texImage2D(r.TEXTURE_2D,ee,Se,ie.width,ie.height,0,se,le,ie.data)}else if(x.isDataArrayTexture)if(Te){if(De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,Se,z.width,z.height,z.depth),Oe)if(x.layerUpdates.size>0){const ee=cc(z.width,z.height,x.format,x.type);for(const re of x.layerUpdates){const pe=z.data.subarray(re*ee/z.data.BYTES_PER_ELEMENT,(re+1)*ee/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,re,z.width,z.height,1,se,le,pe)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,se,le,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Se,z.width,z.height,z.depth,0,se,le,z.data);else if(x.isData3DTexture)Te?(De&&t.texStorage3D(r.TEXTURE_3D,k,Se,z.width,z.height,z.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,se,le,z.data)):t.texImage3D(r.TEXTURE_3D,0,Se,z.width,z.height,z.depth,0,se,le,z.data);else if(x.isFramebufferTexture){if(De)if(Te)t.texStorage2D(r.TEXTURE_2D,k,Se,z.width,z.height);else{let ee=z.width,re=z.height;for(let pe=0;pe<k;pe++)t.texImage2D(r.TEXTURE_2D,pe,Se,ee,re,0,se,le,null),ee>>=1,re>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in r){const ee=r.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),z.parentNode!==ee){ee.appendChild(z),h.add(x),ee.onpaint=re=>{const pe=re.changedElements;for(const xe of h)pe.includes(xe.image)&&(xe.needsUpdate=!0)},ee.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,z);else{const re=r.RGBA,pe=r.RGBA,xe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,re,pe,xe,z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Te&&De){const ee=$e(Ue[0]);t.texStorage2D(r.TEXTURE_2D,k,Se,ee.width,ee.height)}for(let ee=0,re=Ue.length;ee<re;ee++)ie=Ue[ee],Te?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,se,le,ie):t.texImage2D(r.TEXTURE_2D,ee,Se,se,le,ie);x.generateMipmaps=!1}else if(Te){if(De){const ee=$e(z);t.texStorage2D(r.TEXTURE_2D,k,Se,ee.width,ee.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se,le,z)}else t.texImage2D(r.TEXTURE_2D,0,Se,se,le,z);m(x)&&S(j),ce.__version=oe.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function Le(L,x,H){if(x.image.length!==6)return;const j=ke(L,x),J=x.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+H);const oe=i.get(J);if(J.version!==oe.__version||j===!0){t.activeTexture(r.TEXTURE0+H);const ce=He.getPrimaries(He.workingColorSpace),z=x.colorSpace===Ui?null:He.getPrimaries(x.colorSpace),se=x.colorSpace===Ui||ce===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const le=x.isCompressedTexture||x.image[0].isCompressedTexture,Se=x.image[0]&&x.image[0].isDataTexture,ie=[];for(let te=0;te<6;te++)!le&&!Se?ie[te]=g(x.image[te],!0,n.maxCubemapSize):ie[te]=Se?x.image[te].image:x.image[te],ie[te]=wt(x,ie[te]);const Ue=ie[0],Te=a.convert(x.format,x.colorSpace),De=a.convert(x.type),Oe=y(x.internalFormat,Te,De,x.normalized,x.colorSpace),k=x.isVideoTexture!==!0,ee=oe.__version===void 0||j===!0,re=J.dataReady;let pe=E(x,Ue);Me(r.TEXTURE_CUBE_MAP,x);let xe;if(le){k&&ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,pe,Oe,Ue.width,Ue.height);for(let te=0;te<6;te++){xe=ie[te].mipmaps;for(let Re=0;Re<xe.length;Re++){const me=xe[Re];x.format!==$t?Te!==null?k?re&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,me.width,me.height,Te,me.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,me.width,me.height,0,me.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,me.width,me.height,Te,De,me.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,me.width,me.height,0,Te,De,me.data)}}}else{if(xe=x.mipmaps,k&&ee){xe.length>0&&pe++;const te=$e(ie[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,pe,Oe,te.width,te.height)}for(let te=0;te<6;te++)if(Se){k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ie[te].width,ie[te].height,Te,De,ie[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,ie[te].width,ie[te].height,0,Te,De,ie[te].data);for(let Re=0;Re<xe.length;Re++){const me=xe[Re].image[te].image;k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,me.width,me.height,Te,De,me.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,me.width,me.height,0,Te,De,me.data)}}else{k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Te,De,ie[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,Te,De,ie[te]);for(let Re=0;Re<xe.length;Re++){const me=xe[Re];k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,Te,De,me.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,Te,De,me.image[te])}}}m(x)&&S(r.TEXTURE_CUBE_MAP),oe.__version=J.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function _e(L,x,H,j,J,oe){const ce=a.convert(H.format,H.colorSpace),z=a.convert(H.type),se=y(H.internalFormat,ce,z,H.normalized,H.colorSpace),le=i.get(x),Se=i.get(H);if(Se.__renderTarget=x,!le.__hasExternalTextures){const ie=Math.max(1,x.width>>oe),Ue=Math.max(1,x.height>>oe);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,oe,se,ie,Ue,x.depth,0,ce,z,null):t.texImage2D(J,oe,se,ie,Ue,0,ce,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),ut(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,Se.__webglTexture,0,rt(x)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,Se.__webglTexture,oe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ae(L,x,H){if(r.bindRenderbuffer(r.RENDERBUFFER,L),x.depthBuffer){const j=x.depthTexture,J=j&&j.isDepthTexture?j.type:null,oe=b(x.stencilBuffer,J),ce=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ut(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(x),oe,x.width,x.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(x),oe,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,oe,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,L)}else{const j=x.textures;for(let J=0;J<j.length;J++){const oe=j[J],ce=a.convert(oe.format,oe.colorSpace),z=a.convert(oe.type),se=y(oe.internalFormat,ce,z,oe.normalized,oe.colorSpace);ut(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(x),se,x.width,x.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(x),se,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,se,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ye(L,x,H){const j=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(x.depthTexture);if(J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j){if(J.__webglInit===void 0&&(J.__webglInit=!0,x.depthTexture.addEventListener("dispose",C)),J.__webglTexture===void 0){J.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),Me(r.TEXTURE_CUBE_MAP,x.depthTexture);const le=a.convert(x.depthTexture.format),Se=a.convert(x.depthTexture.type);let ie;x.depthTexture.format===xi?ie=r.DEPTH_COMPONENT24:x.depthTexture.format===Xi&&(ie=r.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,ie,x.width,x.height,0,le,Se,null)}}else q(x.depthTexture,0);const oe=J.__webglTexture,ce=rt(x),z=j?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,se=x.depthTexture.format===Xi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(x.depthTexture.format===xi)ut(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,oe,0,ce):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,oe,0);else if(x.depthTexture.format===Xi)ut(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,oe,0,ce):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(L){const x=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=j}if(L.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let j=0;j<6;j++)Ye(x.__webglFramebuffer[j],L,j);else{const j=L.texture.mipmaps;j&&j.length>0?Ye(x.__webglFramebuffer[0],L,0):Ye(x.__webglFramebuffer,L,0)}else if(H){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=r.createRenderbuffer(),Ae(x.__webglDepthbuffer[j],L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,oe)}}else{const j=L.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),Ae(x.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,oe)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ne(L,x,H){const j=i.get(L);x!==void 0&&_e(j.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&je(L)}function vt(L){const x=L.texture,H=i.get(L),j=i.get(x);L.addEventListener("dispose",_);const J=L.textures,oe=L.isWebGLCubeRenderTarget===!0,ce=J.length>1;if(ce||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=x.version,s.memory.textures++),oe){H.__webglFramebuffer=[];for(let z=0;z<6;z++)if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[z]=[];for(let se=0;se<x.mipmaps.length;se++)H.__webglFramebuffer[z][se]=r.createFramebuffer()}else H.__webglFramebuffer[z]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let z=0;z<x.mipmaps.length;z++)H.__webglFramebuffer[z]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(ce)for(let z=0,se=J.length;z<se;z++){const le=i.get(J[z]);le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture(),s.memory.textures++)}if(L.samples>0&&ut(L)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let z=0;z<J.length;z++){const se=J[z];H.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[z]);const le=a.convert(se.format,se.colorSpace),Se=a.convert(se.type),ie=y(se.internalFormat,le,Se,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),Ue=rt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ue,ie,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,H.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Ae(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(oe){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Me(r.TEXTURE_CUBE_MAP,x);for(let z=0;z<6;z++)if(x.mipmaps&&x.mipmaps.length>0)for(let se=0;se<x.mipmaps.length;se++)_e(H.__webglFramebuffer[z][se],L,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,se);else _e(H.__webglFramebuffer[z],L,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);m(x)&&S(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let z=0,se=J.length;z<se;z++){const le=J[z],Se=i.get(le);let ie=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ie,Se.__webglTexture),Me(ie,le),_e(H.__webglFramebuffer,L,le,r.COLOR_ATTACHMENT0+z,ie,0),m(le)&&S(ie)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,j.__webglTexture),Me(z,x),x.mipmaps&&x.mipmaps.length>0)for(let se=0;se<x.mipmaps.length;se++)_e(H.__webglFramebuffer[se],L,x,r.COLOR_ATTACHMENT0,z,se);else _e(H.__webglFramebuffer,L,x,r.COLOR_ATTACHMENT0,z,0);m(x)&&S(z),t.unbindTexture()}L.depthBuffer&&je(L)}function Mt(L){const x=L.textures;for(let H=0,j=x.length;H<j;H++){const J=x[H];if(m(J)){const oe=w(L),ce=i.get(J).__webglTexture;t.bindTexture(oe,ce),S(oe),t.unbindTexture()}}}const ht=[],_t=[];function Ut(L){if(L.samples>0){if(ut(L)===!1){const x=L.textures,H=L.width,j=L.height;let J=r.COLOR_BUFFER_BIT;const oe=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=i.get(L),z=x.length>1;if(z)for(let le=0;le<x.length;le++)t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);const se=L.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let le=0;le<x.length;le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const Se=i.get(x[le]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,H,j,0,0,H,j,J,r.NEAREST),c===!0&&(ht.length=0,_t.length=0,ht.push(r.COLOR_ATTACHMENT0+le),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(ht.push(oe),_t.push(oe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,_t)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let le=0;le<x.length;le++){t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const Se=i.get(x[le]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const x=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}}function rt(L){return Math.min(n.maxSamples,L.samples)}function ut(L){const x=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function B(L){const x=s.render.frame;d.get(L)!==x&&(d.set(L,x),L.update())}function wt(L,x){const H=L.colorSpace,j=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Wr&&H!==Ui&&(He.getTransfer(H)===Ke?(j!==$t||J!==Ht)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",H)),x}function $e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.getTextureUnits=P,this.setTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=Y,this.rebindTextures=Ne,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function _0(r,e){function t(i,n=Ui){let a;const s=He.getTransfer(n);if(i===Ht)return r.UNSIGNED_BYTE;if(i===ja)return r.UNSIGNED_SHORT_4_4_4_4;if(i===qa)return r.UNSIGNED_SHORT_5_5_5_1;if(i===xl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===yl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===vl)return r.BYTE;if(i===_l)return r.SHORT;if(i===Vr)return r.UNSIGNED_SHORT;if(i===Xa)return r.INT;if(i===li)return r.UNSIGNED_INT;if(i===ci)return r.FLOAT;if(i===hi)return r.HALF_FLOAT;if(i===Ml)return r.ALPHA;if(i===Sl)return r.RGB;if(i===$t)return r.RGBA;if(i===xi)return r.DEPTH_COMPONENT;if(i===Xi)return r.DEPTH_STENCIL;if(i===bl)return r.RED;if(i===$a)return r.RED_INTEGER;if(i===ji)return r.RG;if(i===Ka)return r.RG_INTEGER;if(i===Ya)return r.RGBA_INTEGER;if(i===yn||i===Mn||i===Sn||i===bn)if(s===Ke)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===yn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===yn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===Za||i===Qa||i===es)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ja)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===es)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ts||i===is||i===rs||i===ns||i===as||i===wn||i===ss)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ts||i===is)return s===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===rs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ns)return a.COMPRESSED_R11_EAC;if(i===as)return a.COMPRESSED_SIGNED_R11_EAC;if(i===wn)return a.COMPRESSED_RG11_EAC;if(i===ss)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===os||i===ls||i===cs||i===hs||i===us||i===ds||i===ps||i===fs||i===ms||i===gs||i===vs||i===_s||i===xs||i===ys)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===os)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ls)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===us)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ds)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ps)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ms)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_s)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ys)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ms||i===Ss||i===bs)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ms)return s===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ss)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bs)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ws||i===Es||i===En||i===Ts)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ws)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Es)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===En)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ts)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`;class M0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new di({vertexShader:x0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ei(new da(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S0 extends qi{constructor(e,t){super();const i=this;let n=null,a=1,s=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,p=null,f=null;const v=typeof XRWebGLBinding<"u",g=new M0,m={},S=t.getContextAttributes();let w=null,y=null;const b=[],E=[],C=new Ve;let _=null,M=null;const A=new Wt;A.viewport=new it;const R=new Wt;R.viewport=new it;const U=[A,R],I=new Cd;let P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=b[Z];return Q===void 0&&(Q=new Bs,b[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=b[Z];return Q===void 0&&(Q=new Bs,b[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=b[Z];return Q===void 0&&(Q=new Bs,b[Z]=Q),Q.getHandSpace()};function F(Z){const Q=E.indexOf(Z.inputSource);if(Q===-1)return;const ve=b[Q];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,l||s),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",q);for(let Z=0;Z<b.length;Z++){const Q=E[Z];Q!==null&&(E[Z]=null,b[Z].disconnect(Q))}P=null,D=null,g.reset();for(const Z in m)delete m[Z];if(e.setRenderTarget(w),p=null,u=null,h=null,n=null,y=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(C.width,C.height,!1),M!==null){const Z=M.camera;Z.fov=M.fov,Z.zoom=M.zoom,Z.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",O),n.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ve=null,Le=null;S.depth&&(Le=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=S.stencil?Xi:xi,ve=S.stencil?Gr:li);const _e={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(_e),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Kt(u.textureWidth,u.textureHeight,{format:$t,type:Ht,depthTexture:new tn(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Q={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,Q),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Kt(p.framebufferWidth,p.framebufferHeight,{format:$t,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await n.requestReferenceSpace(o),ke.setContext(n),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(Z){for(let Q=0;Q<Z.removed.length;Q++){const ve=Z.removed[Q],Le=E.indexOf(ve);Le>=0&&(E[Le]=null,b[Le].disconnect(ve))}for(let Q=0;Q<Z.added.length;Q++){const ve=Z.added[Q];let Le=E.indexOf(ve);if(Le===-1){for(let Ae=0;Ae<b.length;Ae++)if(Ae>=E.length){E.push(ve),Le=Ae;break}else if(E[Ae]===null){E[Ae]=ve,Le=Ae;break}if(Le===-1)break}const _e=b[Le];_e&&_e.connect(ve)}}const G=new X,$=new X;function Y(Z,Q,ve){G.setFromMatrixPosition(Q.matrixWorld),$.setFromMatrixPosition(ve.matrixWorld);const Le=G.distanceTo($),_e=Q.projectionMatrix.elements,Ae=ve.projectionMatrix.elements,Ye=_e[14]/(_e[10]-1),je=_e[14]/(_e[10]+1),Ne=(_e[9]+1)/_e[5],vt=(_e[9]-1)/_e[5],Mt=(_e[8]-1)/_e[0],ht=(Ae[8]+1)/Ae[0],_t=Ye*Mt,Ut=Ye*ht,rt=Le/(-Mt+ht),ut=rt*-Mt;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ut),Z.translateZ(rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_e[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const B=Ye+rt,wt=je+rt,$e=_t-ut,L=Ut+(Le-ut),x=Ne*je/wt*B,H=vt*je/wt*B;Z.projectionMatrix.makePerspective($e,L,x,H,B,wt),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function fe(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let Q=Z.near,ve=Z.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),I.near=R.near=A.near=Q,I.far=R.far=A.far=ve,(P!==I.near||D!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,D=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;const Le=Z.parent,_e=I.cameras;fe(I,Le);for(let Ae=0;Ae<_e.length;Ae++)fe(_e[Ae],Le);_e.length===2?Y(I,A,R):I.projectionMatrix.copy(A.projectionMatrix),M===null&&Z.isPerspectiveCamera&&(M={camera:Z,fov:Z.fov,zoom:Z.zoom}),de(Z,I,Le)};function de(Z,Q,ve){ve===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ps*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Z){return m[Z]};let ne=null;function Me(Z,Q){if(d=Q.getViewerPose(l||s),f=Q,d!==null){const ve=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Le=!1;ve.length!==I.cameras.length&&(I.cameras.length=0,Le=!0);for(let Ae=0;Ae<ve.length;Ae++){const Ye=ve[Ae];let je=null;if(p!==null)je=p.getViewport(Ye);else{const vt=h.getViewSubImage(u,Ye);je=vt.viewport,Ae===0&&(e.setRenderTargetTextures(y,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(y))}let Ne=U[Ae];Ne===void 0&&(Ne=new Wt,Ne.layers.enable(Ae),Ne.viewport=new it,U[Ae]=Ne),Ne.matrix.fromArray(Ye.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ye.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(je.x,je.y,je.width,je.height),Ae===0&&(I.matrix.copy(Ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Le===!0&&I.cameras.push(Ne)}const _e=n.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const Ae=h.getDepthInformation(ve[0]);Ae&&Ae.isValid&&Ae.texture&&g.init(Ae,n.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Ae=0;Ae<ve.length;Ae++){const Ye=ve[Ae].camera;if(Ye){let je=m[Ye];je||(je=new ic,m[Ye]=je);const Ne=h.getCameraImage(Ye);je.sourceTexture=Ne}}}}for(let ve=0;ve<b.length;ve++){const Le=E[ve],_e=b[ve];Le!==null&&_e!==void 0&&_e.update(Le,Q,l||s)}ne&&ne(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),f=null}const ke=new hc;ke.setAnimationLoop(Me),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}}const b0=new st,Bc=new Ie;Bc.set(-1,0,0,0,1,0,0,0,1);function w0(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,nc(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,S,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),h(g,m)):m.isMeshPhongMaterial?(a(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(a(g,m),f(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,S,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Dt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Dt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=e.get(m),w=S.envMap,y=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(b0.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bc),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function E0(r,e,t,i){let n={},a={},s=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){const E=b.program;i.uniformBlockBinding(y,E)}function l(y,b){let E=n[y.id];E===void 0&&(g(y),E=d(y),n[y.id]=E,y.addEventListener("dispose",S));const C=b.program;i.updateUBOMapping(y,C);const _=e.render.frame;a[y.id]!==_&&(u(y),a[y.id]=_)}function d(y){const b=h();y.__bindingPointIndex=b;const E=r.createBuffer(),C=y.__size,_=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,C,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,E),E}function h(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const b=n[y.id],E=y.uniforms,C=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let _=0,M=E.length;_<M;_++){const A=E[_];if(Array.isArray(A))for(let R=0,U=A.length;R<U;R++)p(A[R],_,R,C);else p(A,_,0,C)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(y,b,E,C){if(v(y,b,E,C)===!0){const _=y.__offset,M=y.value;if(Array.isArray(M)){let A=0;for(let R=0;R<M.length;R++){const U=M[R],I=m(U);f(U,y.__data,A),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(A+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(M,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,y.__data)}}function f(y,b,E){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,E)}function v(y,b,E,C){const _=y.value,M=b+"_"+E;if(C[M]===void 0)return typeof _=="number"||typeof _=="boolean"?C[M]=_:ArrayBuffer.isView(_)?C[M]=_.slice():C[M]=_.clone(),!0;{const A=C[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return C[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(y){const b=y.uniforms;let E=0;const C=16;for(let M=0,A=b.length;M<A;M++){const R=Array.isArray(b[M])?b[M]:[b[M]];for(let U=0,I=R.length;U<I;U++){const P=R[U],D=Array.isArray(P.value)?P.value:[P.value];for(let F=0,O=D.length;F<O;F++){const q=D[F],G=m(q),$=E%C,Y=$%G.boundary,fe=$+Y;E+=Y,fe!==0&&C-fe<G.storage&&(E+=C-fe),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=E,E+=G.storage}}}const _=E%C;return _>0&&(E+=C-_),y.__size=E,y.__cache={},this}function m(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",y),b}function S(y){const b=y.target;b.removeEventListener("dispose",S);const E=s.indexOf(b.__bindingPointIndex);s.splice(E,1),r.deleteBuffer(n[b.id]),delete n[b.id],delete a[b.id]}function w(){for(const y in n)r.deleteBuffer(n[y]);s=[],n={},a={}}return{bind:c,update:l,dispose:w}}const T0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function A0(){return mi===null&&(mi=new gd(T0,16,16,ji,hi),mi.name="DFG_LUT",mi.minFilter=xt,mi.magFilter=xt,mi.wrapS=vi,mi.wrapT=vi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class R0{constructor(e={}){const{canvas:t=Xu(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ht}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;const v=p,g=new Set([Ya,Ka,$a]),m=new Set([Ht,li,Vr,Gr,ja,qa]),S=new Uint32Array(4),w=new Int32Array(4),y=new X;let b=null,E=null;const C=[],_=[];let M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let R=!1,U=null,I=null,P=null,D=null;this._outputColorSpace=Vt;let F=0,O=0,q=null,G=-1,$=null;const Y=new it,fe=new it;let de=null;const ne=new We(0);let Me=0,ke=t.width,Z=t.height,Q=1,ve=null,Le=null;const _e=new it(0,0,ke,Z),Ae=new it(0,0,ke,Z);let Ye=!1;const je=new Kl;let Ne=!1,vt=!1;const Mt=new st,ht=new X,_t=new it,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ut(){return q===null?Q:1}let B=i;function wt(T,N){return t.getContext(T,N)}let $e,L,x,H,j,J,oe,ce,z,se,le,Se,ie,Ue,Te,De,Oe,k,ee,re,pe,xe,te;try{const T={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pa}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",jt,!1),B===null){const N="webgl2";if(B=wt(N,T),B===null)throw wt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(T){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",jt,!1),Xe("WebGLRenderer: "+T.message),T}function Re(){$e=new Am(B),$e.init(),pe=new _0(B,$e),L=new vm(B,$e,e,pe),x=new g0(B,$e),L.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),I=B.createFramebuffer(),P=B.createFramebuffer(),D=B.createFramebuffer(),H=new Lm(B),j=new i0,J=new v0(B,$e,x,j,L,pe,H),oe=new Tm(A),ce=new Pd(B),xe=new mm(B,ce),z=new Rm(B,ce,H,xe),se=new Um(B,z,ce,xe,H),k=new Pm(B,L,J),Te=new _m(j),le=new t0(A,oe,$e,L,xe,Te),Se=new w0(A,j),ie=new n0,Ue=new h0($e),Oe=new fm(A,oe,x,se,f,c),De=new m0(A,se,L),te=new E0(B,H,L,x),ee=new gm(B,$e,H),re=new Cm(B,$e,H),H.programs=le.programs,A.capabilities=L,A.extensions=$e,A.properties=j,A.renderLists=ie,A.shadowMap=De,A.state=x,A.info=H}v!==Ht&&(M=new Im(v,t.width,t.height,o,n,a));const me=new S0(A,B);this.xr=me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=$e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=$e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(ke,Z,!1))},this.getSize=function(T){return T.set(ke,Z)},this.setSize=function(T,N,K=!0){if(me.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=T,Z=N,t.width=Math.floor(T*Q),t.height=Math.floor(N*Q),K===!0&&(t.style.width=T+"px",t.style.height=N+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(ke*Q,Z*Q).floor()},this.setDrawingBufferSize=function(T,N,K){ke=T,Z=N,Q=K,t.width=Math.floor(T*K),t.height=Math.floor(N*K),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(v===Ht){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,N,K,W){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,N,K,W),x.viewport(Y.copy(_e).multiplyScalar(Q).round())},this.getScissor=function(T){return T.copy(Ae)},this.setScissor=function(T,N,K,W){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,N,K,W),x.scissor(fe.copy(Ae).multiplyScalar(Q).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){x.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){ve=T},this.setTransparentSort=function(T){Le=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,K=!0){let W=0;if(T){let V=!1;if(q!==null){const ae=q.texture.format;V=g.has(ae)}if(V){const ae=q.texture.type,ue=m.has(ae),ge=Oe.getClearColor(),ye=Oe.getClearAlpha(),Ce=ge.r,Be=ge.g,Ge=ge.b;ue?(S[0]=Ce,S[1]=Be,S[2]=Ge,S[3]=ye,B.clearBufferuiv(B.COLOR,0,S)):(w[0]=Ce,w[1]=Be,w[2]=Ge,w[3]=ye,B.clearBufferiv(B.COLOR,0,w))}else W|=B.COLOR_BUFFER_BIT}N&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",jt,!1),Oe.dispose(),ie.dispose(),Ue.dispose(),j.dispose(),oe.dispose(),se.dispose(),xe.dispose(),te.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",So),me.removeEventListener("sessionend",bo),Bi.stop()};function ft(T){T.preventDefault(),Tl("WebGLRenderer: Context Lost."),R=!0}function qe(){Tl("WebGLRenderer: Context Restored."),R=!1;const T=H.autoReset,N=De.enabled,K=De.autoUpdate,W=De.needsUpdate,V=De.type;Re(),H.autoReset=T,De.enabled=N,De.autoUpdate=K,De.needsUpdate=W,De.type=V}function jt(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ii(T){const N=T.target;N.removeEventListener("dispose",ii),ch(N)}function ch(T){hh(T),j.remove(T)}function hh(T){const N=j.get(T).programs;N!==void 0&&(N.forEach(function(K){le.releaseProgram(K)}),T.isShaderMaterial&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,K,W,V,ae){N===null&&(N=Ut);const ue=V.isMesh&&V.matrixWorld.determinantAffine()<0,ge=ph(T,N,K,W,V);x.setMaterial(W,ue);let ye=K.index,Ce=1;if(W.wireframe===!0){if(ye=z.getWireframeAttribute(K),ye===void 0)return;Ce=2}const Be=K.drawRange,Ge=K.attributes.position;let Ee=Be.start*Ce,Je=(Be.start+Be.count)*Ce;ae!==null&&(Ee=Math.max(Ee,ae.start*Ce),Je=Math.min(Je,(ae.start+ae.count)*Ce)),ye!==null?(Ee=Math.max(Ee,0),Je=Math.min(Je,ye.count)):Ge!=null&&(Ee=Math.max(Ee,0),Je=Math.min(Je,Ge.count));const dt=Je-Ee;if(dt<0||dt===1/0)return;xe.setup(V,W,ge,K,ye);let et,tt=ee;if(ye!==null&&(et=ce.get(ye),tt=re,tt.setIndex(et)),V.isMesh)W.wireframe===!0?(x.setLineWidth(W.wireframeLinewidth*ut()),tt.setMode(B.LINES)):tt.setMode(B.TRIANGLES);else if(V.isLine){let at=W.linewidth;at===void 0&&(at=1),x.setLineWidth(at*ut()),V.isLineSegments?tt.setMode(B.LINES):V.isLineLoop?tt.setMode(B.LINE_LOOP):tt.setMode(B.LINE_STRIP)}else V.isPoints?tt.setMode(B.POINTS):V.isSprite&&tt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if($e.get("WEBGL_multi_draw"))tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const at=V._multiDrawStarts,be=V._multiDrawCounts,Ct=V._multiDrawCount,zi=ye?ce.get(ye).bytesPerElement:1,kt=j.get(W).currentProgram.getUniforms();for(let ri=0;ri<Ct;ri++)kt.setValue(B,"_gl_DrawID",ri),tt.render(at[ri]/zi,be[ri])}else if(V.isInstancedMesh)tt.renderInstances(Ee,dt,V.count);else if(K.isInstancedBufferGeometry){const at=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,be=Math.min(K.instanceCount,at);tt.renderInstances(Ee,dt,be)}else tt.render(Ee,dt)};function Mo(T,N,K,W){U!==null&&T.isNodeMaterial&&U.setObject(W,T),Ne===!0&&Te.setState(T,K,!1),T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=Dt,T.needsUpdate=!0,cn(T,N,W),T.side=Gi,T.needsUpdate=!0,cn(T,N,W),T.side=qt):cn(T,N,W)}this.compile=function(T,N,K=null){K===null&&(K=T),U!==null&&U.renderStart(T,N,K),E=Ue.get(K),E.init(N),_.push(E),K.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),T!==K&&T.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),vt=this.localClippingEnabled,Ne=Te.init(this.clippingPlanes,vt),Ne===!0&&Te.setGlobalState(this.clippingPlanes,N),U!==null&&De.render(E.state.shadowsArray,K,N);const W=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ae=V.material;if(ae)if(Array.isArray(ae))for(let ue=0;ue<ae.length;ue++){const ge=ae[ue];Mo(ge,K,N,V),W.add(ge)}else Mo(ae,K,N,V),W.add(ae)}),E=_.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(T,N,K=null){const W=this.compile(T,N,K);return new Promise(V=>{function ae(){if(W.forEach(function(ue){const ge=j.get(ue).currentProgram;(ge===void 0||ge.isReady())&&W.delete(ue)}),W.size===0){V(T);return}setTimeout(ae,10)}$e.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let pa=null;function uh(T){pa&&pa(T)}function So(){Bi.stop()}function bo(){Bi.start()}const Bi=new hc;Bi.setAnimationLoop(uh),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(T){pa=T,me.setAnimationLoop(T),T===null?Bi.stop():Bi.start()},me.addEventListener("sessionstart",So),me.addEventListener("sessionend",bo),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(T,N);const K=me.enabled===!0&&me.isPresenting===!0,W=M!==null&&(q===null||K)&&M.begin(A,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(N),N=me.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,q),E=Ue.get(T,_.length),E.init(N),E.state.textureUnits=J.getTextureUnits(),_.push(E),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),je.setFromProjectionMatrix(Mt,ui,N.reversedDepth),vt=this.localClippingEnabled,Ne=Te.init(this.clippingPlanes,vt),b=ie.get(T,C.length),b.init(),C.push(b),me.enabled===!0&&me.isPresenting===!0){const ae=A.xr.getDepthSensingMesh();ae!==null&&fa(ae,N,-1/0,A.sortObjects)}fa(T,N,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(E.state.lightsArray),A.sortObjects===!0&&b.sort(ve,Le),rt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,rt&&Oe.addToRenderList(b,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ne===!0&&Te.beginShadows();const V=E.state.shadowsArray;if(De.render(V,T,N),Ne===!0&&Te.endShadows(),(W&&M.hasRenderPass())===!1){const ae=b.opaque,ue=b.transmissive;if(E.setupLights(),N.isArrayCamera){const ge=N.cameras;if(ue.length>0)for(let ye=0,Ce=ge.length;ye<Ce;ye++){const Be=ge[ye];Eo(ae,ue,T,Be)}rt&&Oe.render(T);for(let ye=0,Ce=ge.length;ye<Ce;ye++){const Be=ge[ye];wo(b,T,Be,Be.viewport)}}else ue.length>0&&Eo(ae,ue,T,N),rt&&Oe.render(T),wo(b,T,N)}q!==null&&O===0&&(J.updateMultisampleRenderTarget(q),J.updateRenderTargetMipmap(q)),W&&M.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),xe.resetDefaultState(),G=-1,$=null,_.pop(),_.length>0?(E=_[_.length-1],J.setTextureUnits(E.state.textureUnits),Ne===!0&&Te.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?b=C[C.length-1]:b=null,U!==null&&U.renderEnd()};function fa(T,N,K,W){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLightProbeGrid)E.pushLightProbeGrid(T);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(je)){W&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);const ae=se.update(T),ue=T.material;ue.visible&&b.push(T,ae,ue,K,_t.z,null,N)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(je))){const ae=se.update(T),ue=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),_t.copy(ae.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(ue)){const ge=ae.groups;for(let ye=0,Ce=ge.length;ye<Ce;ye++){const Be=ge[ye],Ge=ue[Be.materialIndex];Ge&&Ge.visible&&b.push(T,ae,Ge,K,_t.z,Be,N)}}else ue.visible&&b.push(T,ae,ue,K,_t.z,null,N)}}const V=T.children;for(let ae=0,ue=V.length;ae<ue;ae++)fa(V[ae],N,K,W)}function wo(T,N,K,W){const{opaque:V,transmissive:ae,transparent:ue}=T;E.setupLightsView(K),Ne===!0&&Te.setGlobalState(A.clippingPlanes,K),W&&x.viewport(Y.copy(W)),V.length>0&&ln(V,N,K),ae.length>0&&ln(ae,N,K),ue.length>0&&ln(ue,N,K),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Eo(T,N,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){const Ge=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Kt(1,1,{generateMipmaps:!0,type:Ge?hi:Ht,minFilter:_i,samples:Math.max(4,L.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const V=E.state.transmissionRenderTarget[W.id],ae=W.viewport||Y;V.setSize(ae.z*A.transmissionResolutionScale,ae.w*A.transmissionResolutionScale);const ue=A.getRenderTarget(),ge=A.getActiveCubeFace(),ye=A.getActiveMipmapLevel();A.setRenderTarget(V),A.getClearColor(ne),Me=A.getClearAlpha(),Me<1&&A.setClearColor(16777215,.5),A.clear(),rt&&Oe.render(K);const Ce=A.toneMapping;A.toneMapping=oi;const Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Ne===!0&&Te.setGlobalState(A.clippingPlanes,W),ln(T,K,W),J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ee=0,Je=N.length;Ee<Je;Ee++){const dt=N[Ee],{object:et,geometry:tt,material:at,group:be}=dt;if(at.side===qt&&et.layers.test(W.layers)){const Ct=at.side;at.side=Dt,at.needsUpdate=!0,To(et,K,W,tt,at,be),at.side=Ct,at.needsUpdate=!0,Ge=!0}}Ge===!0&&(J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V))}A.setRenderTarget(ue,ge,ye),A.setClearColor(ne,Me),Be!==void 0&&(W.viewport=Be),A.toneMapping=Ce}function ln(T,N,K){const W=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ae=T.length;V<ae;V++){const ue=T[V],{object:ge,geometry:ye,group:Ce}=ue;let Be=ue.material;Be.allowOverride===!0&&W!==null&&(Be=W),ge.layers.test(K.layers)&&To(ge,N,K,ye,Be,Ce)}}function To(T,N,K,W,V,ae){U!==null&&V.isNodeMaterial&&U.setObject(T,V),T.onBeforeRender(A,N,K,W,V,ae),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,N,K,W,T,ae),V.transparent===!0&&V.side===qt&&V.forceSinglePass===!1?(V.side=Dt,V.needsUpdate=!0,A.renderBufferDirect(K,N,W,V,T,ae),V.side=Gi,V.needsUpdate=!0,A.renderBufferDirect(K,N,W,V,T,ae),V.side=qt):A.renderBufferDirect(K,N,W,V,T,ae),T.onAfterRender(A,N,K,W,V,ae)}function cn(T,N,K){N.isScene!==!0&&(N=Ut);const W=j.get(T),V=E.state.lights,ae=E.state.shadowsArray,ue=V.state.version,ge=le.getParameters(T,V.state,ae,N,K,E.state.lightProbeGridArray),ye=le.getProgramCacheKey(ge);let Ce=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;const Be=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=oe.get(T.envMap||W.environment,Be),W.envMapRotation=W.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ce===void 0&&(T.addEventListener("dispose",ii),Ce=new Map,W.programs=Ce);let Ge=Ce.get(ye);if(Ge!==void 0){if(W.currentProgram===Ge&&W.lightsStateVersion===ue)return Ro(T,ge),Ge}else ge.uniforms=le.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,K,ge),T.onBeforeCompile(ge,A),Ge=le.acquireProgram(ge,ye),Ce.set(ye,Ge),W.uniforms=ge.uniforms;const Ee=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=Te.uniform),Ro(T,ge),W.needsLights=mh(T),W.lightsStateVersion=ue,W.needsLights&&(Ee.ambientLightColor.value=V.state.ambient,Ee.lightProbe.value=V.state.probe,Ee.sunLights.value=V.state.sun,Ee.sunLightShadows.value=V.state.sunShadow,Ee.directionalLights.value=V.state.directional,Ee.directionalLightShadows.value=V.state.directionalShadow,Ee.spotLights.value=V.state.spot,Ee.spotLightShadows.value=V.state.spotShadow,Ee.rectAreaLights.value=V.state.rectArea,Ee.ltc_1.value=V.state.rectAreaLTC1,Ee.ltc_2.value=V.state.rectAreaLTC2,Ee.pointLights.value=V.state.point,Ee.pointLightShadows.value=V.state.pointShadow,Ee.hemisphereLights.value=V.state.hemi,Ee.sunShadowMatrix.value=V.state.sunShadowMatrix,Ee.sunShadowCascade.value=V.state.sunShadowCascade,Ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ee.spotLightMatrix.value=V.state.spotLightMatrix,Ee.spotLightMap.value=V.state.spotLightMap,Ee.pointShadowMatrix.value=V.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=Ge,W.uniformsList=null,Ge}function Ao(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=ra.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Ro(T,N){const K=j.get(T);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function dh(T,N){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;y.setFromMatrixPosition(N.matrixWorld);for(let K=0,W=T.length;K<W;K++){const V=T[K];if(V.texture!==null&&V.boundingBox.containsPoint(y))return V}return null}function ph(T,N,K,W,V){N.isScene!==!0&&(N=Ut),J.resetTextureUnits();const ae=N.fog,ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,ge=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:He.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ce=oe.get(W.envMap||ue,ye),Be=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ge=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!K.morphAttributes.position,Je=!!K.morphAttributes.normal,dt=!!K.morphAttributes.color;let et=oi;W.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(et=A.toneMapping);const tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,at=tt!==void 0?tt.length:0,be=j.get(W),Ct=E.state.lights;if(Ne===!0&&(vt===!0||T!==$)){const Qe=T===$&&W.id===G;Te.setState(W,T,Qe)}let zi=!1;W.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Ct.state.version||be.outputColorSpace!==ge||V.isBatchedMesh&&be.batching===!1||!V.isBatchedMesh&&be.batching===!0||V.isBatchedMesh&&be.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&be.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&be.instancing===!1||!V.isInstancedMesh&&be.instancing===!0||V.isSkinnedMesh&&be.skinning===!1||!V.isSkinnedMesh&&be.skinning===!0||V.isInstancedMesh&&be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&be.instancingMorph===!1&&V.morphTexture!==null||be.envMap!==Ce||W.fog===!0&&be.fog!==ae||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Te.numPlanes||be.numIntersection!==Te.numIntersection)||be.vertexAlphas!==Be||be.vertexTangents!==Ge||be.morphTargets!==Ee||be.morphNormals!==Je||be.morphColors!==dt||be.toneMapping!==et||be.morphTargetsCount!==at||!!be.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(zi=!0):(zi=!0,be.__version=W.version);let kt=be.currentProgram;zi===!0&&(kt=cn(W,N,V),U&&W.isNodeMaterial&&U.onUpdateProgram(W,kt,be));let ri=!1,Ai=!1,ir=!1;const Ze=kt.getUniforms(),ot=be.uniforms;if(x.useProgram(kt.program)&&(ri=!0,Ai=!0,ir=!0),W.id!==G&&(G=W.id,Ai=!0),be.needsLights){const Qe=dh(E.state.lightProbeGridArray,V);be.lightProbeGrid!==Qe&&(be.lightProbeGrid=Qe,Ai=!0)}if(ri||$!==T){x.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ze.setValue(B,"projectionMatrix",T.projectionMatrix),Ze.setValue(B,"viewMatrix",T.matrixWorldInverse);const Qe=Ze.map.cameraPosition;Qe!==void 0&&Qe.setValue(B,ht.setFromMatrixPosition(T.matrixWorld)),L.logarithmicDepthBuffer&&Ze.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ze.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Ai=!0,ir=!0)}if(be.needsLights&&(Ct.state.sunShadowMap.length>0&&Ze.setValue(B,"sunShadowMap",Ct.state.sunShadowMap,J),Ct.state.directionalShadowMap.length>0&&Ze.setValue(B,"directionalShadowMap",Ct.state.directionalShadowMap,J),Ct.state.spotShadowMap.length>0&&Ze.setValue(B,"spotShadowMap",Ct.state.spotShadowMap,J),Ct.state.pointShadowMap.length>0&&Ze.setValue(B,"pointShadowMap",Ct.state.pointShadowMap,J)),V.isSkinnedMesh){Ze.setOptional(B,V,"bindMatrix"),Ze.setOptional(B,V,"bindMatrixInverse");const Qe=V.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ze.setValue(B,"boneTexture",Qe.boneTexture,J))}V.isBatchedMesh&&(Ze.setOptional(B,V,"batchingTexture"),Ze.setValue(B,"batchingTexture",V._matricesTexture,J),Ze.setOptional(B,V,"batchingIdTexture"),Ze.setValue(B,"batchingIdTexture",V._indirectTexture,J),Ze.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&Ze.setValue(B,"batchingColorTexture",V._colorsTexture,J));const Ri=K.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&k.update(V,K,kt),(Ai||be.receiveShadow!==V.receiveShadow)&&(be.receiveShadow=V.receiveShadow,Ze.setValue(B,"receiveShadow",V.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(ot.envMapIntensity.value=N.environmentIntensity),ot.dfgLUT!==void 0&&(ot.dfgLUT.value=A0()),Ai){if(Ze.setValue(B,"toneMappingExposure",A.toneMappingExposure),be.needsLights&&fh(ot,ir),ae&&W.fog===!0&&Se.refreshFogUniforms(ot,ae),Se.refreshMaterialUniforms(ot,W,Q,Z,E.state.transmissionRenderTarget[T.id]),be.needsLights&&be.lightProbeGrid){const Qe=be.lightProbeGrid;ot.probesSH.value=Qe.texture,ot.probesMin.value.copy(Qe.boundingBox.min),ot.probesMax.value.copy(Qe.boundingBox.max),ot.probesResolution.value.copy(Qe.resolution)}ra.upload(B,Ao(be),ot,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ra.upload(B,Ao(be),ot,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ze.setValue(B,"center",V.center),Ze.setValue(B,"modelViewMatrix",V.modelViewMatrix),Ze.setValue(B,"normalMatrix",V.normalMatrix),Ze.setValue(B,"modelMatrix",V.matrixWorld),W.uniformsGroups!==void 0){const Qe=W.uniformsGroups;for(let Lr=0,rr=Qe.length;Lr<rr;Lr++){const Lo=Qe[Lr];te.update(Lo,kt),te.bind(Lo,kt)}}return kt}function fh(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function mh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,N,K){const W=j.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),j.get(T.texture).__webglTexture=N,j.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){const K=j.get(T);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,K=0){q=T,F=N,O=K;let W=null,V=!1,ae=!1;if(T){const ue=j.get(T);if(ue.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(B.FRAMEBUFFER,ue.__webglFramebuffer),Y.copy(T.viewport),fe.copy(T.scissor),de=T.scissorTest,x.viewport(Y),x.scissor(fe),x.setScissorTest(de),G=-1;return}else if(ue.__webglFramebuffer===void 0)J.setupRenderTarget(T);else if(ue.__hasExternalTextures)J.rebindTextures(T,j.get(T.texture).__webglTexture,j.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ce=T.depthTexture;if(ue.__boundDepthTexture!==Ce){if(Ce!==null&&j.has(Ce)&&(T.width!==Ce.image.width||T.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(T)}}const ge=T.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ae=!0);const ye=j.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ye[N])?W=ye[N][K]:W=ye[N],V=!0):T.samples>0&&J.useMultisampledRTT(T)===!1?W=j.get(T).__webglMultisampledFramebuffer:Array.isArray(ye)?W=ye[K]:W=ye,Y.copy(T.viewport),fe.copy(T.scissor),de=T.scissorTest}else Y.copy(_e).multiplyScalar(Q).floor(),fe.copy(Ae).multiplyScalar(Q).floor(),de=Ye;if(K!==0&&(W=I),x.bindFramebuffer(B.FRAMEBUFFER,W)&&x.drawBuffers(T,W),x.viewport(Y),x.scissor(fe),x.setScissorTest(de),V){const ue=j.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,ue.__webglTexture,K)}else if(ae){const ue=N;for(let ge=0;ge<T.textures.length;ge++){const ye=j.get(T.textures[ge]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ge,ye.__webglTexture,K,ue)}}else if(T!==null&&K!==0){const ue=j.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ue.__webglTexture,K)}G=-1};function Co(T){const N=j.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=L.textureFormatReadable(T.format),N.__typeReadable=L.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,K,W,V,ae,ue,ge=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){x.bindFramebuffer(B.FRAMEBUFFER,ye);try{const Ce=T.textures[ge],Be=Ce.format,Ge=Ce.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);const Ee=Co(Ce);if(Ee.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-W&&K>=0&&K<=T.height-V&&B.readPixels(N,K,W,V,pe.convert(Be),pe.convert(Ge),ae)}finally{const Ce=q!==null?j.get(q).__webglFramebuffer:null;x.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,N,K,W,V,ae,ue,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=j.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye)if(N>=0&&N<=T.width-W&&K>=0&&K<=T.height-V){x.bindFramebuffer(B.FRAMEBUFFER,ye);const Ce=T.textures[ge],Be=Ce.format,Ge=Ce.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);const Ee=Co(Ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,ae.byteLength,B.STREAM_READ),B.readPixels(N,K,W,V,pe.convert(Be),pe.convert(Ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const dt=q!==null?j.get(q).__webglFramebuffer:null;x.bindFramebuffer(B.FRAMEBUFFER,dt);const et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ju(B,et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Je),B.deleteSync(et),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,K=0){const W=Math.pow(2,-K),V=Math.floor(T.image.width*W),ae=Math.floor(T.image.height*W),ue=N!==null?N.x:0,ge=N!==null?N.y:0;J.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,ue,ge,V,ae),x.unbindTexture()},this.copyTextureToTexture=function(T,N,K=null,W=null,V=0,ae=0){let ue,ge,ye,Ce,Be,Ge,Ee,Je,dt;const et=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(K!==null)ue=K.max.x-K.min.x,ge=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Ce=K.min.x,Be=K.min.y,Ge=K.isBox3?K.min.z:0;else{const ot=Math.pow(2,-V);ue=Math.floor(et.width*ot),ge=Math.floor(et.height*ot),T.isDataArrayTexture?ye=et.depth:T.isData3DTexture?ye=Math.floor(et.depth*ot):ye=1,Ce=0,Be=0,Ge=0}W!==null?(Ee=W.x,Je=W.y,dt=W.z):(Ee=0,Je=0,dt=0);const tt=pe.convert(N.format),at=pe.convert(N.type);let be;N.isData3DTexture?(J.setTexture3D(N,0),be=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(J.setTexture2DArray(N,0),be=B.TEXTURE_2D_ARRAY):(J.setTexture2D(N,0),be=B.TEXTURE_2D),x.activeTexture(B.TEXTURE0),x.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),x.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),x.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);const Ct=x.getParameter(B.UNPACK_ROW_LENGTH),zi=x.getParameter(B.UNPACK_IMAGE_HEIGHT),kt=x.getParameter(B.UNPACK_SKIP_PIXELS),ri=x.getParameter(B.UNPACK_SKIP_ROWS),Ai=x.getParameter(B.UNPACK_SKIP_IMAGES);x.pixelStorei(B.UNPACK_ROW_LENGTH,et.width),x.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et.height),x.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),x.pixelStorei(B.UNPACK_SKIP_ROWS,Be),x.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);const ir=T.isDataArrayTexture||T.isData3DTexture,Ze=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const ot=j.get(T),Ri=j.get(N),Qe=j.get(ot.__renderTarget),Lr=j.get(Ri.__renderTarget);x.bindFramebuffer(B.READ_FRAMEBUFFER,Qe.__webglFramebuffer),x.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lr.__webglFramebuffer);for(let rr=0;rr<ye;rr++)ir&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(T).__webglTexture,V,Ge+rr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(N).__webglTexture,ae,dt+rr)),B.blitFramebuffer(Ce,Be,ue,ge,Ee,Je,ue,ge,B.DEPTH_BUFFER_BIT,B.NEAREST);x.bindFramebuffer(B.READ_FRAMEBUFFER,null),x.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||j.has(T)){const ot=j.get(T),Ri=j.get(N);x.bindFramebuffer(B.READ_FRAMEBUFFER,P),x.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let Qe=0;Qe<ye;Qe++)ir?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ot.__webglTexture,V,Ge+Qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ot.__webglTexture,V),Ze?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ri.__webglTexture,ae,dt+Qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ri.__webglTexture,ae),V!==0?B.blitFramebuffer(Ce,Be,ue,ge,Ee,Je,ue,ge,B.COLOR_BUFFER_BIT,B.NEAREST):Ze?B.copyTexSubImage3D(be,ae,Ee,Je,dt+Qe,Ce,Be,ue,ge):B.copyTexSubImage2D(be,ae,Ee,Je,Ce,Be,ue,ge);x.bindFramebuffer(B.READ_FRAMEBUFFER,null),x.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ze?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(be,ae,Ee,Je,dt,ue,ge,ye,tt,at,et.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(be,ae,Ee,Je,dt,ue,ge,ye,tt,et.data):B.texSubImage3D(be,ae,Ee,Je,dt,ue,ge,ye,tt,at,et):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ae,Ee,Je,ue,ge,tt,at,et.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ae,Ee,Je,et.width,et.height,tt,et.data):B.texSubImage2D(B.TEXTURE_2D,ae,Ee,Je,ue,ge,tt,at,et);x.pixelStorei(B.UNPACK_ROW_LENGTH,Ct),x.pixelStorei(B.UNPACK_IMAGE_HEIGHT,zi),x.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),x.pixelStorei(B.UNPACK_SKIP_ROWS,ri),x.pixelStorei(B.UNPACK_SKIP_IMAGES,Ai),ae===0&&N.generateMipmaps&&B.generateMipmap(be),x.unbindTexture()},this.initRenderTarget=function(T){j.get(T).__webglFramebuffer===void 0&&J.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?J.setTextureCube(T,0):T.isData3DTexture?J.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?J.setTexture2DArray(T,0):J.setTexture2D(T,0),x.unbindTexture()},this.resetState=function(){F=0,O=0,q=null,x.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}const ho=32,C0=r=>-10-r,zc=8,L0=.15,P0=34,U0=.17,D0=220;function I0(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const s=-10-i[a*3+2];if(s<0)continue;const o=e[s]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[c,l,d]=[t[a*3],t[a*3+1],t[a*3+2]],[h,u,p,f]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],v=f>5e5,g=f!==0&&!v,m=g?Math.hypot(c-h,l-u):0,[S,w]=g?[h,u]:[c,l];o.x0=Math.min(o.x0,S-m),o.x1=Math.max(o.x1,S+m),o.y0=Math.min(o.y0,w-m),o.y1=Math.max(o.y1,w+m),o.h=Math.max(o.h,d+(v?Math.max(0,p):0))}return e}const N0=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),aa=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},O0=240,sa=10;class F0{shown=new Float32Array(ho).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,ho),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,s={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const l of[e.x0,e.x1])for(const d of[t-a,t+a])for(const h of[0,e.h]){const u=i.project(l,d,h);s.x0=Math.min(s.x0,u.x),s.x1=Math.max(s.x1,u.x),s.y0=Math.min(s.y0,u.y),s.y1=Math.max(s.y1,u.y)}const o=Math.min(s.x0,n.width-s.x1);let c=aa(0,n.height*U0,s.y1);for(const l of this.taken){const d=l.y1-l.y0>100?n.height*L0:P0;c=Math.min(c,aa(zc,zc+d,N0(s,l)))}return c*=n.width>=1024?aa(-30,4,o):aa(-2,10,o),{box:s,free:c}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const s=e.top-300;this.stays=this.bounds.map(o=>{const c=[];for(let d=s;d<=e.bottom+300;d+=sa){const h=this.at(o,d,e,t);c.push(h.box.y1>0&&h.box.y0<t.height?h.free:0)}let l=[0,0];for(let d=0;d<c.length;d++){let h=d;for(;c[h]>.3;)h++;h-d>l[1]-l[0]&&(l=[d,h]),d=h}if((l[1]-l[0])*sa<O0)return[0,0];for(;l[0]>0&&c[l[0]]>0&&c[l[0]-1]<=c[l[0]];)l[0]--;for(;l[1]<c.length-1&&c[l[1]]>0&&c[l[1]+1]<=c[l[1]];)l[1]++;return[s+l[0]*sa,s+l[1]*sa]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const s=this.fresh?1:1-Math.exp(-a/D0);this.fresh=!1,this.bounds.forEach((o,c)=>{const l=(o.y0+o.y1)/2-t,[d,h]=this.stays[c];if(l<=d||l>=h){this.boxes[c]=null,this.shown[c]=0;return}const{box:u,free:p}=this.at(o,l,e,i);this.boxes[c]=u;const f=this.wire.some(v=>v.x>u.x0-10&&v.x<u.x1+10&&v.y>u.y0-10&&v.y<u.y1+10);this.shown[c]=Math.min(p,this.shown[c]+((f?0:p)-this.shown[c])*s)})}}class k0{position=[];uv=[];shade=[];seed=[];vertex(e,t,i,n,a,s,o,c){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(s,o),this.seed.push(c[0],c[1],c[2])}geometry(){const e=new Pt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("uv",new nt(new Float32Array(this.uv),2)),e.setAttribute("shade",new nt(new Float32Array(this.shade),2)),e.setAttribute("seed",new nt(new Float32Array(this.seed),3)),e}}class B0{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;thing(e,t){this.seed=[e,t,C0(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const s of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s,e[2]+(t[2]-e[2])*s),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Pt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("alpha",new nt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new nt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new nt(new Float32Array(this.spins),4)),e}}const z0=(r,e)=>.44+.2*e-.18*r;function H0(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let s=0;s<=i&&i;s++){const o=s/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let s=1;s<=a;s++)t.push({y:e+n*s/a,inset:0});for(let s=1;s<=i;s++){const o=s/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function V0(r,e,t,i,n){const a=[t.cy,t.delay,n],s=[a[0],a[1],-1],o=H0(t,t.r),c=t.x-i,l=c+t.w,{top:d,base:h}=t,u=t.x+t.w/2,p=t.y+t.h/2,f=[...o.map(({y:m,inset:S})=>[l-S,t.y+m]),...o.toReversed().map(({y:m,inset:S})=>[c+S,t.y+m])];for(let m=0;m+1<o.length;m++){const S=o[m],w=o[m+1],y=[[c+S.inset,t.y+S.y],[c+w.inset,t.y+w.y],[l-w.inset,t.y+w.y],[l-S.inset,t.y+S.y]];for(const b of[0,1,2,0,2,3])r.vertex(y[b][0],y[b][1],d,y[b][0],y[b][1],1,1,a)}for(let m=0;m<f.length;m++){const[S,w]=f[m],[y,b]=f[(m+1)%f.length],E=Math.hypot(y-S,b-w);if(E<.01)continue;const C=z0((b-w)/E,-(y-S)/E),_=R=>R+Math.sign(u-i-R)*Math.min(3,Math.abs(u-i-R)),M=R=>R+Math.sign(p-R)*Math.min(3,Math.abs(p-R)),A=[[S,w,d],[S,w,h],[y,b,h],[y,b,d]];for(const R of[0,1,2,0,2,3]){const[U,I,P]=A[R];r.vertex(U,I,P,_(U),M(I),C*(P===h?.72:1),1,P===h?s:a)}}e.seed=a;const v=t.top-t.base>5,g=(m,S)=>e.path(f.map(([w,y])=>[w,y,m]),!0,S);if(g(d,v?.42:.3),v){e.seed=s,g(h,.2),e.seed=a;for(const m of[c+t.r*.3,l-t.r*.3])e.segment([m,t.y+t.h-t.r*.3,h],[m,t.y+t.h-t.r*.3,d],.3)}}const Hc=9,G0=.16;function W0(r,e){const t=r.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*G0)+2:2})).sort((o,c)=>c.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,c)=>o+(c.cut.op.w+c.pad*2)*(c.cut.op.h+c.pad*2),0))*1.3));let[n,a,s]=[1,1,0];for(const o of t){const[c,l]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];n+c+1>i&&n>1&&([n,a,s]=[1,a+s+1,0]),[o.x,o.y]=[n,a],n+=c+1,s=Math.max(s,l)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+s+1)}}function X0(r,e,t){const i=[],n=[],a=[],s=[];for(let c=-1;c<Hc;c++){const l=c<0?-1:(c+1)/Hc;for(const{cut:d,x:h,y:u,pad:p}of r.items){const{op:f}=d;if(d.lift<2.6&&c>=0&&c%3!==2)continue;const[v,g]=[f.x-p-e,f.x+f.w+p-e],m=f.h+p*2,S=Math.max(1,Math.ceil(m/22)),w=d.on?.top??0,y=t(d);for(let b=0;b<S;b++){const[E,C]=[m*b/S,m*(b+1)/S];for(const[_,M]of[[0,E],[0,C],[1,C],[0,E],[1,C],[1,E]])i.push(_?g:v,f.y-p+M,d.lift),n.push((h+(_?f.w+p*2:0))/r.w,(u+M)/r.h),a.push(d.cy,d.delay,y),s.push(w,l)}}}const o=new Pt;return o.setAttribute("position",new nt(new Float32Array(i),3)),o.setAttribute("uv",new nt(new Float32Array(n),2)),o.setAttribute("seed",new nt(new Float32Array(a),3)),o.setAttribute("slab",new nt(new Float32Array(s),2)),o}const Xt=121,oa=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),uo=r=>r*r*(3-2*r);class j0{table=new Float32Array(Xt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(Xt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),s=y=>t.lean*(1-uo(oa(y)));let o=0;const c=400;for(let y=0;y<c;y++)o+=Math.sin(s((y+.5)/c))/c;const l=(n-a)/o;let d=-e.height/2*(1-n/i),h=n;const u=l/c,p=e.height*(.5-t.anchor);let f=-1,v=-1;for(let y=0;y<c*3&&v<0;y++){const b=s((y+.5)/c);d+=Math.cos(b)*u,h-=Math.sin(b)*u;const E=d*i/(i-h);f<0&&E>=p&&(f=(y+1)*u,this.rest={y:d,z:h}),E>=e.height/2&&(v=(y+1)*u)}v<0&&(v=c*3*u),this.bottom=f,this.top=f-v;const g=Math.min(this.top-160,-e.height*.7),m=Math.max(this.bottom+320,e.height*.7);this.start=g,this.step=(m-g)/(Xt-1);for(let y=0;y<Xt;y++)this.lean[y]=s((f-(g+y*this.step))/l);this.bend(1);const{yaw:S,pitch:w}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:S,pitch:w}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(Xt-1),s=h=>{const u=h*i/a;return this.lean[h]*uo(oa(e*1.35-u*.35))},o=uo(oa(e)),c=Math.round(-n/i),l=c*i+n,d=s(c);t[c*3]=this.rest.y*o-Math.cos(d)*l,t[c*3+1]=this.rest.z*o+Math.sin(d)*l,t[c*3+2]=d;for(const h of[1,-1])for(let u=c+h;u>=0&&u<Xt;u+=h){const p=s(u),f=(p+t[(u-h)*3+2])/2;t[u*3]=t[(u-h)*3]-Math.cos(f)*i*h,t[u*3+1]=t[(u-h)*3+1]+Math.sin(f)*i*h,t[u*3+2]=p}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(Xt-2,Math.max(0,Math.floor(n))),s=n-a,o=this.table,c=o[a*3+2]+(o[a*3+5]-o[a*3+2])*oa(s),l=o[a*3]+(o[a*3+3]-o[a*3])*s+Math.sin(c)*i;let d=o[a*3+1]+(o[a*3+4]-o[a*3+1])*s+Math.cos(c)*i;const h=e*Math.cos(this.yaw)+d*Math.sin(this.yaw);d=-e*Math.sin(this.yaw)+d*Math.cos(this.yaw);const u=l*Math.cos(this.pitch)-d*Math.sin(this.pitch);d=l*Math.sin(this.pitch)+d*Math.cos(this.pitch);const p=this.distance,f=p/Math.max(1,p-d);return{x:this.view.width/2+h*f,y:this.view.height/2-u*f,scale:f}}unproject(e,t,i=0){let n=0,a=0;for(let s=0;s<3;s++){let o=this.start,c=this.start+this.step*(Xt-1);for(let h=0;h<24;h++)a=(o+c)/2,this.project(n,a,i).y<t?o=a:c=a;const l=this.project(0,a,i),d=(this.project(100,a,i).x-l.x)/100;n=(e-l.x)/(d||1)}return{x:n,s:a}}}function q0(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?67:60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const po=6,Qi=`
  #define HOVER 2.2
  #define HOVERS ${po}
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
`,$0=`
  uniform float uTime;
  uniform float uThings[${ho}];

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
`,Vc=`${Qi}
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
`,Rr=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,Gc=`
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
  ${Rr}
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
`,fo=`${Qi}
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
`,mo=`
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
  ${Rr}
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
`,K0=`${Qi}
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
`,Y0=`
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
  ${Rr}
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
`,J0=`${Qi}${$0}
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
`,Z0=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Rr}
  void main() {
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,la=12,Q0=26,ev=`${Qi}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,tv=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${la}];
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
    for (int i = 0; i < ${la}; i++) {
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
`,iv=`${Qi}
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
`,rv=`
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
  ${Rr}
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
`,nv=`${Qi}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,av=`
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
  ${Rr}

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
`,Cr=Math.PI*2,er=(r,e)=>Array.from({length:r},(t,i)=>e(i));class sv{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,s,o=.5){const c=h=>[[e-n/2,t-a/2,h],[e+n/2,t-a/2,h],[e+n/2,t+a/2,h],[e-n/2,t+a/2,h]],[l,d]=[c(i),c(i+s)];this.poly(l,!0,o*.7),this.poly(d,!0,o),l.forEach((h,u)=>this.line(h,d[u],o))}circle(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t+Math.sin(c/a*6.28318)*n,i]),!0,s)}disc(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t,i+Math.sin(c/a*6.28318)*n]),!0,s)}label(e,t,i,n,a=0){const[s,o,c]=this.to([t,i,n]);this.labels.push({text:e,x:s,y:o,h:c,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const s of[n,a])this.line([t-4,i,s],[t+4,i,s],.35);this.label(e,t+8,i,(n+a)/2,1)}}function ov(r,e,t=5){return r.flatMap(([i,n],a)=>{const[s,o]=r[(a+r.length-1)%r.length],[c,l]=r[(a+1)%r.length],d=Math.hypot(s-i,o-n),h=Math.hypot(c-i,l-n),u=Math.min(e,d/2)/d,p=Math.min(e,h/2)/h;return er(t+1,f=>{const v=f/t,g=1-v;return[i+(s-i)*u*g*g+(c-i)*p*v*v,n+(o-n)*u*g*g+(l-n)*p*v*v]})})}const lv=(r,e)=>er(r,t=>[Math.cos((t+.5)/r*Cr)*e,Math.sin((t+.5)/r*Cr)*e]);function Wc(r){const e=(i,n,a)=>{for(let s=0;s<n;s++){const o=s/n*6.28318+.3;r.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const s=-.9+a/15*1.8;return[Math.cos(s)*i,0,74+Math.sin(s)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function Xc(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function jc(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let s=0;s<6;s++){const o=ov(lv(4,a*(1-s*.15)),24*(1-s*.12),7);r.poly(o.map(([c,l])=>[c*i-l*n,c*n+l*i,10+e*27]),!0,s?.34-s*.035:.9)}}}function qc(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function $c(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,s=[Math.cos(a)*n,Math.sin(a)*n,i],o=l=>[s[0]*l,s[1]*l,98+s[2]*l],c=62+7*Math.sin(t*1.7);r.line(o(30),o(c),.2),r.line(o(c),o(c+3.5),1)}r.poly(er(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function cv(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const s of[-1,1]){for(let o=0;o<=e.height;o+=50){const c=o%500===0?13:o%100===0?7:4;r.segment([s*(t+5),o,0],[s*(t+5+c),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,c)=>{let l=n+c*170;for(;l<a;){const d=520+(l*7+c*131)%460;r.segment([s*(t+o),l,0],[s*(t+o),Math.min(a,l+d),0],.15-c*.025),l+=d+180+l*3%160}});for(let o=n;o<a;o+=100)r.segment([s*(t+34),o,0],[s*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function Kc(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(er(56,i=>{const n=i/56*Cr;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function Yc(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(er(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function hv(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const f=document.createElementNS(i,"path");f.setAttribute("d",e),a.append(f),document.body.append(a),n=[f]}else{const f=t.querySelector(e);n=[...(f?.closest("svg")??f?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const s=[];for(const f of n.slice(0,24)){const v=f.getTotalLength();if(!v)continue;const g=Math.min(260,Math.max(24,Math.round(v/2))),m=v/g;let S=[];for(let w=0;w<=g;w++){const y=f.getPointAtLength(w*m),b=S[S.length-1];b&&Math.hypot(y.x-b[0],y.y-b[1])>m*1.6&&(s.push(S),S=[]),S.push([y.x,y.y])}s.push(S)}a.remove();const o=s.flat();if(!o.length)return;const[c,l]=[Math.min(...o.map(f=>f[0])),Math.max(...o.map(f=>f[0]))],[d,h]=[Math.min(...o.map(f=>f[1])),Math.max(...o.map(f=>f[1]))],u=112/Math.max(l-c,h-d,.001);r.swaying(.5,66);const p=11;for(let f=0;f<p;f++){const v=(f/(p-1)-.5)*40,g=f===0||f===p-1?.85:.26;for(const m of s)m.length>2&&r.poly(m.map(([S,w])=>[(S-(c+l)/2)*u,v,(h-w)*u+14]),!0,g)}}function Jc(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*Cr*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly(er(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function Zc(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Cr;r.poly(er(150,i=>{const n=i/150*Cr,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Qc=r=>{qc(r,-30,0),qc(r,44,-26)},uv={layers:jc,burst:$c,blossom:Wc,pixels:Xc,rings:Kc,wave:Yc,drums:Qc,helix:Jc,knot:Zc};function dv(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],cv(r,e,n,t);const s=new sv(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:d,at:h,side:u,from:p},f)=>{const v=e.find(h);if(!v)return void e.remarks.push(`shape "${d}": nothing matches ${h}`);const g=u==="left"||!u&&f%2===0?-1:1;s.place(g*a,v.y+Math.min(v.h/2,260),g,g>0?.3:0),d==="logo"?hv(s,p??"header svg",document):uv[d]?.(s)}),s.labels;const o=[jc,Wc,Kc,Qc,Zc],c=[$c,Yc,Jc,Xc],l=(d,h,u,p)=>{const f=e.height-160-u,v=Math.min(d.length,Math.floor(f/p)+1),g=Math.max(p,f/Math.max(1,d.length-.5));for(let m=0;m<v;m++){let S=u+m*g;for(;e.notes.some(w=>w.side===h&&S>w.y-90&&S<w.y+210)&&S<e.height;)S+=30;if(m&&S>e.height-100)break;s.place(h*a,S,h,h>0?.3:0),d[m](s)}};return l(o,1,460,t?900:720),l(c,-1,900,t?1100:860),s.labels}const eh=1500,Ti=6,th=2,ih=2,pv=4,fv=60;let rh=0;const nh=new WeakMap,mv=r=>nh.get(r)??(nh.set(r,++rh),rh);class gv{constructor(e,t){this.renderer=e,this.pictures=t}renderer;pictures;all=[];build(e,t,i){const n=new Map(this.all.map(c=>[c.key,c]));this.all=[];const a=e.width/2,s=new Set(e.solids),o=new Set(e.cuts.map(c=>c.op));e.ops.forEach((c,l)=>{const{mover:d}=c;if(!d)return;let h=d.on;for(;h&&!s.has(h);)h=h.on;const u=Math.max(0,d.box.x),p={...d.box,x:u,w:Math.min(e.width,d.box.x+d.box.w)-u};if(p.w<ih||p.h<ih)return;this.add(n,d,h,p,d.ops,d.masks,t,a,i);const f=e.ops.slice(l+1).filter(v=>!v.mover&&v.alpha>.02&&!o.has(v)&&Or(v,p)&&!e.solids.some(g=>g!==h&&g.top>(h?.top??0)&&v.x>=g.x-1&&v.y>=g.y-1&&v.x+v.w<=g.x+g.w+1&&v.y+v.h<=g.y+g.h+1));f.length&&this.add(n,null,h,p,f,void 0,t,a,i)});for(const c of n.values())this.drop(c);return this.all.flatMap(c=>c.chunks.map(l=>l.mesh))}add(e,t,i,n,a,s,o,c,l){const d=t?.again,h=t&&!d?{x:Math.min(...a.map(y=>y.x)),y:Math.min(...a.map(y=>y.y)),r:Math.max(...a.map(y=>y.x+y.w)),b:Math.max(...a.map(y=>y.y+y.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};t&&!d&&([h.r,h.b]=[Math.min(h.r,h.x+14e3),Math.min(h.b,h.y+6e3)]);const u=`${t?"on":"over"} ${Object.values(n)} ${JSON.stringify(s??0)} ${d?`part ${mv(t.element)}`:l(a)}`,p=e.get(u);e.delete(u);const f={key:u,mover:t,box:n,ops:a,chunks:[],fade:p?.fade??null,stale:p?.stale??!1,next:p?.next??0,news:p?.news??0};p&&(p.fade=null),!f.fade&&s?.length&&(f.fade=this.fade(n,s));const v={...o,uBox:{value:new it(n.x-c,n.y,n.w,n.h)},uStand:{value:new it(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},uShift:{value:new Ve},uFade:{value:f.fade},uFaded:{value:f.fade?1:0},uNear:{value:t?3e-5:4e-5}},[g,m]=d?[1,1]:[Math.max(1,Math.ceil((h.r-h.x)/eh)),Math.max(1,Math.ceil((h.b-h.y)/eh))],[S,w]=[(h.r-h.x)/g,(h.b-h.y)/m];for(let y=0;y<m;y++)for(let b=0;b<g;b++){const E={x:h.x+b*S,y:h.y+y*w,w:S,h:w},C=p?.chunks[f.chunks.length],_=C?.map??null;C&&(C.map=null);const M=new to({glslVersion:An,vertexShader:iv,fragmentShader:rv,side:qt,transparent:!0,depthWrite:!1,blending:Ua,blendEquation:Pi,blendSrc:zr,blendDst:or,blendSrcAlpha:zr,blendDstAlpha:or,uniforms:{...v,uMap:{value:_},uArea:{value:new it(E.x-c,E.y,E.w,E.h)},uPad:{value:Ti}}}),A=new ei(vv(n,c),M);A.frustumCulled=!1,A.renderOrder=t?3.5:3.6,f.chunks.push({area:E,map:_,mesh:A})}this.all.push(f)}update(e,t){for(const i of this.all){const{box:n,mover:a}=i,s=Math.max(0,e-n.y-n.h,n.y-t);if(s>500){if(s>4e3)for(const c of i.chunks)this.empty(c);for(const c of i.chunks)c.mesh.visible=!1;continue}if(a?.again){this.renew(i);continue}const o=a?.element.isConnected&&ma(a.element)||null;for(const c of i.chunks){const{area:l,mesh:d}=c,{uniforms:h}=d.material;o&&h.uShift.value.set(o.x,o.y);const u=h.uShift.value,p=f=>l.x+u.x<n.x+n.w+f&&l.x+l.w+u.x>n.x-f&&l.y+u.y<n.y+n.h+f&&l.y+l.h+u.y>n.y-f;(!c.map||i.stale)&&p(400)&&this.paint(i,c),d.visible=!!c.map&&p(0)}i.stale=!1}}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>fv||!Nh(t.element)))return;const{ops:a,x:s,y:o}=t.again();if(a.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>Go(t.element)),e.next=n+30,i.map))return Go(t.element);const{box:c,at:l}=t,d={x:c.x-Ti,y:c.y-Ti,w:c.w+Ti*2,h:c.h+Ti*2},h=Math.min(th,4096/d.w,4096/d.h),u=i.map?.image??go(d,h),p=vo(u,d);p.clearRect(d.x,d.y,d.w,d.h),p.translate(l.x-s,l.y-o);for(const v of a)sr(p,v,h,this.pictures);i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(u,!0),i.mesh.visible=!0;const f=performance.now();e.next=Math.max(e.next,f+(f-n)*pv-14)}late(e){for(const t of this.all)Ur(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const{area:i}=t,n={x:i.x-Ti,y:i.y-Ti,w:i.w+Ti*2,h:i.h+Ti*2},a=Math.min(th,4096/n.w,4096/n.h),s=go(n,a),o=vo(s,n);for(const c of e.ops)Or(c,n)&&sr(o,c,a,this.pictures);t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=go(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return sr(vo(n,e),a,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new tc(e);return i.generateMipmaps=!0,i.minFilter=_i,i.magFilter=xt,i.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.map=null}drop(e){e.fade?.dispose();for(const t of e.chunks)this.empty(t),t.mesh.geometry.dispose(),t.mesh.material.dispose()}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function go(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function vo(r,e){const t=r.getContext("2d");return Fr(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function vv(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let o=0;o<t;o++){const[c,l]=[r.y+r.h*o/t,r.y+r.h*(o+1)/t];a.set([i,c,0,i,l,0,n,l,0,i,c,0,n,l,0,n,c,0],o*18)}const s=new Pt;return s.setAttribute("position",new nt(a,3)),s}const _v=1450,xv=1e3,yv=85,Mv=170,Sv=1600,_o=15,bv=260,ah={link:-1,solid:null},wv=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Ev=r=>1-Math.pow(1-r,2.6);class Tv{constructor(e,t,i,n,a,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=s,this.renderer=new R0({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Wr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new gv(this.renderer,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Ve},uHover:{value:Array.from({length:po},()=>new Ve(-7,0))},uScreen:{value:new Ve(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new X}}}canvas;settings;scroller;pages;pictures;reduced;scan;path;open=0;hit=ah;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new ld;root=new $r;camera=new Wt;view={width:1,height:1};shared;labels=[];things=new F0;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),Yo(document,1500)]),Kh(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);return!t||(await e.load(Ur(t.ops),Sv,this.late),this.dead)?!1:(Ur(t.ops).some(i=>i.kind==="image"&&i.src&&!i.src.startsWith("data:")&&(e.seeThrough(i.src)||e.ground(i.src)))&&(t=this.pages.read(this.scroller,e)??t),this.build(t),!0)}async refresh(e=!1){const t=this.pages.read(this.scroller,this.pictures);return!t||this.dead?!1:!e&&sh(t)===this.signature?(this.scan.links=t.links,!1):(await this.pictures.load(Ur(t.ops),700,this.late),this.dead?!1:(this.build(t),!0))}late=e=>{this.strips.late(e);for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.trash=[],this.tiles=[],this.scan=e,this.signature=sh(e),this.resize();const{shared:i,pictures:n}=this,a=e.width/2,s=e.width+e.gutter*2,o={...i,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},c=[],l=this.path.near,d=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*l),d/s);const h=Cv(e),u=(b,E)=>h.some(C=>b>=C.from-1&&b+E<=C.to+1);e.solids=e.solids.filter(b=>u(b.y,b.h));const p=new Set(e.solids);e.cuts=e.cuts.filter(b=>u(b.op.y,b.op.h)&&(!b.on||p.has(b.on)));const f=new B0,v=new Map(t.tiles.map(b=>[b.key,b]));for(const{from:b,to:E,background:C,doc:_}of h){const M={x:0,y:b-oh,w:e.width,h:E-b+oh*2},A=e.ops.filter(Y=>Or(Y,M)),R=e.cuts.filter(Y=>Y.op.y+Y.op.h/2>=b&&Y.op.y+Y.op.h/2<E),U=Rv(C,e),I=U[0]*.3+U[1]*.59+U[2]*.11>.5,P={...o,uMap:{value:null},uCuts:{value:null},uGround:{value:new We().setRGB(...U)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uDark:{value:I?.26:.5},uTile:{value:new X(M.w,M.y,M.h)}},D=R.length?W0(R,Math.min(2e3,d/this.density)):null,F=`${b} ${E} ${e.width} ${this.density} ${C} ${xo(A)} ${R.length}`,O={...M,from:b,to:E,background:C,doc:_,ops:A,key:F,packed:D,uniforms:P,meshes:[],map:null,cuts:null,was:null,stale:!1},q=v.get(F);if(q&&!q.stale)[O.map,O.cuts]=[q.map,q.cuts],[q.map,q.cuts]=[null,null],this.dress(O);else if(!this.reduced&&this.open>.9&&!A.some(Y=>Y.mover)){const Y=t.tiles.find(fe=>fe.map&&!fe.was&&fe.from===b&&fe.to===E&&fe.w===M.w&&!fe.ops.some(de=>de.mover));Y&&([O.was,Y.map]=[Y.map,null],P.uWas.value=O.was,P.uMix.value=0)}const G=(Y,fe,de,ne,Me,ke={})=>{const Z=this.mesh(Y,fe,de,ne,Me,ke);return c.push(Z),Z};G(sn(a+e.gutter,b,E),fo,mo,P,0);const $=new k0;for(const Y of e.solids)Y.y+Y.h/2>=b&&Y.y+Y.h/2<E&&V0($,f,Y,a,Y.link);if($.position.length){const Y=$.geometry();O.meshes.push(G(Y,Vc,Gc,P,3)),O.meshes.push(G(Y,Vc,Gc,{...P,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Nu,stencilRef:0,stencilZPass:Iu}))}if(D){const Y=X0(D,a,fe=>fe.on&&fe.on.link>=0?fe.on.link:fe.link);O.meshes.push(G(Y,K0,Y0,P,4,{transparent:!0,depthWrite:!1,blending:Ua,blendEquation:Pi,blendSrc:zr,blendDst:or,blendSrcAlpha:zr,blendDstAlpha:or}))}for(const Y of O.meshes)Y.visible=!!O.map;this.tiles.push(O)}const[g,m]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],S=b=>({...o,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new X(1,0,1)},uGround:{value:new We().setRGB(...b)}});c.push(this.mesh(sn(a+e.gutter,-3200,0),fo,mo,S(g),0)),c.push(this.mesh(sn(a+e.gutter,e.height,e.height+3200),fo,mo,S(m),0));const w=b=>new X(...b[0]*.3+b[1]*.59+b[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const b=e.sections.map(E=>E.y).slice(0,la);for(;b.length<la;)b.push(-9999);c.push(this.mesh(sn(Q0,-40,e.height+40),ev,tv,{...o,uDot:{value:w(e.ground)},uTrack:{value:this.track},uStops:{value:b},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const y=this.view.width<768;if(this.settings.stars!==!1){const b=(A,R,U,I,P)=>{const D={value:e.width/Math.round(e.width/U)};c.push(this.mesh(sn(a,A,R),nv,av,{...o,uPitch:D,uDot:{value:w(I)},...P},.5,{transparent:!0,depthWrite:!1}))},E=Math.max(1,1.2/l),C=this.path.top+this.view.height/2+this.path.lead;C<-40&&b(C-240,-4,(y?6.5:9)*E,g,{uTop:{value:C},uEnd:{value:-4}});const _=this.most+this.view.height/2+this.path.bottom,M=e.height+6;_-M>40&&b(M,_+240,(y?5:6.5)*E,m,{uTop:{value:_},uEnd:{value:M},uSince:this.arrived})}c.push(...this.strips.build(e,o,xo)),this.labels=dv(f,e,y,this.settings.shapes),this.things.set(I0(f)),c.push(this.mesh(f.geometry(),J0,Z0,o,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...c),this.renderer.compile(this.scene,this.camera),this.root.remove(...t.objects);for(const b of t.trash)b.dispose();for(const b of t.tiles)this.strip(b),this.fade(b);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,s={},o=!1){const c=new to({glslVersion:An,vertexShader:t,fragmentShader:i,uniforms:n,side:qt,...s});this.trash.push(c,e);const l=o?new yd(e,c):new ei(e,c);return l.frustumCulled=!1,l.renderOrder=a,l}edgeColor(e,t){const i=document.createElement("canvas"),n=Math.max(0,t);if(Ca(i,{x:0,y:n,w:e.width,h:1},24/e.width,e.ops.filter(s=>s.kind==="fill"&&s.w>e.width*.9&&Or(s,{x:0,y:n,w:e.width,h:1})),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:a}=i.getContext("2d").getImageData(0,0,1,1);return[a[0]/255,a[1]/255,a[2]/255]}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t){const{path:i,middle:n,tiles:a}=this,[s,o]=[n+i.top,n+i.bottom],c=f=>Math.max(0,s-f.to,f.from-o),l=performance.now(),d=a.filter(f=>(!f.map||f.stale)&&c(f)<=t).sort((f,v)=>c(f)-c(v));for(const f of d)if(this.paint(f),performance.now()-l>e)break;const h=a.filter(f=>f.map),u=(this.view.width<768?26e6:72e6)/(this.density*this.density);let p=h.reduce((f,v)=>f+v.w*v.h,0);if(!(p<=u))for(const f of h.sort((v,g)=>c(g)-c(v))){if(p<=u||c(f)<300)break;p-=f.w*f.h,this.strip(f),this.dress(f)}}paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{density:t,pictures:i}=this,n=e.doc.createElement("canvas");if(Ca(n,e,t,e.ops,e.background,i),e.map=this.texture(n,!1),e.packed){const{items:a,w:s,h:o}=e.packed,c=e.doc.createElement("canvas");c.width=Math.ceil(s*t),c.height=Math.ceil(o*t);const l=c.getContext("2d");Fr(l);for(const{cut:d,x:h,y:u,pad:p}of a){const{op:f}=d;l.setTransform(c.width/s,0,0,c.height/o,0,0),l.beginPath(),l.save(),l.rect(h,u,f.w+p*2,f.h+p*2),l.clip(),l.translate(h+p-f.x,u+p-f.y),sr(l,{...f,clips:f.clips.filter(v=>!!v.path)},t,i),l.restore()}e.cuts=this.texture(c,!0)}this.dress(e)}texture(e,t){const i=new tc(e);return i.generateMipmaps=!0,i.minFilter=_i,i.magFilter=xt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=q0(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new j0(e,t);const{path:i,camera:n,shared:a}=this;n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}start(){this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick))}keepClear(e){this.things.keepClear(e)}close(){this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-Math.min(.9,i/this.most))}flat(e){const{left:t,top:i,right:n,bottom:a}=e.getBoundingClientRect(),s=this.scroller.top+this.scan.parts[0].shift,o=({x:c,y:l,w:d,h})=>c+d>t-this.scan.left&&c<n-this.scan.left&&l+h>i+s&&l<a+s;return!this.scan.cuts.some(c=>o(c.op))&&!this.scan.solids.some(c=>o(c)&&!(c.w>n-t&&c.h>a-i))}pick(e){if(this.open<.9)return ah;const{scan:t,path:i}=this,n=t.width/2,a=l=>{const{x:d,s:h}=i.unproject(e.x,e.y,l);return{x:d+n,y:h+this.middle}},s=a(0),o=t.solids.filter(l=>Math.abs(l.y+l.h/2-s.y)<l.h/2+60),c=[...new Set(o.map(l=>l.top))].sort((l,d)=>d-l);for(const l of c){const d=a(l),h=o.find(p=>p.top===l&&d.x>=p.x&&d.x<=p.x+p.w&&d.y>=p.y&&d.y<=p.y+p.h);if(!h)continue;const u=this.linkAt(d);return{link:u>=0?u:h.link,solid:h.link>=0?h:null}}return{link:this.linkAt(s),solid:null}}linkAt(e){let t=-1,i=1/0;return this.scan.links.forEach((n,a)=>{const s=Io(n);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[a,s.w*s.h])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+this.path.lead*this.open*(1-e),e}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now(),i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/_v:-i/xv;this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+n)),this.open=this.wanted?Ev(this.progress):wv(this.progress);const a=this.position(),s=this.reduced?1:1-Math.exp(-i/yv);this.scroll+=(a-this.scroll)*s,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/Mv));const c=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},l=1-Math.exp(-i/260);this.lean.x+=(c.x-this.lean.x)*l,this.lean.y+=(c.y-this.lean.y)*l,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open),this.develop(this.progress<1?0:5,this.progress<1?0:this.view.height*1.4),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom),this.pointer&&this.wanted&&(this.hit=this.pick(this.pointer)),this.hover(i);for(const f of this.tiles)f.was&&(f.uniforms.uMix.value=Math.min(1,f.uniforms.uMix.value+i/bv),f.uniforms.uMix.value===1&&this.fade(f));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:d}=this;d.uOpen.value=this.open,this.reduced||(d.uTime.value=(e-this.started)/1e3),this.open>.45&&(d.uSince.value=this.reduced?99:d.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const h=d.uTouch.value,u=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;u&&h.set(u.x,u.s+this.middle,h.z),h.z+=((u?1:0)-h.z)*l,d.uDone.value=this.done*this.scan.height,d.uScroll.value=this.middle,this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const p=performance.now()-t;this.cost.frames++,this.cost.total+=p,this.cost.worst=Math.max(this.cost.worst,p),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<po;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let s=e/1e3;s>0;s-=.008){const o=Math.min(.008,s);n.speed+=((a-n.amount)*_o*_o-2*_o*n.speed)*o,n.amount+=n.speed*o}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return Ca(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,t.ops,t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const Av=(r,e)=>r==="mover"&&e?.again?e.at:r==="live"||r==="element"||r==="on"?void 0:e,xo=r=>JSON.stringify(r.filter(e=>!e.idle),Av),sh=r=>`${r.width} ${r.height} ${r.links.length} ${xo(r.ops)}`;function Rv(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const oh=24;function Cv(r){const[e,t,i]=[260,620,1100],n=[...r.solids.map(o=>[o.y-3,o.y+o.h+3]),...r.cuts.map(o=>[o.op.y-3,o.op.y+o.op.h+3])].sort((o,c)=>o[0]-c[0]),a=[];for(const[o,c]of n){const l=a[a.length-1];l&&o<=l[1]?l[1]=Math.max(l[1],c):a.push([o,c])}const s=[];for(const o of r.parts){let c=o.from;for(;c<o.to;){let l=Math.min(o.to,c+t);o.to-l<120&&(l=Math.min(o.to,c+i));const d=l<o.to&&a.find(([h,u])=>l>h&&l<u);d&&(d[0]>=c+e?l=d[0]:d[1]<=c+i&&(l=d[1])),l=Math.min(o.to,l),s.push({from:c,to:l,background:o.background,doc:o.doc}),c=l}}return s}function sn(r,e,t){const i=Math.max(1,Math.ceil((t-e)/16)),n=new Float32Array(i*18);for(let s=0;s<i;s++){const o=e+(t-e)*s/i,c=e+(t-e)*(s+1)/i;n.set([-r,o,0,-r,c,0,r,c,0,-r,o,0,r,c,0,r,o,0],s*18)}const a=new Pt;return a.setAttribute("position",new nt(n,3)),a}const Lv=`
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
`,Pv=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ca=new tu;let ha=null;const Uv=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},ua=r=>(ha?.of!==r&&(ha={of:r,is:new Qh(r,Uv())}),ha.is);async function Dv(r){const e=ua(r);await e.open();const t=e.read(new Aa(document,r),ca);t&&await ca.load(Ur(t.ops),8e3,()=>{})}class Iv{constructor(e){this.settings=e;const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new Aa(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(Lv),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),this.stage=new Tv(this.canvas,e,this.scroller,ua(e),ca,this.reduced),this.overlay=new _h(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),document.body.append(this.host)}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;overlay;scroller;abort=new AbortController;observers=[];reduced=Pv();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted?!1:(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.root.toggleAttribute("data-hot",a.hit.link>=0)},t.onActive=a=>{this.list.querySelectorAll("button").forEach((s,o)=>o===a?s.setAttribute("aria-current","true"):s.removeAttribute("aria-current"))},e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),e.start(),this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),!0):(this.remove(),!1)}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.stage.dispose(),this.host.remove(),ha?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,s)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=a,o.querySelector("button").addEventListener("click",()=>this.goTo(s)),s===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;again=(e=!1,t=!1)=>{if(!this.ready||this.root.dataset.phase!=="open")return;const i=performance.now(),n=i+(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-i):e?140:350*2**this.busy);this.timer&&this.due<=n&&!e||(clearTimeout(this.timer),this.due=n,this.timer=window.setTimeout(async()=>{if(this.timer=0,!t&&(this.syncing||!e&&performance.now()-this.stirred<450))return this.again(e);const a=performance.now(),s=this.stage.refresh(e);this.watch?.takeRecords();const o=await s;this.lastRead=performance.now(),this.cost=this.lastRead-a,this.busy=o&&!e&&!t?Math.min(5,this.busy+1):0,o&&this.arrange()},n-i))};settle(e){const t=Dh(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"}answer(){zo(1500),this.busy=0,this.again(!1,!0);for(const e of[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),e))}waits=[];watch;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:s}=this.abort;let o=0;n.addEventListener("scroll",()=>{this.stirred=performance.now(),zo(700),this.stirred>this.gliding&&this.stirred-o>220&&(o=this.stirred,this.sync()),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),this.again()},Math.max(160,this.gliding-performance.now()))},{signal:s,passive:!0}),(a.inner?a.root:window).addEventListener("scroll",()=>{if(Math.abs(a.top-this.put)<1)return;this.put=-1;const m=performance.now(),S=Math.abs(a.top-Math.min(n.scrollTop,a.most));S<=1||m-this.hands<300||(S>140&&(this.gliding=m+900),n.scrollTo({top:a.top,behavior:m<this.gliding&&!this.reduced?"smooth":"instant"}))},{signal:s,passive:!0});const c=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const m of["wheel","touchmove"])e.addEventListener(m,c,{signal:s,passive:!0});n.addEventListener("pointerdown",c,{signal:s});let l=0,d=0;window.addEventListener("keydown",m=>{const S=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(m.key)&&(m.key!==" "||S)||(c(),m.ctrlKey||m.metaKey||m.altKey||m.defaultPrevented))return;m.preventDefault();const w=n.scrollHeight-n.clientHeight,y=n.clientHeight*.875,b=m.timeStamp-d<400?l:n.scrollTop,E={ArrowUp:-40,ArrowDown:40,PageUp:-y,PageDown:y," ":m.shiftKey?-y:y,Home:-w,End:w}[m.key];l=Math.max(0,Math.min(w,b+(m.key==="Home"||m.key==="End"?E*2:E))),d=m.timeStamp,n.scrollTo({top:l,behavior:this.reduced?"instant":"smooth"})},{signal:s,capture:!0});const h=m=>({x:m.clientX,y:m.clientY}),u=m=>m.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",m=>{if(m.pointerType!=="mouse")return;this.stirred=performance.now();const S=h(m),w=i.noteAt(S);t.setPointer(u(m)||w?null:S),w?t.point(w.link):u(m)&&t.point(-1)},{signal:s}),e.addEventListener("pointerleave",()=>{t.setPointer(null),t.point(-1)},{signal:s});for(const m of["pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(m,S=>S.stopPropagation(),{signal:s,passive:!0});for(const m of["click","auxclick"])e.addEventListener(m,S=>{if(u(S)||m==="auxclick"&&S.button!==1)return;const w=h(S);this.press(i.noteAt(w)?.link??t.pick(w).link,S)},{signal:s});document.addEventListener("focusin",m=>{if(this.host.contains(m.target))return;t.setPointer(null);const S=t.scan.links.findIndex(y=>y.element===m.target);t.point(S);const w=t.scan.links[S]&&Io(t.scan.links[S]);w?.w&&n.scrollTo({top:w.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:s}),window.addEventListener("keydown",m=>{m.key==="Escape"&&!m.defaultPrevented&&this.close()},{signal:s});const p=new ResizeObserver(()=>{const m=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(m===f)return;const S=!f;f=m,ua(this.settings).resize(),S||this.again(!0)});let f="";p.observe(e),p.observe(a.root),a.inner||p.observe(document.documentElement);const v=new MutationObserver(m=>{m.filter(S=>S.attributeName!=="style"||S.target===document.documentElement?!0:this.host.contains(S.target)||wh(S.target)?!1:(yh(S.target)&&this.again(!1,!0),!Mh(S.target))).filter(S=>{const w=S.target.nodeType===1?S.target:S.target.parentElement;return!w||this.host.contains(w)||w===document.documentElement||w===document.body?!0:!this.settle(S.type==="childList"?w.firstElementChild??w:w)}).some(S=>!this.host.contains(S.target)&&!S.target.closest?.("[data-curved-3d-ignore]"))&&(this.address!==location.href&&(this.address=location.href,this.busy=0),this.again())});this.watch=v,v.observe(a.root,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),v.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const g=window.setInterval(()=>{Sh()&&this.again(!1,!0);for(const m of document.getAnimations()){const{effect:S}=m,{target:w,pseudoElement:y}=S??{};va(m)&&w&&!y&&!this.host.contains(w)&&S.getComputedTiming().iterations!==1/0&&this.settle(w)}},300);for(const m of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])a.root.addEventListener(m,S=>{this.host.contains(S.target)||Vo(S.target)||S instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(S.propertyName)||this.again(!1,!0)},{signal:s,passive:!0});this.observers.push(p,v,{disconnect:()=>clearInterval(g)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:n,field:a}=i;if(a&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d}=t;if(n.ownerDocument!==document){const h=n.closest("a[href]");if(!h)return n.click(),this.answer();const u=document.createElement("a");return u.href=h.href,u.target=h.target,u.rel=h.rel,document.body.append(u),u.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d})),u.remove()}this.tap(n,t),this.answer()}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s}){const o=e.getBoundingClientRect(),c={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s,clientX:o.x+o.width/2,clientY:o.y+o.height/2},l={...c,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...l,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...c,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",l)),e.dispatchEvent(new MouseEvent("mouseup",c)),e.dispatchEvent(new MouseEvent("click",c))}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const s of t.solids)n[s.kind]=(n[s.kind]??0)+1;const a=ua(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(s=>({name:s.name,at:Math.round(s.y)})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...ca.blocked]},notes:[...new Set(t.remarks),...a.map(s=>`page not opened: ${s}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{Iv as View,Dv as warm};
