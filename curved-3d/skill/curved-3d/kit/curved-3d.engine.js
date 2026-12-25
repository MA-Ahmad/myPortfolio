/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Ar=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),kt=(r,e,t)=>{const i=Ar((r-e)/(t-e));return i*i*(3-2*i)},Zc=([r,e,t])=>r+e+t>1.5,bo=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},Qc=(r,e,t)=>{const{a:i,b:n}=bo(r,e),a=(s,o,c,l)=>(1-t)**3*s+3*(1-t)**2*t*o+3*(1-t)*t*t*c+t**3*l;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class eh{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,s=Math.min(2,window.devicePixelRatio||1),[o,c]=[Math.round(n.width*s),Math.round(n.height*s)];(t.width!==o||t.height!==c)&&(t.width=o,t.height=c),i.setTransform(s,0,0,s,0,0),i.clearRect(0,0,n.width,n.height);const l=kt(a,.55,1);l<=0||(this.measures(e,l),this.passed=[],this.wires(e,l),this.areas=[],n.width>=1024&&this.notes(e,l),this.parts.progress&&this.progress(e,l),this.parts.rulers&&this.rulers(e,l))}fade(e,t){return kt(e,-10,t*.08)*(1-kt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},s){const{g:o}=this,c=e.width/2+e.gutter,l=t.project(c+25,a.y-i);this.head=l.y;const d=!this.areas.some(m=>m.note.side>0&&l.y>m.y-14&&l.y<m.y+m.h+14),u=l.x<n.width-44;this.readout+=((d&&u?1:0)-this.readout)*.16,this.inset+=((u?0:1)-this.inset)*.16,o.font=`500 ${Ar(12.5*l.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const h=.95*s*kt(l.y,-10,24)*(1-kt(l.y,n.height*.95,n.height)),f=`${Math.round(a.done*100)}%`;for(const[m,v,p]of[[this.readout,"left",l.x],[this.inset,"right",t.project(c-22,a.y-i).x]]){if(m<.01)continue;o.textAlign=v;const g=v==="right"&&Zc(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${g},${h*m})`,o.fillText(f,p,l.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:s}=this,o=e.width/2+e.gutter;s.textBaseline="middle";const c=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let l=c;l<=Math.min(e.height,i+t.bottom);l+=500)for(const d of[-1,1]){const u=t.project(d*(o+25),l-i);if(this.areas.some(v=>v.note.side===d&&u.y>v.y-12&&u.y<v.y+v.h+12)||d>0&&Math.abs(u.y-this.head)<20)continue;s.font=`${Ar(11.5*u.scale,8,15)}px ${this.mono}`;const h=s.measureText(String(l)).width+4;if(d<0?u.x<h:u.x>n.width-h)continue;const f=this.dots,m=d<0?this.free(`${l}`,u.x-h,u.y-7,h,14)*(f.length&&u.x-h<f[0].x+12&&u.y>f[0].y-16&&u.y<f[f.length-1].y+16?0:1):1;s.textAlign=d<0?"right":"left",s.fillStyle=`rgba(255,255,255,${.5*m*a*this.fade(u.y,n.height)})`,s.fillText(String(l),u.x,u.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},s){const{g:o}=this;o.textBaseline="middle";for(const c of e){const l=a.shown[c.thing]??1,d=c.y-i;if(d<t.top-100||d>t.bottom+100)continue;const u=t.project(c.x,d,c.h),h=this.fade(u.y,n.height)*(1-kt(d,t.bottom*.45,t.bottom*.8));h<=.01||u.x<56||u.x>n.width-56||(o.font=`${Ar(12*u.scale,8.5,14)}px ${this.mono}`,o.textAlign=c.align<0?"right":c.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*s*h*l*l})`,o.fillText(c.text,u.x,u.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:s,things:o},c){const{g:l,dots:d}=this,u=e.sections[0]?.y??0,h=u+(i-n+t.current-u)*kt(s.done,0,.07),f=h+Math.max(0,e.height-h)*kt(s.done,.8,1);let m=0;if(e.sections.forEach((b,w)=>{b.y<=f&&(m=w)}),e.sections[this.picked]&&(m=this.picked),m!==this.active&&(this.active=m,this.onActive(m)),o.wire=[],!d.length)return;e.sections.forEach((b,w)=>{this.strength[w]=(this.strength[w]??0)+((w===m?1:0)-(this.strength[w]??0))*.12});const v=-(e.width/2+e.gutter),p=e.sections.flatMap(({targets:b},w)=>b.map(M=>({target:M,i:w}))).flatMap(({target:b,i:w})=>{const M=d[w],S=this.strength[w];if(!M||S<.01)return[];const T=b.y-i;if(T<t.top||T>t.bottom)return[];const C=t.project(b.x,T,b.h),_=b.x-v>170?t.project(v,T,b.h):C,y=S*c*kt(C.y,-10,50)*(1-kt(C.y,a.height*.8,a.height*.95))*kt(_.x-M.x,16,60);return y<=.01?[]:[{dot:M,rim:_,p:C,alpha:y,lit:S,pale:b.pale}]});for(const{dot:b,rim:w,alpha:M,lit:S}of p){if(M<.05)continue;const T=Array.from({length:33},(C,_)=>Qc(b,w,_/32));this.passed.push(...T),S>.4&&o.wire.push(...T)}const g=[{ink:"255,255,255"}];if(p.some(b=>b.pale)){const b=new Path2D,[w,M]=[t.top,t.bottom];for(let T=0;T<=40;T++){const C=t.project(v,w+(M-w)*T/40);b.lineTo(C.x,C.y)}b.lineTo(a.width,a.height*2),b.lineTo(a.width,-a.height);const S=new Path2D(b);S.rect(-a.width,-a.height*4,a.width*4,a.height*12),g[0].area=S,g.push({ink:"20,20,24",area:b,pale:!0},{ink:"255,255,255",area:b,pale:!1})}for(const{ink:b,area:w,pale:M}of g){l.save(),w&&l.clip(w,"evenodd"),l.lineWidth=1;for(const{dot:S,rim:T,p:C,alpha:_,lit:y,pale:A}of p){if(M!==void 0&&M!==A)continue;const{a:R,b:U}=bo(S,T);l.strokeStyle=`rgba(${b},${.55*_})`;const I=Math.hypot(C.x-S.x,C.y-S.y)*1.3;l.setLineDash(y>.985?[]:[I*y,I*2]),l.beginPath(),l.moveTo(S.x,S.y),l.bezierCurveTo(R.x,R.y,U.x,U.y,T.x,T.y),l.lineTo(C.x,C.y),l.stroke(),l.setLineDash([]),l.fillStyle=`rgba(${b},${_})`,l.beginPath(),l.arc(C.x,C.y,2.2*y,0,6.2832),l.fill()}l.restore()}}free(e,t,i,n,a){const s=this.passed.some(l=>l.x>t-8&&l.x<t+n+8&&l.y>i-6&&l.y<i+a+6),o=this.room.get(e)??(s?0:1),c=o+((s?0:1)-o)*.16;return this.room.set(e,c),c}notes({scan:e,path:t,scroll:i,view:n,hit:a},s){const{g:o}=this,c=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const l of e.notes){const d=l.y-i;if(d<t.top||d>t.bottom)continue;const u=t.project(l.x,d,l.h),{side:h}=l,f=Ar(17*u.scale,11,21),m=20*u.scale,v=u.y-m,p=t.project(h*c,d).x+h*22*u.scale;o.font=`500 ${f}px ${this.sans}`;const g=o.measureText(l.text).width,b=h<0?p-g-200:n.width-24-p-g,w=s*this.fade(u.y,n.height)*kt(b,-6,14)*(h<0?this.free(`${l.text} ${l.y}`,p-g,v-f*1.7,g,f*1.7+4):1);if(w<=.01)continue;const M=a.link===l.link?1:0,S=o.createLinearGradient(p,0,p+h*(g+40),0);S.addColorStop(0,`rgba(3,3,4,${.92*w})`),S.addColorStop(.75,`rgba(3,3,4,${.92*w})`),S.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=S,o.fillRect(h<0?p-g-40:p,v-f*1.7,g+40,f*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*M)*w})`,o.lineWidth=1,o.beginPath(),o.moveTo(u.x,u.y),o.lineTo(u.x+h*m,v),o.lineTo(p+h*(g+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${w})`,o.beginPath(),o.arc(u.x,u.y,2,0,6.2832),o.fill(),o.textAlign=h<0?"right":"left",o.fillText(l.text,p,v-f*.45),this.areas.push({note:l,x:h<0?p-g:p,y:v-f*1.7,w:g,h:f*2.1})}}}const th=14,ih=r=>r.ownerDocument.defaultView;function fa(r){const{transform:e,translate:t}=ih(r).getComputedStyle(r),i={x:0,y:0};if(e&&e!=="none"){const n=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!n)return null;const a=n[2].split(",").map(Number),[s,o,c,l,d,u]=n[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(s-1)>.001||Math.abs(l-1)>.001||Math.abs(o)>.001||Math.abs(c)>.001)return null;[i.x,i.y]=[d,u]}if(t&&t!=="none"){const{offsetWidth:n=0,offsetHeight:a=0}=r,[s,o="0"]=t.split(" "),c=(l,d)=>(parseFloat(l)||0)*(l.endsWith("%")?d/100:1);i.x+=c(s,n),i.y+=c(o,a)}return i}const er=new Map,ma=new WeakMap,wo=500;function rh(r){const{transform:e,translate:t}=r.style??{},i=`${e} ${t}`,n=performance.now(),a=ma.get(r);if(a?.at===i)return!1;if(!a||n-a.since>wo)return ma.set(r,{at:i,since:n,times:1}),!1;if(Object.assign(a,{at:i,since:n,times:a.times+1}),a.times<4)return!1;const s=!er.has(r);return er.set(r,n),s}const nh=r=>er.has(r)||(ma.get(r)?.times??0)>1;function ah(){let r=!1;for(const[e,t]of er)performance.now()-t<wo&&e.isConnected||(er.delete(e),r=!0);return r}function sh(r){const e=new Set,t=new Set;for(const i of r.getAnimations?.()??[]){const n=i.effect;if(i.playState!=="running"||!n?.target||n.pseudoElement)continue;const a=n.getKeyframes(),s=a.some(l=>"transform"in l||"translate"in l),o=!a.some(l=>"scale"in l||"rotate"in l||/scale|rotate|skew/.test(String(l.transform??""))),c=n.getComputedTiming().iterations===1/0;s&&o&&(c||"transitionProperty"in i)?e.add(n.target):c&&t.add(n.target)}for(const i of er.keys())i.ownerDocument===r&&e.add(i);return{slides:e,idle:t}}const Rr=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function Eo(r){if(!r.mover)return r;const e=fa(r.mover.element)??{x:0,y:0},{box:t}=r.mover,[i,n]=[Math.max(t.x,r.x+e.x),Math.max(t.y,r.y+e.y)];return{x:i,y:n,w:Math.max(0,Math.min(t.x+t.w,r.x+e.x+r.w)-i),h:Math.max(0,Math.min(t.y+t.h,r.y+e.y+r.h)-n)}}const oh="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class lh{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const s of i.querySelectorAll(n))this.raised.set(s,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",s=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!n&&!(a&&i>=15||s)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches(oh)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const s=this.guess(e,t,i,n,a);if(!s||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let o=0;for(let c=a;c;c=c.on)o++;return o>2?null:[s[0],s[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:s},o){const{w:c,h:l}=i,d=n||a||s,u=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&c<this.view-10)&&c>this.view*.86;if(l>640||u||c<10||l<10)return null;const h=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?c<40||l<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(c,l)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?d?["field",3]:null:!d||t.display==="inline"?null:h&&l<=84&&c<=460?["button",l<26?3:5]:l<=34&&c<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(f=>f.nodeType===3&&f.data.trim().length>2)?null:["tag",3]:c<=96&&l<=96?Math.abs(c-l)<16?["tile",4]:null:c>=90&&l>=40?c/l>24?null:["card",o?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const Fi=[0,0,0,0],ch="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",hh='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',To="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",lt=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function ri(r){const e=[];let t=0,i=0;for(let n=0;n<r.length;n++){const a=r[n];a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(r.slice(i,n).trim()),i=n+1)}return e.push(r.slice(i).trim()),e}const ln=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,cn=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]??null;function uh(r,e){const t=r&&(r.on?Ee.doc.querySelector(r.on):Ee.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),Ee.doc.adoptedStyleSheets=[...Ee.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),Ee.win.getComputedStyle(t).color,Ee.doc.adoptedStyleSheets=Ee.doc.adoptedStyleSheets.filter(a=>a!==n)}}function dh(r,e,t){const i=Math.min(...r.map(l=>l.reach.from)),n=Math.max(...r.map(l=>l.reach.to)),a=r.some(l=>l.anchor()),s=Math.abs(i+n-e)/2,o=!a&&s<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(o-e/2):0,width:e};const c=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,n-o)+40)*2));return{left:Math.round(a?o-c/2:Math.min(e-c,Math.max(0,o-c/2))),width:c}}function ph(r,e){const t=[];for(const u of r){Co(u.doc);const{dark:h}=u.settings,f=sh(u.doc),m=uh(h,()=>{const v=fh(u.scroller);try{const p=new mh(u,e,f);return p.collect()?p:null}finally{v()}});if(m)t.push(m);else if(u.first)return null}const i=r[0].scroller.width,{left:n,width:a}=dh(t,i,r[0].settings.width);let s=0;const o=t.map(u=>{Co(u.source.doc);const h=u.finish(a,n,s);return s=h.to,h}),c=u=>o.flatMap(h=>h[u]),l=[];for(const u of o){const h=l.length;l.push(...u.links);for(const f of[...u.solids,...u.cuts,...u.notes])f.link>=0&&(f.link+=h)}let d=c("sections");for(;d.length>16;)d=d.filter((u,h)=>h%3!==2);return{left:n+t[0].anchor(),width:a,height:s,gutter:i>=768?24:8,parts:o.map(({from:u,to:h,background:f,doc:m,shift:v})=>({from:u,to:h,background:f,doc:m,shift:v})),background:o[0].background,ground:o[0].ground,ops:c("ops"),solids:c("solids"),cuts:c("cuts"),links:l,sections:d,notes:c("notes"),find:u=>{for(const h of o){const f=h.find(u);if(f)return f}return null},remarks:c("remarks")}}function fh(r){const e=r.top<1,t=[];for(const i of r.root.querySelectorAll("*")){const n=Ee.win.getComputedStyle(i);if(n.position!=="sticky"||e&&n.bottom==="auto")continue;const a=i.getAttribute("style");i.style.setProperty("position","relative","important"),i.style.setProperty("inset","auto","important"),t.push(()=>a===null?i.removeAttribute("style"):i.setAttribute("style",a))}return()=>t.forEach(i=>i())}class Cr{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const hn={most:110,kept:84,titleMost:52,titleKept:36};class mh{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new lh(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Cr(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i){if(this.mover||i.turn||this.movers>=th||t.position==="fixed")return!1;const n=fa(e),a=e.getBoundingClientRect();if(!n||a.width<24||a.height<8)return!1;const s=(t.position==="absolute"?i.held:i.clips).filter(p=>!p.turn),[o,c]=[Math.max(-1e4,...s.map(p=>p.x)),Math.max(-1e4,...s.map(p=>p.y))],l={x:o,y:c,w:Math.min(1e6,...s.map(p=>p.x+p.w))-o,h:Math.min(1e6,...s.map(p=>p.y+p.h))-c};if(l.w<8||l.h<8)return!1;const d={element:e,box:l,masks:i.masks,ops:[],on:i.solid},u=new Cr(0);this.mover=d,this.slid=n,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:u,layer:u},{...i,context:u,layer:u},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},d.ops=u.flat([]).filter(p=>p.alpha>.02);const h=p=>Math.round(p*64)/64,f=new Set;for(const p of d.ops)for(const g of[p,...p.clips,...p.masks??[],...p.kind==="text"?[...p.lines,p.over]:[]])if(!(!g||f.has(g))){f.add(g);for(const b of["x","y","w","h","baseline"])typeof g[b]=="number"&&(g[b]=h(g[b]))}if(!d.ops.length)return!0;if(l.h>this.scroller.view*1.6){const[p,g]=[Math.min(...d.ops.map(w=>w.y)),Math.max(...d.ops.map(w=>w.y+w.h))],b=Math.max(l.y,p+n.y-160);[l.h,l.y]=[Math.min(l.y+l.h,g+n.y+160)-b,b]}this.movers++;const m=parseInt(t.zIndex),v=new Cr(Number.isNaN(m)?0:m);return(v.z<0?i.context.under:i.context.over).push(v),v.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Fi,mover:d}),!0}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const n of this.raw)n.kind!=="fill"||n.paint.includes("gradient(")||n.masks||n.alpha<1||n.turn||n.w<t*.97||n.h<i*.92||n.clips.some(a=>a.h<i*.92)||(this.background=tr(n.paint,this.background));return this.raw.length>0}banner=[];finish(e,t,i){const{settings:n,scroller:a,scope:s,source:o}=this,c=this.boxOf(s.getBoundingClientRect());let l=Math.round(s===a.root?a.height:c.y+c.h),d=o.first||s===a.root?0:c.y;const u=o.first&&!o.last&&a.most<4;if(!o.first||!o.last){const w=this.raw.filter(T=>T.alpha>.1&&(T.kind==="text"||T.kind==="ring"||T.kind==="image"&&T.h<a.view*.9)),[M,S]=[Math.min(...w.map(T=>T.y)),Math.max(...w.map(T=>T.y+T.h))];(!o.first||u)&&Number.isFinite(M)&&(d=Math.max(d,M-72)),Number.isFinite(S)&&(l=Math.min(l,Math.round(S+(o.last?48:72))))}const h=i-Math.round(d);this.shift(this.raw,Math.round(t+this.anchor()),h);const f=o.first&&!u?l+h:this.fold(i,l+h);for(const w of this.banner){if(w.w<=e)continue;const M=(e-24)/w.w;Object.assign(w,{x:12,w:w.w*M,h:w.h*M})}const[m,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],p=this.raw.filter(w=>a.width>=768&&w.kind!=="fill"&&w.w<220&&w.h<220&&(w.x+w.w<=m+1||w.x>=v-1)),g=new Set(p.filter(w=>w.x<-2||w.x+w.w>e+2));for(const w of g)for(const M of p)Math.max(w.x-M.x-M.w,M.x-w.x-w.w)<30&&Math.max(w.y-M.y-M.h,M.y-w.y-w.h)<24&&g.add(M);const b=this.raw.filter(w=>w.x<e&&w.x+w.w>0&&w.y<f&&w.y+w.h>i&&!g.has(w));if(this.cuts=this.cuts.filter(w=>!g.has(w.op)),!o.first||!o.last){const w={x:-10,y:i,w:e+20,h:f-i,r:Fi,turn:null};for(const M of b)(M.y<i||M.y+M.h>f)&&(M.clips=[...M.clips,w])}return this.level(e,i,f),{from:i,to:f,shift:h,doc:o.doc,background:this.background,ground:ni(this.background),ops:b,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(s,e,i,f),notes:n.names===!1?[]:this.notes(s,e),find:w=>{const M=o.doc.querySelector(w),S=M&&this.boxOf(M.getBoundingClientRect());return S&&S.w>0?S:null},remarks:this.remarks}}ground(e){for(let i=e;i;i=i.parentElement){const n=Ee.win.getComputedStyle(i).backgroundColor;if(!lt(n))return n}const t=Ee.win.getComputedStyle(Ee.doc.body).backgroundColor;return lt(t)?Ee.win.getComputedStyle(Ee.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width,t=[];for(const h of this.raw){if(h.alpha<.25||h.w>e*.9||h.y+h.h<=0||h.kind!=="text"&&h.kind!=="image"&&h.kind!=="ring"&&!h.mover)continue;let[f,m]=[h.x,h.x+h.w];for(const p of h.clips)[f,m]=[Math.max(f,p.x),Math.min(m,p.x+p.w)];if(m-f<2)continue;const v=h.kind==="ring"?0:Math.min(h.h,400)*(m-f);t.push({from:f,to:m,y:h.y,much:v,text:h.kind==="text"})}if(!t.length)return{from:0,to:e};const i=(h,f)=>{let m=0;const v=h.reduce((g,b)=>g+b.much,0),p=[...h].sort((g,b)=>f(g)-f(b));return f(p.find(g=>(m+=g.much)>v*.02)??p[0])},n=t.filter(h=>h.text),a=n.length?-i(n,h=>-h.to)-i(n,h=>h.from):e;this.banner=this.raw.filter(h=>h.kind==="image"&&h.y>this.scroller.height-this.scroller.view&&h.w>a*1.35&&Math.abs(h.x+h.w/2-e/2)<20);for(const h of this.banner){const f=t.findIndex(m=>!m.text&&m.y===h.y&&m.to-m.from>a);f>=0&&t.splice(f,1)}let[s,o]=[i(t,h=>h.from),-i(t,h=>-h.to)];for(let h=0;h<3;h++)for(const f of t)f.from<s&&f.to>s+20&&(s=f.from),f.to>o&&f.from<o-20&&(o=f.to);const[c,l]=[s,o],d=h=>h<160?e*.06:4;for(const h of t)h.from<s&&h.from>c-d(h.y)&&(s=h.from),h.to>o&&h.to<l+d(h.y)&&(o=h.to);const u=this.anchor();return{from:Math.max(0,s)-u,to:Math.min(e,o)-u}}anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=s=>{!s||n.has(s)||(n.add(s),t(s))};for(const s of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(a(s),s.mover&&(a(s.mover.box),s.mover.masks?.forEach(a)),s.clips.forEach(a),s.masks?.forEach(a),s.kind==="text"){a(s.over),s.baseline=i(s.baseline);for(const o of s.lines)o.y=i(o.y)}this.solids.forEach(a),this.links.forEach(a);for(const s of this.cuts)a(s.op),s.cy=s.op.y+s.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(c=>c.lift>=3).map(c=>c.op)),n=this.raw.filter(c=>c.alpha>.1&&c.y<t&&c.y+c.h>e&&(c.kind==="text"||c.h<this.scroller.view*.5||c.kind==="image"&&c.w<this.scroller.width*.9)).map(c=>({top:c.y,bottom:c.y+c.h,title:i.has(c)})).sort((c,l)=>c.top-l.top),a=[];let s=e,o=!1;for(const c of n){const[l,d]=o?[hn.titleMost,hn.titleKept]:[hn.most,hn.kept];c.top-s>l&&a.push({at:s+d/2,by:c.top-s-d}),c.bottom>s&&([s,o]=[c.bottom,c.title])}return a.length?(this.folded=c=>a.reduce((l,{at:d,by:u})=>l-Math.min(u,Math.max(0,c-d)),c),this.each(this.raw,c=>{const l=this.folded(c.y);c.h=this.folded(c.y+c.h)-l,c.y=l},this.folded),this.folded(t)):t}folded=e=>e;level(e,t,i){const n=u=>u.x>=-1&&u.x+u.w<=e+1&&u.y>=t-1&&u.y+u.h<=i+1;this.links=this.links.map(u=>u.y+u.h>t&&u.y<i?u:{...u,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),s=this.solids.filter(u=>u.kind==="cell"),[o,c]=[Math.min(...s.map(u=>u.lift)),Math.max(...s.map(u=>u.lift))];for(const u of this.solids)u.kind==="cell"&&(u.lift=c-o<.02?0:this.pieces.cell((u.lift-o)/(c-o),u.w)),u.lift*=a;for(const u of this.cuts)u.lift*=a;this.solids=this.solids.filter(u=>u.lift>.3&&n(u));const l=new Set(this.solids),d=u=>{for(;u&&!l.has(u);)u=u.on;return u};for(const u of this.solids){const h=u.on=d(u.on);u.base=h?.top??0,u.top=Math.round((u.base+u.lift)*4)/4,u.cy=h?.cy??u.y+u.h/2,u.delay=h?.delay??u.x/e*.8}this.cuts=this.cuts.filter(u=>n(u.op));for(const u of this.cuts)u.on=d(u.on),u.on?Object.assign(u,{cy:u.on.cy,delay:u.on.delay}):u.delay=u.op.x/e*1.1}walk(e,t){if(e.matches(ch)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=Ee.win.getComputedStyle(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);if(this.moving.slides.has(e)&&this.slide(e,i,t))return;const n={...t};(this.moving.idle.has(e)||ya(e)&&[...this.moving.idle,...this.moving.slides].some(d=>e.contains(d)))&&(n.idle=!0);const a=e.getBoundingClientRect(),s=this.boxOf(a),{position:o}=i,c=o!=="static",l=o==="absolute"||o==="fixed";if(o==="fixed"){if(a.top>8||a.height>180||a.width<200||i.visibility==="hidden"||!this.source.first)return;s.y=a.top;const d=this.offset.y;this.offset.y=0,this.place(e,i,s,n,t,c,l),this.offset.y=d;return}this.place(e,i,s,n,t,c,l)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,s,o){let c=parseFloat(t.opacity);const l=c<.98&&this.arriving(e,t,c,o);if(l&&(c=1),c<.02||o&&i.w<=1&&i.h<=1||o&&/rect\((0(px)?[ ,]*){4}\)/.test(t.clip))return;n.alpha*=c;const d=Ro(t);d&&(n.turn=n.turn?un(n.turn,d):d);const u=l?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;u!=="none"&&(n.filter=`${n.filter} ${u}`.trim()),t.mixBlendMode!=="normal"&&(n.blend=t.mixBlendMode),o&&(n.clips=n.held);const h=parseInt(t.zIndex),f=s||/flex|grid/.test(e.parentElement?Ee.win.getComputedStyle(e.parentElement).display:""),m=f&&!Number.isNaN(h)||c<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||_h(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(s||m){const T=new Cr(f&&!Number.isNaN(h)?h:0);(T.z<0?a.context.under:a.context.over).push(T),n.layer=T,m&&(n.context=T)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const v=n.turn?this.sizeOf(e,t,i,n.turn):i,p=t.visibility==="visible",g=ga(t,v),b=this.linkOf(e,t,i,p);b>=0&&(n.link=b);const w=l||v.w<=0||v.h<=0?[]:this.masksOf(t,v,g,n.turn);w.length&&(n.masks=[...n.masks??[],...w]);const M=this.surface(t,n.behind);if(p&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,g,n,M),lt(t.backgroundColor)||(n.behind=tr(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...v,r:Fi,turn:n.turn,path:t.clipPath}]),p&&v.w>0&&v.h>0&&e!==Ee.doc.documentElement){const T=e===Ee.doc.body&&!m?this.page.own:n.layer.own.length||!(s||m)?n.layer.flow:n.layer.own;this.paintBox(T,t,v,g,n,e)}const S=this.clipOf(t,v,g,n.turn);S&&(n.clips=[...n.clips,S]),(s||d)&&(n.held=n.clips),!(p&&this.replaced(e,t,v,g,n))&&this.inside(e,t,n)}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal)||ct(e,"IMG")||ct(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(n&&this.covers(e))return!1;if(a)return t.pointerEvents!=="none"||!n;if(n||this.doubled(e))return!1;const s=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s";return i<.05&&s}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=Ee.win.getComputedStyle(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const s=ct(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const o of s)n&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,idle:t.idle}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let s=a?e.offsetWidth:parseFloat(t.width),o=a?e.offsetHeight:parseFloat(t.height);return(!s||!o)&&([s,o]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-s)/2,y:i.y+(i.h-o)/2,w:s,h:o}}linkOf(e,t,i,n){if(!e.matches(To)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const s of e.querySelectorAll(":scope > span")){if(Ee.win.getComputedStyle(s).position!=="absolute")continue;const o=this.boxOf(s.getBoundingClientRect());o.w*o.h>a.w*a.h&&(a=o)}for(const s of["::before","::after"]){const o=Ee.win.getComputedStyle(e,s);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const c=va(e),l=c&&this.boxOf(c.getBoundingClientRect());l&&l.w*l.h>a.w*a.h&&(a=l)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(hh),mover:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];return n||t.solid?.link===t.link||(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!lt(e.backgroundColor)&&tr(e.backgroundColor,t)!==tr(t,t)||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(s=>parseFloat(e[`border${s}Width`])>0&&e[`border${s}Style`]!=="none"&&!lt(e[`border${s}Color`])).length,a=e.boxShadow!=="none"&&ri(e.boxShadow).some(s=>!lt(ln.exec(s)?.[0]??"")&&gh(s));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,s){if(this.mover)return;const o=this.pieces.title(e,t);if(o&&(a.title=o),s.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,i,t.backgroundColor,a.alpha,a);const c=this.pieces.kind(e,t,i,s,a.solid);if(!c||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(To)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[l,d]=c;if(l==="image"&&this.seeThrough(e,s.filled)||l==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<3&&Math.abs(a.solid.h-i.h)<5)return;const u=!s.lined&&!s.shadow&&lt(t.backgroundColor),h=l!=="image"&&u?cn(ri(t.backgroundImage)[0]):null;if(h&&this.pictures.seeThrough(this.address(h)))return;const f=h?this.address(h):l==="image"&&ct(e,"IMG")&&!s.lined&&!s.shadow?this.address(this.sourceOf(e)):"",m=ct(e,"VIDEO")&&!s.lined&&!s.shadow?this.pictures.filmGround(e):f&&this.pictures.ground(f);if(m&&ni(a.behind).every((g,b)=>Math.abs(g-m[b])<.035)||l==="card"&&!s.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||l==="card"&&!s.filled&&!s.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const v=Math.min(Math.max(...n),i.w/2,i.h/2),p={...i,r:v,lift:d,top:d,base:0,cy:i.y+i.h/2,delay:0,kind:l,link:a.link,on:a.solid,element:e};this.solids.push(p),this.solidOf.set(e,p),a.solid=p}ruled(e,t){if(lt(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||ni(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-ni(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const s=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return s>-1.5&&s<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,s]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,n,a,s]=[Math.max(i,o.x),Math.max(n,o.y),Math.min(a,o.x+o.w),Math.min(s,o.y+o.h)]);return Math.max(0,a-i)*Math.max(0,s-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:ya(e)?!0:ct(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ct(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=u=>parseFloat(e[`border${u}Width`])||0,[s,o,c,l]=[a("Top"),a("Right"),a("Bottom"),a("Left")],d={x:t.x+l,y:t.y+s,w:t.w-l-o,h:t.h-s-c};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(d,{y:d.y-1e4,h:d.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(d,{x:d.x-1e4,w:d.w+2e4}),{...d,r:i.map(u=>Math.max(0,u-Math.max(s,l))),turn:n}}paintBox(e,t,i,n,a,s){const o=this.common(i,a),c=t.boxShadow==="none"?[]:ri(t.boxShadow).reverse(),l=(u,h)=>{if(u.includes("inset")!==h)return;const f=ln.exec(u)?.[0]??"",[m=0,v=0,p=0,g=0]=(u.replace(f,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);lt(f)||!m&&!v&&!p&&!g||e.push({...o,kind:"shadow",color:f,r:n,dx:m,dy:v,blur:p,spread:g,inset:h})};if(c.forEach(u=>l(u,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const u=ri(t.backgroundImage)[0];u.includes("gradient(")?a.ink={paint:u,box:{...i}}:lt(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else lt(t.backgroundColor)||e.push({...o,kind:"fill",paint:t.backgroundColor,r:n}),t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,o,s);c.forEach(u=>l(u,!0)),this.borders(e,t,o,n);const d=parseFloat(t.outlineWidth);if(d&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!lt(t.outlineColor)){const u=d+(parseFloat(t.outlineOffset)||0);e.push({...o,...xh(i,u),kind:"ring",color:t.outlineColor,r:n.map(h=>h?h+u:0),width:d})}}masksOf(e,t,i,n){const a=e,s=ri(e.maskImage||a.webkitMaskImage||"none").filter(u=>u!=="none");if(!s.length)return[];const o={...t,r:i,turn:n},c=(u,h)=>{const f=ri(u);return f[h%f.length]},l=`${e.maskComposite} ${a.webkitMaskComposite}`;if(s.length>1&&/exclude|subtract|xor/.test(l)){const u=h=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${h}`])||0)+(parseFloat(a[`border${h}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:u("Top"),r:u("Right"),b:u("Bottom"),l:u("Left")}}]}const d=s.flatMap((u,h)=>{const f={size:c(e.maskSize||"auto",h),position:c(e.maskPosition||"0% 0%",h),repeat:c(e.maskRepeat||"repeat",h)},m=cn(u);return m?[{...o,src:this.address(m),fit:f}]:u.includes("gradient(")?[{...o,paint:u,fit:f}]:[]});return/intersect|source-in/.test(l)?d:d.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Ee.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Ee.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,s){const o=ri(t.backgroundImage),c=(l,d)=>{const u=ri(l);return u[d%u.length]};for(let l=o.length-1;l>=0;l--){const d=o[l];if(d==="none")continue;const u={size:c(t.backgroundSize,l),position:c(t.backgroundPosition,l),repeat:c(t.backgroundRepeat,l)};let h=a;c(t.backgroundAttachment,l)==="fixed"&&u.size==="auto"&&(u.size="cover");const f=cn(d);f?e.push({...h,kind:"image",src:this.address(f),fit:u,r:n}):d.includes("gradient(")?e.push({...h,kind:"fill",paint:d,r:n,fit:u}):s&&!this.remarks.includes(`background ${d.slice(0,24)}`)&&this.remarks.push(`background ${d.slice(0,24)}`)}}borders(e,t,i,n){const a=c=>{const[l,d]=[t[`border${c}Color`],t[`border${c}Style`]];return{width:d==="none"||d==="hidden"||lt(l)?0:parseFloat(t[`border${c}Width`]),color:l,style:d}},s=[a("Top"),a("Right"),a("Bottom"),a("Left")],[o]=s;if(s.every(c=>c.width===o.width&&c.color===o.color&&c.style===o.style)&&o.width&&(o.style==="solid"||n.some(c=>c>0)))e.push({...i,kind:"ring",color:o.color,r:n,width:o.width});else if(s.some(c=>c.width)){const c=n.some(l=>l>0)?[...i.clips,{x:i.x,y:i.y,w:i.w,h:i.h,r:n,turn:i.turn}]:i.clips;e.push({...i,clips:c,kind:"sides",sides:s})}}replaced(e,t,i,n,a){const s=a.layer.flow,o=()=>{const d=v=>parseFloat(t.getPropertyValue(v))||0,[u,h,f,m]=["top","right","bottom","left"].map(v=>d(`border-${v}-width`)+d(`padding-${v}`));return{x:i.x+m,y:i.y+u,w:i.w-m-h,h:i.h-u-f}},c=d=>{s.push(d),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(d,this.pieces.stands(e,t,i,a.solid),a)},l={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ct(e,"IMG")){const d=this.sourceOf(e),u=o();if(!d||u.w<1||u.h<1)return!0;const h={...this.common(u,a),kind:"image",src:this.address(d),fit:l,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(h.src)?s.push(h):c(h),!0}if(ya(e)){const d=this.cells(e,a),u=o();return u.w>0&&u.h>0&&(d?h=>s.push(h):c)({...this.common(u,a),kind:"image",src:wh(e,u),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Fi}),!0}if(ct(e,"CANVAS")||ct(e,"VIDEO")){const d=ct(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",u={...this.common(o(),a),kind:"image",src:d?this.address(d):"",fit:l,r:n};return d||(u.live=e),s.push(u),!0}return ct(e,"IFRAME")?(s.push({...this.common(o(),a),kind:"fill",paint:"rgba(127, 127, 127, 0.18)",r:n}),this.remarks.push(`iframe ${e.src.slice(0,80)}`),!0):ct(e,"INPUT")||ct(e,"TEXTAREA")||ct(e,"SELECT")?(this.field(e,t,o(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const s=Ee.win.getComputedStyle(a),o=this.boxOf(a.getBoundingClientRect());Math.abs(o.w-n.width)>1||Math.abs(o.h-n.height)>1||this.cell(a,o,s.fill,parseFloat(s.fillOpacity)*parseFloat(s.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const s=vh(i,a.behind)*n;this.solids.push({...t,r:0,lift:s,top:s,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){this.mover||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter)||this.cuts.push({op:e,lift:t,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ct(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const S=e.type==="radio",T=S?[50,50,50,50]:[2,2,2,2],C=this.common(i,n);if(e.type==="range")n.layer.flow.push({...C,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const _=(e.type==="checkbox"||S)&&e.checked;n.layer.flow.push({...C,kind:"fill",paint:_?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:T}),n.layer.flow.push({...C,kind:"ring",color:_?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:T,width:1})}return}const a=ct(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,s=!a&&!ct(e,"SELECT"),o=ct(e,"INPUT")&&e.type==="password",c=s?e.placeholder:o?"\u2022".repeat(a.length):a;if(!c)return;const l=Pr(c,s?Ee.win.getComputedStyle(e,"::placeholder").textTransform:t.textTransform),d=s?Ee.win.getComputedStyle(e,"::placeholder").letterSpacing:t.letterSpacing,u=s?Ee.win.getComputedStyle(e,"::placeholder").color:t.color,h=s&&parseFloat(Ee.win.getComputedStyle(e,"::placeholder").opacity)||1,f=dn(t),m=pn(f),v=ct(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),p=ki(l,f,d),g=parseFloat(t.lineHeight)||m.ascent+m.descent,b=ct(e,"TEXTAREA")?i.y+g/2:i.y+i.h/2,w=v||t.textAlign==="center"?i.x+(i.w-p)/2:i.x,M={...i,r:Fi,turn:n.turn};n.layer.flow.push({...this.common({x:w,y:b-g/2,w:p,h:g},n),alpha:n.alpha*h,clips:[...n.clips,M],kind:"text",text:l,font:f,paint:u,over:null,spacing:d==="normal"?"0px":d,baseline:b+(m.ascent-m.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],s=Ee.doc.createRange();s.selectNodeContents(e);const o=s.getClientRects()[0];if(!o)return;const c=t.listStylePosition==="inside",l=Ee.win.getComputedStyle(e,"::marker"),d=dn(l.fontSize?l:t),u=pn(d),h=this.boxOf(e.getBoundingClientRect()),f=[...e.parentElement?.children??[]].filter(_=>_.tagName==="LI").indexOf(e),m=e.parentElement?.start??1,v=e.value||m+f,p=String.fromCharCode(97+(v-1)%26),g=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${p}.`,"upper-alpha":`${p.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${v}.`),b=parseFloat(t.fontSize),w=g==="\u2022"||g==="\u25E6"||g==="\u25AA",M=parseFloat(t.lineHeight)||u.ascent+u.descent,S=w?b*.36:ki(g,d),T=this.boxOf(o).y,C=c?this.boxOf(o).x-S-b*(a?.12:.3):h.x-S-b*.3;if(w){const _=u.ascent*2/3,y=(_+1)/4,A=c?this.boxOf(o).x-y*2-8:h.x-_-8,[R,U]=[A+y,T+(o.height-u.ascent-u.descent)/2+(u.ascent-_)*1.5+y];i.layer.flow.push({...this.common({x:R-y,y:U-y,w:y*2,h:y*2},i),kind:"fill",paint:l.color||t.color,r:g==="\u25AA"?Fi:[y,y,y,y]});return}i.layer.flow.push({...this.common({x:C,y:T,w:S,h:o.height},i),kind:"text",text:g,font:d,paint:l.color||t.color,over:null,spacing:"0px",baseline:T+(Math.min(M,o.height)-u.ascent-u.descent)/2+u.ascent,lines:[],rtl:!1})}pseudo(e,t,i,n){const a=Ee.win.getComputedStyle(e,t),{content:s}=a;if(s==="none"||s==="normal"||a.display==="none"||a.visibility!=="visible")return;let o=parseFloat(a.opacity);if(o<.02)return;const c=[...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(O=>O[1].replace(/\\(.)/g,"$1")).join(""),l=cn(s.split(" / ")[0]),d=dn(a),u=pn(d),h=Ro(a),f={...n,alpha:n.alpha*o};a.filter!=="none"&&(f.filter=`${f.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(f.blend=a.mixBlendMode);const m=O=>parseFloat(O)||0,v={t:m(a.paddingTop)+m(a.borderTopWidth),r:m(a.paddingRight)+m(a.borderRightWidth),b:m(a.paddingBottom)+m(a.borderBottomWidth),l:m(a.paddingLeft)+m(a.borderLeftWidth)},p=parseFloat(a.lineHeight)||u.ascent+u.descent,g=a.boxSizing==="border-box";let b=m(a.width)+(g?0:v.l+v.r),w=m(a.height)+(g?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(b=(c?ki(c,d,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(w=(c?p:0)+v.t+v.b);let M,S;const T=a.position==="absolute"||a.position==="fixed";if(T){if(a.position==="fixed")return;const O=va(e)??Ee.doc.documentElement,q=this.boxOf(O.getBoundingClientRect()),G=Ee.win.getComputedStyle(O),Y={x:q.x+m(G.borderLeftWidth),y:q.y+m(G.borderTopWidth)};O===Ee.doc.documentElement&&Object.assign(Y,{x:-this.left,y:0}),M=Y.x+m(a.left)+m(a.marginLeft),S=Y.y+m(a.top)+m(a.marginTop)}else{const O=this.boxOf(e.getBoundingClientRect()),q={x:O.x+m(i.borderLeftWidth)+m(i.paddingLeft),y:O.y+m(i.borderTopWidth)+m(i.paddingTop)},G={x:O.x+O.w-m(i.borderRightWidth)-m(i.paddingRight),y:O.y+O.h-m(i.borderBottomWidth)-m(i.paddingBottom)},Y=i.display.includes("flex")||i.display.includes("grid"),$=a.display.startsWith("inline")||Y,fe=Ee.doc.createRange();fe.selectNodeContents(e);const de=[...fe.getClientRects()].filter(Le=>Le.width>0),ne=t==="::before"?de[0]:de.at(-1),Me=ne&&this.boxOf(ne),[ke,Z,Q,ve]=[m(a.marginLeft),m(a.marginRight),m(a.marginTop),m(a.marginBottom)];if($&&!(Y&&i.flexDirection.startsWith("column"))){const Le=Y?m(i.columnGap):0;Me?M=t==="::before"?Me.x-b-Z-Le:Me.x+Me.w+ke+Le:M=i.textAlign==="center"||Y&&i.justifyContent==="center"?q.x+(G.x-q.x-b)/2:q.x+ke,S=(Me&&!Y?Me.y+Me.h/2:(q.y+G.y)/2)-w/2+(Q-ve)/2}else M=q.x+ke,S=t==="::before"?q.y+Q:G.y-w-ve}const C=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(C){const O=C[2].split(",").map(Number),[q,G]=C[1]?[O[12],O[13]]:[O[4],O[5]],[Y,$]=a.transformOrigin.split(" ").map(parseFloat),fe=h??[1,0,0,1],[de,ne]=[b/2-Y,w/2-$];M+=q+Y+fe[0]*de+fe[2]*ne-b/2,S+=G+$+fe[1]*de+fe[3]*ne-w/2}if(a.translate&&a.translate!=="none"){const[O,q="0"]=a.translate.split(" "),G=(Y,$)=>m(Y)*(Y.endsWith("%")?$/100:1);M+=G(O,b),S+=G(q,w)}h&&(f.turn=f.turn?un(f.turn,h):h);const _={x:M,y:S,w:b,h:w};if(b<=0||w<=0)return;const y=parseInt(a.zIndex),A=T||a.position==="relative"?new Cr(Number.isNaN(y)?0:y):null;A&&(A.z<0?n.context.under:n.context.over).push(A),T&&(f.clips=va(e)===e?n.clips:n.held);const R=A?A.flow:n.layer.flow,U=this.masksOf(a,_,ga(a,_),f.turn);if(U.length&&(f.masks=[...f.masks??[],...U]),this.paintBox(R,a,_,ga(a,_),f,null),l&&R.push({...this.common(_,f),kind:"image",src:this.address(l),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Fi}),!c.trim())return;const I=S+v.t+(w-v.t-v.b)/2,P=ki(c,d,a.letterSpacing),D=b-v.l-v.r,F=M+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(D-P)/2:0);R.push({...this.common({x:F,y:I-p/2,w:P,h:p},f),kind:"text",text:Pr(c,a.textTransform),font:d,paint:_a(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:I+(u.ascent-u.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const s=dn(i),o=pn(s),c=Ee.doc.createRange(),l=i.letterSpacing==="normal"?"0px":i.letterSpacing,d=n.ink&&lt(_a(i))?n.ink:null,u=d?.paint??_a(i),{webkitTextStrokeWidth:h,webkitTextStrokeColor:f}=i,m=parseFloat(h)>0&&!lt(f)?{color:f,width:parseFloat(h)}:void 0;if(lt(u)&&!m)return;const v=parseFloat(i.fontSize),p=i.direction==="rtl",g=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth-(parseFloat(i.paddingRight)||0):1/0,b=n.title||n.link<0||v<9?0:this.worded(t,n);let w=null;const M=(S,T)=>{const C=this.boxOf(T);let _=C;if(n.turn){const U=ki(Pr(S,i.textTransform),s,l),I=o.ascent+o.descent;_={x:C.x+(C.w-U)/2,y:C.y+(C.h-I)/2,w:U,h:I}}const y=_.y+(_.h-o.ascent-o.descent)/2+o.ascent;if(_.x+_.w>g){const U=g-_.x;for(;S&&ki(`${S}\u2026`,s,l)>U;)S=S.slice(0,-1);S+="\u2026",_={..._,w:ki(S,s,l)}}const A={...this.common(_,n),kind:"text",text:Pr(S,i.textTransform),font:s,paint:u,over:d?.box??null,stroke:m,spacing:l,baseline:y,lines:yh(n.deco??i,y,v),rtl:p};if(w?.lines.length&&A.lines.length&&Math.abs(w.baseline-y)<1&&_.x>w.x)for(const U of w.lines)U.w=_.x-w.x;w=A,n.layer.flow.push(A);const R=n.title||b;return R&&!n.turn&&!lt(u)&&n.alpha>.4&&this.cut(A,R,n),_.x+_.w<g};for(const S of a.matchAll(/\S+/gu)){c.setStart(e,S.index),c.setEnd(e,S.index+S[0].length);const T=c.getClientRects();if(!T.length)continue;if(T.length===1){if(T[0].width>0&&!M(S[0],T[0]))break;continue}let C="",_=null,y=S.index;for(const A of S[0]){c.setStart(e,y),c.setEnd(e,y+=A.length);const R=c.getClientRects()[0];if(!R)continue;_&&Math.abs(R.top-_.top)>2&&(M(C,_),C="",_=null),C+=A;const U=_??R;_=new DOMRect(Math.min(U.left,R.left),U.top,Math.max(U.right,R.right)-Math.min(U.left,R.left),U.height)}C&&_&&M(C,_)}}sections(e,t,i,n){const{settings:a}=this;let s=[];const o=y=>this.boxOf(y.getBoundingClientRect()).y,c=y=>{if(!/\p{L}/u.test(y))return"";const A=y.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim();if(A.length<=18)return A;const R=A.slice(0,18);return`${(R.lastIndexOf(" ")>7?R.slice(0,R.lastIndexOf(" ")):R).trim()}\u2026`};a.sections&&(s=a.sections.flatMap(({name:y,at:A})=>{const R=Ee.doc.querySelector(A);return R||this.remarks.push(`section "${y}": nothing matches ${A}`),R?[{name:y,y:o(R),at:R}]:[]}));const l=y=>{const A=Ee.win.getComputedStyle(y);return y.getClientRects().length&&A.visibility==="visible"&&y.getBoundingClientRect().height>8&&!y.closest("nav,footer,dialog,aside")},d=[...e.querySelectorAll("h1,h2")].filter(l),u=[...e.querySelectorAll("h3,h4,h5,h6")].filter(l);if(!a.sections){const y=new Set;for(const A of Ee.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')){if(A.pathname!==Ee.doc.location.pathname||A.hash.length<2)continue;const R=Ee.doc.getElementById(decodeURIComponent(A.hash.slice(1)));if(!R||y.has(R)||!e.contains(R)||!R.getClientRects().length)continue;y.add(R);const U=R.contains(e)||R.getBoundingClientRect().height>this.scroller.height*.8,I=U&&e.querySelector("h1"),P=U?I&&Ao(I).trim().length<=18&&c(Lr(I))||"Top":c(Lr(A));P&&s.push({name:P,y:o(R),at:R})}if(s.length>=3){const A=new Set([...y].map(R=>(R.matches("h1,h2")?R:R.querySelector("h1,h2"))?.tagName));for(const R of d){const U=o(R)-24,I=c(Lr(R));I&&A.has(R.tagName)&&![...y].some(P=>P.contains(R)||R.contains(P))&&!s.some(P=>Math.abs(P.y-U)<90)&&s.push({name:I,y:U,at:R})}}else{s=d.map(I=>({name:c(Lr(I)),y:o(I)-24,at:I})).filter(I=>I.name);let A=[];const R=I=>I.length?I[I.length-1].y-I[0].y+1:0,U=[];for(const I of s.length>2?[]:["H3","H4","H5","H6"]){const P=u.filter(F=>F.tagName===I),D=[];for(const F of P.sort((O,q)=>o(O)-o(q))){const O=c(Lr(F));O&&(!D.length||o(F)-24-D[D.length-1].y>60)&&D.push({name:O,y:o(F)-24,at:F})}!D.length||P.length/D.length>2||new Set(D.map(F=>F.name)).size<D.length||(s.length+U.length<3&&U.push(...D.filter(F=>parseFloat(Ee.win.getComputedStyle(F.at).fontSize)>=19&&!U.some(O=>Math.abs(O.y-F.y)<90))),R(D)>R(A)*1.3&&(A=D))}s.push(...(U.length?U:A).filter(I=>!s.some(P=>Math.abs(P.y-I.y)<90)))}if(s.sort((A,R)=>A.y-R.y),s=s.filter((A,R)=>R===0||A.y-s[R-1].y>(s[R-1].at?.matches("h1")?90:60)),s=s.filter(A=>A.y>=i-40&&A.y<n),this.source.name&&!(this.source.first&&this.source.last)?s=[{name:this.source.name,y:i}]:(!s.length||s[0].y-i>500||s[0].y-i>100&&!s[0].at?.matches("h1")&&!s[0].at?.querySelector("h1"))&&s.unshift({name:this.source.name??"Top",y:i}),s.length>16){const A=(s.length-1)/15;s=Array.from({length:16},(R,U)=>s[Math.round(U*A)])}}s.sort((y,A)=>y.y-A.y);const h=[...this.raw,...this.cuts.map(y=>y.op)].filter(y=>y.kind==="text"&&y.alpha>.2),f=new Map(this.cuts.map(y=>[y.op,y.lift])),m=(y,A)=>y.x+y.w>A.x-2&&y.x<A.x+A.w+2&&y.y+y.h/2>A.y&&y.y+y.h/2<A.y+A.h,v=y=>y.reduce((A,R)=>!A||R.y+R.h/2<A.y||R.x<A.x&&R.y<A.y+A.h/2?R:A,null),p=[...h.map(y=>({x:y.x,y:y.y,w:y.w,h:y.h,top:f.get(y)??0,solid:!1})),...this.raw.filter(y=>y.kind!=="text"&&y.kind!=="shadow"&&y.alpha>.2&&y.w>3&&y.h>3&&Math.max(y.w,y.h)<(y.kind==="image"?240:48)).map(y=>({x:y.x,y:y.y,w:y.w,h:y.h,top:0,solid:!1})),...this.cuts.filter(y=>y.op.kind==="image"&&!y.on&&(y.op.w>=48||y.op.h>=48)).map(({op:y,lift:A})=>({x:y.x,y:y.y,w:y.w,h:y.h,top:A,solid:!0})),...this.solids.filter(y=>!y.on).map(y=>({x:y.x,y:y.y,w:y.w,h:y.h,top:y.top,solid:!0}))],g=(y,A)=>{const R=(D,F)=>ni(D,F).reduce((O,q)=>O+q,0)>1.5;let U=this.background,I=!1;for(const D of this.raw)D.kind!=="fill"&&D.kind!=="image"||D.alpha<.6||D.turn||D.w<60||D.h<30||D.x>y||D.x+D.w<y||D.y>A||D.y+D.h<A||D.clips.some(F=>y<F.x||y>F.x+F.w||A<F.y||A>F.y+F.h)||(D.kind==="image"?I=!0:D.paint.includes("gradient(")?[U,I]=[tr(ln.exec(D.paint)?.[0]??U,U),!1]:[U,I]=[tr(D.paint,U),I&&ni(D.paint,"#000").join()!==ni(D.paint,"#fff").join()]);if(!I)return R(U,"#fff");const P=h.reduce((D,F)=>Math.abs(F.y+F.h/2-A)<60&&F.x>y-20&&(!D||F.x<D.x)?F:D,null);return P?.kind==="text"&&!P.paint.includes("gradient(")?!R(P.paint,U):R(U,"#fff")},b=y=>{const A=y.y+Math.min(y.h/2,150);let R=y;for(const U of p)U.x<R.x-1&&U.y+2<A&&U.y+U.h-2>A&&(R=U);return{x:R.x-(R.solid?0:10)-t/2,y:A,h:R.top/(R.solid?1:2),pale:g(R.x-14,A)}},w=y=>y.reduce((A,R)=>!A||R.x<A.x?R:A,null),M=(y,A)=>y.x+y.w/2>A.x-4&&y.x+y.w/2<A.x+A.w+4&&y.y+y.h/2>A.y&&y.y+y.h/2<A.y+A.h,S=y=>{const A=p.filter(P=>M(P,y)),R=A.reduce((P,D)=>!P||D.y+D.h/2<P.y?D:P,null);if(!R)return null;const U=w(A.filter(P=>P.y<R.y+R.h&&P.y+P.h>R.y)),I=w(A.filter(P=>P.solid));return b(I&&I.x<U.x-6?I:U)},T=y=>this.boxOf(y.getBoundingClientRect()),C=(y,A,R)=>{const U=new Map;for(const D of y.children){if(D.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||y.matches("pre,code")||!D.getClientRects().length)continue;const F=T(D);if(F.h<12||F.w<60||F.y<A||F.y+F.h>R+30||!p.some(q=>M(q,F)))continue;const O=`${D.tagName} ${y.matches("ul,ol,dl")?"":D.getAttribute("class")??""}`;U.set(O,[...U.get(O)??[],F])}const I=[...U].filter(([,D])=>D.length===1);for(const[D,[F]]of I){const O=I.find(([q,[G]])=>q!==D&&U.has(q)&&q.split(" ")[0]===D.split(" ")[0]&&Math.abs(G.x-F.x)<6&&Math.abs(G.w-F.w)<6&&Math.abs(G.h-F.h)<F.h*.3);O&&(U.get(O[0]).push(F),U.delete(D))}const P=[];for(const D of U.values()){const F=[];for(const O of D.sort((q,G)=>q.y-G.y||q.x-G.x)){const q=F[F.length-1];q&&O.y<q.y+q.h-4?O.x<q.x&&(F[F.length-1]=O):F.push(O)}F.length>1&&Math.max(...F.map(O=>O.x))-Math.min(...F.map(O=>O.x))<40&&P.push(F)}return P.length?P:[...y.children].flatMap(D=>{if(D.matches("nav,footer,dialog,aside,svg,pre"))return[];if(!D.getClientRects().length)return Ee.win.getComputedStyle(D).display==="contents"?C(D,A,R):[];const F=T(D);return F.y+F.h<A||F.y>R?[]:C(D,A,R)})},_=(y,A,R,U)=>{const I=y&&(y.matches("h1,h2,h3,h4,h5,h6")?y:y.querySelector("h1,h2,h3,h4,h5,h6")),P=d.filter(ne=>o(ne)>A-30&&o(ne)<R).sort((ne,Me)=>o(ne)-o(Me)),D=I?[I]:[P.find(ne=>ne.matches("h1")),...P].filter(ne=>ne!==void 0);let F=null,O=null;for(const ne of D)if(F=v(h.filter(Me=>m(Me,T(ne)))),F){O=ne;break}if(U&&F&&O?.matches("h1"))return[b({...F,top:f.get(F)??0,solid:!1})];const q=F?F.y+F.h:A,G=C(e,q-2,R),Y=Math.max(1,Math.max(...p.filter(ne=>ne.y>=q-2&&ne.y+ne.h<=R).map(ne=>ne.y+ne.h),q)-q),$=ne=>ne[ne.length-1].y+ne[ne.length-1].h-ne[0].y,fe=Math.min(...p.filter(ne=>ne.y>=q-2&&ne.y+ne.h<=R).map(ne=>ne.x)),de=G.filter(ne=>$(ne)>Y*.2).flat().flatMap(ne=>S(ne)??[]).filter(ne=>ne.x+t/2<fe+t*.2);if(!de.length){const ne=this.raw.find(Me=>Me.kind==="image"&&Me.w>t*.4&&Me.h>120&&Me.x<t*.2&&Me.y>=q-2&&Me.y+Me.h<=R+30);if(ne)return[{x:ne.x-4-t/2,y:ne.y+ne.h/2,h:0,pale:g(ne.x-14,ne.y+ne.h/2)}]}return(de.length?de:[S({x:0,y:q-2,w:t,h:R-q})].filter(ne=>ne!==null)).sort((ne,Me)=>ne.y-Me.y).filter((ne,Me,ke)=>Me===0||ne.y-ke[Me-1].y>8)};return s.map(({name:y,y:A,at:R},U)=>{const I=U===0?i:Math.max(i,A),P=s[U+1]?.y??n;return{name:y,x:0,y:I,w:t,h:P-I,targets:_(R,I,P,this.source.first&&U===0)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(s,o,c,l)=>{const d=(o??"").replace(/\s+/g," ").trim();if(!d||d.length>28||n.length>=40)return;const u=s.x+s.w/2<t/2-20?-1:1,h=u<0?s.x:s.x+s.w;(u<0?h>t*.2:h<t*.8)||n.some(f=>f.side===u&&Math.abs(f.y-s.y)<40)||n.push({text:d,x:h-t/2,y:s.y,h:l,side:u,link:c})};if(i){for(const s of e.querySelectorAll(i.at)){const o=this.solidOf.get(s),c=o&&this.solids.includes(o)?o:null,l=this.links.findIndex(d=>s.contains(d.element)||d.element.contains(s));a(c??this.boxOf(s.getBoundingClientRect()),(s.querySelector(i.name)??s).textContent,l,c?.top??0)}return n}for(const s of this.solids){if(s.kind!=="image"||s.w<140||s.w>t*.62)continue;let o=s.element.parentElement;for(let l=0;l<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");l++)o=o.parentElement;const c=o?.querySelectorAll("h2,h3,h4,h5,h6");!o||c?.length!==1||a(s,c[0].textContent,s.link>=0?s.link:this.links.findIndex(l=>o.contains(l.element)),s.top)}return n}}const tr=(r,e)=>`rgb(${ni(r,e).map(t=>Math.round(t*255)).join(", ")})`;function Ao(r){const e=Ee.doc.createTreeWalker(r,4),t=Ee.doc.createRange();let i="",n=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}t.selectNodeContents(a);const s=t.getBoundingClientRect();n&&(s.left-n.right>2||s.top>=n.bottom-2)&&(i+=" "),i+=a.data,n=s}return i}const Lr=r=>Pr(Ao(r),Ee.win.getComputedStyle(r).textTransform==="capitalize"?"capitalize":"none");function gh(r){const[,,e=0,t=0]=r.replace(ln,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function vh(r,e){const[t,i]=[ni(r,e),ni(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const _h=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",xh=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),un=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function Ro(r){let e=[1,0,0,1];if(r.rotate&&r.rotate!=="none"){const i=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(r.scale&&r.scale!=="none"){const[i,n=i]=r.scale.split(" ").map(Number);e=un(e,[i,0,0,n])}const t=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(t){const i=t[2].split(",").map(Number);e=un(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function ga(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(c=>{const l=r[c],d=parseFloat(l)||0;return l.includes("%")?d/100*Math.min(e.w,e.h):d}),[i,n,a,s]=t,o=Math.min(1,e.w/(i+n||1),e.w/(a+s||1),e.h/(i+s||1),e.h/(n+a||1));return t.map(c=>c*o)}function va(r){for(let e=r;e;e=e.parentElement){const t=Ee.win.getComputedStyle(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const dn=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},_a=r=>r.webkitTextFillColor||r.color,Pr=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function yh(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,s=[],o=r.textDecorationColor||r.color;return lt(o)?[]:(i.includes("underline")&&s.push({y:e+a,h:n,color:o}),i.includes("line-through")&&s.push({y:e-t*.28,h:n,color:o}),s)}const xa=new WeakMap;let Ee;function Co(r){let e=xa.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},xa.set(r,e)}Ee=e}const Mh=r=>xa.get(r)?.metrics.clear(),ct=(r,e)=>r.tagName===e,ya=r=>r.tagName==="svg";function pn(r){let e=Ee.metrics.get(r);if(!e){Ee.g.font=r;const t=Ee.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Ee.metrics.set(r,e)}return e}function ki(r,e,t="0px"){const{g:i}=Ee;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const Lo=new Map;function ni(r,e="#fff"){const t=`${r} ${e}`,i=Lo.get(t);if(i)return i;const{g:n}=Ee;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),s=[a[0]/255,a[1]/255,a[2]/255];return Lo.set(t,s),s}const Sh=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],bh={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal"};function wh(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((l,d)=>{const u=Ee.win.getComputedStyle(l),h=l.closest("defs,symbol")&&l.parentElement?Ee.win.getComputedStyle(l.parentElement):null,f=d>0&&u.display==="none"?[]:Sh;n[d].removeAttribute("class"),n[d].setAttribute("style",f.map(m=>[m,u.getPropertyValue(m)]).filter(([m,v])=>v&&!(h&&/^(fill|stroke)/.test(m)&&h.getPropertyValue(m)===v&&!l.hasAttribute(m))&&bh[m]!==v&&!(d===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(m))&&!(m.startsWith("transform-")&&u.transform==="none")&&!(/^(font|text|letter|dominant)/.test(m)&&!/^t(ext|span)$/i.test(l.tagName))&&!(m.startsWith("stop")&&l.tagName!=="stop")).map(([m,v])=>`${m}:${v.replace(/url\("[^"#]*#/g,'url("#')}`).join(";"))}),i.forEach((l,d)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(l.tagName))return;const u=l.parentElement,h=l.getAttribute("attributeName")??"",f=u?.[h]?.animVal,m=n[i.indexOf(u)];f&&typeof f.value=="number"&&m?.setAttribute(h,String(f.value)),n[d].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),s=new Set,o=l=>{for(const d of l.querySelectorAll("use")){const u=(d.getAttribute("href")??d.getAttribute("xlink:href")??"").split("#")[1];if(!u||s.has(u)||t.querySelector(`[id="${CSS.escape(u)}"]`))continue;const h=Ee.doc.getElementById(u);if(!h)continue;s.add(u);const f=h.cloneNode(!0);a.append(f),o(f)}};o(t),a.childNodes.length&&t.prepend(a),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w} ${e.h}`);const c=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*c)),t.setAttribute("height",String(e.h*c)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=Ee.win.getComputedStyle(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}class Ma{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement;const i=(t.scroller?e.querySelector(t.scroller):null)??this.find();this.inner=!!i&&i!==e.documentElement&&i!==e.body,this.root=this.inner?i:e.body}doc;root;inner;win;page;find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+200||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!n||a.scrollHeight>n.scrollHeight)&&(n=a);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function Po(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),ir(e)])}}const ir=r=>new Promise(e=>setTimeout(e,r));function Eh(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const s=a.scrollHeight-a.clientHeight;s<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=s)}return n}class Th{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async s=>{const{at:o,name:c,open:l,settings:d={}}=typeof s=="string"?{at:s}:s,u=document.createElement("iframe");u.setAttribute("scrolling","no"),u.setAttribute("aria-hidden","true"),u.tabIndex=-1,u.dataset.curved3dPage="",u.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const h=new Promise(v=>u.addEventListener("load",v,{once:!0}));u.src=o,this.host.append(u),await Promise.race([h,ir(9e3)]);const f=u.contentDocument;if(!f?.body?.childElementCount)return this.missing.push(o),u.remove(),null;if(await Promise.race([f.fonts.ready,ir(1500)]),await Promise.all([ir(350),Po(f,2500)]),l){const v=f.querySelector(l);v?v.click():this.missing.push(`${o} ${l}`),await ir(1400)}let m=0;for(let v=0;v<3;v++){const p=Eh(f,d.content);if(p<8||m>6e3)break;m+=p,u.style.height=`${window.innerHeight+m}px`,await ir(500)}return{frame:u,more:m,name:c??(f.querySelector("h1")?.textContent?.trim()||f.title),settings:{dark:t,width:i,picture:n,...d}}}));this.joined=a.filter(s=>s!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:s,name:o,settings:c},l)=>{const d=s.contentDocument;a.push({doc:d,scroller:new Ma(d,c),settings:c,first:!1,last:l===n.length-1,name:o})}),ph(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const Sa=new WeakMap,fn=new WeakSet,Uo=new WeakSet,Ah=r=>Sa.get(r)??r,Rh=420,Ch=6e3,Lh=[90,700,1600,3200];let mn=null;function Do(r){mn??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),mn.clearRect(0,0,24,24);try{return mn.drawImage(r,0,0,24,24),mn.getImageData(0,0,24,24).data.every((e,t)=>t%4!==3||e===0)}catch{return!1}}function Ph(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||Sa.has(t)||fn.has(t)||Uo.has(t))return;fn.add(t);const i=t;return!i.width||!i.height||!Do(i)?void fn.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let s=!1;const o=[i,i.parentElement].filter(p=>p!==null),c=o.map(p=>p.getAttribute("style")),l=()=>o.forEach((p,g)=>c[g]===null?p.removeAttribute("style"):p.setAttribute("style",c[g])),d=()=>{s||(s=!0,fn.delete(i),f.disconnect(),l(),n())};let u=!0;const h=()=>{if(s||Do(i))return;const p=document.createElement("canvas");[p.width,p.height]=[i.width,i.height],p.getContext("2d").drawImage(i,0,0),Sa.set(i,p),u||e(i),d()},f=new a.ResizeObserver(()=>{h(),a.requestAnimationFrame(h)});o.forEach(p=>f.observe(p));const m=()=>{s||a.requestAnimationFrame(()=>{h(),setTimeout(m)})};m();const v=()=>{if(!s){a.dispatchEvent(new a.Event("resize"));for(const p of o)p!==i&&(p.style.width=`${p.getBoundingClientRect().width-1}px`);setTimeout(()=>!s&&l(),90)}};for(const p of Lh)setTimeout(v,p);setTimeout(()=>{u=!1,n()},Rh),setTimeout(()=>{s||Uo.add(i),d()},Ch)})}))}async function Io(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function Uh(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await Io(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}class Dh{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=Ph(e.map(c=>c.kind==="image"?c.live:void 0),i),a=new Set;for(const c of e){c.kind==="image"&&c.src&&!this.found.has(c.src)&&a.add(c.src);for(const l of c.masks??[])l.src&&!this.found.has(l.src)&&a.add(l.src)}if(!a.size)return void await n;let s=!0;const o=Promise.all([...a].map(c=>{let l=this.coming.get(c);return l||this.coming.set(c,l=this.fetch(c)),l.then(()=>{s||i(c)})}));await Promise.race([o,new Promise(c=>setTimeout(c,t))]),s=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=await Io(e,t)??(t?await Uh(e):null);this.found.set(e,i),i||this.blocked.add(e.slice(0,160))}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...s]=[[1,1],[22,1],[1,22],[22,22]].map(([o,c])=>[...i.getImageData(o,c,1,1).data]);s.every(o=>o.every((c,l)=>Math.abs(c-a[l])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const n=24,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d",{willReadFrequently:!0});let o=!1;try{s.drawImage(i,0,0,n,n);const{data:c}=s.getImageData(0,0,n,n),l=(u,h)=>c[(h*n+u)*4+3]<128,d=[0,n-1].flatMap(u=>[0,n-1].map(h=>[...c.slice((u*n+h)*4,(u*n+h)*4+4)]));d.every(u=>u[3]>250&&u.every((h,f)=>Math.abs(h-d[0][f])<5))&&this.grounds.set(e,[d[0][0]/255,d[0][1]/255,d[0][2]/255]),o=[l(1,1),l(n-2,1),l(1,n-2),l(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const ba=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},Ur=(r,e)=>{const t=ba(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function wa(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const s=r.getContext("2d",{alpha:!1});s.fillStyle=n,s.fillRect(0,0,r.width,r.height),s.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),s.translate(-e.x,-e.y),Dr(s);for(const o of i)Ur(o,e)&&Ir(s,o,t,a)}function Dr(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function Ih(r,e,t,i){const n=r.getTransform(),a=ba(e)+1,[s,o]=[Math.max(0,Math.floor(n.a*(e.x-a)+n.e)),Math.max(0,Math.floor(n.d*(e.y-a)+n.f))],c=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+a)+n.e))-s,l=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+a)+n.f))-o;if(c<=0||l<=0)return;const d=()=>{const h=Object.assign(document.createElement("canvas"),{width:c,height:l}).getContext("2d");return Dr(h),h.setTransform(n.a,0,0,n.d,n.e-s,n.f-o),h},u=d();Ir(u,{...e,masks:void 0,blend:""},t,i);for(const h of e.masks){const f=d();h.turn&&No(f,h,h.turn),f.beginPath(),Bt(f,h,h.r);const{hole:m}=h;if(m){const v={x:h.x+m.l,y:h.y+m.t,w:h.w-m.l-m.r,h:h.h-m.t-m.b};Bt(f,v,h.r.map(p=>Math.max(0,p-m.t))),f.fill("evenodd")}else{f.clip();const v=h.src?i.get(h.src):null;if(h.src&&!v)return;try{Ea(f,h,v?ko(v,h):null,h.fit,t,(p,g)=>v?p.drawImage(v,g.x,g.y,g.w,g.h):Fo(p,h.paint,g,g))}catch{continue}}u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="destination-in",u.drawImage(f.canvas,0,0)}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=e.blend),r.drawImage(u.canvas,s,o),r.restore()}function Ir(r,e,t,i){if(e.masks?.length)return Ih(r,e,t,i);r.save();try{for(const n of e.clips){const a=ba(e);!n.path&&!n.turn&&n.r.every(s=>!s)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(Nh(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=e.blend),e.filter&&"filter"in r&&(r.filter=e.filter.replace(/(-?[\d.]+)px/g,(n,a)=>`${Number(a)*t}px`)),e.turn&&No(r,e,e.turn),zh(r,e,t,i)}catch{}r.restore()}function No(r,e,[t,i,n,a]){const[s,o]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,s-t*s-n*o,o-i*s-a*o)}function Bt(r,{x:e,y:t,w:i,h:n},a){a.every(s=>s<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(s=>Math.max(0,s)))}function Nh(r){const e=new Path2D;if(r.path?Oh(e,r):Bt(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[s,o]=[r.x+r.w/2,r.y+r.h/2],c=new Path2D;return c.addPath(e,new DOMMatrix([t,i,n,a,s-t*s-n*o,o-i*s-a*o])),c}const St=(r,e)=>{let t=0,i=!1;for(const[,n,a,s]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=s==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-o:o,i=!0}return i?t:e/2};function Oh(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")ri(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[s,o]=ai(n),c=[e.x+St(s,e.w),e.y+St(o,e.h)];a?r.lineTo(...c):r.moveTo(...c)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[s,o="50%"]=ai(a),[c,l]=[e.x+St(s,e.w),e.y+St(o,e.h)],[d,u=d]=ai(n),h=Math.min(c-e.x,e.x+e.w-c,l-e.y,e.y+e.h-l),f=(v,p)=>!v||/closest|farthest/.test(v)?h:St(v,p),m=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(c,l,f(d,m||e.w),f(u,m||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[s,o=s,c=s,l=o]=ai(n),d={x:e.x+St(l,e.w),y:e.y+St(s,e.h),w:0,h:0};d.w=e.x+e.w-St(o,e.w)-d.x,d.h=e.y+e.h-St(c,e.h)-d.y;const u=a?Math.min(St(ai(a)[0],Math.min(e.w,e.h)),d.w/2,d.h/2):0;Bt(r,d,[u,u,u,u])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function ai(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function Fh(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const u=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*u,e.h*u]}}else{const[u,h="auto"]=ai(t.size||"auto"),[f,m]=[u==="auto",h==="auto"];i=f?e?.w??r.w:St(u,r.w),n=m?e?.h??r.h:St(h,r.h),f&&!m&&a&&(i=n*a),m&&!f&&a&&(n=i/a)}const s=(u,h,f)=>{const m={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[u]??u;let v=0;for(const[,p,g,b]of m.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const w=b==="%"?Number(g)/100*(h-f):Number(g);v+=p.startsWith("-")?-w:w}return v},[o,c="center"]=ai(t.position||"0% 0%"),[l,d=l]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+s(o,r.w,i),y:r.y+s(c,r.h,n),w:i,h:n,rx:l!=="no-repeat",ry:d!=="no-repeat"}}function Ea(r,e,t,i,n,a){const s=Fh(e,t,i);if(s.w<.5||s.h<.5)return;if(s.x<=e.x+.5&&s.y<=e.y+.5&&s.x+s.w>=e.x+e.w-.5&&s.y+s.h>=e.y+e.h-.5||!s.rx&&!s.ry)return a(r,s);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(s.w*n))),o.height=Math.max(1,Math.min(4096,Math.round(s.h*n)));const c=o.getContext("2d");Dr(c),c.scale(o.width/s.w,o.height/s.h),a(c,{x:0,y:0,w:s.w,h:s.h});const l=r.createPattern(o,s.rx&&s.ry?"repeat":s.rx?"repeat-x":"repeat-y");l.setTransform(new DOMMatrix([s.w/o.width,0,0,s.h/o.height,s.x,s.y])),r.fillStyle=l,r.fillRect(e.x,e.y,e.w,e.h)}function Oo(r,e,{x:t,y:i,w:n,h:a}){const[,s,o,c]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const l=ri(c),d=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let u="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(l[0])||!d.test(l[0]))&&(u=l.shift()),u=u.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let h,f;if(o==="linear"){let w=Math.PI;const M=/(-?[\d.]+)(deg|turn|rad)/.exec(u);if(M)w=Number(M[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[M[2]];else if(u.startsWith("to ")){const[y,A,R,U]=["right","left","top","bottom"].map(F=>u.includes(F)),I=y||A,P=R||U,D=I&&P?Math.atan2(a,n):0;I&&P?w=R?y?D:-D:y?Math.PI-D:Math.PI+D:w=y?Math.PI/2:A?-Math.PI/2:R?0:Math.PI}const[S,T]=[Math.sin(w),-Math.cos(w)];f=Math.abs(n*S)+Math.abs(a*T)||1;const[C,_]=[t+n/2,i+a/2];h=y=>r.createLinearGradient(C-S*f/2,_-T*f/2,C+S*f*(y-.5),_+T*f*(y-.5))}else{const[w,M="50% 50%"]=u.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),S=A=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[A]??A,[T,C="50%"]=ai(M).map(S),[_,y]=[t+St(T,n),i+St(C,a)];if(o==="conic"){const A=/from (-?[\d.]+)(deg|turn|rad)/.exec(u),R=A?Number(A[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[A[2]]:0;f=360,h=()=>r.createConicGradient(R-Math.PI/2,_,y)}else{const[A,R,U,I]=[_-t,t+n-_,y-i,i+a-y].map(Math.abs),P=/circle/.test(w)||/^[\d.]+px$/.test(w.trim())&&!/ellipse/.test(w);let[D,F]=[0,0];const O=w.includes("closest")?Math.min:Math.max;if(/side/.test(w))[D,F]=P?[O(A,R,U,I),O(A,R,U,I)]:[O(A,R),O(U,I)];else if(/\d/.test(w)){const[G,Y=G]=ai(w.replace(/circle|ellipse/,""));[D,F]=[St(G,n),St(Y,P?n:a)]}else{const[G,Y]=[O(A,R),O(U,I)];[D,F]=P?[Math.hypot(G,Y),Math.hypot(G,Y)]:[G*Math.SQRT2,Y*Math.SQRT2]}f=D||1;const q=F/(D||1);h=G=>Object.assign(r.createRadialGradient(_,y,0,_,y,Math.max(.01,f*G)),{squash:{cy:y,by:q}})}}const m=[];for(const w of l){const M=ai(w),S=M.filter(C=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(C)).map(C=>{const _=/(-?[\d.]+)(turn|rad)/.exec(C);return _?Number(_[1])*(_[2]==="turn"?1:1/(Math.PI*2)):St(C.replace("deg","px"),f)/f}),T=M.find(C=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(C));if(T){S.length||m.push({color:T,at:null});for(const C of S)m.push({color:T,at:C})}}if(!m.length)return"transparent";m[0].at??=0,m[m.length-1].at??=1;let v=-1/0;for(const w of m)w.at!==null&&(v=w.at=Math.max(w.at,v));for(let w=1;w<m.length;w++){if(m[w].at!==null)continue;let M=w;for(;m[M].at===null;)M++;const[S,T]=[m[w-1].at,m[M].at];for(let C=w;C<M;C++)m[C].at=S+(T-S)*(C-w+1)/(M-w+1)}let p=m;if(s){const w=p[p.length-1].at-p[0].at;if(w>5e-4){const M=p;p=[];for(let S=Math.floor(-M[0].at/w)-1;S*w<=1+w&&p.length<3e3;S++)for(const T of M)p.push({color:T.color,at:T.at+S*w});p=p.filter((S,T)=>(p[T+1]?.at??1)>=0&&(p[T-1]?.at??0)<=1)}}const g=o==="conic"?1:Math.max(1,p[p.length-1].at),b=h(g);return p.forEach((w,M)=>{let{color:S}=w;if(lt(S)){const T=p[M-1]&&!lt(p[M-1].color)?p[M-1]:p.slice(M+1).find(C=>!lt(C.color));S=T?kh(T.color):"rgba(0,0,0,0)"}b.addColorStop(Math.min(1,Math.max(0,w.at/g)),S)}),b}const kh=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function Fo(r,e,t,i){const n=Oo(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:s,by:o}=a;o<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,o,0,s-o*s),r.fillRect(i.x,s+(i.y-s)/o,i.w,i.h/o),r.restore())}function Bh(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function zh(r,e,t,i){const n=Bh(e,t),{x:a,y:s,w:o,h:c}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),Bt(r,n,n.r),r.clip(),Ea(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(l,d)=>Fo(l,n.paint,d,d))):(r.fillStyle=n.paint,r.beginPath(),Bt(r,n,n.r),r.fill());case"shadow":{const{spread:l,inset:d}=n,u=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(l)+40,h=Math.ceil(n.w+u*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const f=r.getTransform();r.shadowOffsetX=f.a*(n.dx+h)+f.c*n.dy,r.shadowOffsetY=f.b*(n.dx+h)+f.d*n.dy,r.fillStyle="#000";const m=new Path2D,v=_=>n.blur?_:Math.round(_*t)/t,[p,g]=[v(n.x),v(n.y)],[b,w]=[v(n.x+n.w)-p,v(n.y+n.h)-g];Bt(m,{x:p,y:g,w:b,h:w},n.r);const M=new Path2D,S=d?-l:l,T={x:p-S-h,y:g-S,w:b+S*2,h:w+S*2};if(T.w<=0||T.h<=0)return;const C=n.r.map(_=>_>0?Math.max(0,_+S):0);return d?(r.clip(m),M.rect(T.x-u,T.y-u,T.w+u*2,T.h+u*2),Bt(M,T,C),r.fill(M,"evenodd")):(m.rect(p-u,g-u,b+u*2,w+u*2),r.clip(m,"evenodd"),Bt(M,T,C),r.fill(M))}case"ring":{const l=new Path2D;Bt(l,n,n.r);const d=n.width;return o>d*2&&c>d*2&&Bt(l,{x:a+d,y:s+d,w:o-d*2,h:c-d*2},n.r.map(u=>Math.max(0,u-d))),r.fillStyle=n.color,r.fill(l,"evenodd")}case"sides":{const[l,d,u,h]=n.sides.map(p=>p.width),[f,m]=[a+o,s+c],v=[[[a,s],[f,s],[f-d,s+l],[a+h,s+l]],[[f,s],[f,m],[f-d,m-u],[f-d,s+l]],[[f,m],[a,m],[a+h,m-u],[f-d,m-u]],[[a,m],[a,s],[a+h,s+l],[a+h,m-u]]];n.sides.forEach((p,g)=>{if(p.width){if(p.style==="dashed"||p.style==="dotted"){const b=p.width/2,w=[[a,s+b,f,s+b],[f-b,s,f-b,m],[a,m-b,f,m-b],[a+b,s,a+b,m]][g];return r.strokeStyle=p.color,r.lineWidth=p.width,r.lineCap=p.style==="dotted"&&p.width>1.5?"round":"butt",r.setLineDash(p.style==="dotted"?p.width>1.5?[.01,p.width*2]:[p.width,p.width]:[Math.max(3,p.width*2),Math.max(3,p.width*2)]),r.beginPath(),r.moveTo(w[0],w[1]),r.lineTo(w[2],w[3]),r.stroke()}r.fillStyle=p.color,r.beginPath(),v[g].forEach(([b,w],M)=>M?r.lineTo(b,w):r.moveTo(b,w)),r.fill()}});return}case"image":{const l=n.live?Ah(n.live):i.get(n.src);if(!l||n.live&&!Hh(n.live))return;r.beginPath(),Bt(r,n,n.r),r.clip();const d=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:ko(l,n);return Ea(r,n,d,n.fit,t,(u,h)=>u.drawImage(l,h.x,h.y,h.w,h.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?Oo(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),"letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let l=a;for(const d of n.text)r.fillText(d,l,n.baseline),l+=r.measureText(d).width+parseFloat(n.spacing)}for(const l of n.lines)r.fillStyle=l.color,r.fillRect(a,l.y,l.w??o,l.h)}}}const ko=(r,e)=>r.naturalWidth?{w:r.naturalWidth,h:r.naturalHeight}:{w:e.w,h:e.h},Bo=new WeakMap;function Hh(r){let e=Bo.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1),i.getImageData(0,0,1,1),e=!0}catch{e=!1}Bo.set(r,e)}return e}const Ta="186",Vh=0,zo=1,Gh=2,gn=1,Wh=2,Nr=3,Bi=0,Ut=1,jt=2,mi=0,Or=1,Ho=2,Vo=3,Go=4,Aa=5,Ai=100,Xh=101,jh=102,qh=103,Yh=104,Kh=200,Fr=201,$h=202,Jh=203,Wo=204,rr=205,Zh=206,Qh=207,eu=208,tu=209,iu=210,ru=211,nu=212,au=213,su=214,Ra=0,Ca=1,La=2,kr=3,Pa=4,Ua=5,Da=6,Ia=7,Xo=0,ou=1,lu=2,si=0,jo=1,qo=2,Yo=3,Ko=4,$o=5,Jo=6,Zo=7,Qo=300,zi=301,nr=302,Na=303,Oa=304,vn=306,Fa=1e3,gi=1001,ka=1002,bt=1003,cu=1004,_n=1005,xt=1006,Ba=1007,vi=1008,zt=1009,el=1010,tl=1011,Br=1012,za=1013,oi=1014,li=1015,ci=1016,Ha=1017,Va=1018,zr=1020,il=35902,rl=35899,nl=1021,al=1022,qt=1023,_i=1026,Hi=1027,sl=1028,Ga=1029,Vi=1030,Wa=1031,Xa=1033,xn=33776,yn=33777,Mn=33778,Sn=33779,ja=35840,qa=35841,Ya=35842,Ka=35843,$a=36196,Ja=37492,Za=37496,Qa=37488,es=37489,bn=37490,ts=37491,is=37808,rs=37809,ns=37810,as=37811,ss=37812,os=37813,ls=37814,cs=37815,hs=37816,us=37817,ds=37818,ps=37819,fs=37820,ms=37821,gs=36492,vs=36494,_s=36495,xs=36283,ys=36284,wn=36285,Ms=36286,hu=3200,ol=0,uu=1,Ri="",Ht="srgb",Hr="srgb-linear",En="linear",Ke="srgb",Ss=7680,du=7682,pu=514,fu=519,mu=512,gu=513,vu=514,bs=515,_u=516,xu=517,ws=518,yu=519,Mu=35044,Tn="300 es",hi=2e3,An=2001;function Su(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Rn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bu(){const r=Rn("canvas");return r.style.display="block",r}const ll={};function cl(...r){const e="THREE."+r.shift();console.log(e,...r)}function hl(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Pe(...r){r=hl(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Xe(...r){r=hl(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function ar(...r){const e=r.join(" ");e in ll||(ll[e]=!0,Pe(...r))}function wu(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Eu={[Ra]:Ca,[La]:Da,[Pa]:Ia,[kr]:Ua,[Ca]:Ra,[Da]:La,[Ia]:Pa,[Ua]:kr};class Gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Es=Math.PI/180,Ts=180/Math.PI;function Vr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function ze(r,e,t){return Math.max(e,Math.min(t,r))}function Tu(r,e){return(r%e+e)%e}function As(r,e,t){return(1-t)*r+t*e}function Gr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Dt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Ve{static{Ve.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sr{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let c=i[n+0],l=i[n+1],d=i[n+2],u=i[n+3],h=a[s+0],f=a[s+1],m=a[s+2],v=a[s+3];if(u!==v||c!==h||l!==f||d!==m){let p=c*h+l*f+d*m+u*v;p<0&&(h=-h,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){const b=Math.acos(p),w=Math.sin(b);g=Math.sin(g*b)/w,o=Math.sin(o*b)/w,c=c*g+h*o,l=l*g+f*o,d=d*g+m*o,u=u*g+v*o}else{c=c*g+h*o,l=l*g+f*o,d=d*g+m*o,u=u*g+v*o;const b=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=b,l*=b,d*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,a,s){const o=i[n],c=i[n+1],l=i[n+2],d=i[n+3],u=a[s],h=a[s+1],f=a[s+2],m=a[s+3];return e[t]=o*m+d*u+c*f-l*h,e[t+1]=c*m+d*h+l*u-o*f,e[t+2]=l*m+d*f+o*h-c*u,e[t+3]=d*m-o*u-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(n/2),u=o(a/2),h=c(i/2),f=c(n/2),m=c(a/2);switch(s){case"XYZ":this._x=h*d*u+l*f*m,this._y=l*f*u-h*d*m,this._z=l*d*m+h*f*u,this._w=l*d*u-h*f*m;break;case"YXZ":this._x=h*d*u+l*f*m,this._y=l*f*u-h*d*m,this._z=l*d*m-h*f*u,this._w=l*d*u+h*f*m;break;case"ZXY":this._x=h*d*u-l*f*m,this._y=l*f*u+h*d*m,this._z=l*d*m+h*f*u,this._w=l*d*u-h*f*m;break;case"ZYX":this._x=h*d*u-l*f*m,this._y=l*f*u+h*d*m,this._z=l*d*m-h*f*u,this._w=l*d*u+h*f*m;break;case"YZX":this._x=h*d*u+l*f*m,this._y=l*f*u+h*d*m,this._z=l*d*m-h*f*u,this._w=l*d*u-h*f*m;break;case"XZY":this._x=h*d*u-l*f*m,this._y=l*f*u-h*d*m,this._z=l*d*m+h*f*u,this._w=l*d*u+h*f*m;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(s-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(d-c)/f,this._x=.25*f,this._y=(n+s)/f,this._z=(a+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(a-l)/f,this._x=(n+s)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(s-n)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+s*o+n*l-a*c,this._y=n*d+s*c+a*o-i*l,this._z=a*d+s*l+i*c-n*o,this._w=s*d-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ul.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*n-o*i),d=2*(o*t-a*n),u=2*(a*i-s*t);return this.x=t+c*l+s*u-o*d,this.y=i+c*d+o*l-a*u,this.z=n+c*u+a*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=n*c-a*o,this.y=a*s-i*c,this.z=i*o-n*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rs.copy(this).projectOnVector(e),this.sub(Rs)}reflect(e){return this.sub(Rs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rs=new X,ul=new sr;class Ie{static{Ie.prototype.isMatrix3=!0}constructor(e,t,i,n,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l)}set(e,t,i,n,a,s,o,c,l){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],h=i[2],f=i[5],m=i[8],v=n[0],p=n[3],g=n[6],b=n[1],w=n[4],M=n[7],S=n[2],T=n[5],C=n[8];return a[0]=s*v+o*b+c*S,a[3]=s*p+o*w+c*T,a[6]=s*g+o*M+c*C,a[1]=l*v+d*b+u*S,a[4]=l*p+d*w+u*T,a[7]=l*g+d*M+u*C,a[2]=h*v+f*b+m*S,a[5]=h*p+f*w+m*T,a[8]=h*g+f*M+m*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-i*a*d+i*o*c+n*a*l-n*s*c}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*s-o*l,h=o*c-d*a,f=l*a-s*c,m=t*u+i*h+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(n*l-d*i)*v,e[2]=(o*i-n*s)*v,e[3]=h*v,e[4]=(d*t-n*c)*v,e[5]=(n*a-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-n*l,n*c,-n*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cs.makeScale(e,t)),this}rotate(e){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cs.makeRotation(-e)),this}translate(e,t){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cs=new Ie,dl=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Au(){const r={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Ke&&(n.r=xi(n.r),n.g=xi(n.g),n.b=xi(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ke&&(n.r=or(n.r),n.g=or(n.g),n.b=or(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ri?En:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return ar("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return ar("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Hr]:{primaries:e,whitePoint:i,transfer:En,toXYZ:dl,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:Ke,toXYZ:dl,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),r}const He=Au();function xi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function or(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let lr;class Ru{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lr===void 0&&(lr=Rn("canvas")),lr.width=e.width,lr.height=e.height;const n=lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=lr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rn("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=xi(a[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cu=0;class Ls{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(Ps(n[s].image)):a.push(Ps(n[s]))}else a=Ps(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function Ps(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ru.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let Lu=0;const Us=new X;class At extends Gi{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,i=gi,n=gi,a=xt,s=vi,o=qt,c=zt,l=At.DEFAULT_ANISOTROPY,d=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Vr(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Us).x}get height(){return this.source.getSize(Us).y}get depth(){return this.source.getSize(Us).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fa:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fa:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null,At.DEFAULT_MAPPING=Qo,At.DEFAULT_ANISOTROPY=1;class it{static{it.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const s=e.elements,o=s[0],c=s[4],l=s[8],d=s[1],u=s[5],h=s[9],f=s[2],m=s[6],v=s[10];if(Math.abs(c-d)<.01&&Math.abs(l-f)<.01&&Math.abs(h-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(l+f)<.1&&Math.abs(h+m)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(o+1)/2,b=(u+1)/2,w=(v+1)/2,M=(c+d)/4,S=(l+f)/4,T=(h+m)/4;return g>b&&g>w?g<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(g),n=M/i,a=S/i):b>w?b<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(b),i=M/n,a=T/n):w<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(w),i=S/a,n=T/a),this.set(i,n,a,t),this}let p=Math.sqrt((m-h)*(m-h)+(l-f)*(l-f)+(d-c)*(d-c));return Math.abs(p)<.001&&(p=1),this.x=(m-h)/p,this.y=(l-f)/p,this.z=(d-c)/p,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pu extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new At(n),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yt extends Pu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class fl extends At{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uu extends At{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class st{static{st.prototype.isMatrix4=!0}constructor(e,t,i,n,a,s,o,c,l,d,u,h,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l,d,u,h,f,m,v,p)}set(e,t,i,n,a,s,o,c,l,d,u,h,f,m,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=d,g[10]=u,g[14]=h,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/cr.setFromMatrixColumn(e,0).length(),a=1/cr.setFromMatrixColumn(e,1).length(),s=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const h=s*d,f=s*u,m=o*d,v=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=m+f*l,t[10]=s*c}else if(e.order==="YXZ"){const h=c*d,f=c*u,m=l*d,v=l*u;t[0]=h+v*o,t[4]=m*o-f,t[8]=s*l,t[1]=s*u,t[5]=s*d,t[9]=-o,t[2]=f*o-m,t[6]=v+h*o,t[10]=s*c}else if(e.order==="ZXY"){const h=c*d,f=c*u,m=l*d,v=l*u;t[0]=h-v*o,t[4]=-s*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*d,t[9]=v-h*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const h=s*d,f=s*u,m=o*d,v=o*u;t[0]=c*d,t[4]=m*l-f,t[8]=h*l+v,t[1]=c*u,t[5]=v*l+h,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const h=s*c,f=s*l,m=o*c,v=o*l;t[0]=c*d,t[4]=v-h*u,t[8]=m*u+f,t[1]=u,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*u+m,t[10]=h-v*u}else if(e.order==="XZY"){const h=s*c,f=s*l,m=o*c,v=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=h*u+v,t[5]=s*d,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Du,e,Iu)}lookAt(e,t,i){const n=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Ci.crossVectors(i,Nt),Ci.lengthSq()===0&&(Math.abs(i.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Ci.crossVectors(i,Nt)),Ci.normalize(),Cn.crossVectors(Nt,Ci),n[0]=Ci.x,n[4]=Cn.x,n[8]=Nt.x,n[1]=Ci.y,n[5]=Cn.y,n[9]=Nt.y,n[2]=Ci.z,n[6]=Cn.z,n[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],h=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],b=i[3],w=i[7],M=i[11],S=i[15],T=n[0],C=n[4],_=n[8],y=n[12],A=n[1],R=n[5],U=n[9],I=n[13],P=n[2],D=n[6],F=n[10],O=n[14],q=n[3],G=n[7],Y=n[11],$=n[15];return a[0]=s*T+o*A+c*P+l*q,a[4]=s*C+o*R+c*D+l*G,a[8]=s*_+o*U+c*F+l*Y,a[12]=s*y+o*I+c*O+l*$,a[1]=d*T+u*A+h*P+f*q,a[5]=d*C+u*R+h*D+f*G,a[9]=d*_+u*U+h*F+f*Y,a[13]=d*y+u*I+h*O+f*$,a[2]=m*T+v*A+p*P+g*q,a[6]=m*C+v*R+p*D+g*G,a[10]=m*_+v*U+p*F+g*Y,a[14]=m*y+v*I+p*O+g*$,a[3]=b*T+w*A+M*P+S*q,a[7]=b*C+w*R+M*D+S*G,a[11]=b*_+w*U+M*F+S*Y,a[15]=b*y+w*I+M*O+S*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],h=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],b=c*f-l*h,w=o*f-l*u,M=o*h-c*u,S=s*f-l*d,T=s*h-c*d,C=s*u-o*d;return t*(v*b-p*w+g*M)-i*(m*b-p*S+g*T)+n*(m*w-v*S+g*C)-a*(m*M-v*T+p*C)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-i*(a*d-o*c)+n*(a*l-s*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],h=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],b=t*o-i*s,w=t*c-n*s,M=t*l-a*s,S=i*c-n*o,T=i*l-a*o,C=n*l-a*c,_=d*v-u*m,y=d*p-h*m,A=d*g-f*m,R=u*p-h*v,U=u*g-f*v,I=h*g-f*p,P=b*I-w*U+M*R+S*A-T*y+C*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return e[0]=(o*I-c*U+l*R)*D,e[1]=(n*U-i*I-a*R)*D,e[2]=(v*C-p*T+g*S)*D,e[3]=(h*T-u*C-f*S)*D,e[4]=(c*A-s*I-l*y)*D,e[5]=(t*I-n*A+a*y)*D,e[6]=(p*M-m*C-g*w)*D,e[7]=(d*C-h*M+f*w)*D,e[8]=(s*U-o*A+l*_)*D,e[9]=(i*A-t*U-a*_)*D,e[10]=(m*T-v*M+g*b)*D,e[11]=(u*M-d*T-f*b)*D,e[12]=(o*y-s*R-c*_)*D,e[13]=(t*R-i*y+n*_)*D,e[14]=(v*w-m*S-p*b)*D,e[15]=(d*S-u*w+h*b)*D,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,d=a*o;return this.set(l*s+i,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+i,d*c-n*s,0,l*c-n*o,d*c+n*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,d=s+s,u=o+o,h=a*l,f=a*d,m=a*u,v=s*d,p=s*u,g=o*u,b=c*l,w=c*d,M=c*u,S=i.x,T=i.y,C=i.z;return n[0]=(1-(v+g))*S,n[1]=(f+M)*S,n[2]=(m-w)*S,n[3]=0,n[4]=(f-M)*T,n[5]=(1-(h+g))*T,n[6]=(p+b)*T,n[7]=0,n[8]=(m+w)*C,n[9]=(p-b)*C,n[10]=(1-(h+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=cr.set(n[0],n[1],n[2]).length();const o=cr.set(n[4],n[5],n[6]).length(),c=cr.set(n[8],n[9],n[10]).length();a<0&&(s=-s),Kt.copy(this);const l=1/s,d=1/o,u=1/c;return Kt.elements[0]*=l,Kt.elements[1]*=l,Kt.elements[2]*=l,Kt.elements[4]*=d,Kt.elements[5]*=d,Kt.elements[6]*=d,Kt.elements[8]*=u,Kt.elements[9]*=u,Kt.elements[10]*=u,t.setFromRotationMatrix(Kt),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,n,a,s,o=hi,c=!1){const l=this.elements,d=2*a/(t-e),u=2*a/(i-n),h=(t+e)/(t-e),f=(i+n)/(i-n);let m,v;if(c)m=a/(s-a),v=s*a/(s-a);else if(o===hi)m=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===An)m=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=hi,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-n),h=-(t+e)/(t-e),f=-(i+n)/(i-n);let m,v;if(c)m=1/(s-a),v=s/(s-a);else if(o===hi)m=-2/(s-a),v=-(s+a)/(s-a);else if(o===An)m=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const cr=new X,Kt=new st,Du=new X(0,0,0),Iu=new X(1,1,1),Ci=new X,Cn=new X,Nt=new X,ml=new st,gl=new sr;class Ji{constructor(e=0,t=0,i=0,n=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],s=n[4],o=n[8],c=n[1],l=n[5],d=n[9],u=n[2],h=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nu=0;const _l=new X,hr=new sr,yi=new st,Ln=new X,Wr=new X,Ou=new X,Fu=new sr,xl=new X(1,0,0),yl=new X(0,1,0),Ml=new X(0,0,1),Sl={type:"added"},ku={type:"removed"},ur={type:"childadded",child:null},Ds={type:"childremoved",child:null};class It extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new X,t=new Ji,i=new sr,n=new X(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new st},normalMatrix:{value:new Ie}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(yl,e)}rotateZ(e){return this.rotateOnAxis(Ml,e)}translateOnAxis(e,t){return _l.copy(e).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(yl,e)}translateZ(e){return this.translateOnAxis(Ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ln.copy(e):Ln.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Wr,Ln,this.up):yi.lookAt(Ln,Wr,this.up),this.quaternion.setFromRotationMatrix(yi),n&&(yi.extractRotation(n.matrixWorld),hr.setFromRotationMatrix(yi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sl),ur.child=e,this.dispatchEvent(ur),ur.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ku),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sl),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),u=s(e.shapes),h=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function s(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new X(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xr extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bu={type:"move"};class Is{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bu)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const bl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Pn={h:0,s:0,l:0};function Ns(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=He.workingColorSpace){return this.r=e,this.g=t,this.b=i,He.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=He.workingColorSpace){if(e=Tu(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ns(s,a,e+1/3),this.g=Ns(s,a,e),this.b=Ns(s,a,e-1/3)}return He.colorSpaceToWorking(this,n),this}setStyle(e,t=Ht){function i(a){a!==void 0&&parseFloat(a)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const i=bl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return He.workingToColorSpace(Tt.copy(this),e),Math.round(ze(Tt.r*255,0,255))*65536+Math.round(ze(Tt.g*255,0,255))*256+Math.round(ze(Tt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Tt.copy(this),t);const i=Tt.r,n=Tt.g,a=Tt.b,s=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const d=(o+s)/2;if(o===s)c=0,l=0;else{const u=s-o;switch(l=d<=.5?u/(s+o):u/(2-s-o),s){case i:c=(n-a)/u+(n<a?6:0);break;case n:c=(a-i)/u+2;break;case a:c=(i-n)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Ht){He.workingToColorSpace(Tt.copy(this),e);const t=Tt.r,i=Tt.g,n=Tt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Pn);const i=As(Li.h,Pn.h,t),n=As(Li.s,Pn.s,t),a=As(Li.l,Pn.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new We;We.NAMES=bl;class zu extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const $t=new X,Mi=new X,Os=new X,Si=new X,dr=new X,pr=new X,wl=new X,Fs=new X,ks=new X,Bs=new X,zs=new it,Hs=new it,Vs=new it;class ei{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),$t.subVectors(e,t),n.cross($t);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){$t.subVectors(n,t),Mi.subVectors(i,t),Os.subVectors(e,t);const s=$t.dot($t),o=$t.dot(Mi),c=$t.dot(Os),l=Mi.dot(Mi),d=Mi.dot(Os),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,f=(l*c-o*d)*h,m=(s*d-o*c)*h;return a.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,n,a,s,o,c){return this.getBarycoord(e,t,i,n,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Si.x),c.addScaledVector(s,Si.y),c.addScaledVector(o,Si.z),c)}static getInterpolatedAttribute(e,t,i,n,a,s){return zs.setScalar(0),Hs.setScalar(0),Vs.setScalar(0),zs.fromBufferAttribute(e,t),Hs.fromBufferAttribute(e,i),Vs.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(zs,a.x),s.addScaledVector(Hs,a.y),s.addScaledVector(Vs,a.z),s}static isFrontFacing(e,t,i,n){return $t.subVectors(i,t),Mi.subVectors(e,t),$t.cross(Mi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $t.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),$t.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return ei.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let s,o;dr.subVectors(n,i),pr.subVectors(a,i),Fs.subVectors(e,i);const c=dr.dot(Fs),l=pr.dot(Fs);if(c<=0&&l<=0)return t.copy(i);ks.subVectors(e,n);const d=dr.dot(ks),u=pr.dot(ks);if(d>=0&&u<=d)return t.copy(n);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(dr,s);Bs.subVectors(e,a);const f=dr.dot(Bs),m=pr.dot(Bs);if(m>=0&&f<=m)return t.copy(a);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(pr,o);const p=d*m-f*u;if(p<=0&&u-d>=0&&f-m>=0)return wl.subVectors(a,n),o=(u-d)/(u-d+(f-m)),t.copy(n).addScaledVector(wl,o);const g=1/(p+v+h);return s=v*g,o=h*g,t.copy(i).addScaledVector(dr,s).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class jr{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Jt):Jt.fromBufferAttribute(a,s),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Un.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Un.copy(i.boundingBox)),Un.applyMatrix4(e.matrixWorld),this.union(Un)}const n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),Dn.subVectors(this.max,qr),fr.subVectors(e.a,qr),mr.subVectors(e.b,qr),gr.subVectors(e.c,qr),Pi.subVectors(mr,fr),Ui.subVectors(gr,mr),Wi.subVectors(fr,gr);let t=[0,-Pi.z,Pi.y,0,-Ui.z,Ui.y,0,-Wi.z,Wi.y,Pi.z,0,-Pi.x,Ui.z,0,-Ui.x,Wi.z,0,-Wi.x,-Pi.y,Pi.x,0,-Ui.y,Ui.x,0,-Wi.y,Wi.x,0];return!Gs(t,fr,mr,gr,Dn)||(t=[1,0,0,0,1,0,0,0,1],!Gs(t,fr,mr,gr,Dn))?!1:(In.crossVectors(Pi,Ui),t=[In.x,In.y,In.z],Gs(t,fr,mr,gr,Dn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bi=[new X,new X,new X,new X,new X,new X,new X,new X],Jt=new X,Un=new jr,fr=new X,mr=new X,gr=new X,Pi=new X,Ui=new X,Wi=new X,qr=new X,Dn=new X,In=new X,Xi=new X;function Gs(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){Xi.fromArray(r,a);const o=n.x*Math.abs(Xi.x)+n.y*Math.abs(Xi.y)+n.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),d=i.dot(Xi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const pt=new X,Nn=new Ve;let Hu=0;class nt extends Gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mu,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXY(t,Nn.x,Nn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),n=Dt(n,this.array),a=Dt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class El extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Tl extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Zt extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Vu=new jr,Yr=new X,Ws=new X;class On{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Vu.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);const t=Yr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Yr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ws.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Ws)),this.expandByPoint(Yr.copy(e.center).sub(Ws))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gu=0;const Vt=new st,Xs=new It,vr=new X,Ot=new jr,Kr=new jr,yt=new X;class Lt extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Su(e)?Tl:El)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ie().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return Xs.lookAt(e),Xs.updateMatrix(),this.applyMatrix4(Xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Zt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];Ot.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Ot.min,Kr.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,Kr.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(Kr.min),Ot.expandByPoint(Kr.max))}Ot.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)yt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(yt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)yt.fromBufferAttribute(o,l),c&&(vr.fromBufferAttribute(e,l),yt.add(vr)),n=Math.max(n,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new X,c[_]=new X;const l=new X,d=new X,u=new X,h=new Ve,f=new Ve,m=new Ve,v=new X,p=new X;function g(_,y,A){l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,y),u.fromBufferAttribute(i,A),h.fromBufferAttribute(a,_),f.fromBufferAttribute(a,y),m.fromBufferAttribute(a,A),d.sub(l),u.sub(l),f.sub(h),m.sub(h);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(R),o[_].add(v),o[y].add(v),o[A].add(v),c[_].add(p),c[y].add(p),c[A].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,y=b.length;_<y;++_){const A=b[_],R=A.start,U=A.count;for(let I=R,P=R+U;I<P;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const w=new X,M=new X,S=new X,T=new X;function C(_){S.fromBufferAttribute(n,_),T.copy(S);const y=o[_];w.copy(y),w.sub(S.multiplyScalar(S.dot(y))).normalize(),M.crossVectors(T,y);const A=M.dot(c[_])<0?-1:1;s.setXYZW(_,w.x,w.y,w.z,A)}for(let _=0,y=b.length;_<y;++_){const A=b[_],R=A.start,U=A.count;for(let I=R,P=R+U;I<P;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const n=new X,a=new X,s=new X,o=new X,c=new X,l=new X,d=new X,u=new X;if(e)for(let h=0,f=e.count;h<f;h+=3){const m=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);n.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),d.subVectors(s,a),u.subVectors(n,a),d.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),o.add(d),c.add(d),l.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)n.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),d.subVectors(s,a),u.subVectors(n,a),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d);let f=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let g=0;g<d;g++)h[m++]=l[f++]}return new nt(h,d,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=e(c,i);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(e.data))}d.length>0&&(n[c]=d,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const l in n){const d=n[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],u=a[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,d=s.length;l<d;l++){const u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const js=new X,Wu=new X,Xu=new Ie;class Di{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=js.subVectors(i,t).cross(Wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(js),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Xu.getNormalMatrix(e),n=this.coplanarPoint(js).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ju=0;class $r extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Or,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=rr,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const s=[];for(const o in a){const c=a[o];delete c.metadata,s.push(c)}return s}if(t){const a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const wi=new X,qs=new X,Fn=new X,kn=new X;class Al{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){qs.copy(e).add(t).multiplyScalar(.5),Fn.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(qs);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Fn),o=kn.dot(this.direction),c=-kn.dot(Fn),l=kn.lengthSq(),d=Math.abs(1-s*s);let u,h,f,m;if(d>0)if(u=s*c-o,h=s*o-c,m=a*d,u>=0)if(h>=-m)if(h<=m){const v=1/d;u*=v,h*=v,f=u*(u+s*h+2*o)+h*(s*u+h+2*c)+l}else h=a,u=Math.max(0,-(s*h+o)),f=-u*u+h*(h+2*c)+l;else h=-a,u=Math.max(0,-(s*h+o)),f=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-s*a+o)),h=u>0?-a:Math.min(Math.max(-a,-c),a),f=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-a,-c),a),f=h*(h+2*c)+l):(u=Math.max(0,-(s*a+o)),h=u>0?a:Math.min(Math.max(-a,-c),a),f=-u*u+h*(h+2*c)+l);else h=s>0?-a:a,u=Math.max(0,-(s*h+o)),f=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(qs).addScaledVector(Fn,h),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);const i=wi.dot(this.direction),n=wi.dot(wi)-i*i,a=e.radius*e.radius;if(n>a)return null;const s=Math.sqrt(a-n),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,n=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,n=(e.min.x-h.x)*l),d>=0?(a=(e.min.y-h.y)*d,s=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,s=(e.min.y-h.y)*d),i>s||a>n||((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,n,a){const s=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,u=e.x-s.x,h=e.y-s.y,f=e.z-s.z,m=t.x-s.x,v=t.y-s.y,p=t.z-s.z,g=i.x-s.x,b=i.y-s.y,w=i.z-s.z,M=Math.abs(c),S=Math.abs(l),T=Math.abs(d);let C,_,y,A,R,U,I,P,D,F,O,q;if(M>=S&&M>=T?(y=c,U=u,D=m,q=g,c>=0?(C=l,_=d,A=h,R=f,I=v,P=p,F=b,O=w):(C=d,_=l,A=f,R=h,I=p,P=v,F=w,O=b)):S>=T?(y=l,U=h,D=v,q=b,l>=0?(C=d,_=c,A=f,R=u,I=p,P=m,F=w,O=g):(C=c,_=d,A=u,R=f,I=m,P=p,F=g,O=w)):(y=d,U=f,D=p,q=w,d>=0?(C=c,_=l,A=u,R=h,I=m,P=v,F=g,O=b):(C=l,_=c,A=h,R=u,I=v,P=m,F=b,O=g)),y===0)return null;const G=C/y,Y=_/y,$=1/y,fe=A-G*U,de=R-Y*U,ne=I-G*D,Me=P-Y*D,ke=F-G*q,Z=O-Y*q,Q=ke*Me-Z*ne,ve=fe*Z-de*ke,Le=ne*de-Me*fe;if(n){if(Q<0||ve<0||Le<0)return null}else if((Q<0||ve<0||Le<0)&&(Q>0||ve>0||Le>0))return null;const _e=Q+ve+Le;if(_e===0)return null;const Ae=$*(Q*U+ve*D+Le*q);return(_e>0?Ae<0:Ae>0)?null:this.at(Ae/_e,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rl extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cl=new st,ji=new Al,Bn=new On,Ll=new X,zn=new X,Hn=new X,Vn=new X,Ys=new X,Gn=new X,Pl=new X,Wn=new X;class Qt extends It{constructor(e=new Lt,t=new Rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(a&&o){Gn.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],u=a[c];d!==0&&(Ys.fromBufferAttribute(u,e),s?Gn.addScaledVector(Ys,d):Gn.addScaledVector(Ys.sub(t),d))}t.add(Gn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bn.copy(i.boundingSphere),Bn.applyMatrix4(a),ji.copy(e.ray).recast(e.near),!(Bn.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Bn,Ll)===null||ji.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Cl.copy(a).invert(),ji.copy(e.ray).applyMatrix4(Cl),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,i){let n;const a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=h.length;m<v;m++){const p=h[m],g=s[p.materialIndex],b=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,S=w;M<S;M+=3){const T=o.getX(M),C=o.getX(M+1),_=o.getX(M+2);n=Xn(this,g,e,i,l,d,u,T,C,_),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const b=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);n=Xn(this,s,e,i,l,d,u,b,w,M),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(s))for(let m=0,v=h.length;m<v;m++){const p=h[m],g=s[p.materialIndex],b=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,S=w;M<S;M+=3){const T=M,C=M+1,_=M+2;n=Xn(this,g,e,i,l,d,u,T,C,_),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const b=p,w=p+1,M=p+2;n=Xn(this,s,e,i,l,d,u,b,w,M),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}}function qu(r,e,t,i,n,a,s,o){let c;if(e.side===Ut?c=i.intersectTriangle(s,a,n,!0,o):c=i.intersectTriangle(n,a,s,e.side===Bi,o),c===null)return null;Wn.copy(o),Wn.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Wn);return l<t.near||l>t.far?null:{distance:l,point:Wn.clone(),object:r}}function Xn(r,e,t,i,n,a,s,o,c,l){r.getVertexPosition(o,zn),r.getVertexPosition(c,Hn),r.getVertexPosition(l,Vn);const d=qu(r,e,t,i,zn,Hn,Vn,Pl);if(d){const u=new X;ei.getBarycoord(Pl,zn,Hn,Vn,u),n&&(d.uv=ei.getInterpolatedAttribute(n,o,c,l,u,new Ve)),a&&(d.uv1=ei.getInterpolatedAttribute(a,o,c,l,u,new Ve)),s&&(d.normal=ei.getInterpolatedAttribute(s,o,c,l,u,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new X,materialIndex:0};ei.getNormal(zn,Hn,Vn,h.normal),d.face=h,d.barycoord=u}return d}class Yu extends At{constructor(e=null,t=1,i=1,n,a,s,o,c,l=bt,d=bt,u,h){super(null,s,o,c,l,d,n,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qi=new On,Ku=new Ve(.5,.5),jn=new X;class Ul{constructor(e=new Di,t=new Di,i=new Di,n=new Di,a=new Di,s=new Di){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){const n=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],d=a[4],u=a[5],h=a[6],f=a[7],m=a[8],v=a[9],p=a[10],g=a[11],b=a[12],w=a[13],M=a[14],S=a[15];if(n[0].setComponents(l-s,f-d,g-m,S-b).normalize(),n[1].setComponents(l+s,f+d,g+m,S+b).normalize(),n[2].setComponents(l+o,f+u,g+v,S+w).normalize(),n[3].setComponents(l-o,f-u,g-v,S-w).normalize(),i)n[4].setComponents(c,h,p,M).normalize(),n[5].setComponents(l-c,f-h,g-p,S-M).normalize();else if(n[4].setComponents(l-c,f-h,g-p,S-M).normalize(),t===hi)n[5].setComponents(l+c,f+h,g+p,S+M).normalize();else if(t===An)n[5].setComponents(c,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=Ku.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(jn.x=n.normal.x>0?e.max.x:e.min.x,jn.y=n.normal.y>0?e.max.y:e.min.y,jn.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(jn)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $u extends $r{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qn=new X,Yn=new X,Dl=new st,Jr=new Al,Kn=new On,Ks=new X,Il=new X;class Ju extends It{constructor(e=new Lt,t=new $u){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)qn.fromBufferAttribute(t,n-1),Yn.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=qn.distanceTo(Yn);e.setAttribute("lineDistance",new Zt(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kn.copy(i.boundingSphere),Kn.applyMatrix4(n),Kn.radius+=a,e.ray.intersectsSphere(Kn)===!1)return;Dl.copy(n).invert(),Jr.copy(e.ray).applyMatrix4(Dl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,s.start),f=Math.min(d.count,s.start+s.count);for(let m=h,v=f-1;m<v;m+=l){const p=d.getX(m),g=d.getX(m+1),b=$n(this,e,Jr,c,p,g,m);b&&t.push(b)}if(this.isLineLoop){const m=d.getX(f-1),v=d.getX(h),p=$n(this,e,Jr,c,m,v,f-1);p&&t.push(p)}}else{const h=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let m=h,v=f-1;m<v;m+=l){const p=$n(this,e,Jr,c,m,m+1,m);p&&t.push(p)}if(this.isLineLoop){const m=$n(this,e,Jr,c,f-1,h,f-1);m&&t.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}}function $n(r,e,t,i,n,a,s){const o=r.geometry.attributes.position;if(qn.fromBufferAttribute(o,n),Yn.fromBufferAttribute(o,a),t.distanceSqToSegment(qn,Yn,Ks,Il)>i)return;Ks.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ks);if(!(c<e.near||c>e.far))return{distance:c,point:Il.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}const Nl=new X,Ol=new X;class Zu extends Ju{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)Nl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Nl.distanceTo(Ol);e.setAttribute("lineDistance",new Zt(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fl extends At{constructor(e=[],t=zi,i,n,a,s,o,c,l,d){super(e,t,i,n,a,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kl extends At{constructor(e,t,i,n,a,s,o,c,l){super(e,t,i,n,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zr extends At{constructor(e,t,i=oi,n,a,s,o=bt,c=bt,l,d=_i,u=1){if(d!==_i&&d!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,n,a,s,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qu extends Zr{constructor(e,t=oi,i=zi,n,a,s=bt,o=bt,c,l=_i){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,n,a,s,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Bl extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class an extends Lt{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};const o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);const c=[],l=[],d=[],u=[];let h=0,f=0;m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,n,s,2),m("x","z","y",1,-1,e,i,-t,n,s,3),m("x","y","z",1,-1,e,t,i,n,a,4),m("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(u,2));function m(v,p,g,b,w,M,S,T,C,_,y){const A=M/C,R=S/_,U=M/2,I=S/2,P=T/2,D=C+1,F=_+1;let O=0,q=0;const G=new X;for(let Y=0;Y<F;Y++){const $=Y*R-I;for(let fe=0;fe<D;fe++){const de=fe*A-U;G[v]=de*b,G[p]=$*w,G[g]=P,l.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[g]=T>0?1:-1,d.push(G.x,G.y,G.z),u.push(fe/C),u.push(1-Y/_),O+=1}}for(let Y=0;Y<_;Y++)for(let $=0;$<C;$++){const fe=h+$+D*Y,de=h+$+D*(Y+1),ne=h+($+1)+D*(Y+1),Me=h+($+1)+D*Y;c.push(fe,de,Me),c.push(de,ne,Me),q+=6}o.addGroup(f,q,y),f+=q,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ua extends Lt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,d=c+1,u=e/o,h=t/c,f=[],m=[],v=[],p=[];for(let g=0;g<d;g++){const b=g*h-s;for(let w=0;w<l;w++){const M=w*u-a;m.push(M,-b,0),v.push(0,0,1),p.push(w/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){const w=b+l*g,M=b+l*(g+1),S=b+1+l*(g+1),T=b+1+l*g;f.push(w,M,T),f.push(M,S,T)}this.setIndex(f),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.width,e.height,e.widthSegments,e.heightSegments)}}function _r(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(zl(n))n.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(zl(n[0])){const a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Ct(r){const e={};for(let t=0;t<r.length;t++){const i=_r(r[t]);for(const n in i)e[n]=i[n]}return e}function zl(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function ed(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Hl(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const td={clone:_r,merge:Ct};var id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new it().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new st().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class $s extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nd extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ad extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jn=new X,Zn=new sr,di=new X;class Vl extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jn,Zn,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jn,Zn,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Jn,Zn,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jn,Zn,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new X,Gl=new Ve,Wl=new Ve;class Gt extends Vl{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Gl,Wl),t.subVectors(Wl,Gl)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Es*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*n/c,t-=s.offsetY*i/l,n*=s.width/c,i*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Xl extends Vl{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const xr=-90,yr=1;class sd extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Gt(xr,yr,e,t);n.layers=this.layers,this.add(n);const a=new Gt(xr,yr,e,t);a.layers=this.layers,this.add(a);const s=new Gt(xr,yr,e,t);s.layers=this.layers,this.add(s);const o=new Gt(xr,yr,e,t);o.layers=this.layers,this.add(o);const c=new Gt(xr,yr,e,t);c.layers=this.layers,this.add(c);const l=new Gt(xr,yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,c]=t;for(const l of t)this.remove(l);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===An)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,c,l,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class od extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Wc{static{Wc.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function jl(r,e,t,i){const n=ld(i);switch(t){case nl:return r*e;case sl:return r*e/n.components*n.byteLength;case Ga:return r*e/n.components*n.byteLength;case Vi:return r*e*2/n.components*n.byteLength;case Wa:return r*e*2/n.components*n.byteLength;case al:return r*e*3/n.components*n.byteLength;case qt:return r*e*4/n.components*n.byteLength;case Xa:return r*e*4/n.components*n.byteLength;case xn:case yn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Mn:case Sn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qa:case Ka:return Math.max(r,16)*Math.max(e,8)/4;case ja:case Ya:return Math.max(r,8)*Math.max(e,8)/2;case $a:case Ja:case Qa:case es:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Za:case bn:case ts:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case is:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rs:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ns:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case as:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ss:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case os:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ls:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case cs:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case hs:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case us:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ds:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ps:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case fs:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ms:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case gs:case vs:case _s:return Math.ceil(r/4)*Math.ceil(e/4)*16;case xs:case ys:return Math.ceil(r/4)*Math.ceil(e/4)*8;case wn:case Ms:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ld(r){switch(r){case zt:case el:return{byteLength:1,components:1};case Br:case tl:case ci:return{byteLength:2,components:1};case Ha:case Va:return{byteLength:2,components:4};case oi:case za:case li:return{byteLength:4,components:1};case il:case rl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ta}})),typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ta);function ql(){let r=null,e=!1,t=null,i=null;function n(a,s){i=r.requestAnimationFrame(n),t(a,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function cd(r){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,d);else{u.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<u.length;f++){const m=u[h],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];r.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:s}}var hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ud=`#ifdef USE_ALPHAHASH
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
#endif`,dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bd=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nd=`vec3 transformedNormal = objectNormal;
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
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ip=`#ifdef USE_ENVMAP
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,lp=`uniform sampler2D dfgLUT;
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
}`,cp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,af=`#ifdef USE_TRANSMISSION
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
#endif`,sf=`#ifdef USE_TRANSMISSION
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
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,df=`uniform sampler2D t2D;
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`#include <common>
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
}`,_f=`#if DEPTH_PACKING == 3200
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
}`,xf=`#define DISTANCE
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
}`,yf=`#define DISTANCE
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bf=`uniform float scale;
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
}`,wf=`uniform vec3 diffuse;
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
}`,Ef=`#include <common>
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
}`,Tf=`uniform vec3 diffuse;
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
}`,Af=`#define LAMBERT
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
}`,Rf=`#define LAMBERT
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
}`,Cf=`#define MATCAP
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
}`,Lf=`#define MATCAP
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
}`,Pf=`#define NORMAL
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
}`,Uf=`#define NORMAL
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
}`,Df=`#define PHONG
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
}`,If=`#define PHONG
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
}`,Nf=`#define STANDARD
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
}`,Of=`#define STANDARD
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
}`,Ff=`#define TOON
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
}`,kf=`#define TOON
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
}`,Bf=`uniform float size;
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
}`,zf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Vf=`uniform vec3 color;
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
}`,Gf=`uniform float rotation;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:hd,alphahash_pars_fragment:ud,alphamap_fragment:dd,alphamap_pars_fragment:pd,alphatest_fragment:fd,alphatest_pars_fragment:md,aomap_fragment:gd,aomap_pars_fragment:vd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:yd,beginnormal_vertex:Md,bsdfs:Sd,iridescence_fragment:bd,bumpmap_pars_fragment:wd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:Ad,clipping_planes_vertex:Rd,color_fragment:Cd,color_pars_fragment:Ld,color_pars_vertex:Pd,color_vertex:Ud,common:Dd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Nd,displacementmap_pars_vertex:Od,displacementmap_vertex:Fd,emissivemap_fragment:kd,emissivemap_pars_fragment:Bd,colorspace_fragment:zd,colorspace_pars_fragment:Hd,envmap_fragment:Vd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Wd,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:ip,envmap_vertex:jd,fog_vertex:qd,fog_pars_vertex:Yd,fog_fragment:Kd,fog_pars_fragment:$d,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:Zd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:ep,lights_pars_begin:tp,lights_toon_fragment:rp,lights_toon_pars_fragment:np,lights_phong_fragment:ap,lights_phong_pars_fragment:sp,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,lightprobes_pars_fragment:dp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:vp,map_pars_fragment:_p,map_particle_fragment:xp,map_particle_pars_fragment:yp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:bp,morphcolor_vertex:wp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:Lp,normal_pars_vertex:Pp,normal_vertex:Up,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Fp,opaque_fragment:kp,packing:Bp,premultiplied_alpha_fragment:zp,project_vertex:Hp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:Kp,skinbase_vertex:$p,skinning_pars_vertex:Jp,skinning_vertex:Zp,skinnormal_vertex:Qp,specularmap_fragment:ef,specularmap_pars_fragment:tf,tonemapping_fragment:rf,tonemapping_pars_fragment:nf,transmission_fragment:af,transmission_pars_fragment:sf,uv_pars_fragment:of,uv_pars_vertex:lf,uv_vertex:cf,worldpos_vertex:hf,background_vert:uf,background_frag:df,backgroundCube_vert:pf,backgroundCube_frag:ff,cube_vert:mf,cube_frag:gf,depth_vert:vf,depth_frag:_f,distance_vert:xf,distance_frag:yf,equirect_vert:Mf,equirect_frag:Sf,linedashed_vert:bf,linedashed_frag:wf,meshbasic_vert:Ef,meshbasic_frag:Tf,meshlambert_vert:Af,meshlambert_frag:Rf,meshmatcap_vert:Cf,meshmatcap_frag:Lf,meshnormal_vert:Pf,meshnormal_frag:Uf,meshphong_vert:Df,meshphong_frag:If,meshphysical_vert:Nf,meshphysical_frag:Of,meshtoon_vert:Ff,meshtoon_frag:kf,points_vert:Bf,points_frag:zf,shadow_vert:Hf,shadow_frag:Vf,sprite_vert:Gf,sprite_frag:Wf},he={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},pi={basic:{uniforms:Ct([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ct([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ct([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ct([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ct([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new We(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ct([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ct([he.points,he.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ct([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ct([he.common,he.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ct([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ct([he.sprite,he.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Ct([he.common,he.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Ct([he.lights,he.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};pi.physical={uniforms:Ct([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Qn={r:0,b:0,g:0},Xf=new st,Yl=new Ie;Yl.set(-1,0,0,0,1,0,0,0,1);function jf(r,e,t,i,n,a){const s=new We(0);let o=n===!0?0:1,c,l,d=null,u=0,h=null;function f(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){const M=b.backgroundBlurriness>0;w=e.get(w,M)}return w}function m(b){let w=!1;const M=f(b);M===null?p(s,o):M&&M.isColor&&(p(M,1),w=!0);const S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(b,w){const M=f(w);M&&(M.isCubeTexture||M.mapping===vn)?(l===void 0&&(l=new Qt(new an(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:_r(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xf.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yl),l.material.toneMapped=He.getTransfer(M.colorSpace)!==Ke,(d!==M||u!==M.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,h=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qt(new ua(2,2),new ui({name:"BackgroundMaterial",uniforms:_r(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=He.getTransfer(M.colorSpace)!==Ke,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,h=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,w){b.getRGB(Qn,Hl(r)),t.buffers.color.setClear(Qn.r,Qn.g,Qn.b,w,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(b,w=1){s.set(b),o=w,p(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,p(s,o)},render:m,addToRenderList:v,dispose:g}}function qf(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null);let a=n,s=!1;function o(R,U,I,P,D){let F=!1;const O=u(R,P,I,U);a!==O&&(a=O,l(a.object)),F=f(R,P,I,D),F&&m(R,P,I,D),D!==null&&e.update(D,r.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,M(R,U,I,P),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return r.createVertexArray()}function l(R){return r.bindVertexArray(R)}function d(R){return r.deleteVertexArray(R)}function u(R,U,I,P){const D=P.wireframe===!0;let F=i[U.id];F===void 0&&(F={},i[U.id]=F);const O=R.isInstancedMesh===!0?R.id:0;let q=F[O];q===void 0&&(q={},F[O]=q);let G=q[I.id];G===void 0&&(G={},q[I.id]=G);let Y=G[D];return Y===void 0&&(Y=h(c()),G[D]=Y),Y}function h(R){const U=[],I=[],P=[];for(let D=0;D<t;D++)U[D]=0,I[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:P,object:R,attributes:{},index:null}}function f(R,U,I,P){const D=a.attributes,F=U.attributes;let O=0;const q=I.getAttributes();for(const G in q)if(q[G].location>=0){const Y=D[G];let $=F[G];if($===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;O++}return a.attributesNum!==O||a.index!==P}function m(R,U,I,P){const D={},F=U.attributes;let O=0;const q=I.getAttributes();for(const G in q)if(q[G].location>=0){let Y=F[G];Y===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor));const $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),D[G]=$,O++}a.attributes=D,a.attributesNum=O,a.index=P}function v(){const R=a.newAttributes;for(let U=0,I=R.length;U<I;U++)R[U]=0}function p(R){g(R,0)}function g(R,U){const I=a.newAttributes,P=a.enabledAttributes,D=a.attributeDivisors;I[R]=1,P[R]===0&&(r.enableVertexAttribArray(R),P[R]=1),D[R]!==U&&(r.vertexAttribDivisor(R,U),D[R]=U)}function b(){const R=a.newAttributes,U=a.enabledAttributes;for(let I=0,P=U.length;I<P;I++)U[I]!==R[I]&&(r.disableVertexAttribArray(I),U[I]=0)}function w(R,U,I,P,D,F,O){O===!0?r.vertexAttribIPointer(R,U,I,D,F):r.vertexAttribPointer(R,U,I,P,D,F)}function M(R,U,I,P){v();const D=P.attributes,F=I.getAttributes(),O=U.defaultAttributeValues;for(const q in F){const G=F[q];if(G.location>=0){let Y=D[q];if(Y===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){const $=Y.normalized,fe=Y.itemSize,de=e.get(Y);if(de===void 0)continue;const ne=de.buffer,Me=de.type,ke=de.bytesPerElement,Z=Me===r.INT||Me===r.UNSIGNED_INT||Y.gpuType===za;if(Y.isInterleavedBufferAttribute){const Q=Y.data,ve=Q.stride,Le=Y.offset;if(Q.isInstancedInterleavedBuffer){for(let _e=0;_e<G.locationSize;_e++)g(G.location+_e,Q.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<G.locationSize;_e++)p(G.location+_e);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let _e=0;_e<G.locationSize;_e++)w(G.location+_e,fe/G.locationSize,Me,$,ve*ke,(Le+fe/G.locationSize*_e)*ke,Z)}else{if(Y.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q,Y.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<G.locationSize;Q++)p(G.location+Q);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let Q=0;Q<G.locationSize;Q++)w(G.location+Q,fe/G.locationSize,Me,$,fe*ke,fe/G.locationSize*Q*ke,Z)}}else if(O!==void 0){const $=O[q];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(G.location,$);break;case 3:r.vertexAttrib3fv(G.location,$);break;case 4:r.vertexAttrib4fv(G.location,$);break;default:r.vertexAttrib1fv(G.location,$)}}}}b()}function S(){y();for(const R in i){const U=i[R];for(const I in U){const P=U[I];for(const D in P){const F=P[D];for(const O in F)d(F[O].object),delete F[O];delete P[D]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;const U=i[R.id];for(const I in U){const P=U[I];for(const D in P){const F=P[D];for(const O in F)d(F[O].object),delete F[O];delete P[D]}}delete i[R.id]}function C(R){for(const U in i){const I=i[U];for(const P in I){const D=I[P];if(D[R.id]===void 0)continue;const F=D[R.id];for(const O in F)d(F[O].object),delete F[O];delete D[R.id]}}}function _(R){for(const U in i){const I=i[U],P=R.isInstancedMesh===!0?R.id:0,D=I[P];if(D!==void 0){for(const F in D){const O=D[F];for(const q in O)d(O[q].object),delete O[q];delete D[F]}delete I[P],Object.keys(I).length===0&&delete i[U]}}}function y(){A(),s=!0,a!==n&&(a=n,l(a.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:y,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function Yf(r,e,t){let i;function n(c){i=c}function a(c,l){r.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,d){d!==0&&(r.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let h=0;h<d;h++)u+=l[h];t.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Kf(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(C){return!(C!==qt&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const _=C===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==zt&&C!==li&&!_&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Pe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:M,maxSamples:S,samples:T}}function $f(r){const e=this;let t=null,i=0,n=!1,a=!1;const s=new Di,o=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||i!==0||n;return n=h,i=u.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=r.get(u);if(!n||m===null||m.length===0||a&&!p)a?d(null):l();else{const b=a?0:i,w=b*4;let M=g.clippingState||null;c.value=M,M=d(m,h,w,f);for(let S=0;S!==w;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,m){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,m!==!0||p===null){const g=f+v*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,M=f;w!==v;++w,M+=4)s.copy(u[w]).applyMatrix4(b,o),s.normal.toArray(p,M),p[M+3]=s.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const Mr=4,Jf=6,Zf=20,Qf=256,Qr=new Xl,Kl=new We;let Js=null,Zs=0,Qs=0,eo=!1;const em=new X,Yi=new X;class $l{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:s=256,position:o=em}=a;Js=this._renderer.getRenderTarget(),Zs=this._renderer.getActiveCubeFace(),Qs=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Js,Zs,Qs),this._renderer.xr.enabled=eo,e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Js=this._renderer.getRenderTarget(),Zs=this._renderer.getActiveCubeFace(),Qs=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:ci,format:qt,colorSpace:Hr,depthBuffer:!1},n=Jl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=tm(a)),this._blurMaterial=rm(a,e,t),this._ggxMaterial=im(a,e,t)}return n}_compileMaterial(e){const t=new Qt(new Lt,e);this._renderer.compile(t,Qr)}_sceneToCubeUV(e,t,i,n,a){const s=new Gt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(Kl),l.toneMapping=si,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Qt(new an,new Rl({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1})));const h=this._backgroundBox,f=h.material;let m=!1;const v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,m=!0):(f.color.copy(Kl),m=!0);for(let p=0;p<6;p++){const g=p%3;g===0?(s.up.set(0,o[p],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[p],a.y,a.z)):g===1?(s.up.set(0,0,o[p]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[p],a.z)):(s.up.set(0,o[p],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[p]));const b=this._cubeSize;Sr(n,g*b,p>2?b:0,b,b),l.setRenderTarget(n),m&&l.render(h,s),l.render(e,s)}l.toneMapping=u,l.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===zi||e.mapping===nr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const a=n?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;Sr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,Qr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const c=s.uniforms,l=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-d*d),h=l*1.25,f=u*h,{_lodMax:m}=this,v=this._sizeLods[i],p=3*v*(i>m-Mr?i-m+Mr:0),g=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,Sr(a,p,g,3*v,2*v),n.setRenderTarget(a),n.render(o,Qr),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=m-i,Sr(e,p,g,3*v,2*v),n.setRenderTarget(e),n.render(o,Qr)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,s=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,s),this._blurPass(a,e,i,i,s)}_blurPass(e,t,i,n,a){const s=this._renderer,o=this._blurMaterial,c=this._lodMeshes[n];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;const d=this._sizeLods[n],u=3*d*(n>this._lodMax-Mr?n-this._lodMax+Mr:0),h=4*(this._cubeSize-d);Sr(t,u,h,3*d,2*d),s.setRenderTarget(t),s.render(c,Qr)}}function tm(r){const e=[],t=[];let i=r;const n=r-Mr+1+Jf;for(let a=0;a<n;a++){const s=Math.pow(2,i);e.push(s);const o=1/(s-2),c=-o,l=1+o,d=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,h=6,f=3,m=new Float32Array(f*h*u),v=new Float32Array(f*h*u);for(let g=0;g<u;g++){const b=g%3*2/3-1,w=g>2?0:-1,M=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];m.set(M,f*h*g);for(let S=0;S<h;S++){const T=d[S*2]*2-1,C=d[S*2+1]*2-1;g===0?Yi.set(1,C,T):g===1?Yi.set(-T,1,-C):g===2?Yi.set(-T,C,1):g===3?Yi.set(-1,C,-T):g===4?Yi.set(-T,-1,C):Yi.set(T,C,-1),Yi.toArray(v,(g*h+S)*f)}}const p=new Lt;p.setAttribute("position",new nt(m,f)),p.setAttribute("outputDirection",new nt(v,f)),t.push(new Qt(p,null)),i>Mr&&i--}return{lodMeshes:t,sizeLods:e}}function Jl(r,e,t){const i=new Yt(r,e,t);return i.texture.mapping=vn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function im(r,e,t){return new ui({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Qf,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ea(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function rm(r,e,t){return new ui({name:"SphericalGaussianBlur",defines:{SAMPLES:Zf,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ea(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Zl(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ea(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ql(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ea(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class ec extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Fl(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new an(5,5,5),a=new ui({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:mi});a.uniforms.tEquirect.value=t;const s=new Qt(n,a),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=xt),new sd(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}}function nm(r){let e=new WeakMap,t=new WeakMap,i=null;function n(h,f=!1){return h==null?null:f?s(h):a(h)}function a(h){if(h&&h.isTexture){const f=h.mapping;if(f===Na||f===Oa)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new ec(m.height);return v.fromEquirectangularTexture(r,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture){const f=h.mapping,m=f===Na||f===Oa,v=f===zi||f===nr;if(m||v){let p=t.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new $l(r)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const b=h.image;return m&&b&&b.height>0||v&&b&&c(b)?(i===null&&(i=new $l(r)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,f){return f===Na?h.mapping=zi:f===Oa&&(h.mapping=nr),h}function c(h){let f=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&f++;return f===m}function l(h){const f=h.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(h){const f=h.target;f.removeEventListener("dispose",d);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function am(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&ar("WebGLRenderer: "+i+" extension not supported."),n}}}function sm(r,e,t,i){const n={},a=new WeakMap;function s(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",s),delete n[h.id];const f=a.get(h);f&&(e.remove(f),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return n[h.id]===!0||(h.addEventListener("dispose",s),n[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const f in h)e.update(h[f],r.ARRAY_BUFFER)}function l(u){const h=[],f=u.index,m=u.attributes.position;let v=0;if(m===void 0)return;if(f!==null){const b=f.array;v=f.version;for(let w=0,M=b.length;w<M;w+=3){const S=b[w+0],T=b[w+1],C=b[w+2];h.push(S,T,T,C,C,S)}}else{const b=m.array;v=m.version;for(let w=0,M=b.length/3-1;w<M;w+=3){const S=w+0,T=w+1,C=w+2;h.push(S,T,T,C,C,S)}}const p=new(m.count>=65535?Tl:El)(h,1);p.version=v;const g=a.get(u);g&&e.remove(g),a.set(u,p)}function d(u){const h=a.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function om(r,e,t){let i;function n(u){i=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function c(u,h){r.drawElements(i,h,a,u*s),t.update(h,i,1)}function l(u,h,f){f!==0&&(r.drawElementsInstanced(i,h,a,u*s,f),t.update(h,i,f))}function d(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];t.update(m,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function lm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:Xe("WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function cm(r,e,t){const i=new WeakMap,n=new it;function a(s,o,c){const l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let f=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",f)};h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const C=new Float32Array(S*T*4*u),_=new fl(C,S,T,u);_.type=li,_.needsUpdate=!0;const y=M*4;for(let A=0;A<u;A++){const R=g[A],U=b[A],I=w[A],P=S*T*4*A;for(let D=0;D<R.count;D++){const F=D*y;m===!0&&(n.fromBufferAttribute(R,D),C[P+F+0]=n.x,C[P+F+1]=n.y,C[P+F+2]=n.z,C[P+F+3]=0),v===!0&&(n.fromBufferAttribute(U,D),C[P+F+4]=n.x,C[P+F+5]=n.y,C[P+F+6]=n.z,C[P+F+7]=0),p===!0&&(n.fromBufferAttribute(I,D),C[P+F+8]=n.x,C[P+F+9]=n.y,C[P+F+10]=n.z,C[P+F+11]=I.itemSize===4?n.w:1)}}h={count:u,texture:_,size:new Ve(S,T)},i.set(o,h),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:a}}function hm(r,e,t,i,n){let a=new WeakMap;function s(l){const d=n.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return h}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const um={[jo]:"LINEAR_TONE_MAPPING",[qo]:"REINHARD_TONE_MAPPING",[Yo]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[Jo]:"AGX_TONE_MAPPING",[Zo]:"NEUTRAL_TONE_MAPPING",[$o]:"CUSTOM_TONE_MAPPING"};function dm(r,e,t,i,n,a){const s=new Yt(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new Lt;l.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const d=new $s({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(l,d),h=new Xl(-1,1,1,-1,0,1);let f=null,m=null,v=!1,p,g=null,b=[],w=!1;this.setSize=function(M,S){s.setSize(M,S),o!==null&&o.setSize(M,S),c!==null&&c.setSize(M,S);for(let T=0;T<b.length;T++){const C=b[T];C.setSize&&C.setSize(M,S)}},this.setEffects=function(M){b=M,w=b.length>0&&b[0].isRenderPass===!0;const S=s.width,T=s.height;b.length>0&&o===null&&(o=new Yt(S,T,{type:ci,depthBuffer:!1,stencilBuffer:!1}),c=new Yt(S,T,{type:ci,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<b.length;C++){const _=b[C];_.setSize&&_.setSize(S,T)}},this.begin=function(M,S){if(v||M.toneMapping===si&&b.length===0)return!1;if(g=S,S!==null){const T=S.width,C=S.height;(s.width!==T||s.height!==C)&&this.setSize(T,C)}return w===!1&&M.setRenderTarget(s),p=M.toneMapping,M.toneMapping=si,!0},this.hasRenderPass=function(){return w},this.end=function(M,S){M.toneMapping=p,v=!0;let T=s,C=o;for(let _=0;_<b.length;_++){const y=b[_];y.enabled!==!1&&(y.render(M,C,T,S),y.needsSwap!==!1&&(T=C,C=C===o?c:o))}if(f!==M.outputColorSpace||m!==M.toneMapping){f=M.outputColorSpace,m=M.toneMapping,d.defines={},He.getTransfer(f)===Ke&&(d.defines.SRGB_TRANSFER="");const _=um[m];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(g),M.render(u,h),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}const tc=new At,to=new Zr(1,1),ic=new fl,rc=new Uu,nc=new Fl,ac=[],sc=[],oc=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function br(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=ac[n];if(a===void 0&&(a=new Float32Array(n),ac[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function gt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function ta(r,e){let t=sc[e];t===void 0&&(t=new Int32Array(e),sc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function pm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function fm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2fv(this.addr,e),gt(t,e)}}function mm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;r.uniform3fv(this.addr,e),gt(t,e)}}function gm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4fv(this.addr,e),gt(t,e)}}function vm(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;cc.set(i),r.uniformMatrix2fv(this.addr,!1,cc),gt(t,i)}}function _m(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;lc.set(i),r.uniformMatrix3fv(this.addr,!1,lc),gt(t,i)}}function xm(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;oc.set(i),r.uniformMatrix4fv(this.addr,!1,oc),gt(t,i)}}function ym(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Mm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2iv(this.addr,e),gt(t,e)}}function Sm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3iv(this.addr,e),gt(t,e)}}function bm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4iv(this.addr,e),gt(t,e)}}function wm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Em(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2uiv(this.addr,e),gt(t,e)}}function Tm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3uiv(this.addr,e),gt(t,e)}}function Am(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4uiv(this.addr,e),gt(t,e)}}function Rm(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(to.compareFunction=t.isReversedDepthBuffer()?ws:bs,a=to):a=tc,t.setTexture2D(e||a,n)}function Cm(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||rc,n)}function Lm(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||nc,n)}function Pm(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||ic,n)}function Um(r){switch(r){case 5126:return pm;case 35664:return fm;case 35665:return mm;case 35666:return gm;case 35674:return vm;case 35675:return _m;case 35676:return xm;case 5124:case 35670:return ym;case 35667:case 35671:return Mm;case 35668:case 35672:return Sm;case 35669:case 35673:return bm;case 5125:return wm;case 36294:return Em;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Dm(r,e){r.uniform1fv(this.addr,e)}function Im(r,e){const t=br(e,this.size,2);r.uniform2fv(this.addr,t)}function Nm(r,e){const t=br(e,this.size,3);r.uniform3fv(this.addr,t)}function Om(r,e){const t=br(e,this.size,4);r.uniform4fv(this.addr,t)}function Fm(r,e){const t=br(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function km(r,e){const t=br(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Bm(r,e){const t=br(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function zm(r,e){r.uniform1iv(this.addr,e)}function Hm(r,e){r.uniform2iv(this.addr,e)}function Vm(r,e){r.uniform3iv(this.addr,e)}function Gm(r,e){r.uniform4iv(this.addr,e)}function Wm(r,e){r.uniform1uiv(this.addr,e)}function Xm(r,e){r.uniform2uiv(this.addr,e)}function jm(r,e){r.uniform3uiv(this.addr,e)}function qm(r,e){r.uniform4uiv(this.addr,e)}function Ym(r,e,t){const i=this.cache,n=e.length,a=ta(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));let s;this.type===r.SAMPLER_2D_SHADOW?s=to:s=tc;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||s,a[o])}function Km(r,e,t){const i=this.cache,n=e.length,a=ta(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||rc,a[s])}function $m(r,e,t){const i=this.cache,n=e.length,a=ta(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||nc,a[s])}function Jm(r,e,t){const i=this.cache,n=e.length,a=ta(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||ic,a[s])}function Zm(r){switch(r){case 5126:return Dm;case 35664:return Im;case 35665:return Nm;case 35666:return Om;case 35674:return Fm;case 35675:return km;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return Hm;case 35668:case 35672:return Vm;case 35669:case 35673:return Gm;case 5125:return Wm;case 36294:return Xm;case 36295:return jm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Jm}}class Qm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Um(t.type)}}class eg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zm(t.type)}}class tg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,s=n.length;a!==s;++a){const o=n[a];o.setValue(e,t[o.id],i)}}}const io=/(\w+)(\])?(\[|\.)?/g;function hc(r,e){r.seq.push(e),r.map[e.id]=e}function ig(r,e,t){const i=r.name,n=i.length;for(io.lastIndex=0;;){const a=io.exec(i),s=io.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===n){hc(t,l===void 0?new Qm(o,r,e):new eg(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new tg(o),hc(t,d)),t=d}}}class ia{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);ig(o,c,this)}const n=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const s=e[n];s.id in t&&i.push(s)}return i}}function uc(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const rg=37297;let ng=0;function ag(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const dc=new Ie;function sg(r){He._getMatrix(dc,He.workingColorSpace,r);const e=`mat3( ${dc.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(r)){case En:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function pc(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+ag(r.getShaderSource(e),s)}else return n}function og(r,e){const t=sg(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const lg={[jo]:"Linear",[qo]:"Reinhard",[Yo]:"Cineon",[Ko]:"ACESFilmic",[Jo]:"AgX",[Zo]:"Neutral",[$o]:"Custom"};function cg(r,e){const t=lg[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ra=new X;function hg(){He.getLuminanceCoefficients(ra);const r=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(en).join(`
`)}function dg(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pg(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),s=a.name;let o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function en(r){return r!==""}function fc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ro(r){return r.replace(fg,gg)}const mg=new Map;function gg(r,e){let t=Fe[e];if(t===void 0){const i=mg.get(e);if(i!==void 0)t=Fe[i],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ro(t)}const vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(r){return r.replace(vg,_g)}function _g(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function vc(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const xg={[gn]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function yg(r){return xg[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mg={[zi]:"ENVMAP_TYPE_CUBE",[nr]:"ENVMAP_TYPE_CUBE",[vn]:"ENVMAP_TYPE_CUBE_UV"};function Sg(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Mg[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const bg={[nr]:"ENVMAP_MODE_REFRACTION"};function wg(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":bg[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Eg={[Xo]:"ENVMAP_BLENDING_MULTIPLY",[ou]:"ENVMAP_BLENDING_MIX",[lu]:"ENVMAP_BLENDING_ADD"};function Tg(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Eg[r.combine]||"ENVMAP_BLENDING_NONE"}function Ag(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rg(r,e,t,i){const n=r.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=yg(t),l=Sg(t),d=wg(t),u=Tg(t),h=Ag(t),f=ug(t),m=dg(a),v=n.createProgram();let p,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(en).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(en).join(`
`),g.length>0&&(g+=`
`)):(p=[vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(en).join(`
`),g=[vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Fe.tonemapping_pars_fragment:"",t.toneMapping!==si?cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,og("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(en).join(`
`)),s=ro(s),s=fc(s,t),s=mc(s,t),o=ro(o),o=fc(o,t),o=mc(o,t),s=gc(s),o=gc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Tn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=b+p+s,M=b+g+o,S=uc(n,n.VERTEX_SHADER,w),T=uc(n,n.FRAGMENT_SHADER,M);n.attachShader(v,S),n.attachShader(v,T),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(R){if(r.debug.checkShaderErrors){const U=n.getProgramInfoLog(v)||"",I=n.getShaderInfoLog(S)||"",P=n.getShaderInfoLog(T)||"",D=U.trim(),F=I.trim(),O=P.trim();let q=!0,G=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,S,T);else{const Y=pc(n,S,"vertex"),$=pc(n,T,"fragment");Xe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Y+`
`+$)}else D!==""?Pe("WebGLProgram: Program Info Log:",D):(F===""||O==="")&&(G=!1);G&&(R.diagnostics={runnable:q,programLog:D,vertexShader:{log:F,prefix:p},fragmentShader:{log:O,prefix:g}})}n.deleteShader(S),n.deleteShader(T),_=new ia(n,v),y=pg(n,v)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(v,rg)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ng++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=T,this}let Cg=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Pg(e),t.set(e,i)),i}}class Pg{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}}function Ug(r){return r===Vi||r===bn||r===wn}function Dg(r,e,t,i,n,a){const s=new vl,o=new Lg,c=new Set,l=[],d=new Map,u=i.logarithmicDepthBuffer;let h=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,y,A,R,U,I){const P=R.fog,D=U.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||F,O),G=q&&q.mapping===vn?q.image.height:null,Y=f[_.type];_.precision!==null&&(h=i.getMaxPrecision(_.precision),h!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,fe=$!==void 0?$.length:0;let de=0;D.morphAttributes.position!==void 0&&(de=1),D.morphAttributes.normal!==void 0&&(de=2),D.morphAttributes.color!==void 0&&(de=3);let ne,Me,ke,Z;if(Y){const ft=pi[Y];ne=ft.vertexShader,Me=ft.fragmentShader}else{ne=_.vertexShader,Me=_.fragmentShader;const ft=o.getVertexShaderStage(_),qe=o.getFragmentShaderStage(_);o.update(_,ft,qe),ke=ft.id,Z=qe.id}const Q=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),Le=U.isInstancedMesh===!0,_e=U.isBatchedMesh===!0,Ae=!!_.map,$e=!!_.matcap,je=!!q,Ne=!!_.aoMap,vt=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,_t=!!_.displacementMap,Pt=!!_.emissiveMap,rt=!!_.metalnessMap,ut=!!_.roughnessMap,B=_.anisotropy>0,wt=_.clearcoat>0,Ye=_.dispersion>0,L=_.retroreflectivity>0,x=_.iridescence>0,H=_.sheen>0,j=_.transmission>0,J=B&&!!_.anisotropyMap,oe=wt&&!!_.clearcoatMap,ce=wt&&!!_.clearcoatNormalMap,z=wt&&!!_.clearcoatRoughnessMap,se=x&&!!_.iridescenceMap,le=x&&!!_.iridescenceThicknessMap,Se=H&&!!_.sheenColorMap,ie=H&&!!_.sheenRoughnessMap,Ue=!!_.specularMap,Te=!!_.specularColorMap,De=!!_.specularIntensityMap,Oe=j&&!!_.transmissionMap,k=j&&!!_.thicknessMap,ee=!!_.gradientMap,re=!!_.alphaMap,pe=_.alphaTest>0,xe=!!_.alphaHash,te=!!_.extensions;let Re=si;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Re=r.toneMapping);const me={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:ne,fragmentShader:Me,defines:_.defines,customVertexShaderID:ke,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:_e,batchingColor:_e&&U._colorsTexture!==null,instancing:Le,instancingColor:Le&&U.instanceColor!==null,instancingMorph:Le&&U.morphTexture!==null,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:$e,envMap:je,envMapMode:je&&q.mapping,envMapCubeUVHeight:G,aoMap:Ne,lightMap:vt,bumpMap:Mt,normalMap:ht,displacementMap:_t,emissiveMap:Pt,normalMapObjectSpace:ht&&_.normalMapType===uu,normalMapTangentSpace:ht&&_.normalMapType===ol,packedNormalMap:ht&&_.normalMapType===ol&&Ug(_.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:B,anisotropyMap:J,clearcoat:wt,clearcoatMap:oe,clearcoatNormalMap:ce,clearcoatRoughnessMap:z,dispersion:Ye,retroreflection:L,iridescence:x,iridescenceMap:se,iridescenceThicknessMap:le,sheen:H,sheenColorMap:Se,sheenRoughnessMap:ie,specularMap:Ue,specularColorMap:Te,specularIntensityMap:De,transmission:j,transmissionMap:Oe,thicknessMap:k,gradientMap:ee,opaque:_.transparent===!1&&_.blending===Or&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:xe,combine:_.combine,mapUv:Ae&&m(_.map.channel),aoMapUv:Ne&&m(_.aoMap.channel),lightMapUv:vt&&m(_.lightMap.channel),bumpMapUv:Mt&&m(_.bumpMap.channel),normalMapUv:ht&&m(_.normalMap.channel),displacementMapUv:_t&&m(_.displacementMap.channel),emissiveMapUv:Pt&&m(_.emissiveMap.channel),metalnessMapUv:rt&&m(_.metalnessMap.channel),roughnessMapUv:ut&&m(_.roughnessMap.channel),anisotropyMapUv:J&&m(_.anisotropyMap.channel),clearcoatMapUv:oe&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:ce&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&m(_.sheenRoughnessMap.channel),specularMapUv:Ue&&m(_.specularMap.channel),specularColorMapUv:Te&&m(_.specularColorMap.channel),specularIntensityMapUv:De&&m(_.specularIntensityMap.channel),transmissionMapUv:Oe&&m(_.transmissionMap.channel),thicknessMapUv:k&&m(_.thicknessMap.channel),alphaMapUv:re&&m(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ht||B),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Ae||re),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:de,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===Ke,decodeVideoTextureEmissive:Pt&&_.emissiveMap.isVideoTexture===!0&&He.getTransfer(_.emissiveMap.colorSpace)===Ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===Ut,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function p(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)y.push(A),y.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(g(y,_),b(y,_),y.push(r.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function g(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function b(_,y){s.disableAll(),y.instancing&&s.enable(0),y.instancingColor&&s.enable(1),y.instancingMorph&&s.enable(2),y.matcap&&s.enable(3),y.envMap&&s.enable(4),y.normalMapObjectSpace&&s.enable(5),y.normalMapTangentSpace&&s.enable(6),y.clearcoat&&s.enable(7),y.iridescence&&s.enable(8),y.alphaTest&&s.enable(9),y.vertexColors&&s.enable(10),y.vertexAlphas&&s.enable(11),y.vertexUv1s&&s.enable(12),y.vertexUv2s&&s.enable(13),y.vertexUv3s&&s.enable(14),y.vertexTangents&&s.enable(15),y.anisotropy&&s.enable(16),y.alphaHash&&s.enable(17),y.batching&&s.enable(18),y.dispersion&&s.enable(19),y.retroreflection&&s.enable(24),y.batchingColor&&s.enable(20),y.gradientMap&&s.enable(21),y.packedNormalMap&&s.enable(22),y.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),y.numLightProbeGrids>0&&s.enable(22),y.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function w(_){const y=f[_.type];let A;if(y){const R=pi[y];A=td.clone(R.uniforms)}else A=_.uniforms;return A}function M(_,y){let A=d.get(y);return A!==void 0?++A.usedTimes:(A=new Rg(r,y,_,n),l.push(A),d.set(y,A)),A}function S(_){if(--_.usedTimes===0){const y=l.indexOf(_);l[y]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function C(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:w,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:C}}function Ig(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function i(s){r.delete(s)}function n(s,o,c){r.get(s)[o]=c}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function Ng(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function _c(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function xc(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function s(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,v,p,g){let b=r[e];return b===void 0?(b={id:h.id,object:h,geometry:f,material:m,materialVariant:s(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:g},r[e]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=m,b.materialVariant=s(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=p,b.group=g),e++,b}function c(h,f,m,v,p,g,b){b.reversedDepth===!0&&(p=-p);const w=o(h,f,m,v,p,g);m.transmission>0?i.push(w):m.transparent===!0?n.push(w):t.push(w)}function l(h,f,m,v,p,g){const b=o(h,f,m,v,p,g);m.transmission>0?i.unshift(b):m.transparent===!0?n.unshift(b):t.unshift(b)}function d(h,f){t.length>1&&t.sort(h||Ng),i.length>1&&i.sort(f||_c),n.length>1&&n.sort(f||_c)}function u(){for(let h=e,f=r.length;h<f;h++){const m=r[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:u,sort:d}}function Og(){let r=new WeakMap;function e(i,n){const a=r.get(i);let s;return a===void 0?(s=new xc,r.set(i,[s])):n>=a.length?(s=new xc,a.push(s)):s=a[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function Fg(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return r[e.id]=t,t}}}function kg(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Bg=0;function zg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Hg(r){const e=new Fg,t=kg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const n=new X,a=new st,s=new st;function o(l){let d=0,u=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,b=0,w=0,M=0,S=0,T=0,C=0,_=0,y=0,A=0;l.sort(zg);for(let U=0,I=l.length;U<I;U++){const P=l[U],D=P.color,F=P.intensity,O=P.distance;let q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vi?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=D.r*F,u+=D.g*F,h+=D.b*F;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],F);A++}else if(P.isSunLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,$=t.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=q;const fe=Y.getViewportCount();for(let de=0;de<fe;de++)i.sunShadowMatrix[v+de]=Y.getMatrix(de),i.sunShadowCascade[v+de]=Y._cascadeData[de];v+=fe,m++}i.sun[f]=G,f++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,$=t.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=P.shadow.matrix,S++}i.directional[p]=G,p++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(D).multiplyScalar(F),G.distance=O,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[b]=G;const Y=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,Y.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[b]=Y.matrix,P.castShadow){const $=t.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.spotShadow[b]=$,i.spotShadowMap[b]=q,C++}b++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(D).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=G,w++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const Y=P.shadow,$=t.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,T++}i.point[g]=G,g++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(F),G.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[M]=G,M++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const R=i.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==T||R.numSpotShadows!==C||R.numSpotMaps!==_||R.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=A,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=b,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=T,R.numSpotShadows=C,R.numSpotMaps=_,R.numLightProbes=A,i.version=Bg++)}function c(l,d){let u=0,h=0,f=0,m=0,v=0,p=0;const g=d.matrixWorldInverse;for(let b=0,w=l.length;b<w;b++){const M=l[b];if(M.isSunLight){const S=i.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),h++}else if(M.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),s.identity(),a.copy(M.matrixWorld),a.premultiply(g),s.extractRotation(a),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),v++}else if(M.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const S=i.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:i}}function yc(r){const e=new Hg(r),t=[],i=[],n=[];function a(h){u.camera=h,t.length=0,i.length=0,n.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function c(h){n.push(h)}function l(){e.setup(t)}function d(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function Vg(r){let e=new WeakMap;function t(n,a=0){const s=e.get(n);let o;return s===void 0?(o=new yc(r),e.set(n,[o])):a>=s.length?(o=new yc(r),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`,Xg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],jg=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Mc=new st,tn=new X,no=new X;function qg(r,e,t){let i=new Ul;const n=new Ve,a=new Ve,s=new it,o=new nd,c=new ad,l={},d=t.maxTextureSize,u={[Bi]:Ut,[Ut]:Bi,[jt]:jt},h=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new Lt;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gn;let g=this.type;this.render=function(T,C,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Wh&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gn);const y=r.getRenderTarget(),A=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),U=r.state;U.setBlending(mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=g!==this.type;I&&C.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=T.length;P<D;P++){const F=T[P],O=F.shadow;if(O===void 0){Pe("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);const q=O.getFrameExtents();n.multiply(q),a.copy(O.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(a.x=Math.floor(d/q.x),n.x=a.x*q.x,O.mapSize.x=a.x),n.y>d&&(a.y=Math.floor(d/q.y),n.y=a.y*q.y,O.mapSize.y=a.y));const G=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Nr){if(F.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Yt(n.x,n.y,{format:Vi,type:ci,minFilter:xt,magFilter:xt,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new Zr(n.x,n.y,li),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=_i,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt}else F.isPointLight?(O.map=new ec(n.x),O.map.depthTexture=new Qu(n.x,oi)):(O.map=new Yt(n.x,n.y),O.map.depthTexture=new Zr(n.x,n.y,oi)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=_i,this.type===gn?(O.map.depthTexture.compareFunction=G?ws:bs,O.map.depthTexture.minFilter=xt,O.map.depthTexture.magFilter=xt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);const Y=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,_);for(let $=0;$<Y;$++){const fe=O.getCamera($);if(F.isPointLight){const de=O.camera,ne=O.matrix,Me=F.distance||de.far;Me!==de.far&&(de.far=Me,de.updateProjectionMatrix()),tn.setFromMatrixPosition(F.matrixWorld),de.position.copy(tn),no.copy(de.position),no.add(Xg[$]),de.up.copy(jg[$]),de.lookAt(no),de.updateMatrixWorld(),ne.makeTranslation(-tn.x,-tn.y,-tn.z),Mc.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Mc,de.coordinateSystem,de.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,$),r.clear();else{$===0&&(r.setRenderTarget(O.map),r.clear());const de=O.getViewport($);s.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),U.viewport(s)}i=O.getFrustum($),M(C,_,fe,F,this.type)}O.isPointLightShadow!==!0&&this.type===Nr&&b(O,_),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(y,A,R)};function b(T,C){const _=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Yt(n.x,n.y,{format:Vi,type:ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,_,h,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,_,f,v,null)}function w(T,C,_,y){let A=null;const R=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)A=R;else if(A=_.isPointLight===!0?c:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=A.uuid,I=C.uuid;let P=l[U];P===void 0&&(P={},l[U]=P);let D=P[I];D===void 0&&(D=A.clone(),P[I]=D,C.addEventListener("dispose",S)),A=D}if(A.visible=C.visible,A.wireframe=C.wireframe,y===Nr?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:u[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=r.properties.get(A);U.light=_}return A}function M(T,C,_,y,A){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===Nr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);const U=e.update(T),I=T.material;if(Array.isArray(I)){const P=U.groups;for(let D=0,F=P.length;D<F;D++){const O=P[D],q=I[O.materialIndex];if(q&&q.visible){const G=w(T,q,y,A);T.onBeforeShadow(r,T,C,_,U,G,O),r.renderBufferDirect(_,null,U,G,T,O),T.onAfterShadow(r,T,C,_,U,G,O)}}}else if(I.visible){const P=w(T,I,y,A);T.onBeforeShadow(r,T,C,_,U,P,null),r.renderBufferDirect(_,null,U,P,T,null),T.onAfterShadow(r,T,C,_,U,P,null)}}const R=T.children;for(let U=0,I=R.length;U<I;U++)M(R[U],C,_,y,A)}function S(T){T.target.removeEventListener("dispose",S);for(const C in l){const _=l[C],y=T.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}function Yg(r,e){function t(){let k=!1;const ee=new it;let re=null;const pe=new it(0,0,0,0);return{setMask:function(xe){re!==xe&&!k&&(r.colorMask(xe,xe,xe,xe),re=xe)},setLocked:function(xe){k=xe},setClear:function(xe,te,Re,me,ft){ft===!0&&(xe*=me,te*=me,Re*=me),ee.set(xe,te,Re,me),pe.equals(ee)===!1&&(r.clearColor(xe,te,Re,me),pe.copy(ee))},reset:function(){k=!1,re=null,pe.set(-1,0,0,0)}}}function i(){let k=!1,ee=!1,re=null,pe=null,xe=null;return{setReversed:function(te){if(ee!==te){const Re=e.get("EXT_clip_control");te?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ee=te;const me=xe;xe=null,this.setClear(me)}},getReversed:function(){return ee},setTest:function(te){te?Q(r.DEPTH_TEST):ve(r.DEPTH_TEST)},setMask:function(te){re!==te&&!k&&(r.depthMask(te),re=te)},setFunc:function(te){if(ee&&(te=Eu[te]),pe!==te){switch(te){case Ra:r.depthFunc(r.NEVER);break;case Ca:r.depthFunc(r.ALWAYS);break;case La:r.depthFunc(r.LESS);break;case kr:r.depthFunc(r.LEQUAL);break;case Pa:r.depthFunc(r.EQUAL);break;case Ua:r.depthFunc(r.GEQUAL);break;case Da:r.depthFunc(r.GREATER);break;case Ia:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pe=te}},setLocked:function(te){k=te},setClear:function(te){xe!==te&&(xe=te,ee&&(te=1-te),r.clearDepth(te))},reset:function(){k=!1,re=null,pe=null,xe=null,ee=!1}}}function n(){let k=!1,ee=null,re=null,pe=null,xe=null,te=null,Re=null,me=null,ft=null;return{setTest:function(qe){k||(qe?Q(r.STENCIL_TEST):ve(r.STENCIL_TEST))},setMask:function(qe){ee!==qe&&!k&&(r.stencilMask(qe),ee=qe)},setFunc:function(qe,Xt,ti){(re!==qe||pe!==Xt||xe!==ti)&&(r.stencilFunc(qe,Xt,ti),re=qe,pe=Xt,xe=ti)},setOp:function(qe,Xt,ti){(te!==qe||Re!==Xt||me!==ti)&&(r.stencilOp(qe,Xt,ti),te=qe,Re=Xt,me=ti)},setLocked:function(qe){k=qe},setClear:function(qe){ft!==qe&&(r.clearStencil(qe),ft=qe)},reset:function(){k=!1,ee=null,re=null,pe=null,xe=null,te=null,Re=null,me=null,ft=null}}}const a=new t,s=new i,o=new n,c=new WeakMap,l=new WeakMap;let d={},u={},h={},f=new WeakMap,m=[],v=null,p=!1,g=null,b=null,w=null,M=null,S=null,T=null,C=null,_=new We(0,0,0),y=0,A=!1,R=null,U=null,I=null,P=null,D=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=q>=2);let Y=null,$={};const fe=r.getParameter(r.SCISSOR_BOX),de=r.getParameter(r.VIEWPORT),ne=new it().fromArray(fe),Me=new it().fromArray(de);function ke(k,ee,re,pe){const xe=new Uint8Array(4),te=r.createTexture();r.bindTexture(k,te),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<re;Re++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,pe,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage2D(ee+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe);return te}const Z={};Z[r.TEXTURE_2D]=ke(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=ke(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=ke(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=ke(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Q(r.DEPTH_TEST),s.setFunc(kr),Mt(!1),ht(zo),Q(r.CULL_FACE),Ne(mi);function Q(k){d[k]!==!0&&(r.enable(k),d[k]=!0)}function ve(k){d[k]!==!1&&(r.disable(k),d[k]=!1)}function Le(k,ee){return h[k]!==ee?(r.bindFramebuffer(k,ee),h[k]=ee,k===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ee),k===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function _e(k,ee){let re=m,pe=!1;if(k){re=f.get(ee),re===void 0&&(re=[],f.set(ee,re));const xe=k.textures;if(re.length!==xe.length||re[0]!==r.COLOR_ATTACHMENT0){for(let te=0,Re=xe.length;te<Re;te++)re[te]=r.COLOR_ATTACHMENT0+te;re.length=xe.length,pe=!0}}else re[0]!==r.BACK&&(re[0]=r.BACK,pe=!0);pe&&r.drawBuffers(re)}function Ae(k){return v!==k?(r.useProgram(k),v=k,!0):!1}const $e={[Ai]:r.FUNC_ADD,[Xh]:r.FUNC_SUBTRACT,[jh]:r.FUNC_REVERSE_SUBTRACT};$e[qh]=r.MIN,$e[Yh]=r.MAX;const je={[Kh]:r.ZERO,[Fr]:r.ONE,[$h]:r.SRC_COLOR,[Wo]:r.SRC_ALPHA,[iu]:r.SRC_ALPHA_SATURATE,[eu]:r.DST_COLOR,[Zh]:r.DST_ALPHA,[Jh]:r.ONE_MINUS_SRC_COLOR,[rr]:r.ONE_MINUS_SRC_ALPHA,[tu]:r.ONE_MINUS_DST_COLOR,[Qh]:r.ONE_MINUS_DST_ALPHA,[ru]:r.CONSTANT_COLOR,[nu]:r.ONE_MINUS_CONSTANT_COLOR,[au]:r.CONSTANT_ALPHA,[su]:r.ONE_MINUS_CONSTANT_ALPHA};function Ne(k,ee,re,pe,xe,te,Re,me,ft,qe){if(k===mi){p===!0&&(ve(r.BLEND),p=!1);return}if(p===!1&&(Q(r.BLEND),p=!0),k!==Aa){if(k!==g||qe!==A){if((b!==Ai||S!==Ai)&&(r.blendEquation(r.FUNC_ADD),b=Ai,S=Ai),qe)switch(k){case Or:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ho:r.blendFunc(r.ONE,r.ONE);break;case Vo:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Go:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case Or:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ho:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Vo:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Go:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}w=null,M=null,T=null,C=null,_.set(0,0,0),y=0,g=k,A=qe}return}xe=xe||ee,te=te||re,Re=Re||pe,(ee!==b||xe!==S)&&(r.blendEquationSeparate($e[ee],$e[xe]),b=ee,S=xe),(re!==w||pe!==M||te!==T||Re!==C)&&(r.blendFuncSeparate(je[re],je[pe],je[te],je[Re]),w=re,M=pe,T=te,C=Re),(me.equals(_)===!1||ft!==y)&&(r.blendColor(me.r,me.g,me.b,ft),_.copy(me),y=ft),g=k,A=!1}function vt(k,ee){k.side===jt?ve(r.CULL_FACE):Q(r.CULL_FACE);let re=k.side===Ut;ee&&(re=!re),Mt(re),k.blending===Or&&k.transparent===!1?Ne(mi):Ne(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);const pe=k.stencilWrite;o.setTest(pe),pe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Pt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(k){R!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),R=k)}function ht(k){k!==Vh?(Q(r.CULL_FACE),k!==U&&(k===zo?r.cullFace(r.BACK):k===Gh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ve(r.CULL_FACE),U=k}function _t(k){k!==I&&(O&&r.lineWidth(k),I=k)}function Pt(k,ee,re){k?(Q(r.POLYGON_OFFSET_FILL),(P!==ee||D!==re)&&(P=ee,D=re,s.getReversed()&&(ee=-ee),r.polygonOffset(ee,re))):ve(r.POLYGON_OFFSET_FILL)}function rt(k){k?Q(r.SCISSOR_TEST):ve(r.SCISSOR_TEST)}function ut(k){k===void 0&&(k=r.TEXTURE0+F-1),Y!==k&&(r.activeTexture(k),Y=k)}function B(k,ee,re){re===void 0&&(Y===null?re=r.TEXTURE0+F-1:re=Y);let pe=$[re];pe===void 0&&(pe={type:void 0,texture:void 0},$[re]=pe),(pe.type!==k||pe.texture!==ee)&&(Y!==re&&(r.activeTexture(re),Y=re),r.bindTexture(k,ee||Z[k]),pe.type=k,pe.texture=ee)}function wt(){const k=$[Y];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ye(){try{r.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function L(){try{r.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function x(){try{r.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function H(){try{r.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function J(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function oe(){try{r.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ce(){try{r.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function z(){try{r.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function se(){try{r.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function le(k){return u[k]!==void 0?u[k]:r.getParameter(k)}function Se(k,ee){u[k]!==ee&&(r.pixelStorei(k,ee),u[k]=ee)}function ie(k){ne.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),ne.copy(k))}function Ue(k){Me.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Me.copy(k))}function Te(k,ee){let re=l.get(ee);re===void 0&&(re=new WeakMap,l.set(ee,re));let pe=re.get(k);pe===void 0&&(pe=r.getUniformBlockIndex(ee,k.name),re.set(k,pe))}function De(k,ee){const re=l.get(ee).get(k);c.get(ee)!==re&&(r.uniformBlockBinding(ee,re,k.__bindingPointIndex),c.set(ee,re))}function Oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),d={},u={},Y=null,$={},h={},f=new WeakMap,m=[],v=null,p=!1,g=null,b=null,w=null,M=null,S=null,T=null,C=null,_=new We(0,0,0),y=0,A=!1,R=null,U=null,I=null,P=null,D=null,ne.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Q,disable:ve,bindFramebuffer:Le,drawBuffers:_e,useProgram:Ae,setBlending:Ne,setMaterial:vt,setFlipSided:Mt,setCullFace:ht,setLineWidth:_t,setPolygonOffset:Pt,setScissorTest:rt,activeTexture:ut,bindTexture:B,unbindTexture:wt,compressedTexImage2D:Ye,compressedTexImage3D:L,texImage2D:z,texImage3D:se,pixelStorei:Se,getParameter:le,updateUBOMapping:Te,uniformBlockBinding:De,texStorage2D:oe,texStorage3D:ce,texSubImage2D:x,texSubImage3D:H,compressedTexSubImage2D:j,compressedTexSubImage3D:J,scissor:ie,viewport:Ue,reset:Oe}}function Kg(r,e,t,i,n,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,d=new WeakMap,u=new Set;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,x){return m?new OffscreenCanvas(L,x):Rn("canvas")}function p(L,x,H){let j=1;const J=Ye(L);if((J.width>H||J.height>H)&&(j=H/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const oe=Math.floor(j*J.width),ce=Math.floor(j*J.height);h===void 0&&(h=v(oe,ce));const z=x?v(oe,ce):h;return z.width=oe,z.height=ce,z.getContext("2d").drawImage(L,0,0,oe,ce),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+oe+"x"+ce+")."),z}else return"data"in L&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function g(L){return L.generateMipmaps}function b(L){r.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(L,x,H,j,J,oe=!1){if(L!==null){if(r[L]!==void 0)return r[L];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ce;j&&(ce=e.get("EXT_texture_norm16"),ce||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=x;if(x===r.RED&&(H===r.FLOAT&&(z=r.R32F),H===r.HALF_FLOAT&&(z=r.R16F),H===r.UNSIGNED_BYTE&&(z=r.R8),H===r.UNSIGNED_SHORT&&ce&&(z=ce.R16_EXT),H===r.SHORT&&ce&&(z=ce.R16_SNORM_EXT)),x===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(z=r.R8UI),H===r.UNSIGNED_SHORT&&(z=r.R16UI),H===r.UNSIGNED_INT&&(z=r.R32UI),H===r.BYTE&&(z=r.R8I),H===r.SHORT&&(z=r.R16I),H===r.INT&&(z=r.R32I)),x===r.RG&&(H===r.FLOAT&&(z=r.RG32F),H===r.HALF_FLOAT&&(z=r.RG16F),H===r.UNSIGNED_BYTE&&(z=r.RG8),H===r.UNSIGNED_SHORT&&ce&&(z=ce.RG16_EXT),H===r.SHORT&&ce&&(z=ce.RG16_SNORM_EXT)),x===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(z=r.RG8UI),H===r.UNSIGNED_SHORT&&(z=r.RG16UI),H===r.UNSIGNED_INT&&(z=r.RG32UI),H===r.BYTE&&(z=r.RG8I),H===r.SHORT&&(z=r.RG16I),H===r.INT&&(z=r.RG32I)),x===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(z=r.RGB8UI),H===r.UNSIGNED_SHORT&&(z=r.RGB16UI),H===r.UNSIGNED_INT&&(z=r.RGB32UI),H===r.BYTE&&(z=r.RGB8I),H===r.SHORT&&(z=r.RGB16I),H===r.INT&&(z=r.RGB32I)),x===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(z=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(z=r.RGBA16UI),H===r.UNSIGNED_INT&&(z=r.RGBA32UI),H===r.BYTE&&(z=r.RGBA8I),H===r.SHORT&&(z=r.RGBA16I),H===r.INT&&(z=r.RGBA32I)),x===r.RGB&&(H===r.UNSIGNED_SHORT&&ce&&(z=ce.RGB16_EXT),H===r.SHORT&&ce&&(z=ce.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(z=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(z=r.R11F_G11F_B10F)),x===r.RGBA){const se=oe?En:He.getTransfer(J);H===r.FLOAT&&(z=r.RGBA32F),H===r.HALF_FLOAT&&(z=r.RGBA16F),H===r.UNSIGNED_BYTE&&(z=se===Ke?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&ce&&(z=ce.RGBA16_EXT),H===r.SHORT&&ce&&(z=ce.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(z=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(z=r.RGB5_A1)}return(z===r.R16F||z===r.R32F||z===r.RG16F||z===r.RG32F||z===r.RGBA16F||z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function S(L,x){let H;return L?x===null||x===oi||x===zr?H=r.DEPTH24_STENCIL8:x===li?H=r.DEPTH32F_STENCIL8:x===Br&&(H=r.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===oi||x===zr?H=r.DEPTH_COMPONENT24:x===li?H=r.DEPTH_COMPONENT32F:x===Br&&(H=r.DEPTH_COMPONENT16),H}function T(L,x){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==bt&&L.minFilter!==xt?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function C(L){const x=L.target;x.removeEventListener("dispose",C),y(x),x.isVideoTexture&&d.delete(x),x.isHTMLTexture&&u.delete(x)}function _(L){const x=L.target;x.removeEventListener("dispose",_),R(x)}function y(L){const x=i.get(L);if(x.__webglInit===void 0)return;const H=L.source,j=f.get(H);if(j){const J=j[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&A(L),Object.keys(j).length===0&&f.delete(H)}i.remove(L)}function A(L){const x=i.get(L);r.deleteTexture(x.__webglTexture);const H=L.source,j=f.get(H);delete j[x.__cacheKey],s.memory.textures--}function R(L){const x=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let J=0;J<x.__webglFramebuffer[j].length;J++)r.deleteFramebuffer(x.__webglFramebuffer[j][J]);else r.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)r.deleteFramebuffer(x.__webglFramebuffer[j]);else r.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&r.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&r.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const H=L.textures;for(let j=0,J=H.length;j<J;j++){const oe=i.get(H[j]);oe.__webglTexture&&(r.deleteTexture(oe.__webglTexture),s.memory.textures--),i.remove(H[j])}i.remove(L)}let U=0;function I(){U=0}function P(){return U}function D(L){U=L}function F(){const L=U;return L>=n.maxTextures&&Pe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),U+=1,L}function O(L){const x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function q(L,x){const H=i.get(L);if(L.isVideoTexture&&B(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){const j=L.image;if(j===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(H,L,x);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+x)}function G(L,x){const H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){ve(H,L,x);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+x)}function Y(L,x){const H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){ve(H,L,x);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+x)}function $(L,x){const H=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&H.__version!==L.version){Le(H,L,x);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+x)}const fe={[Fa]:r.REPEAT,[gi]:r.CLAMP_TO_EDGE,[ka]:r.MIRRORED_REPEAT},de={[bt]:r.NEAREST,[cu]:r.NEAREST_MIPMAP_NEAREST,[_n]:r.NEAREST_MIPMAP_LINEAR,[xt]:r.LINEAR,[Ba]:r.LINEAR_MIPMAP_NEAREST,[vi]:r.LINEAR_MIPMAP_LINEAR},ne={[mu]:r.NEVER,[yu]:r.ALWAYS,[gu]:r.LESS,[bs]:r.LEQUAL,[vu]:r.EQUAL,[ws]:r.GEQUAL,[_u]:r.GREATER,[xu]:r.NOTEQUAL};function Me(L,x){if(x.type===li&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===xt||x.magFilter===Ba||x.magFilter===_n||x.magFilter===vi||x.minFilter===xt||x.minFilter===Ba||x.minFilter===_n||x.minFilter===vi)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,fe[x.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,fe[x.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,fe[x.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,de[x.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,de[x.minFilter]),x.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,ne[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bt||x.minFilter!==_n&&x.minFilter!==vi||x.type===li&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ke(L,x){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",C));const j=x.source;let J=f.get(j);J===void 0&&(J={},f.set(j,J));const oe=O(x);if(oe!==L.__cacheKey){J[oe]===void 0&&(J[oe]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,H=!0),J[oe].usedTimes++;const ce=J[L.__cacheKey];ce!==void 0&&(J[L.__cacheKey].usedTimes--,ce.usedTimes===0&&A(x)),L.__cacheKey=oe,L.__webglTexture=J[oe].texture}return H}function Z(L,x,H){return Math.floor(Math.floor(L/H)/x)}function Q(L,x,H,j){const J=L.updateRanges;if(J.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,x.width,x.height,H,j,x.data);else{J.sort((le,Se)=>le.start-Se.start);let oe=0;for(let le=1;le<J.length;le++){const Se=J[oe],ie=J[le],Ue=Se.start+Se.count,Te=Z(ie.start,x.width,4),De=Z(Se.start,x.width,4);ie.start<=Ue+1&&Te===De&&Z(ie.start+ie.count-1,x.width,4)===Te?Se.count=Math.max(Se.count,ie.start+ie.count-Se.start):(++oe,J[oe]=ie)}J.length=oe+1;const ce=t.getParameter(r.UNPACK_ROW_LENGTH),z=t.getParameter(r.UNPACK_SKIP_PIXELS),se=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,x.width);for(let le=0,Se=J.length;le<Se;le++){const ie=J[le],Ue=Math.floor(ie.start/4),Te=Math.ceil(ie.count/4),De=Ue%x.width,Oe=Math.floor(Ue/x.width),k=Te;t.pixelStorei(r.UNPACK_SKIP_PIXELS,De),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,De,Oe,k,1,H,j,x.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ce),t.pixelStorei(r.UNPACK_SKIP_PIXELS,z),t.pixelStorei(r.UNPACK_SKIP_ROWS,se)}}function ve(L,x,H){let j=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=r.TEXTURE_3D);const J=ke(L,x),oe=x.source;t.bindTexture(j,L.__webglTexture,r.TEXTURE0+H);const ce=i.get(oe);if(oe.version!==ce.__version||J===!0){if(t.activeTexture(r.TEXTURE0+H),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){const ee=He.getPrimaries(He.workingColorSpace),re=x.colorSpace===Ri?null:He.getPrimaries(x.colorSpace),pe=x.colorSpace===Ri||ee===re?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment);let z=p(x.image,!1,n.maxTextureSize);z=wt(x,z);const se=a.convert(x.format,x.colorSpace),le=a.convert(x.type);let Se=M(x.internalFormat,se,le,x.normalized,x.colorSpace,x.isVideoTexture);Me(j,x);let ie;const Ue=x.mipmaps,Te=x.isVideoTexture!==!0,De=ce.__version===void 0||J===!0,Oe=oe.dataReady,k=T(x,z);if(x.isDepthTexture)Se=S(x.format===Hi,x.type),De&&(Te?t.texStorage2D(r.TEXTURE_2D,1,Se,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,Se,z.width,z.height,0,se,le,null));else if(x.isDataTexture)if(Ue.length>0){Te&&De&&t.texStorage2D(r.TEXTURE_2D,k,Se,Ue[0].width,Ue[0].height);for(let ee=0,re=Ue.length;ee<re;ee++)ie=Ue[ee],Te?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,ie.width,ie.height,se,le,ie.data):t.texImage2D(r.TEXTURE_2D,ee,Se,ie.width,ie.height,0,se,le,ie.data);x.generateMipmaps=!1}else Te?(De&&t.texStorage2D(r.TEXTURE_2D,k,Se,z.width,z.height),Oe&&Q(x,z,se,le)):t.texImage2D(r.TEXTURE_2D,0,Se,z.width,z.height,0,se,le,z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Te&&De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,Se,Ue[0].width,Ue[0].height,z.depth);for(let ee=0,re=Ue.length;ee<re;ee++)if(ie=Ue[ee],x.format!==qt)if(se!==null)if(Te){if(Oe)if(x.layerUpdates.size>0){const pe=jl(ie.width,ie.height,x.format,x.type);for(const xe of x.layerUpdates){const te=ie.data.subarray(xe*pe/ie.data.BYTES_PER_ELEMENT,(xe+1)*pe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,xe,ie.width,ie.height,1,se,te)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,ie.width,ie.height,z.depth,se,ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ee,Se,ie.width,ie.height,z.depth,0,ie.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,ie.width,ie.height,z.depth,se,le,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ee,Se,ie.width,ie.height,z.depth,0,se,le,ie.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Te&&De&&t.texStorage2D(r.TEXTURE_2D,k,Se,Ue[0].width,Ue[0].height);for(let ee=0,re=Ue.length;ee<re;ee++)ie=Ue[ee],x.format!==qt?se!==null?Te?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ee,0,0,ie.width,ie.height,se,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,ee,Se,ie.width,ie.height,0,ie.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,ie.width,ie.height,se,le,ie.data):t.texImage2D(r.TEXTURE_2D,ee,Se,ie.width,ie.height,0,se,le,ie.data)}else if(x.isDataArrayTexture)if(Te){if(De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,Se,z.width,z.height,z.depth),Oe)if(x.layerUpdates.size>0){const ee=jl(z.width,z.height,x.format,x.type);for(const re of x.layerUpdates){const pe=z.data.subarray(re*ee/z.data.BYTES_PER_ELEMENT,(re+1)*ee/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,re,z.width,z.height,1,se,le,pe)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,se,le,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Se,z.width,z.height,z.depth,0,se,le,z.data);else if(x.isData3DTexture)Te?(De&&t.texStorage3D(r.TEXTURE_3D,k,Se,z.width,z.height,z.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,se,le,z.data)):t.texImage3D(r.TEXTURE_3D,0,Se,z.width,z.height,z.depth,0,se,le,z.data);else if(x.isFramebufferTexture){if(De)if(Te)t.texStorage2D(r.TEXTURE_2D,k,Se,z.width,z.height);else{let ee=z.width,re=z.height;for(let pe=0;pe<k;pe++)t.texImage2D(r.TEXTURE_2D,pe,Se,ee,re,0,se,le,null),ee>>=1,re>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in r){const ee=r.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),z.parentNode!==ee){ee.appendChild(z),u.add(x),ee.onpaint=re=>{const pe=re.changedElements;for(const xe of u)pe.includes(xe.image)&&(xe.needsUpdate=!0)},ee.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,z);else{const re=r.RGBA,pe=r.RGBA,xe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,re,pe,xe,z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Te&&De){const ee=Ye(Ue[0]);t.texStorage2D(r.TEXTURE_2D,k,Se,ee.width,ee.height)}for(let ee=0,re=Ue.length;ee<re;ee++)ie=Ue[ee],Te?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,se,le,ie):t.texImage2D(r.TEXTURE_2D,ee,Se,se,le,ie);x.generateMipmaps=!1}else if(Te){if(De){const ee=Ye(z);t.texStorage2D(r.TEXTURE_2D,k,Se,ee.width,ee.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se,le,z)}else t.texImage2D(r.TEXTURE_2D,0,Se,se,le,z);g(x)&&b(j),ce.__version=oe.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function Le(L,x,H){if(x.image.length!==6)return;const j=ke(L,x),J=x.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+H);const oe=i.get(J);if(J.version!==oe.__version||j===!0){t.activeTexture(r.TEXTURE0+H);const ce=He.getPrimaries(He.workingColorSpace),z=x.colorSpace===Ri?null:He.getPrimaries(x.colorSpace),se=x.colorSpace===Ri||ce===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const le=x.isCompressedTexture||x.image[0].isCompressedTexture,Se=x.image[0]&&x.image[0].isDataTexture,ie=[];for(let te=0;te<6;te++)!le&&!Se?ie[te]=p(x.image[te],!0,n.maxCubemapSize):ie[te]=Se?x.image[te].image:x.image[te],ie[te]=wt(x,ie[te]);const Ue=ie[0],Te=a.convert(x.format,x.colorSpace),De=a.convert(x.type),Oe=M(x.internalFormat,Te,De,x.normalized,x.colorSpace),k=x.isVideoTexture!==!0,ee=oe.__version===void 0||j===!0,re=J.dataReady;let pe=T(x,Ue);Me(r.TEXTURE_CUBE_MAP,x);let xe;if(le){k&&ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,pe,Oe,Ue.width,Ue.height);for(let te=0;te<6;te++){xe=ie[te].mipmaps;for(let Re=0;Re<xe.length;Re++){const me=xe[Re];x.format!==qt?Te!==null?k?re&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,me.width,me.height,Te,me.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,me.width,me.height,0,me.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,me.width,me.height,Te,De,me.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,me.width,me.height,0,Te,De,me.data)}}}else{if(xe=x.mipmaps,k&&ee){xe.length>0&&pe++;const te=Ye(ie[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,pe,Oe,te.width,te.height)}for(let te=0;te<6;te++)if(Se){k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ie[te].width,ie[te].height,Te,De,ie[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,ie[te].width,ie[te].height,0,Te,De,ie[te].data);for(let Re=0;Re<xe.length;Re++){const me=xe[Re].image[te].image;k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,me.width,me.height,Te,De,me.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,me.width,me.height,0,Te,De,me.data)}}else{k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Te,De,ie[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,Te,De,ie[te]);for(let Re=0;Re<xe.length;Re++){const me=xe[Re];k?re&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,Te,De,me.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,Te,De,me.image[te])}}}g(x)&&b(r.TEXTURE_CUBE_MAP),oe.__version=J.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function _e(L,x,H,j,J,oe){const ce=a.convert(H.format,H.colorSpace),z=a.convert(H.type),se=M(H.internalFormat,ce,z,H.normalized,H.colorSpace),le=i.get(x),Se=i.get(H);if(Se.__renderTarget=x,!le.__hasExternalTextures){const ie=Math.max(1,x.width>>oe),Ue=Math.max(1,x.height>>oe);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,oe,se,ie,Ue,x.depth,0,ce,z,null):t.texImage2D(J,oe,se,ie,Ue,0,ce,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),ut(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,Se.__webglTexture,0,rt(x)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,Se.__webglTexture,oe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ae(L,x,H){if(r.bindRenderbuffer(r.RENDERBUFFER,L),x.depthBuffer){const j=x.depthTexture,J=j&&j.isDepthTexture?j.type:null,oe=S(x.stencilBuffer,J),ce=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ut(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(x),oe,x.width,x.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(x),oe,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,oe,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,L)}else{const j=x.textures;for(let J=0;J<j.length;J++){const oe=j[J],ce=a.convert(oe.format,oe.colorSpace),z=a.convert(oe.type),se=M(oe.internalFormat,ce,z,oe.normalized,oe.colorSpace);ut(x)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(x),se,x.width,x.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(x),se,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,se,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function $e(L,x,H){const j=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(x.depthTexture);if(J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j){if(J.__webglInit===void 0&&(J.__webglInit=!0,x.depthTexture.addEventListener("dispose",C)),J.__webglTexture===void 0){J.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),Me(r.TEXTURE_CUBE_MAP,x.depthTexture);const le=a.convert(x.depthTexture.format),Se=a.convert(x.depthTexture.type);let ie;x.depthTexture.format===_i?ie=r.DEPTH_COMPONENT24:x.depthTexture.format===Hi&&(ie=r.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,ie,x.width,x.height,0,le,Se,null)}}else q(x.depthTexture,0);const oe=J.__webglTexture,ce=rt(x),z=j?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,se=x.depthTexture.format===Hi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(x.depthTexture.format===_i)ut(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,oe,0,ce):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,oe,0);else if(x.depthTexture.format===Hi)ut(x)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,oe,0,ce):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(L){const x=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=j}if(L.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let j=0;j<6;j++)$e(x.__webglFramebuffer[j],L,j);else{const j=L.texture.mipmaps;j&&j.length>0?$e(x.__webglFramebuffer[0],L,0):$e(x.__webglFramebuffer,L,0)}else if(H){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=r.createRenderbuffer(),Ae(x.__webglDepthbuffer[j],L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,oe)}}else{const j=L.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),Ae(x.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,oe)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ne(L,x,H){const j=i.get(L);x!==void 0&&_e(j.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&je(L)}function vt(L){const x=L.texture,H=i.get(L),j=i.get(x);L.addEventListener("dispose",_);const J=L.textures,oe=L.isWebGLCubeRenderTarget===!0,ce=J.length>1;if(ce||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=x.version,s.memory.textures++),oe){H.__webglFramebuffer=[];for(let z=0;z<6;z++)if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer[z]=[];for(let se=0;se<x.mipmaps.length;se++)H.__webglFramebuffer[z][se]=r.createFramebuffer()}else H.__webglFramebuffer[z]=r.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){H.__webglFramebuffer=[];for(let z=0;z<x.mipmaps.length;z++)H.__webglFramebuffer[z]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(ce)for(let z=0,se=J.length;z<se;z++){const le=i.get(J[z]);le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture(),s.memory.textures++)}if(L.samples>0&&ut(L)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let z=0;z<J.length;z++){const se=J[z];H.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[z]);const le=a.convert(se.format,se.colorSpace),Se=a.convert(se.type),ie=M(se.internalFormat,le,Se,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),Ue=rt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ue,ie,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,H.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Ae(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(oe){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Me(r.TEXTURE_CUBE_MAP,x);for(let z=0;z<6;z++)if(x.mipmaps&&x.mipmaps.length>0)for(let se=0;se<x.mipmaps.length;se++)_e(H.__webglFramebuffer[z][se],L,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,se);else _e(H.__webglFramebuffer[z],L,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);g(x)&&b(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let z=0,se=J.length;z<se;z++){const le=J[z],Se=i.get(le);let ie=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ie,Se.__webglTexture),Me(ie,le),_e(H.__webglFramebuffer,L,le,r.COLOR_ATTACHMENT0+z,ie,0),g(le)&&b(ie)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,j.__webglTexture),Me(z,x),x.mipmaps&&x.mipmaps.length>0)for(let se=0;se<x.mipmaps.length;se++)_e(H.__webglFramebuffer[se],L,x,r.COLOR_ATTACHMENT0,z,se);else _e(H.__webglFramebuffer,L,x,r.COLOR_ATTACHMENT0,z,0);g(x)&&b(z),t.unbindTexture()}L.depthBuffer&&je(L)}function Mt(L){const x=L.textures;for(let H=0,j=x.length;H<j;H++){const J=x[H];if(g(J)){const oe=w(L),ce=i.get(J).__webglTexture;t.bindTexture(oe,ce),b(oe),t.unbindTexture()}}}const ht=[],_t=[];function Pt(L){if(L.samples>0){if(ut(L)===!1){const x=L.textures,H=L.width,j=L.height;let J=r.COLOR_BUFFER_BIT;const oe=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=i.get(L),z=x.length>1;if(z)for(let le=0;le<x.length;le++)t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);const se=L.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let le=0;le<x.length;le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const Se=i.get(x[le]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,H,j,0,0,H,j,J,r.NEAREST),c===!0&&(ht.length=0,_t.length=0,ht.push(r.COLOR_ATTACHMENT0+le),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(ht.push(oe),_t.push(oe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,_t)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let le=0;le<x.length;le++){t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const Se=i.get(x[le]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const x=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}}function rt(L){return Math.min(n.maxSamples,L.samples)}function ut(L){const x=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function B(L){const x=s.render.frame;d.get(L)!==x&&(d.set(L,x),L.update())}function wt(L,x){const H=L.colorSpace,j=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Hr&&H!==Ri&&(He.getTransfer(H)===Ke?(j!==qt||J!==zt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",H)),x}function Ye(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.getTextureUnits=P,this.setTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=$,this.rebindTextures=Ne,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $g(r,e){function t(i,n=Ri){let a;const s=He.getTransfer(n);if(i===zt)return r.UNSIGNED_BYTE;if(i===Ha)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Va)return r.UNSIGNED_SHORT_5_5_5_1;if(i===il)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===rl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===el)return r.BYTE;if(i===tl)return r.SHORT;if(i===Br)return r.UNSIGNED_SHORT;if(i===za)return r.INT;if(i===oi)return r.UNSIGNED_INT;if(i===li)return r.FLOAT;if(i===ci)return r.HALF_FLOAT;if(i===nl)return r.ALPHA;if(i===al)return r.RGB;if(i===qt)return r.RGBA;if(i===_i)return r.DEPTH_COMPONENT;if(i===Hi)return r.DEPTH_STENCIL;if(i===sl)return r.RED;if(i===Ga)return r.RED_INTEGER;if(i===Vi)return r.RG;if(i===Wa)return r.RG_INTEGER;if(i===Xa)return r.RGBA_INTEGER;if(i===xn||i===yn||i===Mn||i===Sn)if(s===Ke)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===xn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===xn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ja||i===qa||i===Ya||i===Ka)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ja)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ka)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===Ja||i===Za||i===Qa||i===es||i===bn||i===ts)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===$a||i===Ja)return s===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Za)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qa)return a.COMPRESSED_R11_EAC;if(i===es)return a.COMPRESSED_SIGNED_R11_EAC;if(i===bn)return a.COMPRESSED_RG11_EAC;if(i===ts)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===is||i===rs||i===ns||i===as||i===ss||i===os||i===ls||i===cs||i===hs||i===us||i===ds||i===ps||i===fs||i===ms)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===is)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ns)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===as)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ss)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===os)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ls)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===us)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ds)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ps)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fs)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ms)return s===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gs||i===vs||i===_s)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===gs)return s===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vs)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_s)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xs||i===ys||i===wn||i===Ms)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===xs)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ys)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wn)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ms)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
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

}`;class Qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ui({vertexShader:Jg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e0 extends Gi{constructor(e,t){super();const i=this;let n=null,a=1,s=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",p=new Qg,g={},b=t.getContextAttributes();let w=null,M=null;const S=[],T=[],C=new Ve;let _=null,y=null;const A=new Gt;A.viewport=new it;const R=new Gt;R.viewport=new it;const U=[A,R],I=new od;let P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=S[Z];return Q===void 0&&(Q=new Is,S[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=S[Z];return Q===void 0&&(Q=new Is,S[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=S[Z];return Q===void 0&&(Q=new Is,S[Z]=Q),Q.getHandSpace()};function F(Z){const Q=T.indexOf(Z.inputSource);if(Q===-1)return;const ve=S[Q];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,l||s),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",q);for(let Z=0;Z<S.length;Z++){const Q=T[Z];Q!==null&&(T[Z]=null,S[Z].disconnect(Q))}P=null,D=null,p.reset();for(const Z in g)delete g[Z];if(e.setRenderTarget(w),f=null,h=null,u=null,n=null,M=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(C.width,C.height,!1),y!==null){const Z=y.camera;Z.fov=y.fov,Z.zoom=y.zoom,Z.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",O),n.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ve=null,Le=null;b.depth&&(Le=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=b.stencil?Hi:_i,ve=b.stencil?zr:oi);const _e={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(_e),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Yt(h.textureWidth,h.textureHeight,{format:qt,type:zt,depthTexture:new Zr(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,t,Q),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Yt(f.framebufferWidth,f.framebufferHeight,{format:qt,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await n.requestReferenceSpace(o),ke.setContext(n),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Z){for(let Q=0;Q<Z.removed.length;Q++){const ve=Z.removed[Q],Le=T.indexOf(ve);Le>=0&&(T[Le]=null,S[Le].disconnect(ve))}for(let Q=0;Q<Z.added.length;Q++){const ve=Z.added[Q];let Le=T.indexOf(ve);if(Le===-1){for(let Ae=0;Ae<S.length;Ae++)if(Ae>=T.length){T.push(ve),Le=Ae;break}else if(T[Ae]===null){T[Ae]=ve,Le=Ae;break}if(Le===-1)break}const _e=S[Le];_e&&_e.connect(ve)}}const G=new X,Y=new X;function $(Z,Q,ve){G.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(ve.matrixWorld);const Le=G.distanceTo(Y),_e=Q.projectionMatrix.elements,Ae=ve.projectionMatrix.elements,$e=_e[14]/(_e[10]-1),je=_e[14]/(_e[10]+1),Ne=(_e[9]+1)/_e[5],vt=(_e[9]-1)/_e[5],Mt=(_e[8]-1)/_e[0],ht=(Ae[8]+1)/Ae[0],_t=$e*Mt,Pt=$e*ht,rt=Le/(-Mt+ht),ut=rt*-Mt;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ut),Z.translateZ(rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_e[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const B=$e+rt,wt=je+rt,Ye=_t-ut,L=Pt+(Le-ut),x=Ne*je/wt*B,H=vt*je/wt*B;Z.projectionMatrix.makePerspective(Ye,L,x,H,B,wt),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function fe(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let Q=Z.near,ve=Z.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),I.near=R.near=A.near=Q,I.far=R.far=A.far=ve,(P!==I.near||D!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,D=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;const Le=Z.parent,_e=I.cameras;fe(I,Le);for(let Ae=0;Ae<_e.length;Ae++)fe(_e[Ae],Le);_e.length===2?$(I,A,R):I.projectionMatrix.copy(A.projectionMatrix),y===null&&Z.isPerspectiveCamera&&(y={camera:Z,fov:Z.fov,zoom:Z.zoom}),de(Z,I,Le)};function de(Z,Q,ve){ve===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ts*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let ne=null;function Me(Z,Q){if(d=Q.getViewerPose(l||s),m=Q,d!==null){const ve=d.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Le=!1;ve.length!==I.cameras.length&&(I.cameras.length=0,Le=!0);for(let Ae=0;Ae<ve.length;Ae++){const $e=ve[Ae];let je=null;if(f!==null)je=f.getViewport($e);else{const vt=u.getViewSubImage(h,$e);je=vt.viewport,Ae===0&&(e.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(M))}let Ne=U[Ae];Ne===void 0&&(Ne=new Gt,Ne.layers.enable(Ae),Ne.viewport=new it,U[Ae]=Ne),Ne.matrix.fromArray($e.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray($e.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(je.x,je.y,je.width,je.height),Ae===0&&(I.matrix.copy(Ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Le===!0&&I.cameras.push(Ne)}const _e=n.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Ae=u.getDepthInformation(ve[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,n.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Ae=0;Ae<ve.length;Ae++){const $e=ve[Ae].camera;if($e){let je=g[$e];je||(je=new Bl,g[$e]=je);const Ne=u.getCameraImage($e);je.sourceTexture=Ne}}}}for(let ve=0;ve<S.length;ve++){const Le=T[ve],_e=S[ve];Le!==null&&_e!==void 0&&_e.update(Le,Q,l||s)}ne&&ne(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const ke=new ql;ke.setAnimationLoop(Me),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}}const t0=new st,Sc=new Ie;Sc.set(-1,0,0,0,1,0,0,0,1);function i0(r,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Hl(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,b,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),u(p,g)):g.isMeshPhongMaterial?(a(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),v(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(s(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,b,w):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ut&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ut&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const b=e.get(g),w=b.envMap,M=b.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(t0.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sc),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function s(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,b,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ut&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function r0(r,e,t,i){let n={},a={},s=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const T=S.program;i.uniformBlockBinding(M,T)}function l(M,S){let T=n[M.id];T===void 0&&(p(M),T=d(M),n[M.id]=T,M.addEventListener("dispose",b));const C=S.program;i.updateUBOMapping(M,C);const _=e.render.frame;a[M.id]!==_&&(h(M),a[M.id]=_)}function d(M){const S=u();M.__bindingPointIndex=S;const T=r.createBuffer(),C=M.__size,_=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,C,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,T),T}function u(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const S=n[M.id],T=M.uniforms,C=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let _=0,y=T.length;_<y;_++){const A=T[_];if(Array.isArray(A))for(let R=0,U=A.length;R<U;R++)f(A[R],_,R,C);else f(A,_,0,C)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,S,T,C){if(v(M,S,T,C)===!0){const _=M.__offset,y=M.value;if(Array.isArray(y)){let A=0;for(let R=0;R<y.length;R++){const U=y[R],I=g(U);m(U,M.__data,A),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(A+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(y,M.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,M.__data)}}function m(M,S,T){typeof M=="number"||typeof M=="boolean"?S[0]=M:M.isMatrix3?(S[0]=M.elements[0],S[1]=M.elements[1],S[2]=M.elements[2],S[3]=0,S[4]=M.elements[3],S[5]=M.elements[4],S[6]=M.elements[5],S[7]=0,S[8]=M.elements[6],S[9]=M.elements[7],S[10]=M.elements[8],S[11]=0):ArrayBuffer.isView(M)?S.set(new M.constructor(M.buffer,M.byteOffset,S.length)):M.toArray(S,T)}function v(M,S,T,C){const _=M.value,y=S+"_"+T;if(C[y]===void 0)return typeof _=="number"||typeof _=="boolean"?C[y]=_:ArrayBuffer.isView(_)?C[y]=_.slice():C[y]=_.clone(),!0;{const A=C[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return C[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(M){const S=M.uniforms;let T=0;const C=16;for(let y=0,A=S.length;y<A;y++){const R=Array.isArray(S[y])?S[y]:[S[y]];for(let U=0,I=R.length;U<I;U++){const P=R[U],D=Array.isArray(P.value)?P.value:[P.value];for(let F=0,O=D.length;F<O;F++){const q=D[F],G=g(q),Y=T%C,$=Y%G.boundary,fe=Y+$;T+=$,fe!==0&&C-fe<G.storage&&(T+=C-fe),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=T,T+=G.storage}}}const _=T%C;return _>0&&(T+=C-_),M.__size=T,M.__cache={},this}function g(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",M),S}function b(M){const S=M.target;S.removeEventListener("dispose",b);const T=s.indexOf(S.__bindingPointIndex);s.splice(T,1),r.deleteBuffer(n[S.id]),delete n[S.id],delete a[S.id]}function w(){for(const M in n)r.deleteBuffer(n[M]);s=[],n={},a={}}return{bind:c,update:l,dispose:w}}const n0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fi=null;function a0(){return fi===null&&(fi=new Yu(n0,16,16,Vi,ci),fi.name="DFG_LUT",fi.minFilter=xt,fi.magFilter=xt,fi.wrapS=gi,fi.wrapT=gi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}class s0{constructor(e={}){const{canvas:t=bu(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=zt}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const v=f,p=new Set([Xa,Wa,Ga]),g=new Set([zt,oi,Br,zr,Ha,Va]),b=new Uint32Array(4),w=new Int32Array(4),M=new X;let S=null,T=null;const C=[],_=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let R=!1,U=null,I=null,P=null,D=null;this._outputColorSpace=Ht;let F=0,O=0,q=null,G=-1,Y=null;const $=new it,fe=new it;let de=null;const ne=new We(0);let Me=0,ke=t.width,Z=t.height,Q=1,ve=null,Le=null;const _e=new it(0,0,ke,Z),Ae=new it(0,0,ke,Z);let $e=!1;const je=new Ul;let Ne=!1,vt=!1;const Mt=new st,ht=new X,_t=new it,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ut(){return q===null?Q:1}let B=i;function wt(E,N){return t.getContext(E,N)}let Ye,L,x,H,j,J,oe,ce,z,se,le,Se,ie,Ue,Te,De,Oe,k,ee,re,pe,xe,te;try{const E={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ta}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Xt,!1),B===null){const N="webgl2";if(B=wt(N,E),B===null)throw wt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(E){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Xt,!1),Xe("WebGLRenderer: "+E.message),E}function Re(){Ye=new am(B),Ye.init(),pe=new $g(B,Ye),L=new Kf(B,Ye,e,pe),x=new Yg(B,Ye),L.reversedDepthBuffer&&h&&x.buffers.depth.setReversed(!0),I=B.createFramebuffer(),P=B.createFramebuffer(),D=B.createFramebuffer(),H=new lm(B),j=new Ig,J=new Kg(B,Ye,x,j,L,pe,H),oe=new nm(A),ce=new cd(B),xe=new qf(B,ce),z=new sm(B,ce,H,xe),se=new hm(B,z,ce,xe,H),k=new cm(B,L,J),Te=new $f(j),le=new Dg(A,oe,Ye,L,xe,Te),Se=new i0(A,j),ie=new Og,Ue=new Vg(Ye),Oe=new jf(A,oe,x,se,m,c),De=new qg(A,se,L),te=new r0(B,H,L,x),ee=new Yf(B,Ye,H),re=new om(B,Ye,H),H.programs=le.programs,A.capabilities=L,A.extensions=Ye,A.properties=j,A.renderLists=ie,A.shadowMap=De,A.state=x,A.info=H}v!==zt&&(y=new dm(v,t.width,t.height,o,n,a));const me=new e0(A,B);this.xr=me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(ke,Z,!1))},this.getSize=function(E){return E.set(ke,Z)},this.setSize=function(E,N,K=!0){if(me.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=E,Z=N,t.width=Math.floor(E*Q),t.height=Math.floor(N*Q),K===!0&&(t.style.width=E+"px",t.style.height=N+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(ke*Q,Z*Q).floor()},this.setDrawingBufferSize=function(E,N,K){ke=E,Z=N,Q=K,t.width=Math.floor(E*K),t.height=Math.floor(N*K),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(v===zt){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(_e)},this.setViewport=function(E,N,K,W){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,N,K,W),x.viewport($.copy(_e).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(Ae)},this.setScissor=function(E,N,K,W){E.isVector4?Ae.set(E.x,E.y,E.z,E.w):Ae.set(E,N,K,W),x.scissor(fe.copy(Ae).multiplyScalar(Q).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(E){x.setScissorTest($e=E)},this.setOpaqueSort=function(E){ve=E},this.setTransparentSort=function(E){Le=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,K=!0){let W=0;if(E){let V=!1;if(q!==null){const ae=q.texture.format;V=p.has(ae)}if(V){const ae=q.texture.type,ue=g.has(ae),ge=Oe.getClearColor(),ye=Oe.getClearAlpha(),Ce=ge.r,Be=ge.g,Ge=ge.b;ue?(b[0]=Ce,b[1]=Be,b[2]=Ge,b[3]=ye,B.clearBufferuiv(B.COLOR,0,b)):(w[0]=Ce,w[1]=Be,w[2]=Ge,w[3]=ye,B.clearBufferiv(B.COLOR,0,w))}else W|=B.COLOR_BUFFER_BIT}N&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Xt,!1),Oe.dispose(),ie.dispose(),Ue.dispose(),j.dispose(),oe.dispose(),se.dispose(),xe.dispose(),te.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",fo),me.removeEventListener("sessionend",mo),Ni.stop()};function ft(E){E.preventDefault(),cl("WebGLRenderer: Context Lost."),R=!0}function qe(){cl("WebGLRenderer: Context Restored."),R=!1;const E=H.autoReset,N=De.enabled,K=De.autoUpdate,W=De.needsUpdate,V=De.type;Re(),H.autoReset=E,De.enabled=N,De.autoUpdate=K,De.needsUpdate=W,De.type=V}function Xt(E){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ti(E){const N=E.target;N.removeEventListener("dispose",ti),Xc(N)}function Xc(E){jc(E),j.remove(E)}function jc(E){const N=j.get(E).programs;N!==void 0&&(N.forEach(function(K){le.releaseProgram(K)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,K,W,V,ae){N===null&&(N=Pt);const ue=V.isMesh&&V.matrixWorld.determinantAffine()<0,ge=Kc(E,N,K,W,V);x.setMaterial(W,ue);let ye=K.index,Ce=1;if(W.wireframe===!0){if(ye=z.getWireframeAttribute(K),ye===void 0)return;Ce=2}const Be=K.drawRange,Ge=K.attributes.position;let we=Be.start*Ce,Je=(Be.start+Be.count)*Ce;ae!==null&&(we=Math.max(we,ae.start*Ce),Je=Math.min(Je,(ae.start+ae.count)*Ce)),ye!==null?(we=Math.max(we,0),Je=Math.min(Je,ye.count)):Ge!=null&&(we=Math.max(we,0),Je=Math.min(Je,Ge.count));const dt=Je-we;if(dt<0||dt===1/0)return;xe.setup(V,W,ge,K,ye);let et,tt=ee;if(ye!==null&&(et=ce.get(ye),tt=re,tt.setIndex(et)),V.isMesh)W.wireframe===!0?(x.setLineWidth(W.wireframeLinewidth*ut()),tt.setMode(B.LINES)):tt.setMode(B.TRIANGLES);else if(V.isLine){let at=W.linewidth;at===void 0&&(at=1),x.setLineWidth(at*ut()),V.isLineSegments?tt.setMode(B.LINES):V.isLineLoop?tt.setMode(B.LINE_LOOP):tt.setMode(B.LINE_STRIP)}else V.isPoints?tt.setMode(B.POINTS):V.isSprite&&tt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const at=V._multiDrawStarts,be=V._multiDrawCounts,Rt=V._multiDrawCount,Oi=ye?ce.get(ye).bytesPerElement:1,Ft=j.get(W).currentProgram.getUniforms();for(let ii=0;ii<Rt;ii++)Ft.setValue(B,"_gl_DrawID",ii),tt.render(at[ii]/Oi,be[ii])}else if(V.isInstancedMesh)tt.renderInstances(we,dt,V.count);else if(K.isInstancedBufferGeometry){const at=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,be=Math.min(K.instanceCount,at);tt.renderInstances(we,dt,be)}else tt.render(we,dt)};function po(E,N,K,W){U!==null&&E.isNodeMaterial&&U.setObject(W,E),Ne===!0&&Te.setState(E,K,!1),E.transparent===!0&&E.side===jt&&E.forceSinglePass===!1?(E.side=Ut,E.needsUpdate=!0,on(E,N,W),E.side=Bi,E.needsUpdate=!0,on(E,N,W),E.side=jt):on(E,N,W)}this.compile=function(E,N,K=null){K===null&&(K=E),U!==null&&U.renderStart(E,N,K),T=Ue.get(K),T.init(N),_.push(T),K.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),E!==K&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),vt=this.localClippingEnabled,Ne=Te.init(this.clippingPlanes,vt),Ne===!0&&Te.setGlobalState(this.clippingPlanes,N),U!==null&&De.render(T.state.shadowsArray,K,N);const W=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ae=V.material;if(ae)if(Array.isArray(ae))for(let ue=0;ue<ae.length;ue++){const ge=ae[ue];po(ge,K,N,V),W.add(ge)}else po(ae,K,N,V),W.add(ae)}),T=_.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(E,N,K=null){const W=this.compile(E,N,K);return new Promise(V=>{function ae(){if(W.forEach(function(ue){const ge=j.get(ue).currentProgram;(ge===void 0||ge.isReady())&&W.delete(ue)}),W.size===0){V(E);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let da=null;function qc(E){da&&da(E)}function fo(){Ni.stop()}function mo(){Ni.start()}const Ni=new ql;Ni.setAnimationLoop(qc),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(E){da=E,me.setAnimationLoop(E),E===null?Ni.stop():Ni.start()},me.addEventListener("sessionstart",fo),me.addEventListener("sessionend",mo),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(E,N);const K=me.enabled===!0&&me.isPresenting===!0,W=y!==null&&(q===null||K)&&y.begin(A,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(N),N=me.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,q),T=Ue.get(E,_.length),T.init(N),T.state.textureUnits=J.getTextureUnits(),_.push(T),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),je.setFromProjectionMatrix(Mt,hi,N.reversedDepth),vt=this.localClippingEnabled,Ne=Te.init(this.clippingPlanes,vt),S=ie.get(E,C.length),S.init(),C.push(S),me.enabled===!0&&me.isPresenting===!0){const ae=A.xr.getDepthSensingMesh();ae!==null&&pa(ae,N,-1/0,A.sortObjects)}pa(E,N,0,A.sortObjects),S.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&S.sort(ve,Le),rt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,rt&&Oe.addToRenderList(S,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ne===!0&&Te.beginShadows();const V=T.state.shadowsArray;if(De.render(V,E,N),Ne===!0&&Te.endShadows(),(W&&y.hasRenderPass())===!1){const ae=S.opaque,ue=S.transmissive;if(T.setupLights(),N.isArrayCamera){const ge=N.cameras;if(ue.length>0)for(let ye=0,Ce=ge.length;ye<Ce;ye++){const Be=ge[ye];vo(ae,ue,E,Be)}rt&&Oe.render(E);for(let ye=0,Ce=ge.length;ye<Ce;ye++){const Be=ge[ye];go(S,E,Be,Be.viewport)}}else ue.length>0&&vo(ae,ue,E,N),rt&&Oe.render(E),go(S,E,N)}q!==null&&O===0&&(J.updateMultisampleRenderTarget(q),J.updateRenderTargetMipmap(q)),W&&y.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),xe.resetDefaultState(),G=-1,Y=null,_.pop(),_.length>0?(T=_[_.length-1],J.setTextureUnits(T.state.textureUnits),Ne===!0&&Te.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?S=C[C.length-1]:S=null,U!==null&&U.renderEnd()};function pa(E,N,K,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLightProbeGrid)T.pushLightProbeGrid(E);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(je)){W&&_t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);const ae=se.update(E),ue=E.material;ue.visible&&S.push(E,ae,ue,K,_t.z,null,N)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(je))){const ae=se.update(E),ue=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_t.copy(E.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),_t.copy(ae.boundingSphere.center)),_t.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(ue)){const ge=ae.groups;for(let ye=0,Ce=ge.length;ye<Ce;ye++){const Be=ge[ye],Ge=ue[Be.materialIndex];Ge&&Ge.visible&&S.push(E,ae,Ge,K,_t.z,Be,N)}}else ue.visible&&S.push(E,ae,ue,K,_t.z,null,N)}}const V=E.children;for(let ae=0,ue=V.length;ae<ue;ae++)pa(V[ae],N,K,W)}function go(E,N,K,W){const{opaque:V,transmissive:ae,transparent:ue}=E;T.setupLightsView(K),Ne===!0&&Te.setGlobalState(A.clippingPlanes,K),W&&x.viewport($.copy(W)),V.length>0&&sn(V,N,K),ae.length>0&&sn(ae,N,K),ue.length>0&&sn(ue,N,K),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function vo(E,N,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){const Ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Yt(1,1,{generateMipmaps:!0,type:Ge?ci:zt,minFilter:vi,samples:Math.max(4,L.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const V=T.state.transmissionRenderTarget[W.id],ae=W.viewport||$;V.setSize(ae.z*A.transmissionResolutionScale,ae.w*A.transmissionResolutionScale);const ue=A.getRenderTarget(),ge=A.getActiveCubeFace(),ye=A.getActiveMipmapLevel();A.setRenderTarget(V),A.getClearColor(ne),Me=A.getClearAlpha(),Me<1&&A.setClearColor(16777215,.5),A.clear(),rt&&Oe.render(K);const Ce=A.toneMapping;A.toneMapping=si;const Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),Ne===!0&&Te.setGlobalState(A.clippingPlanes,W),sn(E,K,W),J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let we=0,Je=N.length;we<Je;we++){const dt=N[we],{object:et,geometry:tt,material:at,group:be}=dt;if(at.side===jt&&et.layers.test(W.layers)){const Rt=at.side;at.side=Ut,at.needsUpdate=!0,_o(et,K,W,tt,at,be),at.side=Rt,at.needsUpdate=!0,Ge=!0}}Ge===!0&&(J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V))}A.setRenderTarget(ue,ge,ye),A.setClearColor(ne,Me),Be!==void 0&&(W.viewport=Be),A.toneMapping=Ce}function sn(E,N,K){const W=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ae=E.length;V<ae;V++){const ue=E[V],{object:ge,geometry:ye,group:Ce}=ue;let Be=ue.material;Be.allowOverride===!0&&W!==null&&(Be=W),ge.layers.test(K.layers)&&_o(ge,N,K,ye,Be,Ce)}}function _o(E,N,K,W,V,ae){U!==null&&V.isNodeMaterial&&U.setObject(E,V),E.onBeforeRender(A,N,K,W,V,ae),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,N,K,W,E,ae),V.transparent===!0&&V.side===jt&&V.forceSinglePass===!1?(V.side=Ut,V.needsUpdate=!0,A.renderBufferDirect(K,N,W,V,E,ae),V.side=Bi,V.needsUpdate=!0,A.renderBufferDirect(K,N,W,V,E,ae),V.side=jt):A.renderBufferDirect(K,N,W,V,E,ae),E.onAfterRender(A,N,K,W,V,ae)}function on(E,N,K){N.isScene!==!0&&(N=Pt);const W=j.get(E),V=T.state.lights,ae=T.state.shadowsArray,ue=V.state.version,ge=le.getParameters(E,V.state,ae,N,K,T.state.lightProbeGridArray),ye=le.getProgramCacheKey(ge);let Ce=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;const Be=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=oe.get(E.envMap||W.environment,Be),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",ti),Ce=new Map,W.programs=Ce);let Ge=Ce.get(ye);if(Ge!==void 0){if(W.currentProgram===Ge&&W.lightsStateVersion===ue)return yo(E,ge),Ge}else ge.uniforms=le.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,K,ge),E.onBeforeCompile(ge,A),Ge=le.acquireProgram(ge,ye),Ce.set(ye,Ge),W.uniforms=ge.uniforms;const we=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=Te.uniform),yo(E,ge),W.needsLights=Jc(E),W.lightsStateVersion=ue,W.needsLights&&(we.ambientLightColor.value=V.state.ambient,we.lightProbe.value=V.state.probe,we.sunLights.value=V.state.sun,we.sunLightShadows.value=V.state.sunShadow,we.directionalLights.value=V.state.directional,we.directionalLightShadows.value=V.state.directionalShadow,we.spotLights.value=V.state.spot,we.spotLightShadows.value=V.state.spotShadow,we.rectAreaLights.value=V.state.rectArea,we.ltc_1.value=V.state.rectAreaLTC1,we.ltc_2.value=V.state.rectAreaLTC2,we.pointLights.value=V.state.point,we.pointLightShadows.value=V.state.pointShadow,we.hemisphereLights.value=V.state.hemi,we.sunShadowMatrix.value=V.state.sunShadowMatrix,we.sunShadowCascade.value=V.state.sunShadowCascade,we.directionalShadowMatrix.value=V.state.directionalShadowMatrix,we.spotLightMatrix.value=V.state.spotLightMatrix,we.spotLightMap.value=V.state.spotLightMap,we.pointShadowMatrix.value=V.state.pointShadowMatrix),W.lightProbeGrid=T.state.lightProbeGridArray.length>0,W.currentProgram=Ge,W.uniformsList=null,Ge}function xo(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=ia.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function yo(E,N){const K=j.get(E);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function Yc(E,N){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;M.setFromMatrixPosition(N.matrixWorld);for(let K=0,W=E.length;K<W;K++){const V=E[K];if(V.texture!==null&&V.boundingBox.containsPoint(M))return V}return null}function Kc(E,N,K,W,V){N.isScene!==!0&&(N=Pt),J.resetTextureUnits();const ae=N.fog,ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,ge=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:He.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ce=oe.get(W.envMap||ue,ye),Be=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ge=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),we=!!K.morphAttributes.position,Je=!!K.morphAttributes.normal,dt=!!K.morphAttributes.color;let et=si;W.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(et=A.toneMapping);const tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,at=tt!==void 0?tt.length:0,be=j.get(W),Rt=T.state.lights;if(Ne===!0&&(vt===!0||E!==Y)){const Qe=E===Y&&W.id===G;Te.setState(W,E,Qe)}let Oi=!1;W.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Rt.state.version||be.outputColorSpace!==ge||V.isBatchedMesh&&be.batching===!1||!V.isBatchedMesh&&be.batching===!0||V.isBatchedMesh&&be.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&be.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&be.instancing===!1||!V.isInstancedMesh&&be.instancing===!0||V.isSkinnedMesh&&be.skinning===!1||!V.isSkinnedMesh&&be.skinning===!0||V.isInstancedMesh&&be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&be.instancingMorph===!1&&V.morphTexture!==null||be.envMap!==Ce||W.fog===!0&&be.fog!==ae||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Te.numPlanes||be.numIntersection!==Te.numIntersection)||be.vertexAlphas!==Be||be.vertexTangents!==Ge||be.morphTargets!==we||be.morphNormals!==Je||be.morphColors!==dt||be.toneMapping!==et||be.morphTargetsCount!==at||!!be.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(Oi=!0):(Oi=!0,be.__version=W.version);let Ft=be.currentProgram;Oi===!0&&(Ft=on(W,N,V),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Ft,be));let ii=!1,Ei=!1,Zi=!1;const Ze=Ft.getUniforms(),ot=be.uniforms;if(x.useProgram(Ft.program)&&(ii=!0,Ei=!0,Zi=!0),W.id!==G&&(G=W.id,Ei=!0),be.needsLights){const Qe=Yc(T.state.lightProbeGridArray,V);be.lightProbeGrid!==Qe&&(be.lightProbeGrid=Qe,Ei=!0)}if(ii||Y!==E){x.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ze.setValue(B,"projectionMatrix",E.projectionMatrix),Ze.setValue(B,"viewMatrix",E.matrixWorldInverse);const Qe=Ze.map.cameraPosition;Qe!==void 0&&Qe.setValue(B,ht.setFromMatrixPosition(E.matrixWorld)),L.logarithmicDepthBuffer&&Ze.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ze.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),Y!==E&&(Y=E,Ei=!0,Zi=!0)}if(be.needsLights&&(Rt.state.sunShadowMap.length>0&&Ze.setValue(B,"sunShadowMap",Rt.state.sunShadowMap,J),Rt.state.directionalShadowMap.length>0&&Ze.setValue(B,"directionalShadowMap",Rt.state.directionalShadowMap,J),Rt.state.spotShadowMap.length>0&&Ze.setValue(B,"spotShadowMap",Rt.state.spotShadowMap,J),Rt.state.pointShadowMap.length>0&&Ze.setValue(B,"pointShadowMap",Rt.state.pointShadowMap,J)),V.isSkinnedMesh){Ze.setOptional(B,V,"bindMatrix"),Ze.setOptional(B,V,"bindMatrixInverse");const Qe=V.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ze.setValue(B,"boneTexture",Qe.boneTexture,J))}V.isBatchedMesh&&(Ze.setOptional(B,V,"batchingTexture"),Ze.setValue(B,"batchingTexture",V._matricesTexture,J),Ze.setOptional(B,V,"batchingIdTexture"),Ze.setValue(B,"batchingIdTexture",V._indirectTexture,J),Ze.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&Ze.setValue(B,"batchingColorTexture",V._colorsTexture,J));const Ti=K.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&k.update(V,K,Ft),(Ei||be.receiveShadow!==V.receiveShadow)&&(be.receiveShadow=V.receiveShadow,Ze.setValue(B,"receiveShadow",V.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(ot.envMapIntensity.value=N.environmentIntensity),ot.dfgLUT!==void 0&&(ot.dfgLUT.value=a0()),Ei){if(Ze.setValue(B,"toneMappingExposure",A.toneMappingExposure),be.needsLights&&$c(ot,Zi),ae&&W.fog===!0&&Se.refreshFogUniforms(ot,ae),Se.refreshMaterialUniforms(ot,W,Q,Z,T.state.transmissionRenderTarget[E.id]),be.needsLights&&be.lightProbeGrid){const Qe=be.lightProbeGrid;ot.probesSH.value=Qe.texture,ot.probesMin.value.copy(Qe.boundingBox.min),ot.probesMax.value.copy(Qe.boundingBox.max),ot.probesResolution.value.copy(Qe.resolution)}ia.upload(B,xo(be),ot,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ia.upload(B,xo(be),ot,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ze.setValue(B,"center",V.center),Ze.setValue(B,"modelViewMatrix",V.modelViewMatrix),Ze.setValue(B,"normalMatrix",V.normalMatrix),Ze.setValue(B,"modelMatrix",V.matrixWorld),W.uniformsGroups!==void 0){const Qe=W.uniformsGroups;for(let Tr=0,Qi=Qe.length;Tr<Qi;Tr++){const So=Qe[Tr];te.update(So,Ft),te.bind(So,Ft)}}return Ft}function $c(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Jc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,N,K){const W=j.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),j.get(E.texture).__webglTexture=N,j.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const K=j.get(E);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,K=0){q=E,F=N,O=K;let W=null,V=!1,ae=!1;if(E){const ue=j.get(E);if(ue.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(B.FRAMEBUFFER,ue.__webglFramebuffer),$.copy(E.viewport),fe.copy(E.scissor),de=E.scissorTest,x.viewport($),x.scissor(fe),x.setScissorTest(de),G=-1;return}else if(ue.__webglFramebuffer===void 0)J.setupRenderTarget(E);else if(ue.__hasExternalTextures)J.rebindTextures(E,j.get(E.texture).__webglTexture,j.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ce=E.depthTexture;if(ue.__boundDepthTexture!==Ce){if(Ce!==null&&j.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(E)}}const ge=E.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ae=!0);const ye=j.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ye[N])?W=ye[N][K]:W=ye[N],V=!0):E.samples>0&&J.useMultisampledRTT(E)===!1?W=j.get(E).__webglMultisampledFramebuffer:Array.isArray(ye)?W=ye[K]:W=ye,$.copy(E.viewport),fe.copy(E.scissor),de=E.scissorTest}else $.copy(_e).multiplyScalar(Q).floor(),fe.copy(Ae).multiplyScalar(Q).floor(),de=$e;if(K!==0&&(W=I),x.bindFramebuffer(B.FRAMEBUFFER,W)&&x.drawBuffers(E,W),x.viewport($),x.scissor(fe),x.setScissorTest(de),V){const ue=j.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,ue.__webglTexture,K)}else if(ae){const ue=N;for(let ge=0;ge<E.textures.length;ge++){const ye=j.get(E.textures[ge]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ge,ye.__webglTexture,K,ue)}}else if(E!==null&&K!==0){const ue=j.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ue.__webglTexture,K)}G=-1};function Mo(E){const N=j.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=L.textureFormatReadable(E.format),N.__typeReadable=L.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,K,W,V,ae,ue,ge=0){if(!(E&&E.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=j.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye){x.bindFramebuffer(B.FRAMEBUFFER,ye);try{const Ce=E.textures[ge],Be=Ce.format,Ge=Ce.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);const we=Mo(Ce);if(we.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&K>=0&&K<=E.height-V&&B.readPixels(N,K,W,V,pe.convert(Be),pe.convert(Ge),ae)}finally{const Ce=q!==null?j.get(q).__webglFramebuffer:null;x.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,N,K,W,V,ae,ue,ge=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=j.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(ye=ye[ue]),ye)if(N>=0&&N<=E.width-W&&K>=0&&K<=E.height-V){x.bindFramebuffer(B.FRAMEBUFFER,ye);const Ce=E.textures[ge],Be=Ce.format,Ge=Ce.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);const we=Mo(Ce);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,ae.byteLength,B.STREAM_READ),B.readPixels(N,K,W,V,pe.convert(Be),pe.convert(Ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const dt=q!==null?j.get(q).__webglFramebuffer:null;x.bindFramebuffer(B.FRAMEBUFFER,dt);const et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wu(B,et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Je),B.deleteSync(et),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,K=0){const W=Math.pow(2,-K),V=Math.floor(E.image.width*W),ae=Math.floor(E.image.height*W),ue=N!==null?N.x:0,ge=N!==null?N.y:0;J.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,ue,ge,V,ae),x.unbindTexture()},this.copyTextureToTexture=function(E,N,K=null,W=null,V=0,ae=0){let ue,ge,ye,Ce,Be,Ge,we,Je,dt;const et=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(K!==null)ue=K.max.x-K.min.x,ge=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Ce=K.min.x,Be=K.min.y,Ge=K.isBox3?K.min.z:0;else{const ot=Math.pow(2,-V);ue=Math.floor(et.width*ot),ge=Math.floor(et.height*ot),E.isDataArrayTexture?ye=et.depth:E.isData3DTexture?ye=Math.floor(et.depth*ot):ye=1,Ce=0,Be=0,Ge=0}W!==null?(we=W.x,Je=W.y,dt=W.z):(we=0,Je=0,dt=0);const tt=pe.convert(N.format),at=pe.convert(N.type);let be;N.isData3DTexture?(J.setTexture3D(N,0),be=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(J.setTexture2DArray(N,0),be=B.TEXTURE_2D_ARRAY):(J.setTexture2D(N,0),be=B.TEXTURE_2D),x.activeTexture(B.TEXTURE0),x.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),x.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),x.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);const Rt=x.getParameter(B.UNPACK_ROW_LENGTH),Oi=x.getParameter(B.UNPACK_IMAGE_HEIGHT),Ft=x.getParameter(B.UNPACK_SKIP_PIXELS),ii=x.getParameter(B.UNPACK_SKIP_ROWS),Ei=x.getParameter(B.UNPACK_SKIP_IMAGES);x.pixelStorei(B.UNPACK_ROW_LENGTH,et.width),x.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et.height),x.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),x.pixelStorei(B.UNPACK_SKIP_ROWS,Be),x.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);const Zi=E.isDataArrayTexture||E.isData3DTexture,Ze=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const ot=j.get(E),Ti=j.get(N),Qe=j.get(ot.__renderTarget),Tr=j.get(Ti.__renderTarget);x.bindFramebuffer(B.READ_FRAMEBUFFER,Qe.__webglFramebuffer),x.bindFramebuffer(B.DRAW_FRAMEBUFFER,Tr.__webglFramebuffer);for(let Qi=0;Qi<ye;Qi++)Zi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(E).__webglTexture,V,Ge+Qi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(N).__webglTexture,ae,dt+Qi)),B.blitFramebuffer(Ce,Be,ue,ge,we,Je,ue,ge,B.DEPTH_BUFFER_BIT,B.NEAREST);x.bindFramebuffer(B.READ_FRAMEBUFFER,null),x.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||j.has(E)){const ot=j.get(E),Ti=j.get(N);x.bindFramebuffer(B.READ_FRAMEBUFFER,P),x.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let Qe=0;Qe<ye;Qe++)Zi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ot.__webglTexture,V,Ge+Qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ot.__webglTexture,V),Ze?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ti.__webglTexture,ae,dt+Qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ti.__webglTexture,ae),V!==0?B.blitFramebuffer(Ce,Be,ue,ge,we,Je,ue,ge,B.COLOR_BUFFER_BIT,B.NEAREST):Ze?B.copyTexSubImage3D(be,ae,we,Je,dt+Qe,Ce,Be,ue,ge):B.copyTexSubImage2D(be,ae,we,Je,Ce,Be,ue,ge);x.bindFramebuffer(B.READ_FRAMEBUFFER,null),x.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ze?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(be,ae,we,Je,dt,ue,ge,ye,tt,at,et.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(be,ae,we,Je,dt,ue,ge,ye,tt,et.data):B.texSubImage3D(be,ae,we,Je,dt,ue,ge,ye,tt,at,et):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ae,we,Je,ue,ge,tt,at,et.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ae,we,Je,et.width,et.height,tt,et.data):B.texSubImage2D(B.TEXTURE_2D,ae,we,Je,ue,ge,tt,at,et);x.pixelStorei(B.UNPACK_ROW_LENGTH,Rt),x.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oi),x.pixelStorei(B.UNPACK_SKIP_PIXELS,Ft),x.pixelStorei(B.UNPACK_SKIP_ROWS,ii),x.pixelStorei(B.UNPACK_SKIP_IMAGES,Ei),ae===0&&N.generateMipmaps&&B.generateMipmap(be),x.unbindTexture()},this.initRenderTarget=function(E){j.get(E).__webglFramebuffer===void 0&&J.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?J.setTextureCube(E,0):E.isData3DTexture?J.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?J.setTexture2DArray(E,0):J.setTexture2D(E,0),x.unbindTexture()},this.resetState=function(){F=0,O=0,q=null,x.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}const ao=32,o0=r=>-10-r,bc=8,l0=.15,c0=34,h0=.17,u0=220;function d0(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const s=-10-i[a*3+2];if(s<0)continue;const o=e[s]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[c,l,d]=[t[a*3],t[a*3+1],t[a*3+2]],[u,h,f,m]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],v=m>5e5,p=m!==0&&!v,g=p?Math.hypot(c-u,l-h):0,[b,w]=p?[u,h]:[c,l];o.x0=Math.min(o.x0,b-g),o.x1=Math.max(o.x1,b+g),o.y0=Math.min(o.y0,w-g),o.y1=Math.max(o.y1,w+g),o.h=Math.max(o.h,d+(v?Math.max(0,f):0))}return e}const p0=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),na=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},f0=240,aa=10;class m0{shown=new Float32Array(ao).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,ao),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,s={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const l of[e.x0,e.x1])for(const d of[t-a,t+a])for(const u of[0,e.h]){const h=i.project(l,d,u);s.x0=Math.min(s.x0,h.x),s.x1=Math.max(s.x1,h.x),s.y0=Math.min(s.y0,h.y),s.y1=Math.max(s.y1,h.y)}const o=Math.min(s.x0,n.width-s.x1);let c=na(0,n.height*h0,s.y1);for(const l of this.taken){const d=l.y1-l.y0>100?n.height*l0:c0;c=Math.min(c,na(bc,bc+d,p0(s,l)))}return c*=n.width>=1024?na(-30,4,o):na(-2,10,o),{box:s,free:c}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const s=e.top-300;this.stays=this.bounds.map(o=>{const c=[];for(let d=s;d<=e.bottom+300;d+=aa){const u=this.at(o,d,e,t);c.push(u.box.y1>0&&u.box.y0<t.height?u.free:0)}let l=[0,0];for(let d=0;d<c.length;d++){let u=d;for(;c[u]>.3;)u++;u-d>l[1]-l[0]&&(l=[d,u]),d=u}if((l[1]-l[0])*aa<f0)return[0,0];for(;l[0]>0&&c[l[0]]>0&&c[l[0]-1]<=c[l[0]];)l[0]--;for(;l[1]<c.length-1&&c[l[1]]>0&&c[l[1]+1]<=c[l[1]];)l[1]++;return[s+l[0]*aa,s+l[1]*aa]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const s=this.fresh?1:1-Math.exp(-a/u0);this.fresh=!1,this.bounds.forEach((o,c)=>{const l=(o.y0+o.y1)/2-t,[d,u]=this.stays[c];if(l<=d||l>=u){this.boxes[c]=null,this.shown[c]=0;return}const{box:h,free:f}=this.at(o,l,e,i);this.boxes[c]=h;const m=this.wire.some(v=>v.x>h.x0-10&&v.x<h.x1+10&&v.y>h.y0-10&&v.y<h.y1+10);this.shown[c]=Math.min(f,this.shown[c]+((m?0:f)-this.shown[c])*s)})}}class g0{position=[];uv=[];shade=[];seed=[];vertex(e,t,i,n,a,s,o,c){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(s,o),this.seed.push(c[0],c[1],c[2])}geometry(){const e=new Lt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("uv",new nt(new Float32Array(this.uv),2)),e.setAttribute("shade",new nt(new Float32Array(this.shade),2)),e.setAttribute("seed",new nt(new Float32Array(this.seed),3)),e}}class v0{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;thing(e,t){this.seed=[e,t,o0(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const s of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s,e[2]+(t[2]-e[2])*s),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Lt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("alpha",new nt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new nt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new nt(new Float32Array(this.spins),4)),e}}const _0=(r,e)=>.44+.2*e-.18*r;function x0(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let s=0;s<=i&&i;s++){const o=s/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let s=1;s<=a;s++)t.push({y:e+n*s/a,inset:0});for(let s=1;s<=i;s++){const o=s/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function y0(r,e,t,i,n){const a=[t.cy,t.delay,n],s=[a[0],a[1],-1],o=x0(t,t.r),c=t.x-i,l=c+t.w,{top:d,base:u}=t,h=t.x+t.w/2,f=t.y+t.h/2,m=[...o.map(({y:g,inset:b})=>[l-b,t.y+g]),...o.toReversed().map(({y:g,inset:b})=>[c+b,t.y+g])];for(let g=0;g+1<o.length;g++){const b=o[g],w=o[g+1],M=[[c+b.inset,t.y+b.y],[c+w.inset,t.y+w.y],[l-w.inset,t.y+w.y],[l-b.inset,t.y+b.y]];for(const S of[0,1,2,0,2,3])r.vertex(M[S][0],M[S][1],d,M[S][0],M[S][1],1,1,a)}for(let g=0;g<m.length;g++){const[b,w]=m[g],[M,S]=m[(g+1)%m.length],T=Math.hypot(M-b,S-w);if(T<.01)continue;const C=_0((S-w)/T,-(M-b)/T),_=R=>R+Math.sign(h-i-R)*Math.min(3,Math.abs(h-i-R)),y=R=>R+Math.sign(f-R)*Math.min(3,Math.abs(f-R)),A=[[b,w,d],[b,w,u],[M,S,u],[M,S,d]];for(const R of[0,1,2,0,2,3]){const[U,I,P]=A[R];r.vertex(U,I,P,_(U),y(I),C*(P===u?.72:1),1,P===u?s:a)}}e.seed=a;const v=t.top-t.base>5,p=(g,b)=>e.path(m.map(([w,M])=>[w,M,g]),!0,b);if(p(d,v?.42:.3),v){e.seed=s,p(u,.2),e.seed=a;for(const g of[c+t.r*.3,l-t.r*.3])e.segment([g,t.y+t.h-t.r*.3,u],[g,t.y+t.h-t.r*.3,d],.3)}}const wc=9,M0=.16;function S0(r,e){const t=r.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*M0)+2:2})).sort((o,c)=>c.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,c)=>o+(c.cut.op.w+c.pad*2)*(c.cut.op.h+c.pad*2),0))*1.3));let[n,a,s]=[1,1,0];for(const o of t){const[c,l]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];n+c+1>i&&n>1&&([n,a,s]=[1,a+s+1,0]),[o.x,o.y]=[n,a],n+=c+1,s=Math.max(s,l)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+s+1)}}function b0(r,e,t){const i=[],n=[],a=[],s=[];for(let c=-1;c<wc;c++){const l=c<0?-1:(c+1)/wc;for(const{cut:d,x:u,y:h,pad:f}of r.items){const{op:m}=d;if(d.lift<2.6&&c>=0&&c%3!==2)continue;const[v,p]=[m.x-f-e,m.x+m.w+f-e],g=m.h+f*2,b=Math.max(1,Math.ceil(g/22)),w=d.on?.top??0,M=t(d);for(let S=0;S<b;S++){const[T,C]=[g*S/b,g*(S+1)/b];for(const[_,y]of[[0,T],[0,C],[1,C],[0,T],[1,C],[1,T]])i.push(_?p:v,m.y-f+y,d.lift),n.push((u+(_?m.w+f*2:0))/r.w,(h+y)/r.h),a.push(d.cy,d.delay,M),s.push(w,l)}}}const o=new Lt;return o.setAttribute("position",new nt(new Float32Array(i),3)),o.setAttribute("uv",new nt(new Float32Array(n),2)),o.setAttribute("seed",new nt(new Float32Array(a),3)),o.setAttribute("slab",new nt(new Float32Array(s),2)),o}const Wt=121,sa=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),so=r=>r*r*(3-2*r);class w0{table=new Float32Array(Wt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(Wt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),s=M=>t.lean*(1-so(sa(M)));let o=0;const c=400;for(let M=0;M<c;M++)o+=Math.sin(s((M+.5)/c))/c;const l=(n-a)/o;let d=-e.height/2*(1-n/i),u=n;const h=l/c,f=e.height*(.5-t.anchor);let m=-1,v=-1;for(let M=0;M<c*3&&v<0;M++){const S=s((M+.5)/c);d+=Math.cos(S)*h,u-=Math.sin(S)*h;const T=d*i/(i-u);m<0&&T>=f&&(m=(M+1)*h,this.rest={y:d,z:u}),T>=e.height/2&&(v=(M+1)*h)}v<0&&(v=c*3*h),this.bottom=m,this.top=m-v;const p=Math.min(this.top-160,-e.height*.7),g=Math.max(this.bottom+320,e.height*.7);this.start=p,this.step=(g-p)/(Wt-1);for(let M=0;M<Wt;M++)this.lean[M]=s((m-(p+M*this.step))/l);this.bend(1);const{yaw:b,pitch:w}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:b,pitch:w}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(Wt-1),s=u=>{const h=u*i/a;return this.lean[u]*so(sa(e*1.35-h*.35))},o=so(sa(e)),c=Math.round(-n/i),l=c*i+n,d=s(c);t[c*3]=this.rest.y*o-Math.cos(d)*l,t[c*3+1]=this.rest.z*o+Math.sin(d)*l,t[c*3+2]=d;for(const u of[1,-1])for(let h=c+u;h>=0&&h<Wt;h+=u){const f=s(h),m=(f+t[(h-u)*3+2])/2;t[h*3]=t[(h-u)*3]-Math.cos(m)*i*u,t[h*3+1]=t[(h-u)*3+1]+Math.sin(m)*i*u,t[h*3+2]=f}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(Wt-2,Math.max(0,Math.floor(n))),s=n-a,o=this.table,c=o[a*3+2]+(o[a*3+5]-o[a*3+2])*sa(s),l=o[a*3]+(o[a*3+3]-o[a*3])*s+Math.sin(c)*i;let d=o[a*3+1]+(o[a*3+4]-o[a*3+1])*s+Math.cos(c)*i;const u=e*Math.cos(this.yaw)+d*Math.sin(this.yaw);d=-e*Math.sin(this.yaw)+d*Math.cos(this.yaw);const h=l*Math.cos(this.pitch)-d*Math.sin(this.pitch);d=l*Math.sin(this.pitch)+d*Math.cos(this.pitch);const f=this.distance,m=f/Math.max(1,f-d);return{x:this.view.width/2+u*m,y:this.view.height/2-h*m,scale:m}}unproject(e,t,i=0){let n=0,a=0;for(let s=0;s<3;s++){let o=this.start,c=this.start+this.step*(Wt-1);for(let u=0;u<24;u++)a=(o+c)/2,this.project(n,a,i).y<t?o=a:c=a;const l=this.project(0,a,i),d=(this.project(100,a,i).x-l.x)/100;n=(e-l.x)/(d||1)}return{x:n,s:a}}}function E0(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?67:60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const oo=6,Ki=`
  #define HOVER 2.2
  #define HOVERS ${oo}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${Wt}];
  uniform float uStart;
  uniform float uStep;
  uniform float uScroll;
  uniform float uOpen;
  uniform vec2 uRange;
  uniform vec2 uHover[HOVERS];

  float leanAt(float s) {
    float at = clamp((s - uStart) / uStep, 0.0, ${(Wt-1).toFixed(1)});
    int i = min(int(at), ${Wt-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(Wt-2).toFixed(1)}));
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
`,T0=`
  uniform float uTime;
  uniform float uThings[${ao}];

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
`,Ec=`${Ki}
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
`,wr=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,Tc=`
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
  ${wr}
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
`,lo=`${Ki}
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
`,co=`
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
  ${wr}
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
`,A0=`${Ki}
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
`,R0=`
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
  ${wr}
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
`,C0=`${Ki}${T0}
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
`,L0=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${wr}
  void main() {
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,oa=12,P0=26,U0=`${Ki}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,D0=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${oa}];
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
    for (int i = 0; i < ${oa}; i++) {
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
`,I0=`${Ki}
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
`,N0=`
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
  ${wr}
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
`,O0=`${Ki}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,F0=`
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
  ${wr}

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
`,Er=Math.PI*2,$i=(r,e)=>Array.from({length:r},(t,i)=>e(i));class k0{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,s,o=.5){const c=u=>[[e-n/2,t-a/2,u],[e+n/2,t-a/2,u],[e+n/2,t+a/2,u],[e-n/2,t+a/2,u]],[l,d]=[c(i),c(i+s)];this.poly(l,!0,o*.7),this.poly(d,!0,o),l.forEach((u,h)=>this.line(u,d[h],o))}circle(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t+Math.sin(c/a*6.28318)*n,i]),!0,s)}disc(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t,i+Math.sin(c/a*6.28318)*n]),!0,s)}label(e,t,i,n,a=0){const[s,o,c]=this.to([t,i,n]);this.labels.push({text:e,x:s,y:o,h:c,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const s of[n,a])this.line([t-4,i,s],[t+4,i,s],.35);this.label(e,t+8,i,(n+a)/2,1)}}function B0(r,e,t=5){return r.flatMap(([i,n],a)=>{const[s,o]=r[(a+r.length-1)%r.length],[c,l]=r[(a+1)%r.length],d=Math.hypot(s-i,o-n),u=Math.hypot(c-i,l-n),h=Math.min(e,d/2)/d,f=Math.min(e,u/2)/u;return $i(t+1,m=>{const v=m/t,p=1-v;return[i+(s-i)*h*p*p+(c-i)*f*v*v,n+(o-n)*h*p*p+(l-n)*f*v*v]})})}const z0=(r,e)=>$i(r,t=>[Math.cos((t+.5)/r*Er)*e,Math.sin((t+.5)/r*Er)*e]);function Ac(r){const e=(i,n,a)=>{for(let s=0;s<n;s++){const o=s/n*6.28318+.3;r.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const s=-.9+a/15*1.8;return[Math.cos(s)*i,0,74+Math.sin(s)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function Rc(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function Cc(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let s=0;s<6;s++){const o=B0(z0(4,a*(1-s*.15)),24*(1-s*.12),7);r.poly(o.map(([c,l])=>[c*i-l*n,c*n+l*i,10+e*27]),!0,s?.34-s*.035:.9)}}}function Lc(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function Pc(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,s=[Math.cos(a)*n,Math.sin(a)*n,i],o=l=>[s[0]*l,s[1]*l,98+s[2]*l],c=62+7*Math.sin(t*1.7);r.line(o(30),o(c),.2),r.line(o(c),o(c+3.5),1)}r.poly($i(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function H0(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const s of[-1,1]){for(let o=0;o<=e.height;o+=50){const c=o%500===0?13:o%100===0?7:4;r.segment([s*(t+5),o,0],[s*(t+5+c),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,c)=>{let l=n+c*170;for(;l<a;){const d=520+(l*7+c*131)%460;r.segment([s*(t+o),l,0],[s*(t+o),Math.min(a,l+d),0],.15-c*.025),l+=d+180+l*3%160}});for(let o=n;o<a;o+=100)r.segment([s*(t+34),o,0],[s*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function Uc(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly($i(56,i=>{const n=i/56*Er;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function Dc(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly($i(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function V0(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const m=document.createElementNS(i,"path");m.setAttribute("d",e),a.append(m),document.body.append(a),n=[m]}else{const m=t.querySelector(e);n=[...(m?.closest("svg")??m?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const s=[];for(const m of n.slice(0,24)){const v=m.getTotalLength();if(!v)continue;const p=Math.min(260,Math.max(24,Math.round(v/2))),g=v/p;let b=[];for(let w=0;w<=p;w++){const M=m.getPointAtLength(w*g),S=b[b.length-1];S&&Math.hypot(M.x-S[0],M.y-S[1])>g*1.6&&(s.push(b),b=[]),b.push([M.x,M.y])}s.push(b)}a.remove();const o=s.flat();if(!o.length)return;const[c,l]=[Math.min(...o.map(m=>m[0])),Math.max(...o.map(m=>m[0]))],[d,u]=[Math.min(...o.map(m=>m[1])),Math.max(...o.map(m=>m[1]))],h=112/Math.max(l-c,u-d,.001);r.swaying(.5,66);const f=11;for(let m=0;m<f;m++){const v=(m/(f-1)-.5)*40,p=m===0||m===f-1?.85:.26;for(const g of s)g.length>2&&r.poly(g.map(([b,w])=>[(b-(c+l)/2)*h,v,(u-w)*h+14]),!0,p)}}function Ic(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*Er*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly($i(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function Nc(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Er;r.poly($i(150,i=>{const n=i/150*Er,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Oc=r=>{Lc(r,-30,0),Lc(r,44,-26)},G0={layers:Cc,burst:Pc,blossom:Ac,pixels:Rc,rings:Uc,wave:Dc,drums:Oc,helix:Ic,knot:Nc};function W0(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],H0(r,e,n,t);const s=new k0(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:d,at:u,side:h,from:f},m)=>{const v=e.find(u);if(!v)return void e.remarks.push(`shape "${d}": nothing matches ${u}`);const p=h==="left"||!h&&m%2===0?-1:1;s.place(p*a,v.y+Math.min(v.h/2,260),p,p>0?.3:0),d==="logo"?V0(s,f??"header svg",document):G0[d]?.(s)}),s.labels;const o=[Cc,Ac,Uc,Oc,Nc],c=[Pc,Dc,Ic,Rc],l=(d,u,h,f)=>{const m=e.height-160-h,v=Math.min(d.length,Math.floor(m/f)+1),p=Math.max(f,m/Math.max(1,d.length-.5));for(let g=0;g<v;g++){let b=h+g*p;for(;e.notes.some(w=>w.side===u&&b>w.y-90&&b<w.y+210)&&b<e.height;)b+=30;if(g&&b>e.height-100)break;s.place(u*a,b,u,u>0?.3:0),d[g](s)}};return l(o,1,460,t?900:720),l(c,-1,900,t?1100:860),s.labels}const Fc=1500,rn=6,X0=2,kc=2;class j0{constructor(e,t){this.renderer=e,this.pictures=t}renderer;pictures;all=[];build(e,t,i){const n=new Map(this.all.map(c=>[c.key,c]));this.all=[];const a=e.width/2,s=new Set(e.solids),o=new Set(e.cuts.map(c=>c.op));e.ops.forEach((c,l)=>{const{mover:d}=c;if(!d)return;let u=d.on;for(;u&&!s.has(u);)u=u.on;const h=Math.max(0,d.box.x),f={...d.box,x:h,w:Math.min(e.width,d.box.x+d.box.w)-h};if(f.w<kc||f.h<kc)return;this.add(n,d,u,f,d.ops,d.masks,t,a,i);const m=e.ops.slice(l+1).filter(v=>!v.mover&&v.alpha>.02&&!o.has(v)&&Ur(v,f)&&!e.solids.some(p=>p!==u&&p.top>(u?.top??0)&&v.x>=p.x-1&&v.y>=p.y-1&&v.x+v.w<=p.x+p.w+1&&v.y+v.h<=p.y+p.h+1));m.length&&this.add(n,null,u,f,m,void 0,t,a,i)});for(const c of n.values())this.drop(c);return this.all.flatMap(c=>c.chunks.map(l=>l.mesh))}add(e,t,i,n,a,s,o,c,l){const d=t?{x:Math.min(...a.map(w=>w.x)),y:Math.min(...a.map(w=>w.y)),r:Math.max(...a.map(w=>w.x+w.w)),b:Math.max(...a.map(w=>w.y+w.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};t&&([d.r,d.b]=[Math.min(d.r,d.x+14e3),Math.min(d.b,d.y+6e3)]);const u=`${t?"on":"over"} ${Object.values(n)} ${JSON.stringify(s??0)} ${l(a)}`,h=e.get(u);e.delete(u);const f={key:u,mover:t,box:n,ops:a,chunks:[],fade:h?.fade??null,stale:h?.stale??!1};h&&(h.fade=null),!f.fade&&s?.length&&(f.fade=this.fade(n,s));const m={...o,uBox:{value:new it(n.x-c,n.y,n.w,n.h)},uStand:{value:new it(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},uShift:{value:new Ve},uFade:{value:f.fade},uFaded:{value:f.fade?1:0},uNear:{value:t?3e-5:4e-5}},[v,p]=[Math.max(1,Math.ceil((d.r-d.x)/Fc)),Math.max(1,Math.ceil((d.b-d.y)/Fc))],[g,b]=[(d.r-d.x)/v,(d.b-d.y)/p];for(let w=0;w<p;w++)for(let M=0;M<v;M++){const S={x:d.x+M*g,y:d.y+w*b,w:g,h:b},T=h?.chunks[f.chunks.length],C=T?.map??null;T&&(T.map=null);const _=new $s({glslVersion:Tn,vertexShader:I0,fragmentShader:N0,side:jt,transparent:!0,depthWrite:!1,blending:Aa,blendEquation:Ai,blendSrc:Fr,blendDst:rr,blendSrcAlpha:Fr,blendDstAlpha:rr,uniforms:{...m,uMap:{value:C},uArea:{value:new it(S.x-c,S.y,S.w,S.h)},uPad:{value:rn}}}),y=new Qt(q0(n,c),_);y.frustumCulled=!1,y.renderOrder=t?3.5:3.6,f.chunks.push({area:S,map:C,mesh:y})}this.all.push(f)}update(e,t){for(const i of this.all){const{box:n,mover:a}=i,s=Math.max(0,e-n.y-n.h,n.y-t);if(s>500){if(s>4e3)for(const c of i.chunks)this.empty(c);for(const c of i.chunks)c.mesh.visible=!1;continue}const o=a?.element.isConnected&&fa(a.element)||null;for(const c of i.chunks){const{area:l,mesh:d}=c,{uniforms:u}=d.material;o&&u.uShift.value.set(o.x,o.y);const h=u.uShift.value,f=m=>l.x+h.x<n.x+n.w+m&&l.x+l.w+h.x>n.x-m&&l.y+h.y<n.y+n.h+m&&l.y+l.h+h.y>n.y-m;(!c.map||i.stale)&&f(400)&&this.paint(i,c),d.visible=!!c.map&&f(0)}i.stale=!1}}late(e){for(const t of this.all)Rr(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const{area:i}=t,n={x:i.x-rn,y:i.y-rn,w:i.w+rn*2,h:i.h+rn*2},a=Math.min(X0,4096/n.w,4096/n.h),s=Bc(n,a),o=zc(s,n);for(const c of e.ops)Ur(c,n)&&Ir(o,c,a,this.pictures);t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=Bc(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return Ir(zc(n,e),a,i,this.pictures),this.texture(n)}texture(e){const t=new kl(e);return t.generateMipmaps=!0,t.minFilter=vi,t.magFilter=xt,t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),t.flipY=!1,t.premultiplyAlpha=!0,this.renderer.initTexture(t),e.width=e.height=0,t}empty(e){e.map?.dispose(),e.map=null}drop(e){e.fade?.dispose();for(const t of e.chunks)this.empty(t),t.mesh.geometry.dispose(),t.mesh.material.dispose()}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function Bc(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function zc(r,e){const t=r.getContext("2d");return Dr(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function q0(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let o=0;o<t;o++){const[c,l]=[r.y+r.h*o/t,r.y+r.h*(o+1)/t];a.set([i,c,0,i,l,0,n,l,0,i,c,0,n,l,0,n,c,0],o*18)}const s=new Lt;return s.setAttribute("position",new nt(a,3)),s}const Y0=1450,K0=1e3,$0=85,J0=170,Z0=1600,ho=15,Q0=260,Hc={link:-1,solid:null},ev=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,tv=r=>1-Math.pow(1-r,2.6);class iv{constructor(e,t,i,n,a,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=s,this.renderer=new s0({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Hr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new j0(this.renderer,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Ve},uHover:{value:Array.from({length:oo},()=>new Ve(-7,0))},uScreen:{value:new Ve(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new X}}}canvas;settings;scroller;pages;pictures;reduced;scan;path;open=0;hit=Hc;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new zu;root=new Xr;camera=new Gt;view={width:1,height:1};shared;labels=[];things=new m0;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),Po(document,1500)]),Mh(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);return!t||(await e.load(Rr(t.ops),Z0,this.late),this.dead)?!1:(Rr(t.ops).some(i=>i.kind==="image"&&i.src&&!i.src.startsWith("data:")&&(e.seeThrough(i.src)||e.ground(i.src)))&&(t=this.pages.read(this.scroller,e)??t),this.build(t),!0)}async refresh(e=!1){const t=this.pages.read(this.scroller,this.pictures);return!t||this.dead||!e&&Vc(t)===this.signature||(await this.pictures.load(Rr(t.ops),700,this.late),this.dead)?!1:(this.build(t),!0)}late=e=>{this.strips.late(e);for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.trash=[],this.tiles=[],this.scan=e,this.signature=Vc(e),this.resize();const{shared:i,pictures:n}=this,a=e.width/2,s=e.width+e.gutter*2,o={...i,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},c=[],l=this.path.near,d=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*l),d/s);const u=av(e),h=(S,T)=>u.some(C=>S>=C.from-1&&S+T<=C.to+1);e.solids=e.solids.filter(S=>h(S.y,S.h));const f=new Set(e.solids);e.cuts=e.cuts.filter(S=>h(S.op.y,S.op.h)&&(!S.on||f.has(S.on)));const m=new v0,v=new Map(t.tiles.map(S=>[S.key,S]));for(const{from:S,to:T,background:C,doc:_}of u){const y={x:0,y:S-Gc,w:e.width,h:T-S+Gc*2},A=e.ops.filter($=>Ur($,y)),R=e.cuts.filter($=>$.op.y+$.op.h/2>=S&&$.op.y+$.op.h/2<T),U=nv(C,e),I=U[0]*.3+U[1]*.59+U[2]*.11>.5,P={...o,uMap:{value:null},uCuts:{value:null},uGround:{value:new We().setRGB(...U)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uDark:{value:I?.26:.5},uTile:{value:new X(y.w,y.y,y.h)}},D=R.length?S0(R,Math.min(2e3,d/this.density)):null,F=`${S} ${T} ${e.width} ${this.density} ${C} ${uo(A)} ${R.length}`,O={...y,from:S,to:T,background:C,doc:_,ops:A,key:F,packed:D,uniforms:P,meshes:[],map:null,cuts:null,was:null,stale:!1},q=v.get(F);if(q&&!q.stale)[O.map,O.cuts]=[q.map,q.cuts],[q.map,q.cuts]=[null,null],this.dress(O);else if(!this.reduced&&this.open>.9&&!A.some($=>$.mover)){const $=t.tiles.find(fe=>fe.map&&!fe.was&&fe.from===S&&fe.to===T&&fe.w===y.w&&!fe.ops.some(de=>de.mover));$&&([O.was,$.map]=[$.map,null],P.uWas.value=O.was,P.uMix.value=0)}const G=($,fe,de,ne,Me,ke={})=>{const Z=this.mesh($,fe,de,ne,Me,ke);return c.push(Z),Z};G(nn(a+e.gutter,S,T),lo,co,P,0);const Y=new g0;for(const $ of e.solids)$.y+$.h/2>=S&&$.y+$.h/2<T&&y0(Y,m,$,a,$.link);if(Y.position.length){const $=Y.geometry();O.meshes.push(G($,Ec,Tc,P,3)),O.meshes.push(G($,Ec,Tc,{...P,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:pu,stencilRef:0,stencilZPass:du}))}if(D){const $=b0(D,a,fe=>fe.on&&fe.on.link>=0?fe.on.link:fe.link);O.meshes.push(G($,A0,R0,P,4,{transparent:!0,depthWrite:!1,blending:Aa,blendEquation:Ai,blendSrc:Fr,blendDst:rr,blendSrcAlpha:Fr,blendDstAlpha:rr}))}for(const $ of O.meshes)$.visible=!!O.map;this.tiles.push(O)}const[p,g]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],b=S=>({...o,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new X(1,0,1)},uGround:{value:new We().setRGB(...S)}});c.push(this.mesh(nn(a+e.gutter,-3200,0),lo,co,b(p),0)),c.push(this.mesh(nn(a+e.gutter,e.height,e.height+3200),lo,co,b(g),0));const w=S=>new X(...S[0]*.3+S[1]*.59+S[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const S=e.sections.map(T=>T.y).slice(0,oa);for(;S.length<oa;)S.push(-9999);c.push(this.mesh(nn(P0,-40,e.height+40),U0,D0,{...o,uDot:{value:w(e.ground)},uTrack:{value:this.track},uStops:{value:S},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const M=this.view.width<768;if(this.settings.stars!==!1){const S=(A,R,U,I,P)=>{const D={value:e.width/Math.round(e.width/U)};c.push(this.mesh(nn(a,A,R),O0,F0,{...o,uPitch:D,uDot:{value:w(I)},...P},.5,{transparent:!0,depthWrite:!1}))},T=Math.max(1,1.2/l),C=this.path.top+this.view.height/2+this.path.lead;C<-40&&S(C-240,-4,(M?6.5:9)*T,p,{uTop:{value:C},uEnd:{value:-4}});const _=this.most+this.view.height/2+this.path.bottom,y=e.height+6;_-y>40&&S(y,_+240,(M?5:6.5)*T,g,{uTop:{value:_},uEnd:{value:y},uSince:this.arrived})}c.push(...this.strips.build(e,o,uo)),this.labels=W0(m,e,M,this.settings.shapes),this.things.set(d0(m)),c.push(this.mesh(m.geometry(),C0,L0,o,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...c),this.renderer.compile(this.scene,this.camera),this.root.remove(...t.objects);for(const S of t.trash)S.dispose();for(const S of t.tiles)this.strip(S),this.fade(S);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,s={},o=!1){const c=new $s({glslVersion:Tn,vertexShader:t,fragmentShader:i,uniforms:n,side:jt,...s});this.trash.push(c,e);const l=o?new Zu(e,c):new Qt(e,c);return l.frustumCulled=!1,l.renderOrder=a,l}edgeColor(e,t){const i=document.createElement("canvas"),n=Math.max(0,t);if(wa(i,{x:0,y:n,w:e.width,h:1},24/e.width,e.ops.filter(s=>s.kind==="fill"&&s.w>e.width*.9&&Ur(s,{x:0,y:n,w:e.width,h:1})),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:a}=i.getContext("2d").getImageData(0,0,1,1);return[a[0]/255,a[1]/255,a[2]/255]}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t){const{path:i,middle:n,tiles:a}=this,[s,o]=[n+i.top,n+i.bottom],c=m=>Math.max(0,s-m.to,m.from-o),l=performance.now(),d=a.filter(m=>(!m.map||m.stale)&&c(m)<=t).sort((m,v)=>c(m)-c(v));for(const m of d)if(this.paint(m),performance.now()-l>e)break;const u=a.filter(m=>m.map),h=(this.view.width<768?26e6:72e6)/(this.density*this.density);let f=u.reduce((m,v)=>m+v.w*v.h,0);if(!(f<=h))for(const m of u.sort((v,p)=>c(p)-c(v))){if(f<=h||c(m)<300)break;f-=m.w*m.h,this.strip(m),this.dress(m)}}paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{density:t,pictures:i}=this,n=e.doc.createElement("canvas");if(wa(n,e,t,e.ops,e.background,i),e.map=this.texture(n,!1),e.packed){const{items:a,w:s,h:o}=e.packed,c=e.doc.createElement("canvas");c.width=Math.ceil(s*t),c.height=Math.ceil(o*t);const l=c.getContext("2d");Dr(l);for(const{cut:d,x:u,y:h,pad:f}of a){const{op:m}=d;l.setTransform(c.width/s,0,0,c.height/o,0,0),l.beginPath(),l.save(),l.rect(u,h,m.w+f*2,m.h+f*2),l.clip(),l.translate(u+f-m.x,h+f-m.y),Ir(l,{...m,clips:m.clips.filter(v=>!!v.path)},t,i),l.restore()}e.cuts=this.texture(c,!0)}this.dress(e)}texture(e,t){const i=new kl(e);return i.generateMipmaps=!0,i.minFilter=vi,i.magFilter=xt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=E0(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new w0(e,t);const{path:i,camera:n,shared:a}=this;n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}start(){this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick))}keepClear(e){this.things.keepClear(e)}close(){this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-Math.min(.9,i/this.most))}pick(e){if(this.open<.9)return Hc;const{scan:t,path:i}=this,n=t.width/2,a=l=>{const{x:d,s:u}=i.unproject(e.x,e.y,l);return{x:d+n,y:u+this.middle}},s=a(0),o=t.solids.filter(l=>Math.abs(l.y+l.h/2-s.y)<l.h/2+60),c=[...new Set(o.map(l=>l.top))].sort((l,d)=>d-l);for(const l of c){const d=a(l),u=o.find(f=>f.top===l&&d.x>=f.x&&d.x<=f.x+f.w&&d.y>=f.y&&d.y<=f.y+f.h);if(!u)continue;const h=this.linkAt(d);return{link:h>=0?h:u.link,solid:u.link>=0?u:null}}return{link:this.linkAt(s),solid:null}}linkAt(e){let t=-1,i=1/0;return this.scan.links.forEach((n,a)=>{const s=Eo(n);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[a,s.w*s.h])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+this.path.lead*this.open*(1-e),e}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now(),i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/Y0:-i/K0;this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+n)),this.open=this.wanted?tv(this.progress):ev(this.progress);const a=this.position(),s=this.reduced?1:1-Math.exp(-i/$0);this.scroll+=(a-this.scroll)*s,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/J0));const c=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},l=1-Math.exp(-i/260);this.lean.x+=(c.x-this.lean.x)*l,this.lean.y+=(c.y-this.lean.y)*l,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open),this.develop(this.progress<1?0:5,this.progress<1?0:this.view.height*1.4),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom),this.pointer&&this.wanted&&(this.hit=this.pick(this.pointer)),this.hover(i);for(const m of this.tiles)m.was&&(m.uniforms.uMix.value=Math.min(1,m.uniforms.uMix.value+i/Q0),m.uniforms.uMix.value===1&&this.fade(m));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:d}=this;d.uOpen.value=this.open,this.reduced||(d.uTime.value=(e-this.started)/1e3),this.open>.45&&(d.uSince.value=this.reduced?99:d.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const u=d.uTouch.value,h=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;h&&u.set(h.x,h.s+this.middle,u.z),u.z+=((h?1:0)-u.z)*l,d.uDone.value=this.done*this.scan.height,d.uScroll.value=this.middle,this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const f=performance.now()-t;this.cost.frames++,this.cost.total+=f,this.cost.worst=Math.max(this.cost.worst,f),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<oo;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let s=e/1e3;s>0;s-=.008){const o=Math.min(.008,s);n.speed+=((a-n.amount)*ho*ho-2*ho*n.speed)*o,n.amount+=n.speed*o}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return wa(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,t.ops,t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const rv=(r,e)=>r==="live"||r==="element"||r==="on"?void 0:e,uo=r=>JSON.stringify(r.filter(e=>!e.idle),rv),Vc=r=>`${r.width} ${r.height} ${uo(r.ops)}`;function nv(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const Gc=24;function av(r){const[e,t,i]=[260,620,1100],n=[...r.solids.map(o=>[o.y-3,o.y+o.h+3]),...r.cuts.map(o=>[o.op.y-3,o.op.y+o.op.h+3])].sort((o,c)=>o[0]-c[0]),a=[];for(const[o,c]of n){const l=a[a.length-1];l&&o<=l[1]?l[1]=Math.max(l[1],c):a.push([o,c])}const s=[];for(const o of r.parts){let c=o.from;for(;c<o.to;){let l=Math.min(o.to,c+t);o.to-l<120&&(l=Math.min(o.to,c+i));const d=l<o.to&&a.find(([u,h])=>l>u&&l<h);d&&(d[0]>=c+e?l=d[0]:d[1]<=c+i&&(l=d[1])),l=Math.min(o.to,l),s.push({from:c,to:l,background:o.background,doc:o.doc}),c=l}}return s}function nn(r,e,t){const i=Math.max(1,Math.ceil((t-e)/16)),n=new Float32Array(i*18);for(let s=0;s<i;s++){const o=e+(t-e)*s/i,c=e+(t-e)*(s+1)/i;n.set([-r,o,0,-r,c,0,r,c,0,-r,o,0,r,c,0,r,o,0],s*18)}const a=new Lt;return a.setAttribute("position",new nt(n,3)),a}const sv=`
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
`,ov=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,la=new Dh;let ca=null;const lv=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},ha=r=>(ca?.of!==r&&(ca={of:r,is:new Th(r,lv())}),ca.is);async function cv(r){const e=ha(r);await e.open();const t=e.read(new Ma(document,r),la);t&&await la.load(Rr(t.ops),8e3,()=>{})}class hv{constructor(e){this.settings=e;const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new Ma(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(sv),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),this.stage=new iv(this.canvas,e,this.scroller,ha(e),la,this.reduced),this.overlay=new eh(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),document.body.append(this.host)}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;overlay;scroller;abort=new AbortController;observers=[];reduced=ov();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted?!1:(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.root.toggleAttribute("data-hot",a.hit.link>=0)},t.onActive=a=>{this.list.querySelectorAll("button").forEach((s,o)=>o===a?s.setAttribute("aria-current","true"):s.removeAttribute("aria-current"))},e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),e.start(),this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),!0):(this.remove(),!1)}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.stage.dispose(),this.host.remove(),ca?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,s)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=a,o.querySelector("button").addEventListener("click",()=>this.goTo(s)),s===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;again=(e=!1,t=!1)=>{if(!this.ready||this.root.dataset.phase!=="open")return;const i=performance.now(),n=i+(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-i):e?140:350*2**this.busy);this.timer&&this.due<=n&&!e||(clearTimeout(this.timer),this.due=n,this.timer=window.setTimeout(async()=>{if(this.timer=0,!t&&(this.syncing||!e&&performance.now()-this.stirred<450))return this.again(e);const a=performance.now(),s=await this.stage.refresh(e);this.lastRead=performance.now(),this.cost=this.lastRead-a,this.busy=s&&!e&&!t?Math.min(5,this.busy+1):0,s&&this.arrange()},n-i))};answer(){this.busy=0,this.again(!1,!0);for(const e of[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),e))}waits=[];listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:s}=this.abort;n.addEventListener("scroll",()=>{this.stirred=performance.now(),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),this.again()},Math.max(160,this.gliding-performance.now()))},{signal:s,passive:!0}),(a.inner?a.root:window).addEventListener("scroll",()=>{if(Math.abs(a.top-this.put)<1)return;this.put=-1;const p=performance.now(),g=Math.abs(a.top-Math.min(n.scrollTop,a.most));g<=1||p-this.hands<300||(g>140&&(this.gliding=p+900),n.scrollTo({top:a.top,behavior:p<this.gliding&&!this.reduced?"smooth":"instant"}))},{signal:s,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const p of["wheel","touchmove"])e.addEventListener(p,o,{signal:s,passive:!0});n.addEventListener("pointerdown",o,{signal:s});let c=0,l=0;window.addEventListener("keydown",p=>{const g=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(p.key)&&(p.key!==" "||g)||(o(),p.ctrlKey||p.metaKey||p.altKey||p.defaultPrevented))return;p.preventDefault();const b=n.scrollHeight-n.clientHeight,w=n.clientHeight*.875,M=p.timeStamp-l<400?c:n.scrollTop,S={ArrowUp:-40,ArrowDown:40,PageUp:-w,PageDown:w," ":p.shiftKey?-w:w,Home:-b,End:b}[p.key];c=Math.max(0,Math.min(b,M+(p.key==="Home"||p.key==="End"?S*2:S))),l=p.timeStamp,n.scrollTo({top:c,behavior:this.reduced?"instant":"smooth"})},{signal:s,capture:!0});const d=p=>({x:p.clientX,y:p.clientY}),u=p=>p.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",p=>{if(p.pointerType!=="mouse")return;this.stirred=performance.now();const g=d(p),b=i.noteAt(g);t.setPointer(u(p)||b?null:g),b?t.point(b.link):u(p)&&t.point(-1)},{signal:s}),e.addEventListener("pointerleave",()=>{t.setPointer(null),t.point(-1)},{signal:s});for(const p of["click","auxclick"])e.addEventListener(p,g=>{if(u(g)||p==="auxclick"&&g.button!==1)return;const b=d(g);this.press(i.noteAt(b)?.link??t.pick(b).link,g)},{signal:s});document.addEventListener("focusin",p=>{if(this.host.contains(p.target))return;t.setPointer(null);const g=t.scan.links.findIndex(w=>w.element===p.target);t.point(g);const b=t.scan.links[g]&&Eo(t.scan.links[g]);b?.w&&n.scrollTo({top:b.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:s}),window.addEventListener("keydown",p=>{p.key==="Escape"&&!p.defaultPrevented&&this.close()},{signal:s});const h=new ResizeObserver(()=>{const p=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(p===f)return;const g=!f;f=p,ha(this.settings).resize(),g||this.again(!0)});let f="";h.observe(e),h.observe(a.root),a.inner||h.observe(document.documentElement);const m=new MutationObserver(p=>{p.filter(g=>g.attributeName!=="style"||g.target===document.documentElement?!0:this.host.contains(g.target)?!1:(rh(g.target)&&this.again(!1,!0),!nh(g.target))).some(g=>!this.host.contains(g.target)&&!g.target.closest?.("[data-curved-3d-ignore]"))&&(this.address!==location.href&&(this.address=location.href,this.busy=0),this.again())});m.observe(a.root,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),m.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const v=window.setInterval(()=>{ah()&&this.again(!1,!0)},300);for(const p of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])a.root.addEventListener(p,g=>{this.host.contains(g.target)||g instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(g.propertyName)||this.again(!1,!0)},{signal:s,passive:!0});this.observers.push(h,m,{disconnect:()=>clearInterval(v)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return;const{element:n,field:a}=i;if(a&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d}=t;if(n.ownerDocument!==document){const u=n.closest("a[href]");if(!u)return n.click(),this.answer();const h=document.createElement("a");return h.href=u.href,h.target=u.target,h.rel=u.rel,document.body.append(h),h.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d})),h.remove()}n.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window,detail:1,ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d})),this.answer()}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const s of t.solids)n[s.kind]=(n[s.kind]??0)+1;const a=ha(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(s=>({name:s.name,at:Math.round(s.y)})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...la.blocked]},notes:[...new Set(t.remarks),...a.map(s=>`page not opened: ${s}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{hv as View,cv as warm};
