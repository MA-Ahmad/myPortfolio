/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Vt="srgb",Un="srgb-linear",lr="linear",ot="srgb",Oi="300 es";function Cc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function hr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Pc(){const r=hr("canvas");return r.style.display="block",r}const ps={};function fs(...r){const e="THREE."+r.shift();console.log(e,...r)}function ms(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ge(...r){r=ms(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function nt(...r){r=ms(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function tn(...r){const e=r.join(" ");e in ps||(ps[e]=!0,Ge(...r))}function Nc(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Ic={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,o=n.length;a<o;a++)n[a].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ea=Math.PI/180,Ta=180/Math.PI;function Dn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function Ze(r,e,t){return Math.max(e,Math.min(t,r))}function Uc(r,e){return(r%e+e)%e}function Ra(r,e,t){return(1-t)*r+t*e}function Ln(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ut(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class et{static{et.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*n+e.x,this.y=a*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nn{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,o,s){let l=i[n+0],h=i[n+1],u=i[n+2],c=i[n+3],d=a[o+0],f=a[o+1],g=a[o+2],v=a[o+3];if(c!==v||l!==d||h!==f||u!==g){let p=l*d+h*f+u*g+c*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-s;if(p<.9995){const y=Math.acos(p),T=Math.sin(y);m=Math.sin(m*y)/T,s=Math.sin(s*y)/T,l=l*m+d*s,h=h*m+f*s,u=u*m+g*s,c=c*m+v*s}else{l=l*m+d*s,h=h*m+f*s,u=u*m+g*s,c=c*m+v*s;const y=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=y,h*=y,u*=y,c*=y}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,n,a,o){const s=i[n],l=i[n+1],h=i[n+2],u=i[n+3],c=a[o],d=a[o+1],f=a[o+2],g=a[o+3];return e[t]=s*g+u*c+l*f-h*d,e[t+1]=l*g+u*d+h*c-s*f,e[t+2]=h*g+u*f+s*d-l*c,e[t+3]=u*g-s*c-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,o=e._order,s=Math.cos,l=Math.sin,h=s(i/2),u=s(n/2),c=s(a/2),d=l(i/2),f=l(n/2),g=l(a/2);switch(o){case"XYZ":this._x=d*u*c+h*f*g,this._y=h*f*c-d*u*g,this._z=h*u*g+d*f*c,this._w=h*u*c-d*f*g;break;case"YXZ":this._x=d*u*c+h*f*g,this._y=h*f*c-d*u*g,this._z=h*u*g-d*f*c,this._w=h*u*c+d*f*g;break;case"ZXY":this._x=d*u*c-h*f*g,this._y=h*f*c+d*u*g,this._z=h*u*g+d*f*c,this._w=h*u*c-d*f*g;break;case"ZYX":this._x=d*u*c-h*f*g,this._y=h*f*c+d*u*g,this._z=h*u*g-d*f*c,this._w=h*u*c+d*f*g;break;case"YZX":this._x=d*u*c+h*f*g,this._y=h*f*c+d*u*g,this._z=h*u*g-d*f*c,this._w=h*u*c-d*f*g;break;case"XZY":this._x=d*u*c-h*f*g,this._y=h*f*c-d*u*g,this._z=h*u*g+d*f*c,this._w=h*u*c+d*f*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],o=t[1],s=t[5],l=t[9],h=t[2],u=t[6],c=t[10],d=i+s+c;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-h)*f,this._z=(o-n)*f}else if(i>s&&i>c){const f=2*Math.sqrt(1+i-s-c);this._w=(u-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(a+h)/f}else if(s>c){const f=2*Math.sqrt(1+s-i-c);this._w=(a-h)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+c-i-s);this._w=(o-n)/f,this._x=(a+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,o=e._w,s=t._x,l=t._y,h=t._z,u=t._w;return this._x=i*u+o*s+n*h-a*l,this._y=n*u+o*l+a*s-i*h,this._z=a*u+o*h+i*l-n*s,this._w=o*u-i*s-n*l-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,o=e._w,s=this.dot(e);s<0&&(i=-i,n=-n,a=-a,o=-o,s=-s);let l=1-t;if(s<.9995){const h=Math.acos(s),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{static{ee.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gs.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*o,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,o=e.y,s=e.z,l=e.w,h=2*(o*n-s*i),u=2*(s*t-a*n),c=2*(a*i-o*t);return this.x=t+l*h+o*c-s*u,this.y=i+l*u+s*h-a*c,this.z=n+l*c+a*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,o=t.x,s=t.y,l=t.z;return this.x=n*l-a*s,this.y=a*o-i*l,this.z=i*s-n*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Aa=new ee,gs=new nn;class $e{static{$e.prototype.isMatrix3=!0}constructor(e,t,i,n,a,o,s,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,o,s,l,h)}set(e,t,i,n,a,o,s,l,h){const u=this.elements;return u[0]=e,u[1]=n,u[2]=s,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,o=i[0],s=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],f=i[5],g=i[8],v=n[0],p=n[3],m=n[6],y=n[1],T=n[4],x=n[7],M=n[2],E=n[5],w=n[8];return a[0]=o*v+s*y+l*M,a[3]=o*p+s*T+l*E,a[6]=o*m+s*x+l*w,a[1]=h*v+u*y+c*M,a[4]=h*p+u*T+c*E,a[7]=h*m+u*x+c*w,a[2]=d*v+f*y+g*M,a[5]=d*p+f*T+g*E,a[8]=d*m+f*x+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8];return t*o*u-t*s*h-i*a*u+i*s*l+n*a*h-n*o*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8],c=u*o-s*h,d=s*l-u*a,f=h*a-o*l,g=t*c+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=c*v,e[1]=(n*h-u*i)*v,e[2]=(s*i-n*o)*v,e[3]=d*v,e[4]=(u*t-n*l)*v,e[5]=(n*a-s*t)*v,e[6]=f*v,e[7]=(i*l-h*t)*v,e[8]=(o*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,o,s){const l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*o+h*s)+o+e,-n*h,n*l,-n*(-h*o+l*s)+s+t,0,0,1),this}scale(e,t){return tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new $e,vs=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xs=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dc(){const r={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(n,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===ot&&(n.r=pi(n.r),n.g=pi(n.g),n.b=pi(n.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(n.r=rn(n.r),n.g=rn(n.g),n.b=rn(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?lr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,o){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return tn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return tn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Un]:{primaries:e,whitePoint:i,transfer:lr,toXYZ:vs,fromXYZ:xs,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:vs,fromXYZ:xs,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),r}const Qe=Dc();function pi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function rn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let an;class Lc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{an===void 0&&(an=hr("canvas")),an.width=e.width,an.height=e.height;const n=an.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=an}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let o=0;o<a.length;o++)a[o]=pi(a[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pi(t[i]/255)*255):t[i]=pi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Oc=0;class Pa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let o=0,s=n.length;o<s;o++)n[o].isDataTexture?a.push(Na(n[o].image)):a.push(Na(n[o]))}else a=Na(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function Na(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Lc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Fc=0;const Ia=new ee;class At extends Fi{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,i=1001,n=1001,a=1006,o=1008,s=1023,l=1009,h=At.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=Dn(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=s,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ia).x}get height(){return this.source.getSize(Ia).y}get depth(){return this.source.getSize(Ia).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null,At.DEFAULT_MAPPING=300,At.DEFAULT_ANISOTROPY=1;class rt{static{rt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const o=e.elements,s=o[0],l=o[4],h=o[8],u=o[1],c=o[5],d=o[9],f=o[2],g=o[6],v=o[10];if(Math.abs(l-u)<.01&&Math.abs(h-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(s+c+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(s+1)/2,y=(c+1)/2,T=(v+1)/2,x=(l+u)/4,M=(h+f)/4,E=(d+g)/4;return m>y&&m>T?m<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(m),n=x/i,a=M/i):y>T?y<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(y),i=x/n,a=E/n):T<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(T),i=M/a,n=E/a),this.set(i,n,a,t),this}let p=Math.sqrt((g-d)*(g-d)+(h-f)*(h-f)+(u-l)*(u-l));return Math.abs(p)<.001&&(p=1),this.x=(g-d)/p,this.y=(h-f)/p,this.z=(u-l)/p,this.w=Math.acos((s+c+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kc extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new At(n),o=i.count;for(let s=0;s<o;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Pa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jt extends kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _s extends At{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bc extends At{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class gt{static{gt.prototype.isMatrix4=!0}constructor(e,t,i,n,a,o,s,l,h,u,c,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,o,s,l,h,u,c,d,f,g,v,p)}set(e,t,i,n,a,o,s,l,h,u,c,d,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=a,m[5]=o,m[9]=s,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/on.setFromMatrixColumn(e,0).length(),a=1/on.setFromMatrixColumn(e,1).length(),o=1/on.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(n),h=Math.sin(n),u=Math.cos(a),c=Math.sin(a);if(e.order==="XYZ"){const d=o*u,f=o*c,g=s*u,v=s*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=f+g*h,t[5]=d-v*h,t[9]=-s*l,t[2]=v-d*h,t[6]=g+f*h,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*c,g=h*u,v=h*c;t[0]=d+v*s,t[4]=g*s-f,t[8]=o*h,t[1]=o*c,t[5]=o*u,t[9]=-s,t[2]=f*s-g,t[6]=v+d*s,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*c,g=h*u,v=h*c;t[0]=d-v*s,t[4]=-o*c,t[8]=g+f*s,t[1]=f+g*s,t[5]=o*u,t[9]=v-d*s,t[2]=-o*h,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*c,g=s*u,v=s*c;t[0]=l*u,t[4]=g*h-f,t[8]=d*h+v,t[1]=l*c,t[5]=v*h+d,t[9]=f*h-g,t[2]=-h,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*h,g=s*l,v=s*h;t[0]=l*u,t[4]=v-d*c,t[8]=g*c+f,t[1]=c,t[5]=o*u,t[9]=-s*u,t[2]=-h*u,t[6]=f*c+g,t[10]=d-v*c}else if(e.order==="XZY"){const d=o*l,f=o*h,g=s*l,v=s*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=d*c+v,t[5]=o*u,t[9]=f*c-g,t[2]=g*c-f,t[6]=s*u,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zc,e,Hc)}lookAt(e,t,i){const n=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Ei.crossVectors(i,Ft),Ei.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Ei.crossVectors(i,Ft)),Ei.normalize(),cr.crossVectors(Ft,Ei),n[0]=Ei.x,n[4]=cr.x,n[8]=Ft.x,n[1]=Ei.y,n[5]=cr.y,n[9]=Ft.y,n[2]=Ei.z,n[6]=cr.z,n[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,o=i[0],s=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],T=i[7],x=i[11],M=i[15],E=n[0],w=n[4],_=n[8],S=n[12],C=n[1],U=n[5],O=n[9],D=n[13],P=n[2],k=n[6],z=n[10],H=n[14],Q=n[3],q=n[7],te=n[11],oe=n[15];return a[0]=o*E+s*C+l*P+h*Q,a[4]=o*w+s*U+l*k+h*q,a[8]=o*_+s*O+l*z+h*te,a[12]=o*S+s*D+l*H+h*oe,a[1]=u*E+c*C+d*P+f*Q,a[5]=u*w+c*U+d*k+f*q,a[9]=u*_+c*O+d*z+f*te,a[13]=u*S+c*D+d*H+f*oe,a[2]=g*E+v*C+p*P+m*Q,a[6]=g*w+v*U+p*k+m*q,a[10]=g*_+v*O+p*z+m*te,a[14]=g*S+v*D+p*H+m*oe,a[3]=y*E+T*C+x*P+M*Q,a[7]=y*w+T*U+x*k+M*q,a[11]=y*_+T*O+x*z+M*te,a[15]=y*S+T*D+x*H+M*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],o=e[1],s=e[5],l=e[9],h=e[13],u=e[2],c=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=l*f-h*d,T=s*f-h*c,x=s*d-l*c,M=o*f-h*u,E=o*d-l*u,w=o*c-s*u;return t*(v*y-p*T+m*x)-i*(g*y-p*M+m*E)+n*(g*T-v*M+m*w)-a*(g*x-v*E+p*w)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],o=e[5],s=e[9],l=e[2],h=e[6],u=e[10];return t*(o*u-s*h)-i*(a*u-s*l)+n*(a*h-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],o=e[4],s=e[5],l=e[6],h=e[7],u=e[8],c=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*s-i*o,T=t*l-n*o,x=t*h-a*o,M=i*l-n*s,E=i*h-a*s,w=n*h-a*l,_=u*v-c*g,S=u*p-d*g,C=u*m-f*g,U=c*p-d*v,O=c*m-f*v,D=d*m-f*p,P=y*D-T*O+x*U+M*C-E*S+w*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/P;return e[0]=(s*D-l*O+h*U)*k,e[1]=(n*O-i*D-a*U)*k,e[2]=(v*w-p*E+m*M)*k,e[3]=(d*E-c*w-f*M)*k,e[4]=(l*C-o*D-h*S)*k,e[5]=(t*D-n*C+a*S)*k,e[6]=(p*x-g*w-m*T)*k,e[7]=(u*w-d*x+f*T)*k,e[8]=(o*O-s*C+h*_)*k,e[9]=(i*C-t*O-a*_)*k,e[10]=(g*E-v*x+m*y)*k,e[11]=(c*x-u*E-f*y)*k,e[12]=(s*S-o*U-l*_)*k,e[13]=(t*U-i*S+n*_)*k,e[14]=(v*T-g*M-p*y)*k,e[15]=(u*M-c*T+d*y)*k,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,o=e.x,s=e.y,l=e.z,h=a*o,u=a*s;return this.set(h*o+i,h*s-n*l,h*l+n*s,0,h*s+n*l,u*s+i,u*l-n*o,0,h*l-n*s,u*l+n*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,o){return this.set(1,i,a,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,o=t._y,s=t._z,l=t._w,h=a+a,u=o+o,c=s+s,d=a*h,f=a*u,g=a*c,v=o*u,p=o*c,m=s*c,y=l*h,T=l*u,x=l*c,M=i.x,E=i.y,w=i.z;return n[0]=(1-(v+m))*M,n[1]=(f+x)*M,n[2]=(g-T)*M,n[3]=0,n[4]=(f-x)*E,n[5]=(1-(d+m))*E,n[6]=(p+y)*E,n[7]=0,n[8]=(g+T)*w,n[9]=(p-y)*w,n[10]=(1-(d+v))*w,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let o=on.set(n[0],n[1],n[2]).length();const s=on.set(n[4],n[5],n[6]).length(),l=on.set(n[8],n[9],n[10]).length();a<0&&(o=-o),Zt.copy(this);const h=1/o,u=1/s,c=1/l;return Zt.elements[0]*=h,Zt.elements[1]*=h,Zt.elements[2]*=h,Zt.elements[4]*=u,Zt.elements[5]*=u,Zt.elements[6]*=u,Zt.elements[8]*=c,Zt.elements[9]*=c,Zt.elements[10]*=c,t.setFromRotationMatrix(Zt),i.x=o,i.y=s,i.z=l,this}makePerspective(e,t,i,n,a,o,s=2e3,l=!1){const h=this.elements,u=2*a/(t-e),c=2*a/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n);let g,v;if(l)g=a/(o-a),v=o*a/(o-a);else if(s===2e3)g=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(s===2001)g=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,n,a,o,s=2e3,l=!1){const h=this.elements,u=2/(t-e),c=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n);let g,v;if(l)g=1/(o-a),v=o/(o-a);else if(s===2e3)g=-2/(o-a),v=-(o+a)/(o-a);else if(s===2001)g=-1/(o-a),v=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const on=new ee,Zt=new gt,zc=new ee(0,0,0),Hc=new ee(1,1,1),Ei=new ee,cr=new ee,Ft=new ee,ys=new gt,Ms=new nn;class Zi{constructor(e=0,t=0,i=0,n=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],o=n[4],s=n[8],l=n[1],h=n[5],u=n[9],c=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,a)):(this._x=0,this._y=Math.atan2(s,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ys.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ys,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ms.setFromEuler(this),this.setFromQuaternion(Ms,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class ws{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gc=0;const bs=new ee,sn=new nn,fi=new gt,ur=new ee,On=new ee,Vc=new ee,Wc=new nn,Ss=new ee(1,0,0),Es=new ee(0,1,0),Ts=new ee(0,0,1),Rs={type:"added"},Xc={type:"removed"},ln={type:"childadded",child:null},Ua={type:"childremoved",child:null};class Ot extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new ee,t=new Zi,i=new nn,n=new ee(1,1,1);function a(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new gt},normalMatrix:{value:new $e}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.multiply(sn),this}rotateOnWorldAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.premultiply(sn),this}rotateX(e){return this.rotateOnAxis(Ss,e)}rotateY(e){return this.rotateOnAxis(Es,e)}rotateZ(e){return this.rotateOnAxis(Ts,e)}translateOnAxis(e,t){return bs.copy(e).applyQuaternion(this.quaternion),this.position.add(bs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ss,e)}translateY(e){return this.translateOnAxis(Es,e)}translateZ(e){return this.translateOnAxis(Ts,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ur.copy(e):ur.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),On.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(On,ur,this.up):fi.lookAt(ur,On,this.up),this.quaternion.setFromRotationMatrix(fi),n&&(fi.extractRotation(n.matrixWorld),sn.setFromRotationMatrix(fi),this.quaternion.premultiply(sn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rs),ln.child=e,this.dispatchEvent(ln),ln.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xc),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rs),ln.child=e,this.dispatchEvent(ln),ln.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,e,Vc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,Wc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let o=0,s=a.length;o<s;o++)a[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const c=l[h];a(e.shapes,c)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,h=this.material.length;l<h;l++)s.push(a(e.materials,this.material[l]));n.material=s}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];n.animations.push(a(e.animations,l))}}if(t){const s=o(e.geometries),l=o(e.materials),h=o(e.textures),u=o(e.images),c=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(s){const l=[];for(const h in s){const u=s[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ot.DEFAULT_UP=new ee(0,1,0),Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Fn extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qc={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,o=null;const s=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(h,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(qc)))}return s!==null&&(s.visible=n!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const As={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},dr={h:0,s:0,l:0};function La(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Qe.workingColorSpace){if(e=Uc(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=La(o,a,e+1/3),this.g=La(o,a,e),this.b=La(o,a,e-1/3)}return Qe.colorSpaceToWorking(this,n),this}setStyle(e,t=Vt){function i(a){a!==void 0&&parseFloat(a)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=n[1],s=n[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const i=As[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=rn(e.r),this.g=rn(e.g),this.b=rn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Qe.workingToColorSpace(Tt.copy(this),e),Math.round(Ze(Tt.r*255,0,255))*65536+Math.round(Ze(Tt.g*255,0,255))*256+Math.round(Ze(Tt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Tt.copy(this),t);const i=Tt.r,n=Tt.g,a=Tt.b,o=Math.max(i,n,a),s=Math.min(i,n,a);let l,h;const u=(s+o)/2;if(s===o)l=0,h=0;else{const c=o-s;switch(h=u<=.5?c/(o+s):c/(2-o-s),o){case i:l=(n-a)/c+(n<a?6:0);break;case n:l=(a-i)/c+2;break;case a:l=(i-n)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Vt){Qe.workingToColorSpace(Tt.copy(this),e);const t=Tt.r,i=Tt.g,n=Tt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(dr);const i=Ra(Ti.h,dr.h,t),n=Ra(Ti.s,dr.s,t),a=Ra(Ti.l,dr.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new it;it.NAMES=As;class jc extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Qt=new ee,mi=new ee,Oa=new ee,gi=new ee,hn=new ee,cn=new ee,Cs=new ee,Fa=new ee,ka=new ee,Ba=new ee,za=new rt,Ha=new rt,Ga=new rt;class ri{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Qt.subVectors(e,t),n.cross(Qt);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Qt.subVectors(n,t),mi.subVectors(i,t),Oa.subVectors(e,t);const o=Qt.dot(Qt),s=Qt.dot(mi),l=Qt.dot(Oa),h=mi.dot(mi),u=mi.dot(Oa),c=o*h-s*s;if(c===0)return a.set(0,0,0),null;const d=1/c,f=(h*l-s*u)*d,g=(o*u-s*l)*d;return a.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,n,a,o,s,l){return this.getBarycoord(e,t,i,n,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(s,gi.z),l)}static getInterpolatedAttribute(e,t,i,n,a,o){return za.setScalar(0),Ha.setScalar(0),Ga.setScalar(0),za.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,i),Ga.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(za,a.x),o.addScaledVector(Ha,a.y),o.addScaledVector(Ga,a.z),o}static isFrontFacing(e,t,i,n){return Qt.subVectors(i,t),mi.subVectors(e,t),Qt.cross(mi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Qt.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return ri.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let o,s;hn.subVectors(n,i),cn.subVectors(a,i),Fa.subVectors(e,i);const l=hn.dot(Fa),h=cn.dot(Fa);if(l<=0&&h<=0)return t.copy(i);ka.subVectors(e,n);const u=hn.dot(ka),c=cn.dot(ka);if(u>=0&&c<=u)return t.copy(n);const d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(hn,o);Ba.subVectors(e,a);const f=hn.dot(Ba),g=cn.dot(Ba);if(g>=0&&f<=g)return t.copy(a);const v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return s=h/(h-g),t.copy(i).addScaledVector(cn,s);const p=u*g-f*c;if(p<=0&&c-u>=0&&f-g>=0)return Cs.subVectors(a,n),s=(c-u)/(c-u+(f-g)),t.copy(n).addScaledVector(Cs,s);const m=1/(p+v+d);return o=v*m,s=d*m,t.copy(i).addScaledVector(hn,o).addScaledVector(cn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kn{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=a.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(a,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pr.copy(i.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}const n=e.children;for(let a=0,o=n.length;a<o;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bn),fr.subVectors(this.max,Bn),un.subVectors(e.a,Bn),dn.subVectors(e.b,Bn),pn.subVectors(e.c,Bn),Ri.subVectors(dn,un),Ai.subVectors(pn,dn),ki.subVectors(un,pn);let t=[0,-Ri.z,Ri.y,0,-Ai.z,Ai.y,0,-ki.z,ki.y,Ri.z,0,-Ri.x,Ai.z,0,-Ai.x,ki.z,0,-ki.x,-Ri.y,Ri.x,0,-Ai.y,Ai.x,0,-ki.y,ki.x,0];return!Va(t,un,dn,pn,fr)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,un,dn,pn,fr))?!1:(mr.crossVectors(Ri,Ai),t=[mr.x,mr.y,mr.z],Va(t,un,dn,pn,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],ei=new ee,pr=new kn,un=new ee,dn=new ee,pn=new ee,Ri=new ee,Ai=new ee,ki=new ee,Bn=new ee,fr=new ee,mr=new ee,Bi=new ee;function Va(r,e,t,i,n){for(let a=0,o=r.length-3;a<=o;a+=3){Bi.fromArray(r,a);const s=n.x*Math.abs(Bi.x)+n.y*Math.abs(Bi.y)+n.z*Math.abs(Bi.z),l=e.dot(Bi),h=t.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>s)return!1}return!0}const _t=new ee,gr=new et;let $c=0;class pt extends Fi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$c++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ln(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),n=Ut(n,this.array),a=Ut(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Ps extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ns extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ti extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Yc=new kn,zn=new ee,Wa=new ee;class vr{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Yc.setFromPoints(e).getCenter(i);let n=0;for(let a=0,o=e.length;a<o;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zn.subVectors(e,this.center);const t=zn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(zn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zn.copy(e.center).add(Wa)),this.expandByPoint(zn.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Kc=0;const Wt=new gt,Xa=new Ot,fn=new ee,kt=new kn,Hn=new kn,bt=new ee;class It extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cc(e)?Ns:Ps)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new $e().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fn).negate(),this.translate(fn.x,fn.y,fn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ti(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];kt.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const i=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const s=t[a];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(kt.min,Hn.min),kt.expandByPoint(bt),bt.addVectors(kt.max,Hn.max),kt.expandByPoint(bt)):(kt.expandByPoint(Hn.min),kt.expandByPoint(Hn.max))}kt.getCenter(i);let n=0;for(let a=0,o=e.count;a<o;a++)bt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(bt));if(t)for(let a=0,o=t.length;a<o;a++){const s=t[a],l=this.morphTargetsRelative;for(let h=0,u=s.count;h<u;h++)bt.fromBufferAttribute(s,h),l&&(fn.fromBufferAttribute(e,h),bt.add(fn)),n=Math.max(n,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const s=[],l=[];for(let _=0;_<i.count;_++)s[_]=new ee,l[_]=new ee;const h=new ee,u=new ee,c=new ee,d=new et,f=new et,g=new et,v=new ee,p=new ee;function m(_,S,C){h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,S),c.fromBufferAttribute(i,C),d.fromBufferAttribute(a,_),f.fromBufferAttribute(a,S),g.fromBufferAttribute(a,C),u.sub(h),c.sub(h),f.sub(d),g.sub(d);const U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(c,-f.y).multiplyScalar(U),p.copy(c).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(U),s[_].add(v),s[S].add(v),s[C].add(v),l[_].add(p),l[S].add(p),l[C].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,S=y.length;_<S;++_){const C=y[_],U=C.start,O=C.count;for(let D=U,P=U+O;D<P;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const T=new ee,x=new ee,M=new ee,E=new ee;function w(_){M.fromBufferAttribute(n,_),E.copy(M);const S=s[_];T.copy(S),T.sub(M.multiplyScalar(M.dot(S))).normalize(),x.crossVectors(E,S);const C=x.dot(l[_])<0?-1:1;o.setXYZW(_,T.x,T.y,T.z,C)}for(let _=0,S=y.length;_<S;++_){const C=y[_],U=C.start,O=C.count;for(let D=U,P=U+O;D<P;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new ee,a=new ee,o=new ee,s=new ee,l=new ee,h=new ee,u=new ee,c=new ee;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);n.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,a),c.subVectors(n,a),u.cross(c),s.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),s.add(u),l.add(u),h.add(u),i.setXYZ(g,s.x,s.y,s.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,a),c.subVectors(n,a),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(s,l){const h=s.array,u=s.itemSize,c=s.normalized,d=new h.constructor(l.length*u);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){s.isInterleavedBufferAttribute?f=l[v]*s.data.stride+s.offset:f=l[v]*u;for(let m=0;m<u;m++)d[g++]=h[f++]}return new pt(d,u,c)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,i=this.index.array,n=this.attributes;for(const s in n){const l=n[s],h=e(l,i);t.setAttribute(s,h)}const a=this.morphAttributes;for(const s in a){const l=[],h=a[s];for(let u=0,c=h.length;u<c;u++){const d=h[u],f=e(d,i);l.push(f)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,l=o.length;s<l;s++){const h=o[s];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const n={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){const f=h[c];u.push(f.toJSON(e.data))}u.length>0&&(n[l]=u,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const h in n){const u=n[h];this.setAttribute(h,u.clone(t))}const a=e.morphAttributes;for(const h in a){const u=[],c=a[h];for(let d=0,f=c.length;d<f;d++)u.push(c[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,u=o.length;h<u;h++){const c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qa=new ee,Jc=new ee,Zc=new $e;class Ci{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=qa.subVectors(i,t).cross(Jc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(qa),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zc.getNormalMatrix(e),n=this.coplanarPoint(qa).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Qc=0;class Gn extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const o=[];for(const s in a){const l=a[s];delete l.metadata,o.push(l)}return o}if(t){const a=n(e.textures),o=n(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xi=new ee,ja=new ee,xr=new ee,_r=new ee;class Is{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ja.copy(e).add(t).multiplyScalar(.5),xr.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(ja);const a=e.distanceTo(t)*.5,o=-this.direction.dot(xr),s=_r.dot(this.direction),l=-_r.dot(xr),h=_r.lengthSq(),u=Math.abs(1-o*o);let c,d,f,g;if(u>0)if(c=o*l-s,d=o*s-l,g=a*u,c>=0)if(d>=-g)if(d<=g){const v=1/u;c*=v,d*=v,f=c*(c+o*d+2*s)+d*(o*c+d+2*l)+h}else d=a,c=Math.max(0,-(o*d+s)),f=-c*c+d*(d+2*l)+h;else d=-a,c=Math.max(0,-(o*d+s)),f=-c*c+d*(d+2*l)+h;else d<=-g?(c=Math.max(0,-(-o*a+s)),d=c>0?-a:Math.min(Math.max(-a,-l),a),f=-c*c+d*(d+2*l)+h):d<=g?(c=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+h):(c=Math.max(0,-(o*a+s)),d=c>0?a:Math.min(Math.max(-a,-l),a),f=-c*c+d*(d+2*l)+h);else d=o>0?-a:a,c=Math.max(0,-(o*d+s)),f=-c*c+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(ja).addScaledVector(xr,d),f}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);const i=xi.dot(this.direction),n=xi.dot(xi)-i*i,a=e.radius*e.radius;if(n>a)return null;const o=Math.sqrt(a-n),s=i-o,l=i+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,o,s,l;const h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,n=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,n=(e.min.x-d.x)*h),u>=0?(a=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||a>n||((a>i||isNaN(i))&&(i=a),(o<n||isNaN(n))&&(n=o),c>=0?(s=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||s>n)||((s>i||i!==i)&&(i=s),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,n,a){const o=this.origin,s=this.direction,l=s.x,h=s.y,u=s.z,c=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=i.x-o.x,y=i.y-o.y,T=i.z-o.z,x=Math.abs(l),M=Math.abs(h),E=Math.abs(u);let w,_,S,C,U,O,D,P,k,z,H,Q;if(x>=M&&x>=E?(S=l,O=c,k=g,Q=m,l>=0?(w=h,_=u,C=d,U=f,D=v,P=p,z=y,H=T):(w=u,_=h,C=f,U=d,D=p,P=v,z=T,H=y)):M>=E?(S=h,O=d,k=v,Q=y,h>=0?(w=u,_=l,C=f,U=c,D=p,P=g,z=T,H=m):(w=l,_=u,C=c,U=f,D=g,P=p,z=m,H=T)):(S=u,O=f,k=p,Q=T,u>=0?(w=l,_=h,C=c,U=d,D=g,P=v,z=m,H=y):(w=h,_=l,C=d,U=c,D=v,P=g,z=y,H=m)),S===0)return null;const q=w/S,te=_/S,oe=1/S,Ne=C-q*O,be=U-te*O,ze=D-q*k,ke=P-te*k,Ve=z-q*Q,ae=H-te*Q,se=Ve*ke-ae*ze,A=Ne*ae-be*Ve,G=ze*be-ke*Ne;if(n){if(se<0||A<0||G<0)return null}else if((se<0||A<0||G<0)&&(se>0||A>0||G>0))return null;const B=se+A+G;if(B===0)return null;const $=oe*(se*O+A*k+G*Q);return(B>0?$<0:$>0)?null:this.at($/B,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Us extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ds=new gt,zi=new Is,yr=new vr,Ls=new ee,Mr=new ee,wr=new ee,br=new ee,$a=new ee,Sr=new ee,Os=new ee,Er=new ee;class Dt extends Ot{constructor(e=new It,t=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const s=this.morphTargetInfluences;if(a&&s){Sr.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const u=s[l],c=a[l];u!==0&&($a.fromBufferAttribute(c,e),o?Sr.addScaledVector($a,u):Sr.addScaledVector($a.sub(t),u))}t.add(Sr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(a),zi.copy(e.ray).recast(e.near),!(yr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(yr,Ls)===null||zi.origin.distanceToSquared(Ls)>(e.far-e.near)**2))&&(Ds.copy(a).invert(),zi.copy(e.ray).applyMatrix4(Ds),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let n;const a=this.geometry,o=this.material,s=a.index,l=a.attributes.position,h=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,d=a.groups,f=a.drawRange;if(s!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),T=Math.min(s.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,M=T;x<M;x+=3){const E=s.getX(x),w=s.getX(x+1),_=s.getX(x+2);n=Tr(this,m,e,i,h,u,c,E,w,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(s.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=s.getX(p),T=s.getX(p+1),x=s.getX(p+2);n=Tr(this,o,e,i,h,u,c,y,T,x),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,M=T;x<M;x+=3){const E=x,w=x+1,_=x+2;n=Tr(this,m,e,i,h,u,c,E,w,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=p,T=p+1,x=p+2;n=Tr(this,o,e,i,h,u,c,y,T,x),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}}function eu(r,e,t,i,n,a,o,s){let l;if(e.side===1?l=i.intersectTriangle(o,a,n,!0,s):l=i.intersectTriangle(n,a,o,e.side===0,s),l===null)return null;Er.copy(s),Er.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Er);return h<t.near||h>t.far?null:{distance:h,point:Er.clone(),object:r}}function Tr(r,e,t,i,n,a,o,s,l,h){r.getVertexPosition(s,Mr),r.getVertexPosition(l,wr),r.getVertexPosition(h,br);const u=eu(r,e,t,i,Mr,wr,br,Os);if(u){const c=new ee;ri.getBarycoord(Os,Mr,wr,br,c),n&&(u.uv=ri.getInterpolatedAttribute(n,s,l,h,c,new et)),a&&(u.uv1=ri.getInterpolatedAttribute(a,s,l,h,c,new et)),o&&(u.normal=ri.getInterpolatedAttribute(o,s,l,h,c,new ee),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:s,b:l,c:h,normal:new ee,materialIndex:0};ri.getNormal(Mr,wr,br,d.normal),u.face=d,u.barycoord=c}return u}class Fs extends At{constructor(e=null,t=1,i=1,n,a,o,s,l,h=1003,u=1003,c,d){super(null,o,s,l,h,u,n,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hi=new vr,tu=new et(.5,.5),Rr=new ee;class ks{constructor(e=new Ci,t=new Ci,i=new Ci,n=new Ci,a=new Ci,o=new Ci){this.planes=[e,t,i,n,a,o]}set(e,t,i,n,a,o){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(n),s[4].copy(a),s[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const n=this.planes,a=e.elements,o=a[0],s=a[1],l=a[2],h=a[3],u=a[4],c=a[5],d=a[6],f=a[7],g=a[8],v=a[9],p=a[10],m=a[11],y=a[12],T=a[13],x=a[14],M=a[15];if(n[0].setComponents(h-o,f-u,m-g,M-y).normalize(),n[1].setComponents(h+o,f+u,m+g,M+y).normalize(),n[2].setComponents(h+s,f+c,m+v,M+T).normalize(),n[3].setComponents(h-s,f-c,m-v,M-T).normalize(),i)n[4].setComponents(l,d,p,x).normalize(),n[5].setComponents(h-l,f-d,m-p,M-x).normalize();else if(n[4].setComponents(h-l,f-d,m-p,M-x).normalize(),t===2e3)n[5].setComponents(h+l,f+d,m+p,M+x).normalize();else if(t===2001)n[5].setComponents(l,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);const t=tu.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Rr.x=n.normal.x>0?e.max.x:e.min.x,Rr.y=n.normal.y>0?e.max.y:e.min.y,Rr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class iu extends Gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ar=new ee,Cr=new ee,Bs=new gt,Vn=new Is,Pr=new vr,Ya=new ee,zs=new ee;class nu extends Ot{constructor(e=new It,t=new iu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)Ar.fromBufferAttribute(t,n-1),Cr.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ar.distanceTo(Cr);e.setAttribute("lineDistance",new ti(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(n),Pr.radius+=a,e.ray.intersectsSphere(Pr)===!1)return;Bs.copy(n).invert(),Vn.copy(e.ray).applyMatrix4(Bs);const s=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,h=this.isLineSegments?2:1,u=i.index,c=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f-1;g<v;g+=h){const p=u.getX(g),m=u.getX(g+1),y=Nr(this,e,Vn,l,p,m,g);y&&t.push(y)}if(this.isLineLoop){const g=u.getX(f-1),v=u.getX(d),p=Nr(this,e,Vn,l,g,v,f-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f-1;g<v;g+=h){const p=Nr(this,e,Vn,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Nr(this,e,Vn,l,f-1,d,f-1);g&&t.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}}function Nr(r,e,t,i,n,a,o){const s=r.geometry.attributes.position;if(Ar.fromBufferAttribute(s,n),Cr.fromBufferAttribute(s,a),t.distanceSqToSegment(Ar,Cr,Ya,zs)>i)return;Ya.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Ya);if(!(l<e.near||l>e.far))return{distance:l,point:zs.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const Hs=new ee,Gs=new ee;class Vs extends nu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)Hs.fromBufferAttribute(t,n),Gs.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Hs.distanceTo(Gs);e.setAttribute("lineDistance",new ti(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ws extends At{constructor(e=[],t=301,i,n,a,o,s,l,h,u){super(e,t,i,n,a,o,s,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xs extends At{constructor(e,t,i,n,a,o,s,l,h){super(e,t,i,n,a,o,s,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wn extends At{constructor(e,t,i=1014,n,a,o,s=1003,l=1003,h,u=1026,c=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,n,a,o,s,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ru extends Wn{constructor(e,t=1014,i=301,n,a,o=1003,s=1003,l,h=1026){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,n,a,o,s,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qs extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ar extends It{constructor(e=1,t=1,i=1,n=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:o};const s=this;n=Math.floor(n),a=Math.floor(a),o=Math.floor(o);const l=[],h=[],u=[],c=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,a,0),g("z","y","x",1,-1,i,t,-e,o,a,1),g("x","z","y",1,1,e,i,t,n,o,2),g("x","z","y",1,-1,e,i,-t,n,o,3),g("x","y","z",1,-1,e,t,i,n,a,4),g("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new ti(h,3)),this.setAttribute("normal",new ti(u,3)),this.setAttribute("uv",new ti(c,2));function g(v,p,m,y,T,x,M,E,w,_,S){const C=x/w,U=M/_,O=x/2,D=M/2,P=E/2,k=w+1,z=_+1;let H=0,Q=0;const q=new ee;for(let te=0;te<z;te++){const oe=te*U-D;for(let Ne=0;Ne<k;Ne++){const be=Ne*C-O;q[v]=be*y,q[p]=oe*T,q[m]=P,h.push(q.x,q.y,q.z),q[v]=0,q[p]=0,q[m]=E>0?1:-1,u.push(q.x,q.y,q.z),c.push(Ne/w),c.push(1-te/_),H+=1}}for(let te=0;te<_;te++)for(let oe=0;oe<w;oe++){const Ne=d+oe+k*te,be=d+oe+k*(te+1),ze=d+(oe+1)+k*(te+1),ke=d+(oe+1)+k*te;l.push(Ne,be,ke),l.push(be,ze,ke),Q+=6}s.addGroup(f,Q,S),f+=Q,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wa extends It{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,o=t/2,s=Math.floor(i),l=Math.floor(n),h=s+1,u=l+1,c=e/s,d=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const y=m*d-o;for(let T=0;T<h;T++){const x=T*c-a;g.push(x,-y,0),v.push(0,0,1),p.push(T/s),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<s;y++){const T=y+h*m,x=y+h*(m+1),M=y+1+h*(m+1),E=y+1+h*m;f.push(T,x,E),f.push(x,M,E)}this.setIndex(f),this.setAttribute("position",new ti(g,3)),this.setAttribute("normal",new ti(v,3)),this.setAttribute("uv",new ti(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.width,e.height,e.widthSegments,e.heightSegments)}}function mn(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(js(n))n.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(js(n[0])){const a=[];for(let o=0,s=n.length;o<s;o++)a[o]=n[o].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Pt(r){const e={};for(let t=0;t<r.length;t++){const i=mn(r[t]);for(const n in i)e[n]=i[n]}return e}function js(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function au(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function $s(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const ou={clone:mn,merge:Pt};var su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mn(e.uniforms),this.uniformsGroups=au(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(n.value);break;case"v2":this.uniforms[i].value=new et().fromArray(n.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(n.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(n.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gn extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hu extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cu extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ir=new ee,Ur=new nn,li=new ee;class Ys extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ir,Ur,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Ur,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ir,Ur,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Ur,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new ee,Ks=new et,Js=new et;class Xt extends Ys{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Ks,Js),t.subVectors(Js,Ks)}setViewOffset(e,t,i,n,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;a+=o.offsetX*n/l,t-=o.offsetY*i/h,n*=o.width/l,i*=o.height/h}const s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Zs extends Ys{constructor(e=-1,t=1,i=1,n=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,o=i+e,s=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,o=a+h*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const vn=-90,xn=1;class uu extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Xt(vn,xn,e,t);n.layers=this.layers,this.add(n);const a=new Xt(vn,xn,e,t);a.layers=this.layers,this.add(a);const o=new Xt(vn,xn,e,t);o.layers=this.layers,this.add(o);const s=new Xt(vn,xn,e,t);s.layers=this.layers,this.add(s);const l=new Xt(vn,xn,e,t);l.layers=this.layers,this.add(l);const h=new Xt(vn,xn,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,o,s,l]=t;for(const h of t)this.remove(h);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,s,l,h,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class du extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Mc{static{Mc.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function Qs(r,e,t,i){const n=pu(i);switch(t){case 1021:return r*e;case 1028:return r*e/n.components*n.byteLength;case 1029:return r*e/n.components*n.byteLength;case 1030:return r*e*2/n.components*n.byteLength;case 1031:return r*e*2/n.components*n.byteLength;case 1022:return r*e*3/n.components*n.byteLength;case 1023:return r*e*4/n.components*n.byteLength;case 1033:return r*e*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pu(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}})),typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function el(){let r=null,e=!1,t=null,i=null;function n(a,o){i=r.requestAnimationFrame(n),t(a,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function fu(r){const e=new WeakMap;function t(s,l){const h=s.array,u=s.usage,c=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,u),s.onUploadCallback();let f;if(h instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=r.HALF_FLOAT;else if(h instanceof Uint16Array)s.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=r.SHORT;else if(h instanceof Uint32Array)f=r.UNSIGNED_INT;else if(h instanceof Int32Array)f=r.INT;else if(h instanceof Int8Array)f=r.BYTE;else if(h instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:c}}function i(s,l,h){const u=l.array,c=l.updateRanges;if(r.bindBuffer(h,s),c.length===0)r.bufferSubData(h,0,u);else{c.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<c.length;f++){const g=c[d],v=c[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,c[d]=v)}c.length=d+1;for(let f=0,g=c.length;f<g;f++){const v=c[f];r.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=e.get(s);l&&(r.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const h=e.get(s);if(h===void 0)e.set(s,t(s,l));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,s,l),h.version=s.version}}return{get:n,remove:a,update:o}}var mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gu=`#ifdef USE_ALPHAHASH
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
#endif`,vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mu=`#ifdef USE_AOMAP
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
#endif`,wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bu=`#ifdef USE_BATCHING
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
#endif`,Su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Au=`#ifdef USE_IRIDESCENCE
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
#endif`,Cu=`#ifdef USE_BUMPMAP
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
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ku=`#define PI 3.141592653589793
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
} // validated`,Bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,id=`#ifdef USE_GRADIENTMAP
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
}`,nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,od=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sd=`#ifdef USE_ENVMAP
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
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dd=`PhysicalMaterial material;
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
#endif`,pd=`uniform sampler2D dfgLUT;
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
}`,fd=`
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vd=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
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
#endif`,Bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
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
}`,wp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,kp=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,zp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 color;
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
}`,jp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:mu,alphahash_pars_fragment:gu,alphamap_fragment:vu,alphamap_pars_fragment:xu,alphatest_fragment:_u,alphatest_pars_fragment:yu,aomap_fragment:Mu,aomap_pars_fragment:wu,batching_pars_vertex:bu,batching_vertex:Su,begin_vertex:Eu,beginnormal_vertex:Tu,bsdfs:Ru,iridescence_fragment:Au,bumpmap_pars_fragment:Cu,clipping_planes_fragment:Pu,clipping_planes_pars_fragment:Nu,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Uu,color_fragment:Du,color_pars_fragment:Lu,color_pars_vertex:Ou,color_vertex:Fu,common:ku,cube_uv_reflection_fragment:Bu,defaultnormal_vertex:zu,displacementmap_pars_vertex:Hu,displacementmap_vertex:Gu,emissivemap_fragment:Vu,emissivemap_pars_fragment:Wu,colorspace_fragment:Xu,colorspace_pars_fragment:qu,envmap_fragment:ju,envmap_common_pars_fragment:$u,envmap_pars_fragment:Yu,envmap_pars_vertex:Ku,envmap_physical_pars_fragment:sd,envmap_vertex:Ju,fog_vertex:Zu,fog_pars_vertex:Qu,fog_fragment:ed,fog_pars_fragment:td,gradientmap_pars_fragment:id,lightmap_pars_fragment:nd,lights_lambert_fragment:rd,lights_lambert_pars_fragment:ad,lights_pars_begin:od,lights_toon_fragment:ld,lights_toon_pars_fragment:hd,lights_phong_fragment:cd,lights_phong_pars_fragment:ud,lights_physical_fragment:dd,lights_physical_pars_fragment:pd,lights_fragment_begin:fd,lights_fragment_maps:md,lights_fragment_end:gd,lightprobes_pars_fragment:vd,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:_d,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Md,map_fragment:wd,map_pars_fragment:bd,map_particle_fragment:Sd,map_particle_pars_fragment:Ed,metalnessmap_fragment:Td,metalnessmap_pars_fragment:Rd,morphinstance_vertex:Ad,morphcolor_vertex:Cd,morphnormal_vertex:Pd,morphtarget_pars_vertex:Nd,morphtarget_vertex:Id,normal_fragment_begin:Ud,normal_fragment_maps:Dd,normal_pars_fragment:Ld,normal_pars_vertex:Od,normal_vertex:Fd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Bd,clearcoat_normal_fragment_maps:zd,clearcoat_pars_fragment:Hd,iridescence_pars_fragment:Gd,opaque_fragment:Vd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:jd,dithering_pars_fragment:$d,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:Kd,shadowmap_pars_fragment:Jd,shadowmap_pars_vertex:Zd,shadowmap_vertex:Qd,shadowmask_pars_fragment:ep,skinbase_vertex:tp,skinning_pars_vertex:ip,skinning_vertex:np,skinnormal_vertex:rp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:sp,tonemapping_pars_fragment:lp,transmission_fragment:hp,transmission_pars_fragment:cp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:pp,worldpos_vertex:fp,background_vert:mp,background_frag:gp,backgroundCube_vert:vp,backgroundCube_frag:xp,cube_vert:_p,cube_frag:yp,depth_vert:Mp,depth_frag:wp,distance_vert:bp,distance_frag:Sp,equirect_vert:Ep,equirect_frag:Tp,linedashed_vert:Rp,linedashed_frag:Ap,meshbasic_vert:Cp,meshbasic_frag:Pp,meshlambert_vert:Np,meshlambert_frag:Ip,meshmatcap_vert:Up,meshmatcap_frag:Dp,meshnormal_vert:Lp,meshnormal_frag:Op,meshphong_vert:Fp,meshphong_frag:kp,meshphysical_vert:Bp,meshphysical_frag:zp,meshtoon_vert:Hp,meshtoon_frag:Gp,points_vert:Vp,points_frag:Wp,shadow_vert:Xp,shadow_frag:qp,sprite_vert:jp,sprite_frag:$p},Se={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},hi={basic:{uniforms:Pt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Pt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Pt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Pt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Pt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new it(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Pt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Pt([Se.points,Se.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Pt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Pt([Se.common,Se.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Pt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Pt([Se.sprite,Se.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Pt([Se.common,Se.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Pt([Se.lights,Se.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};hi.physical={uniforms:Pt([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Dr={r:0,b:0,g:0},Yp=new gt,tl=new $e;tl.set(-1,0,0,0,1,0,0,0,1);function Kp(r,e,t,i,n,a){const o=new it(0);let s=n===!0?0:1,l,h,u=null,c=0,d=null;function f(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){const x=y.backgroundBlurriness>0;T=e.get(T,x)}return T}function g(y){let T=!1;const x=f(y);x===null?p(o,s):x&&x.isColor&&(p(x,1),T=!0);const M=r.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(y,T){const x=f(T);x&&(x.isCubeTexture||x.mapping===306)?(h===void 0&&(h=new Dt(new ar(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:mn(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(tl),h.material.toneMapped=Qe.getTransfer(x.colorSpace)!==ot,(u!==x||c!==x.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=x,c=x.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Dt(new wa(2,2),new si({name:"BackgroundMaterial",uniforms:mn(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(x.colorSpace)!==ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||c!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,c=x.version,d=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,T){y.getRGB(Dr,$s(r)),t.buffers.color.setClear(Dr.r,Dr.g,Dr.b,T,a)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),s=T,p(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(y){s=y,p(o,s)},render:g,addToRenderList:v,dispose:m}}function Jp(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let a=n,o=!1;function s(U,O,D,P,k){let z=!1;const H=c(U,P,D,O);a!==H&&(a=H,h(a.object)),z=f(U,P,D,k),z&&g(U,P,D,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(U,O,D,P),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function h(U){return r.bindVertexArray(U)}function u(U){return r.deleteVertexArray(U)}function c(U,O,D,P){const k=P.wireframe===!0;let z=i[O.id];z===void 0&&(z={},i[O.id]=z);const H=U.isInstancedMesh===!0?U.id:0;let Q=z[H];Q===void 0&&(Q={},z[H]=Q);let q=Q[D.id];q===void 0&&(q={},Q[D.id]=q);let te=q[k];return te===void 0&&(te=d(l()),q[k]=te),te}function d(U){const O=[],D=[],P=[];for(let k=0;k<t;k++)O[k]=0,D[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,O,D,P){const k=a.attributes,z=O.attributes;let H=0;const Q=D.getAttributes();for(const q in Q)if(Q[q].location>=0){const te=k[q];let oe=z[q];if(oe===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor)),te===void 0||te.attribute!==oe||oe&&te.data!==oe.data)return!0;H++}return a.attributesNum!==H||a.index!==P}function g(U,O,D,P){const k={},z=O.attributes;let H=0;const Q=D.getAttributes();for(const q in Q)if(Q[q].location>=0){let te=z[q];te===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(te=U.instanceColor));const oe={};oe.attribute=te,te&&te.data&&(oe.data=te.data),k[q]=oe,H++}a.attributes=k,a.attributesNum=H,a.index=P}function v(){const U=a.newAttributes;for(let O=0,D=U.length;O<D;O++)U[O]=0}function p(U){m(U,0)}function m(U,O){const D=a.newAttributes,P=a.enabledAttributes,k=a.attributeDivisors;D[U]=1,P[U]===0&&(r.enableVertexAttribArray(U),P[U]=1),k[U]!==O&&(r.vertexAttribDivisor(U,O),k[U]=O)}function y(){const U=a.newAttributes,O=a.enabledAttributes;for(let D=0,P=O.length;D<P;D++)O[D]!==U[D]&&(r.disableVertexAttribArray(D),O[D]=0)}function T(U,O,D,P,k,z,H){H===!0?r.vertexAttribIPointer(U,O,D,k,z):r.vertexAttribPointer(U,O,D,P,k,z)}function x(U,O,D,P){v();const k=P.attributes,z=D.getAttributes(),H=O.defaultAttributeValues;for(const Q in z){const q=z[Q];if(q.location>=0){let te=k[Q];if(te===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){const oe=te.normalized,Ne=te.itemSize,be=e.get(te);if(be===void 0)continue;const ze=be.buffer,ke=be.type,Ve=be.bytesPerElement,ae=ke===r.INT||ke===r.UNSIGNED_INT||te.gpuType===1013;if(te.isInterleavedBufferAttribute){const se=te.data,A=se.stride,G=te.offset;if(se.isInstancedInterleavedBuffer){for(let B=0;B<q.locationSize;B++)m(q.location+B,se.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let B=0;B<q.locationSize;B++)p(q.location+B);r.bindBuffer(r.ARRAY_BUFFER,ze);for(let B=0;B<q.locationSize;B++)T(q.location+B,Ne/q.locationSize,ke,oe,A*Ve,(G+Ne/q.locationSize*B)*Ve,ae)}else{if(te.isInstancedBufferAttribute){for(let se=0;se<q.locationSize;se++)m(q.location+se,te.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let se=0;se<q.locationSize;se++)p(q.location+se);r.bindBuffer(r.ARRAY_BUFFER,ze);for(let se=0;se<q.locationSize;se++)T(q.location+se,Ne/q.locationSize,ke,oe,Ne*Ve,Ne/q.locationSize*se*Ve,ae)}}else if(H!==void 0){const oe=H[Q];if(oe!==void 0)switch(oe.length){case 2:r.vertexAttrib2fv(q.location,oe);break;case 3:r.vertexAttrib3fv(q.location,oe);break;case 4:r.vertexAttrib4fv(q.location,oe);break;default:r.vertexAttrib1fv(q.location,oe)}}}}y()}function M(){S();for(const U in i){const O=i[U];for(const D in O){const P=O[D];for(const k in P){const z=P[k];for(const H in z)u(z[H].object),delete z[H];delete P[k]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;const O=i[U.id];for(const D in O){const P=O[D];for(const k in P){const z=P[k];for(const H in z)u(z[H].object),delete z[H];delete P[k]}}delete i[U.id]}function w(U){for(const O in i){const D=i[O];for(const P in D){const k=D[P];if(k[U.id]===void 0)continue;const z=k[U.id];for(const H in z)u(z[H].object),delete z[H];delete k[U.id]}}}function _(U){for(const O in i){const D=i[O],P=U.isInstancedMesh===!0?U.id:0,k=D[P];if(k!==void 0){for(const z in k){const H=k[z];for(const Q in H)u(H[Q].object),delete H[Q];delete k[z]}delete D[P],Object.keys(D).length===0&&delete i[O]}}}function S(){C(),o=!0,a!==n&&(a=n,h(a.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:S,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Zp(r,e,t){let i;function n(l){i=l}function a(l,h){r.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function s(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];t.update(c,i,1)}this.setMode=n,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Qp(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(w){return!(w!==1023&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(w){const _=w===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==1009&&w!==1015&&!_&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=l(h);u!==h&&(Ge("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:x,maxSamples:M,samples:E}}function ef(r){const e=this;let t=null,i=0,n=!1,a=!1;const o=new Ci,s=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const f=c.length!==0||d||i!==0||n;return n=d,i=c.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,d){t=u(c,d,0)},this.setState=function(c,d,f){const g=c.clippingPlanes,v=c.clipIntersection,p=c.clipShadows,m=r.get(c);if(!n||g===null||g.length===0||a&&!p)a?u(null):h();else{const y=a?0:i,T=y*4;let x=m.clippingState||null;l.value=x,x=u(g,d,T,f);for(let M=0;M!==T;++M)x[M]=t[M];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,d,f,g){const v=c!==null?c.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,y=d.matrixWorldInverse;s.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,x=f;T!==v;++T,x+=4)o.copy(c[T]).applyMatrix4(y,s),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const _n=4,tf=6,nf=20,rf=256,Xn=new Zs,il=new it;let Ka=null,Ja=0,Za=0,Qa=!1;const af=new ee,Gi=new ee;class nl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:o=256,position:s=af}=a;Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ka,Ja,Za),this._renderer.xr.enabled=Qa,e.scissorTest=!1,yn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Un,depthBuffer:!1},n=rl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rl(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=of(a)),this._blurMaterial=lf(a,e,t),this._ggxMaterial=sf(a,e,t)}return n}_compileMaterial(e){const t=new Dt(new It,e);this._renderer.compile(t,Xn)}_sceneToCubeUV(e,t,i,n,a){const o=new Xt(90,1,t,i),s=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,c=h.toneMapping;h.getClearColor(il),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new ar,new Us({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,f=d.material;let g=!1;const v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,g=!0):(f.color.copy(il),g=!0);for(let p=0;p<6;p++){const m=p%3;m===0?(o.up.set(0,s[p],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x+l[p],a.y,a.z)):m===1?(o.up.set(0,0,s[p]),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y+l[p],a.z)):(o.up.set(0,s[p],0),o.position.set(a.x,a.y,a.z),o.lookAt(a.x,a.y,a.z+l[p]));const y=this._cubeSize;yn(n,m*y,p>2?y:0,y,y),h.setRenderTarget(n),g&&h.render(d,o),h.render(e,o)}h.toneMapping=c,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===301||e.mapping===302;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());const a=n?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const s=a.uniforms;s.envMap.value=e;const l=this._cubeSize;yn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Xn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,s=this._lodMeshes[i];s.material=o;const l=o.uniforms,h=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),c=Math.sqrt(h*h-u*u),d=h*1.25,f=c*d,{_lodMax:g}=this,v=this._sizeLods[i],p=3*v*(i>g-_n?i-g+_n:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,yn(a,p,m,3*v,2*v),n.setRenderTarget(a),n.render(s,Xn),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-i,yn(e,p,m,3*v,2*v),n.setRenderTarget(e),n.render(s,Xn)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,o=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,o),this._blurPass(a,e,i,i,o)}_blurPass(e,t,i,n,a){const o=this._renderer,s=this._blurMaterial,l=this._lodMeshes[n];l.material=s;const h=s.uniforms;h.envMap.value=e.texture,h.sigma.value=a,h.mipInt.value=this._lodMax-i;const u=this._sizeLods[n],c=3*u*(n>this._lodMax-_n?n-this._lodMax+_n:0),d=4*(this._cubeSize-u);yn(t,c,d,3*u,2*u),o.setRenderTarget(t),o.render(l,Xn)}}function of(r){const e=[],t=[];let i=r;const n=r-_n+1+tf;for(let a=0;a<n;a++){const o=Math.pow(2,i);e.push(o);const s=1/(o-2),l=-s,h=1+s,u=[l,l,h,l,h,h,l,l,h,h,l,h],c=6,d=6,f=3,g=new Float32Array(f*d*c),v=new Float32Array(f*d*c);for(let m=0;m<c;m++){const y=m%3*2/3-1,T=m>2?0:-1,x=[y,T,0,y+2/3,T,0,y+2/3,T+1,0,y,T,0,y+2/3,T+1,0,y,T+1,0];g.set(x,f*d*m);for(let M=0;M<d;M++){const E=u[M*2]*2-1,w=u[M*2+1]*2-1;m===0?Gi.set(1,w,E):m===1?Gi.set(-E,1,-w):m===2?Gi.set(-E,w,1):m===3?Gi.set(-1,w,-E):m===4?Gi.set(-E,-1,w):Gi.set(E,w,-1),Gi.toArray(v,(m*d+M)*f)}}const p=new It;p.setAttribute("position",new pt(g,f)),p.setAttribute("outputDirection",new pt(v,f)),t.push(new Dt(p,null)),i>_n&&i--}return{lodMeshes:t,sizeLods:e}}function rl(r,e,t){const i=new Jt(r,e,t);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yn(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function sf(r,e,t){return new si({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rf,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function lf(r,e,t){return new si({name:"SphericalGaussianBlur",defines:{SAMPLES:nf,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function al(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ol(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Lr(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class sl extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Ws(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ar(5,5,5),a=new si({name:"CubemapFromEquirect",uniforms:mn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;const o=new Dt(n,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new uu(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(a)}}function hf(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===303||f===304)if(e.has(d)){const g=e.get(d).texture;return s(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new sl(g.height);return v.fromEquirectangularTexture(r,d),e.set(d,v),d.addEventListener("dispose",h),s(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const f=d.mapping,g=f===303||f===304,v=f===301||f===302;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new nl(r)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new nl(r)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function s(d,f){return f===303?d.mapping=301:f===304&&(d.mapping=302),d}function l(d){let f=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function c(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:c}}function cf(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&tn("WebGLRenderer: "+i+" extension not supported."),n}}}function uf(r,e,t,i){const n={},a=new WeakMap;function o(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id];const f=a.get(d);f&&(e.remove(f),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(c,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,t.memory.geometries++),d}function l(c){const d=c.attributes;for(const f in d)e.update(d[f],r.ARRAY_BUFFER)}function h(c){const d=[],f=c.index,g=c.attributes.position;let v=0;if(g===void 0)return;if(f!==null){const y=f.array;v=f.version;for(let T=0,x=y.length;T<x;T+=3){const M=y[T+0],E=y[T+1],w=y[T+2];d.push(M,E,E,w,w,M)}}else{const y=g.array;v=g.version;for(let T=0,x=y.length/3-1;T<x;T+=3){const M=T+0,E=T+1,w=T+2;d.push(M,E,E,w,w,M)}}const p=new(g.count>=65535?Ns:Ps)(d,1);p.version=v;const m=a.get(c);m&&e.remove(m),a.set(c,p)}function u(c){const d=a.get(c);if(d){const f=c.index;f!==null&&d.version<f.version&&h(c)}else h(c);return a.get(c)}return{get:s,update:l,getWireframeAttribute:u}}function df(r,e,t){let i;function n(c){i=c}let a,o;function s(c){a=c.type,o=c.bytesPerElement}function l(c,d){r.drawElements(i,d,a,c*o),t.update(d,i,1)}function h(c,d,f){f!==0&&(r.drawElementsInstanced(i,d,a,c*o,f),t.update(d,i,f))}function u(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,c,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v];t.update(g,i,1)}this.setMode=n,this.setIndex=s,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function pf(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=s*(a/3);break;case r.LINES:t.lines+=s*(a/2);break;case r.LINE_STRIP:t.lines+=s*(a-1);break;case r.LINE_LOOP:t.lines+=s*a;break;case r.POINTS:t.points+=s*a;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function ff(r,e,t){const i=new WeakMap,n=new rt;function a(o,s,l){const h=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,c=u!==void 0?u.length:0;let d=i.get(s);if(d===void 0||d.count!==c){let f=function(){_.dispose(),i.delete(s),s.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();const g=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],y=s.morphAttributes.normal||[],T=s.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let M=s.attributes.position.count*x,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*E*4*c),_=new _s(w,M,E,c);_.type=1015,_.needsUpdate=!0;const S=x*4;for(let C=0;C<c;C++){const U=m[C],O=y[C],D=T[C],P=M*E*4*C;for(let k=0;k<U.count;k++){const z=k*S;g===!0&&(n.fromBufferAttribute(U,k),w[P+z+0]=n.x,w[P+z+1]=n.y,w[P+z+2]=n.z,w[P+z+3]=0),v===!0&&(n.fromBufferAttribute(O,k),w[P+z+4]=n.x,w[P+z+5]=n.y,w[P+z+6]=n.z,w[P+z+7]=0),p===!0&&(n.fromBufferAttribute(D,k),w[P+z+8]=n.x,w[P+z+9]=n.y,w[P+z+10]=n.z,w[P+z+11]=D.itemSize===4?n.w:1)}}d={count:c,texture:_,size:new et(M,E)},i.set(s,d),s.addEventListener("dispose",f)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const g=s.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:a}}function mf(r,e,t,i,n){let a=new WeakMap;function o(h){const u=n.render.frame,c=h.geometry,d=e.get(h,c);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==u&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),a.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return d}function s(){a=new WeakMap}function l(h){const u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:s}}const gf={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function vf(r,e,t,i,n,a){const o=new Jt(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let s=null,l=null;const h=new It;h.setAttribute("position",new ti([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ti([0,2,0,0,2,0],2));const u=new gn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Dt(h,u),d=new Zs(-1,1,1,-1,0,1);let f=null,g=null,v=!1,p,m=null,y=[],T=!1;this.setSize=function(x,M){o.setSize(x,M),s!==null&&s.setSize(x,M),l!==null&&l.setSize(x,M);for(let E=0;E<y.length;E++){const w=y[E];w.setSize&&w.setSize(x,M)}},this.setEffects=function(x){y=x,T=y.length>0&&y[0].isRenderPass===!0;const M=o.width,E=o.height;y.length>0&&s===null&&(s=new Jt(M,E,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(M,E,{type:1016,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<y.length;w++){const _=y[w];_.setSize&&_.setSize(M,E)}},this.begin=function(x,M){if(v||x.toneMapping===0&&y.length===0)return!1;if(m=M,M!==null){const E=M.width,w=M.height;(o.width!==E||o.height!==w)&&this.setSize(E,w)}return T===!1&&x.setRenderTarget(o),p=x.toneMapping,x.toneMapping=0,!0},this.hasRenderPass=function(){return T},this.end=function(x,M){x.toneMapping=p,v=!0;let E=o,w=s;for(let _=0;_<y.length;_++){const S=y[_];S.enabled!==!1&&(S.render(x,w,E,M),S.needsSwap!==!1&&(E=w,w=w===s?l:s))}if(f!==x.outputColorSpace||g!==x.toneMapping){f=x.outputColorSpace,g=x.toneMapping,u.defines={},Qe.getTransfer(f)===ot&&(u.defines.SRGB_TRANSFER="");const _=gf[g];_&&(u.defines[_]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(m),x.render(c,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const ll=new At,eo=new Wn(1,1),hl=new _s,cl=new Bc,ul=new Ws,dl=[],pl=[],fl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function Mn(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=dl[n];if(a===void 0&&(a=new Float32Array(n),dl[n]=a),e!==0){i.toArray(a,0);for(let o=1,s=0;o!==e;++o)s+=t,r[o].toArray(a,s)}return a}function Mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function wt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Or(r,e){let t=pl[e];t===void 0&&(t=new Int32Array(e),pl[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function xf(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function _f(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2fv(this.addr,e),wt(t,e)}}function yf(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;r.uniform3fv(this.addr,e),wt(t,e)}}function Mf(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4fv(this.addr,e),wt(t,e)}}function wf(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;gl.set(i),r.uniformMatrix2fv(this.addr,!1,gl),wt(t,i)}}function bf(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;ml.set(i),r.uniformMatrix3fv(this.addr,!1,ml),wt(t,i)}}function Sf(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;fl.set(i),r.uniformMatrix4fv(this.addr,!1,fl),wt(t,i)}}function Ef(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Tf(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2iv(this.addr,e),wt(t,e)}}function Rf(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3iv(this.addr,e),wt(t,e)}}function Af(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4iv(this.addr,e),wt(t,e)}}function Cf(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Pf(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2uiv(this.addr,e),wt(t,e)}}function Nf(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3uiv(this.addr,e),wt(t,e)}}function If(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4uiv(this.addr,e),wt(t,e)}}function Uf(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(eo.compareFunction=t.isReversedDepthBuffer()?518:515,a=eo):a=ll,t.setTexture2D(e||a,n)}function Df(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||cl,n)}function Lf(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||ul,n)}function Of(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||hl,n)}function Ff(r){switch(r){case 5126:return xf;case 35664:return _f;case 35665:return yf;case 35666:return Mf;case 35674:return wf;case 35675:return bf;case 35676:return Sf;case 5124:case 35670:return Ef;case 35667:case 35671:return Tf;case 35668:case 35672:return Rf;case 35669:case 35673:return Af;case 5125:return Cf;case 36294:return Pf;case 36295:return Nf;case 36296:return If;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return Lf;case 36289:case 36303:case 36311:case 36292:return Of}}function kf(r,e){r.uniform1fv(this.addr,e)}function Bf(r,e){const t=Mn(e,this.size,2);r.uniform2fv(this.addr,t)}function zf(r,e){const t=Mn(e,this.size,3);r.uniform3fv(this.addr,t)}function Hf(r,e){const t=Mn(e,this.size,4);r.uniform4fv(this.addr,t)}function Gf(r,e){const t=Mn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Vf(r,e){const t=Mn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Wf(r,e){const t=Mn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Xf(r,e){r.uniform1iv(this.addr,e)}function qf(r,e){r.uniform2iv(this.addr,e)}function jf(r,e){r.uniform3iv(this.addr,e)}function $f(r,e){r.uniform4iv(this.addr,e)}function Yf(r,e){r.uniform1uiv(this.addr,e)}function Kf(r,e){r.uniform2uiv(this.addr,e)}function Jf(r,e){r.uniform3uiv(this.addr,e)}function Zf(r,e){r.uniform4uiv(this.addr,e)}function Qf(r,e,t){const i=this.cache,n=e.length,a=Or(t,n);Mt(i,a)||(r.uniform1iv(this.addr,a),wt(i,a));let o;this.type===r.SAMPLER_2D_SHADOW?o=eo:o=ll;for(let s=0;s!==n;++s)t.setTexture2D(e[s]||o,a[s])}function em(r,e,t){const i=this.cache,n=e.length,a=Or(t,n);Mt(i,a)||(r.uniform1iv(this.addr,a),wt(i,a));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||cl,a[o])}function tm(r,e,t){const i=this.cache,n=e.length,a=Or(t,n);Mt(i,a)||(r.uniform1iv(this.addr,a),wt(i,a));for(let o=0;o!==n;++o)t.setTextureCube(e[o]||ul,a[o])}function im(r,e,t){const i=this.cache,n=e.length,a=Or(t,n);Mt(i,a)||(r.uniform1iv(this.addr,a),wt(i,a));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||hl,a[o])}function nm(r){switch(r){case 5126:return kf;case 35664:return Bf;case 35665:return zf;case 35666:return Hf;case 35674:return Gf;case 35675:return Vf;case 35676:return Wf;case 5124:case 35670:return Xf;case 35667:case 35671:return qf;case 35668:case 35672:return jf;case 35669:case 35673:return $f;case 5125:return Yf;case 36294:return Kf;case 36295:return Jf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return im}}class rm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ff(t.type)}}class am{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nm(t.type)}}class om{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,o=n.length;a!==o;++a){const s=n[a];s.setValue(e,t[s.id],i)}}}const to=/(\w+)(\])?(\[|\.)?/g;function vl(r,e){r.seq.push(e),r.map[e.id]=e}function sm(r,e,t){const i=r.name,n=i.length;for(to.lastIndex=0;;){const a=to.exec(i),o=to.lastIndex;let s=a[1];const l=a[2]==="]",h=a[3];if(l&&(s=s|0),h===void 0||h==="["&&o+2===n){vl(t,h===void 0?new rm(s,r,e):new am(s,r,e));break}else{let u=t.map[s];u===void 0&&(u=new om(s),vl(t,u)),t=u}}}class Fr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=e.getActiveUniform(t,o),l=e.getUniformLocation(t,s.name);sm(s,l,this)}const n=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):a.push(o);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,o=t.length;a!==o;++a){const s=t[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const o=e[n];o.id in t&&i.push(o)}return i}}function xl(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const lm=37297;let hm=0;function cm(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=n;o<a;o++){const s=o+1;i.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const _l=new $e;function um(r){Qe._getMatrix(_l,Qe.workingColorSpace,r);const e=`mat3( ${_l.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(r)){case lr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function yl(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+cm(r.getShaderSource(e),o)}else return n}function dm(r,e){const t=um(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const pm={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function fm(r,e){const t=pm[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new ee;function mm(){Qe.getLuminanceCoefficients(kr);const r=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qn).join(`
`)}function vm(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xm(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),o=a.name;let s=1;a.type===r.FLOAT_MAT2&&(s=2),a.type===r.FLOAT_MAT3&&(s=3),a.type===r.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:r.getAttribLocation(e,o),locationSize:s}}return t}function qn(r){return r!==""}function Ml(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _m=/^[ \t]*#include +<([\w\d./]+)>/gm;function io(r){return r.replace(_m,Mm)}const ym=new Map;function Mm(r,e){let t=Ke[e];if(t===void 0){const i=ym.get(e);if(i!==void 0)t=Ke[i],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return io(t)}const wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(r){return r.replace(wm,bm)}function bm(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Sl(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const Sm={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Em(r){return Sm[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tm={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function Rm(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Tm[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const Am={302:"ENVMAP_MODE_REFRACTION"};function Cm(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Am[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Pm={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Nm(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Pm[r.combine]||"ENVMAP_BLENDING_NONE"}function Im(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Um(r,e,t,i){const n=r.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const l=Em(t),h=Rm(t),u=Cm(t),c=Nm(t),d=Im(t),f=gm(t),g=vm(a),v=n.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qn).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qn).join(`
`),m.length>0&&(m+=`
`)):(p=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qn).join(`
`),m=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ke.tonemapping_pars_fragment:"",t.toneMapping!==0?fm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,dm("linearToOutputTexel",t.outputColorSpace),mm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qn).join(`
`)),o=io(o),o=Ml(o,t),o=wl(o,t),s=io(s),s=Ml(s,t),s=wl(s,t),o=bl(o),s=bl(s),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Oi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=y+p+o,x=y+m+s,M=xl(n,n.VERTEX_SHADER,T),E=xl(n,n.FRAGMENT_SHADER,x);n.attachShader(v,M),n.attachShader(v,E),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function w(U){if(r.debug.checkShaderErrors){const O=n.getProgramInfoLog(v)||"",D=n.getShaderInfoLog(M)||"",P=n.getShaderInfoLog(E)||"",k=O.trim(),z=D.trim(),H=P.trim();let Q=!0,q=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,M,E);else{const te=yl(n,M,"vertex"),oe=yl(n,E,"fragment");nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+te+`
`+oe)}else k!==""?Ge("WebGLProgram: Program Info Log:",k):(z===""||H==="")&&(q=!1);q&&(U.diagnostics={runnable:Q,programLog:k,vertexShader:{log:z,prefix:p},fragmentShader:{log:H,prefix:m}})}n.deleteShader(M),n.deleteShader(E),_=new Fr(n,v),S=xm(n,v)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(v,lm)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}let Dm=0;class Lm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Om(e),t.set(e,i)),i}}class Om{constructor(e){this.id=Dm++,this.code=e,this.usedTimes=0}}function Fm(r){return r===1030||r===37490||r===36285}function km(r,e,t,i,n,a){const o=new ws,s=new Lm,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,S,C,U,O,D){const P=U.fog,k=O.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=e.get(_.envMap||z,H),q=Q&&Q.mapping===306?Q.image.height:null,te=f[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ne=oe!==void 0?oe.length:0;let be=0;k.morphAttributes.position!==void 0&&(be=1),k.morphAttributes.normal!==void 0&&(be=2),k.morphAttributes.color!==void 0&&(be=3);let ze,ke,Ve,ae;if(te){const yt=hi[te];ze=yt.vertexShader,ke=yt.fragmentShader}else{ze=_.vertexShader,ke=_.fragmentShader;const yt=s.getVertexShaderStage(_),at=s.getFragmentShaderStage(_);s.update(_,yt,at),Ve=yt.id,ae=at.id}const se=r.getRenderTarget(),A=r.state.buffers.depth.getReversed(),G=O.isInstancedMesh===!0,B=O.isBatchedMesh===!0,$=!!_.map,ne=!!_.matcap,Y=!!Q,W=!!_.aoMap,re=!!_.lightMap,ce=!!_.bumpMap&&_.wireframe===!1,ge=!!_.normalMap,he=!!_.displacementMap,fe=!!_.emissiveMap,xe=!!_.metalnessMap,me=!!_.roughnessMap,F=_.anisotropy>0,We=_.clearcoat>0,Xe=_.dispersion>0,N=_.retroreflectivity>0,b=_.iridescence>0,I=_.sheen>0,L=_.transmission>0,J=F&&!!_.anisotropyMap,ue=We&&!!_.clearcoatMap,_e=We&&!!_.clearcoatNormalMap,j=We&&!!_.clearcoatRoughnessMap,Me=b&&!!_.iridescenceMap,we=b&&!!_.iridescenceThicknessMap,Ue=I&&!!_.sheenColorMap,pe=I&&!!_.sheenRoughnessMap,qe=!!_.specularMap,Fe=!!_.specularColorMap,je=!!_.specularIntensityMap,Ye=L&&!!_.transmissionMap,X=L&&!!_.thicknessMap,le=!!_.gradientMap,ve=!!_.alphaMap,Te=_.alphaTest>0,Pe=!!_.alphaHash,de=!!_.extensions;let Be=0;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Be=r.toneMapping);const Ae={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:ke,defines:_.defines,customVertexShaderID:Ve,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:B,batchingColor:B&&O._colorsTexture!==null,instancing:G,instancingColor:G&&O.instanceColor!==null,instancingMorph:G&&O.morphTexture!==null,outputColorSpace:se===null?r.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$,matcap:ne,envMap:Y,envMapMode:Y&&Q.mapping,envMapCubeUVHeight:q,aoMap:W,lightMap:re,bumpMap:ce,normalMap:ge,displacementMap:he,emissiveMap:fe,normalMapObjectSpace:ge&&_.normalMapType===1,normalMapTangentSpace:ge&&_.normalMapType===0,packedNormalMap:ge&&_.normalMapType===0&&Fm(_.normalMap.format),metalnessMap:xe,roughnessMap:me,anisotropy:F,anisotropyMap:J,clearcoat:We,clearcoatMap:ue,clearcoatNormalMap:_e,clearcoatRoughnessMap:j,dispersion:Xe,retroreflection:N,iridescence:b,iridescenceMap:Me,iridescenceThicknessMap:we,sheen:I,sheenColorMap:Ue,sheenRoughnessMap:pe,specularMap:qe,specularColorMap:Fe,specularIntensityMap:je,transmission:L,transmissionMap:Ye,thicknessMap:X,gradientMap:le,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:Te,alphaHash:Pe,combine:_.combine,mapUv:$&&g(_.map.channel),aoMapUv:W&&g(_.aoMap.channel),lightMapUv:re&&g(_.lightMap.channel),bumpMapUv:ce&&g(_.bumpMap.channel),normalMapUv:ge&&g(_.normalMap.channel),displacementMapUv:he&&g(_.displacementMap.channel),emissiveMapUv:fe&&g(_.emissiveMap.channel),metalnessMapUv:xe&&g(_.metalnessMap.channel),roughnessMapUv:me&&g(_.roughnessMap.channel),anisotropyMapUv:J&&g(_.anisotropyMap.channel),clearcoatMapUv:ue&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(_.sheenRoughnessMap.channel),specularMapUv:qe&&g(_.specularMap.channel),specularColorMapUv:Fe&&g(_.specularColorMap.channel),specularIntensityMapUv:je&&g(_.specularIntensityMap.channel),transmissionMapUv:Ye&&g(_.transmissionMap.channel),thicknessMapUv:X&&g(_.thicknessMap.channel),alphaMapUv:ve&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ge||F),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&($||ve),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&ge===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:A,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Be,decodeVideoTexture:$&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:fe&&_.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:de&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&_.extensions.multiDraw===!0||B)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function p(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(S,_),y(S,_),S.push(r.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function T(_){const S=f[_.type];let C;if(S){const U=hi[S];C=ou.clone(U.uniforms)}else C=_.uniforms;return C}function x(_,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new Um(r,S,_,n),h.push(C),u.set(S,C)),C}function M(_){if(--_.usedTimes===0){const S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){s.remove(_)}function w(){s.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:T,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:w}}function Bm(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let s=r.get(o);return s===void 0&&(s={},r.set(o,s)),s}function i(o){r.delete(o)}function n(o,s,l){r.get(o)[s]=l}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function zm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function El(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Tl(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function s(d,f,g,v,p,m){let y=r[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},r[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,f,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);const T=s(d,f,g,v,p,m);g.transmission>0?i.push(T):g.transparent===!0?n.push(T):t.push(T)}function h(d,f,g,v,p,m){const y=s(d,f,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?n.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||zm),i.length>1&&i.sort(f||El),n.length>1&&n.sort(f||El)}function c(){for(let d=e,f=r.length;d<f;d++){const g=r[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:l,unshift:h,finish:c,sort:u}}function Hm(){let r=new WeakMap;function e(i,n){const a=r.get(i);let o;return a===void 0?(o=new Tl,r.set(i,[o])):n>=a.length?(o=new Tl,a.push(o)):o=a[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Gm(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new it};break;case"SpotLight":t={position:new ee,direction:new ee,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return r[e.id]=t,t}}}function Vm(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Wm=0;function Xm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function qm(r){const e=new Gm,t=Vm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ee);const n=new ee,a=new gt,o=new gt;function s(h){let u=0,c=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,T=0,x=0,M=0,E=0,w=0,_=0,S=0,C=0;h.sort(Xm);for(let O=0,D=h.length;O<D;O++){const P=h[O],k=P.color,z=P.intensity,H=P.distance;let Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===1030?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*z,c+=k.g*z,d+=k.b*z;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],z);C++}else if(P.isSunLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,oe=t.get(P);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[g]=oe,i.sunShadowMap[g]=Q;const Ne=te.getViewportCount();for(let be=0;be<Ne;be++)i.sunShadowMatrix[v+be]=te.getMatrix(be),i.sunShadowCascade[v+be]=te._cascadeData[be];v+=Ne,g++}i.sun[f]=q,f++}else if(P.isDirectionalLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,oe=t.get(P);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,i.directionalShadow[p]=oe,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=P.shadow.matrix,M++}i.directional[p]=q,p++}else if(P.isSpotLight){const q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(k).multiplyScalar(z),q.distance=H,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[y]=q;const te=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,te.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[y]=te.matrix,P.castShadow){const oe=t.get(P);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,i.spotShadow[y]=oe,i.spotShadowMap[y]=Q,w++}y++}else if(P.isRectAreaLight){const q=e.get(P);q.color.copy(k).multiplyScalar(z),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=q,T++}else if(P.isPointLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const te=P.shadow,oe=t.get(P);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,oe.shadowCameraNear=te.camera.near,oe.shadowCameraFar=te.camera.far,i.pointShadow[m]=oe,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=q,m++}else if(P.isHemisphereLight){const q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(z),q.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[x]=q,x++}}T>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;const U=i.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==y||U.rectAreaLength!==T||U.hemiLength!==x||U.numSunShadows!==g||U.numDirectionalShadows!==M||U.numPointShadows!==E||U.numSpotShadows!==w||U.numSpotMaps!==_||U.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=T,i.point.length=m,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=C,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=y,U.rectAreaLength=T,U.hemiLength=x,U.numSunShadows=g,U.numDirectionalShadows=M,U.numPointShadows=E,U.numSpotShadows=w,U.numSpotMaps=_,U.numLightProbes=C,i.version=Wm++)}function l(h,u){let c=0,d=0,f=0,g=0,v=0,p=0;const m=u.matrixWorldInverse;for(let y=0,T=h.length;y<T;y++){const x=h[y];if(x.isSunLight){const M=i.sun[c];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),c++}else if(x.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(x.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),a.copy(x.matrixWorld),a.premultiply(m),o.extractRotation(a),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const M=i.hemi[p];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:s,setupView:l,state:i}}function Rl(r){const e=new qm(r),t=[],i=[],n=[];function a(d){c.camera=d,t.length=0,i.length=0,n.length=0}function o(d){t.push(d)}function s(d){i.push(d)}function l(d){n.push(d)}function h(){e.setup(t)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:l}}function jm(r){let e=new WeakMap;function t(n,a=0){const o=e.get(n);let s;return o===void 0?(s=new Rl(r),e.set(n,[s])):a>=o.length?(s=new Rl(r),o.push(s)):s=o[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}const $m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ym=`uniform sampler2D shadow_pass;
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
}`,Km=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],Jm=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],Al=new gt,jn=new ee,no=new ee;function Zm(r,e,t){let i=new ks;const n=new et,a=new et,o=new rt,s=new hu,l=new cu,h={},u=t.maxTextureSize,c={0:1,1:0,2:2},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:$m,fragmentShader:Ym}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Dt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(E,w,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===2&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const S=r.getRenderTarget(),C=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),O=r.state;O.setBlending(0),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=m!==this.type;D&&w.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=E.length;P<k;P++){const z=E[P],H=z.shadow;if(H===void 0){Ge("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const Q=H.getFrameExtents();n.multiply(Q),a.copy(H.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(a.x=Math.floor(u/Q.x),n.x=a.x*Q.x,H.mapSize.x=a.x),n.y>u&&(a.y=Math.floor(u/Q.y),n.y=a.y*Q.y,H.mapSize.y=a.y));const q=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===3){if(z.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Jt(n.x,n.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new Wn(n.x,n.y,1015),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=1026,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=1003,H.map.depthTexture.magFilter=1003}else z.isPointLight?(H.map=new sl(n.x),H.map.depthTexture=new ru(n.x,1014)):(H.map=new Jt(n.x,n.y),H.map.depthTexture=new Wn(n.x,n.y,1014)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=1026,this.type===1?(H.map.depthTexture.compareFunction=q?518:515,H.map.depthTexture.minFilter=1006,H.map.depthTexture.magFilter=1006):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=1003,H.map.depthTexture.magFilter=1003);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);const te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,_);for(let oe=0;oe<te;oe++){const Ne=H.getCamera(oe);if(z.isPointLight){const be=H.camera,ze=H.matrix,ke=z.distance||be.far;ke!==be.far&&(be.far=ke,be.updateProjectionMatrix()),jn.setFromMatrixPosition(z.matrixWorld),be.position.copy(jn),no.copy(be.position),no.add(Km[oe]),be.up.copy(Jm[oe]),be.lookAt(no),be.updateMatrixWorld(),ze.makeTranslation(-jn.x,-jn.y,-jn.z),Al.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Al,be.coordinateSystem,be.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,oe),r.clear();else{oe===0&&(r.setRenderTarget(H.map),r.clear());const be=H.getViewport(oe);o.set(a.x*be.x,a.y*be.y,a.x*be.z,a.y*be.w),O.viewport(o)}i=H.getFrustum(oe),x(w,_,Ne,z,this.type)}H.isPointLightShadow!==!0&&this.type===3&&y(H,_),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(S,C,U)};function y(E,w){const _=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Jt(n.x,n.y,{format:1030,type:1016}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(w,null,_,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(w,null,_,f,v,null)}function T(E,w,_,S){let C=null;const U=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=_.isPointLight===!0?l:s,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const O=C.uuid,D=w.uuid;let P=h[O];P===void 0&&(P={},h[O]=P);let k=P[D];k===void 0&&(k=C.clone(),P[D]=k,w.addEventListener("dispose",M)),C=k}if(C.visible=w.visible,C.wireframe=w.wireframe,S===3?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:c[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const O=r.properties.get(C);O.light=_}return C}function x(E,w,_,S,C){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===3)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);const O=e.update(E),D=E.material;if(Array.isArray(D)){const P=O.groups;for(let k=0,z=P.length;k<z;k++){const H=P[k],Q=D[H.materialIndex];if(Q&&Q.visible){const q=T(E,Q,S,C);E.onBeforeShadow(r,E,w,_,O,q,H),r.renderBufferDirect(_,null,O,q,E,H),E.onAfterShadow(r,E,w,_,O,q,H)}}}else if(D.visible){const P=T(E,D,S,C);E.onBeforeShadow(r,E,w,_,O,P,null),r.renderBufferDirect(_,null,O,P,E,null),E.onAfterShadow(r,E,w,_,O,P,null)}}const U=E.children;for(let O=0,D=U.length;O<D;O++)x(U[O],w,_,S,C)}function M(E){E.target.removeEventListener("dispose",M);for(const w in h){const _=h[w],S=E.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}function Qm(r,e){function t(){let X=!1;const le=new rt;let ve=null;const Te=new rt(0,0,0,0);return{setMask:function(Pe){ve!==Pe&&!X&&(r.colorMask(Pe,Pe,Pe,Pe),ve=Pe)},setLocked:function(Pe){X=Pe},setClear:function(Pe,de,Be,Ae,yt){yt===!0&&(Pe*=Ae,de*=Ae,Be*=Ae),le.set(Pe,de,Be,Ae),Te.equals(le)===!1&&(r.clearColor(Pe,de,Be,Ae),Te.copy(le))},reset:function(){X=!1,ve=null,Te.set(-1,0,0,0)}}}function i(){let X=!1,le=!1,ve=null,Te=null,Pe=null;return{setReversed:function(de){if(le!==de){const Be=e.get("EXT_clip_control");de?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),le=de;const Ae=Pe;Pe=null,this.setClear(Ae)}},getReversed:function(){return le},setTest:function(de){de?se(r.DEPTH_TEST):A(r.DEPTH_TEST)},setMask:function(de){ve!==de&&!X&&(r.depthMask(de),ve=de)},setFunc:function(de){if(le&&(de=Ic[de]),Te!==de){switch(de){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Te=de}},setLocked:function(de){X=de},setClear:function(de){Pe!==de&&(Pe=de,le&&(de=1-de),r.clearDepth(de))},reset:function(){X=!1,ve=null,Te=null,Pe=null,le=!1}}}function n(){let X=!1,le=null,ve=null,Te=null,Pe=null,de=null,Be=null,Ae=null,yt=null;return{setTest:function(at){X||(at?se(r.STENCIL_TEST):A(r.STENCIL_TEST))},setMask:function(at){le!==at&&!X&&(r.stencilMask(at),le=at)},setFunc:function(at,Kt,ai){(ve!==at||Te!==Kt||Pe!==ai)&&(r.stencilFunc(at,Kt,ai),ve=at,Te=Kt,Pe=ai)},setOp:function(at,Kt,ai){(de!==at||Be!==Kt||Ae!==ai)&&(r.stencilOp(at,Kt,ai),de=at,Be=Kt,Ae=ai)},setLocked:function(at){X=at},setClear:function(at){yt!==at&&(r.clearStencil(at),yt=at)},reset:function(){X=!1,le=null,ve=null,Te=null,Pe=null,de=null,Be=null,Ae=null,yt=null}}}const a=new t,o=new i,s=new n,l=new WeakMap,h=new WeakMap;let u={},c={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,T=null,x=null,M=null,E=null,w=null,_=new it(0,0,0),S=0,C=!1,U=null,O=null,D=null,P=null,k=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Q>=2);let te=null,oe={};const Ne=r.getParameter(r.SCISSOR_BOX),be=r.getParameter(r.VIEWPORT),ze=new rt().fromArray(Ne),ke=new rt().fromArray(be);function Ve(X,le,ve,Te){const Pe=new Uint8Array(4),de=r.createTexture();r.bindTexture(X,de),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Be=0;Be<ve;Be++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,Te,0,r.RGBA,r.UNSIGNED_BYTE,Pe):r.texImage2D(le+Be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Pe);return de}const ae={};ae[r.TEXTURE_2D]=Ve(r.TEXTURE_2D,r.TEXTURE_2D,1),ae[r.TEXTURE_CUBE_MAP]=Ve(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[r.TEXTURE_2D_ARRAY]=Ve(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ae[r.TEXTURE_3D]=Ve(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(r.DEPTH_TEST),o.setFunc(3),ce(!1),ge(1),se(r.CULL_FACE),W(0);function se(X){u[X]!==!0&&(r.enable(X),u[X]=!0)}function A(X){u[X]!==!1&&(r.disable(X),u[X]=!1)}function G(X,le){return d[X]!==le?(r.bindFramebuffer(X,le),d[X]=le,X===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=le),X===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=le),!0):!1}function B(X,le){let ve=g,Te=!1;if(X){ve=f.get(le),ve===void 0&&(ve=[],f.set(le,ve));const Pe=X.textures;if(ve.length!==Pe.length||ve[0]!==r.COLOR_ATTACHMENT0){for(let de=0,Be=Pe.length;de<Be;de++)ve[de]=r.COLOR_ATTACHMENT0+de;ve.length=Pe.length,Te=!0}}else ve[0]!==r.BACK&&(ve[0]=r.BACK,Te=!0);Te&&r.drawBuffers(ve)}function $(X){return v!==X?(r.useProgram(X),v=X,!0):!1}const ne={100:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};ne[103]=r.MIN,ne[104]=r.MAX;const Y={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,204:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,205:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function W(X,le,ve,Te,Pe,de,Be,Ae,yt,at){if(X===0){p===!0&&(A(r.BLEND),p=!1);return}if(p===!1&&(se(r.BLEND),p=!0),X!==5){if(X!==m||at!==C){if((y!==100||M!==100)&&(r.blendEquation(r.FUNC_ADD),y=100,M=100),at)switch(X){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:nt("WebGLState: Invalid blending: ",X);break}else switch(X){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case 3:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",X);break}T=null,x=null,E=null,w=null,_.set(0,0,0),S=0,m=X,C=at}return}Pe=Pe||le,de=de||ve,Be=Be||Te,(le!==y||Pe!==M)&&(r.blendEquationSeparate(ne[le],ne[Pe]),y=le,M=Pe),(ve!==T||Te!==x||de!==E||Be!==w)&&(r.blendFuncSeparate(Y[ve],Y[Te],Y[de],Y[Be]),T=ve,x=Te,E=de,w=Be),(Ae.equals(_)===!1||yt!==S)&&(r.blendColor(Ae.r,Ae.g,Ae.b,yt),_.copy(Ae),S=yt),m=X,C=!1}function re(X,le){X.side===2?A(r.CULL_FACE):se(r.CULL_FACE);let ve=X.side===1;le&&(ve=!ve),ce(ve),X.blending===1&&X.transparent===!1?W(0):W(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),a.setMask(X.colorWrite);const Te=X.stencilWrite;s.setTest(Te),Te&&(s.setMask(X.stencilWriteMask),s.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),s.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),fe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?se(r.SAMPLE_ALPHA_TO_COVERAGE):A(r.SAMPLE_ALPHA_TO_COVERAGE)}function ce(X){U!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),U=X)}function ge(X){X!==0?(se(r.CULL_FACE),X!==O&&(X===1?r.cullFace(r.BACK):X===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):A(r.CULL_FACE),O=X}function he(X){X!==D&&(H&&r.lineWidth(X),D=X)}function fe(X,le,ve){X?(se(r.POLYGON_OFFSET_FILL),(P!==le||k!==ve)&&(P=le,k=ve,o.getReversed()&&(le=-le),r.polygonOffset(le,ve))):A(r.POLYGON_OFFSET_FILL)}function xe(X){X?se(r.SCISSOR_TEST):A(r.SCISSOR_TEST)}function me(X){X===void 0&&(X=r.TEXTURE0+z-1),te!==X&&(r.activeTexture(X),te=X)}function F(X,le,ve){ve===void 0&&(te===null?ve=r.TEXTURE0+z-1:ve=te);let Te=oe[ve];Te===void 0&&(Te={type:void 0,texture:void 0},oe[ve]=Te),(Te.type!==X||Te.texture!==le)&&(te!==ve&&(r.activeTexture(ve),te=ve),r.bindTexture(X,le||ae[X]),Te.type=X,Te.texture=le)}function We(){const X=oe[te];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Xe(){try{r.compressedTexImage2D(...arguments)}catch(X){nt("WebGLState:",X)}}function N(){try{r.compressedTexImage3D(...arguments)}catch(X){nt("WebGLState:",X)}}function b(){try{r.texSubImage2D(...arguments)}catch(X){nt("WebGLState:",X)}}function I(){try{r.texSubImage3D(...arguments)}catch(X){nt("WebGLState:",X)}}function L(){try{r.compressedTexSubImage2D(...arguments)}catch(X){nt("WebGLState:",X)}}function J(){try{r.compressedTexSubImage3D(...arguments)}catch(X){nt("WebGLState:",X)}}function ue(){try{r.texStorage2D(...arguments)}catch(X){nt("WebGLState:",X)}}function _e(){try{r.texStorage3D(...arguments)}catch(X){nt("WebGLState:",X)}}function j(){try{r.texImage2D(...arguments)}catch(X){nt("WebGLState:",X)}}function Me(){try{r.texImage3D(...arguments)}catch(X){nt("WebGLState:",X)}}function we(X){return c[X]!==void 0?c[X]:r.getParameter(X)}function Ue(X,le){c[X]!==le&&(r.pixelStorei(X,le),c[X]=le)}function pe(X){ze.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),ze.copy(X))}function qe(X){ke.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),ke.copy(X))}function Fe(X,le){let ve=h.get(le);ve===void 0&&(ve=new WeakMap,h.set(le,ve));let Te=ve.get(X);Te===void 0&&(Te=r.getUniformBlockIndex(le,X.name),ve.set(X,Te))}function je(X,le){const ve=h.get(le).get(X);l.get(le)!==ve&&(r.uniformBlockBinding(le,ve,X.__bindingPointIndex),l.set(le,ve))}function Ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},c={},te=null,oe={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,T=null,x=null,M=null,E=null,w=null,_=new it(0,0,0),S=0,C=!1,U=null,O=null,D=null,P=null,k=null,ze.set(0,0,r.canvas.width,r.canvas.height),ke.set(0,0,r.canvas.width,r.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:A,bindFramebuffer:G,drawBuffers:B,useProgram:$,setBlending:W,setMaterial:re,setFlipSided:ce,setCullFace:ge,setLineWidth:he,setPolygonOffset:fe,setScissorTest:xe,activeTexture:me,bindTexture:F,unbindTexture:We,compressedTexImage2D:Xe,compressedTexImage3D:N,texImage2D:j,texImage3D:Me,pixelStorei:Ue,getParameter:we,updateUBOMapping:Fe,uniformBlockBinding:je,texStorage2D:ue,texStorage3D:_e,texSubImage2D:b,texSubImage3D:I,compressedTexSubImage2D:L,compressedTexSubImage3D:J,scissor:pe,viewport:qe,reset:Ye}}function eg(r,e,t,i,n,a,o){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,u=new WeakMap,c=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,b){return g?new OffscreenCanvas(N,b):hr("canvas")}function p(N,b,I){let L=1;const J=Xe(N);if((J.width>I||J.height>I)&&(L=I/Math.max(J.width,J.height)),L<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ue=Math.floor(L*J.width),_e=Math.floor(L*J.height);d===void 0&&(d=v(ue,_e));const j=b?v(ue,_e):d;return j.width=ue,j.height=_e,j.getContext("2d").drawImage(N,0,0,ue,_e),Ge("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ue+"x"+_e+")."),j}else return"data"in N&&Ge("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),N;return N}function m(N){return N.generateMipmaps}function y(N){r.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(N,b,I,L,J,ue=!1){if(N!==null){if(r[N]!==void 0)return r[N];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _e;L&&(_e=e.get("EXT_texture_norm16"),_e||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===r.RED&&(I===r.FLOAT&&(j=r.R32F),I===r.HALF_FLOAT&&(j=r.R16F),I===r.UNSIGNED_BYTE&&(j=r.R8),I===r.UNSIGNED_SHORT&&_e&&(j=_e.R16_EXT),I===r.SHORT&&_e&&(j=_e.R16_SNORM_EXT)),b===r.RED_INTEGER&&(I===r.UNSIGNED_BYTE&&(j=r.R8UI),I===r.UNSIGNED_SHORT&&(j=r.R16UI),I===r.UNSIGNED_INT&&(j=r.R32UI),I===r.BYTE&&(j=r.R8I),I===r.SHORT&&(j=r.R16I),I===r.INT&&(j=r.R32I)),b===r.RG&&(I===r.FLOAT&&(j=r.RG32F),I===r.HALF_FLOAT&&(j=r.RG16F),I===r.UNSIGNED_BYTE&&(j=r.RG8),I===r.UNSIGNED_SHORT&&_e&&(j=_e.RG16_EXT),I===r.SHORT&&_e&&(j=_e.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(I===r.UNSIGNED_BYTE&&(j=r.RG8UI),I===r.UNSIGNED_SHORT&&(j=r.RG16UI),I===r.UNSIGNED_INT&&(j=r.RG32UI),I===r.BYTE&&(j=r.RG8I),I===r.SHORT&&(j=r.RG16I),I===r.INT&&(j=r.RG32I)),b===r.RGB_INTEGER&&(I===r.UNSIGNED_BYTE&&(j=r.RGB8UI),I===r.UNSIGNED_SHORT&&(j=r.RGB16UI),I===r.UNSIGNED_INT&&(j=r.RGB32UI),I===r.BYTE&&(j=r.RGB8I),I===r.SHORT&&(j=r.RGB16I),I===r.INT&&(j=r.RGB32I)),b===r.RGBA_INTEGER&&(I===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),I===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),I===r.UNSIGNED_INT&&(j=r.RGBA32UI),I===r.BYTE&&(j=r.RGBA8I),I===r.SHORT&&(j=r.RGBA16I),I===r.INT&&(j=r.RGBA32I)),b===r.RGB&&(I===r.UNSIGNED_SHORT&&_e&&(j=_e.RGB16_EXT),I===r.SHORT&&_e&&(j=_e.RGB16_SNORM_EXT),I===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),I===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),b===r.RGBA){const Me=ue?lr:Qe.getTransfer(J);I===r.FLOAT&&(j=r.RGBA32F),I===r.HALF_FLOAT&&(j=r.RGBA16F),I===r.UNSIGNED_BYTE&&(j=Me===ot?r.SRGB8_ALPHA8:r.RGBA8),I===r.UNSIGNED_SHORT&&_e&&(j=_e.RGBA16_EXT),I===r.SHORT&&_e&&(j=_e.RGBA16_SNORM_EXT),I===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),I===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(N,b){let I;return N?b===null||b===1014||b===1020?I=r.DEPTH24_STENCIL8:b===1015?I=r.DEPTH32F_STENCIL8:b===1012&&(I=r.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===1014||b===1020?I=r.DEPTH_COMPONENT24:b===1015?I=r.DEPTH_COMPONENT32F:b===1012&&(I=r.DEPTH_COMPONENT16),I}function E(N,b){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==1003&&N.minFilter!==1006?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function w(N){const b=N.target;b.removeEventListener("dispose",w),S(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&c.delete(b)}function _(N){const b=N.target;b.removeEventListener("dispose",_),U(b)}function S(N){const b=i.get(N);if(b.__webglInit===void 0)return;const I=N.source,L=f.get(I);if(L){const J=L[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(N),Object.keys(L).length===0&&f.delete(I)}i.remove(N)}function C(N){const b=i.get(N);r.deleteTexture(b.__webglTexture);const I=N.source,L=f.get(I);delete L[b.__cacheKey],o.memory.textures--}function U(N){const b=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(b.__webglFramebuffer[L]))for(let J=0;J<b.__webglFramebuffer[L].length;J++)r.deleteFramebuffer(b.__webglFramebuffer[L][J]);else r.deleteFramebuffer(b.__webglFramebuffer[L]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[L])}else{if(Array.isArray(b.__webglFramebuffer))for(let L=0;L<b.__webglFramebuffer.length;L++)r.deleteFramebuffer(b.__webglFramebuffer[L]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let L=0;L<b.__webglColorRenderbuffer.length;L++)b.__webglColorRenderbuffer[L]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[L]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const I=N.textures;for(let L=0,J=I.length;L<J;L++){const ue=i.get(I[L]);ue.__webglTexture&&(r.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(I[L])}i.remove(N)}let O=0;function D(){O=0}function P(){return O}function k(N){O=N}function z(){const N=O;return N>=n.maxTextures&&Ge("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+n.maxTextures),O+=1,N}function H(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function Q(N,b){const I=i.get(N);if(N.isVideoTexture&&F(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&I.__version!==N.version){const L=N.image;if(L===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{A(I,N,b);return}}else N.isExternalTexture&&(I.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,I.__webglTexture,r.TEXTURE0+b)}function q(N,b){const I=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&I.__version!==N.version){A(I,N,b);return}else N.isExternalTexture&&(I.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,I.__webglTexture,r.TEXTURE0+b)}function te(N,b){const I=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&I.__version!==N.version){A(I,N,b);return}t.bindTexture(r.TEXTURE_3D,I.__webglTexture,r.TEXTURE0+b)}function oe(N,b){const I=i.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&I.__version!==N.version){G(I,N,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+b)}const Ne={1e3:r.REPEAT,1001:r.CLAMP_TO_EDGE,1002:r.MIRRORED_REPEAT},be={1003:r.NEAREST,1004:r.NEAREST_MIPMAP_NEAREST,1005:r.NEAREST_MIPMAP_LINEAR,1006:r.LINEAR,1007:r.LINEAR_MIPMAP_NEAREST,1008:r.LINEAR_MIPMAP_LINEAR},ze={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function ke(N,b){if(b.type===1015&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===1006||b.magFilter===1007||b.magFilter===1005||b.magFilter===1008||b.minFilter===1006||b.minFilter===1007||b.minFilter===1005||b.minFilter===1008)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,Ne[b.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,Ne[b.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,Ne[b.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,be[b.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,be[b.minFilter]),b.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,ze[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003||b.minFilter!==1005&&b.minFilter!==1008||b.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");r.texParameterf(N,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ve(N,b){let I=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",w));const L=b.source;let J=f.get(L);J===void 0&&(J={},f.set(L,J));const ue=H(b);if(ue!==N.__cacheKey){J[ue]===void 0&&(J[ue]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,I=!0),J[ue].usedTimes++;const _e=J[N.__cacheKey];_e!==void 0&&(J[N.__cacheKey].usedTimes--,_e.usedTimes===0&&C(b)),N.__cacheKey=ue,N.__webglTexture=J[ue].texture}return I}function ae(N,b,I){return Math.floor(Math.floor(N/I)/b)}function se(N,b,I,L){const J=N.updateRanges;if(J.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,I,L,b.data);else{J.sort((we,Ue)=>we.start-Ue.start);let ue=0;for(let we=1;we<J.length;we++){const Ue=J[ue],pe=J[we],qe=Ue.start+Ue.count,Fe=ae(pe.start,b.width,4),je=ae(Ue.start,b.width,4);pe.start<=qe+1&&Fe===je&&ae(pe.start+pe.count-1,b.width,4)===Fe?Ue.count=Math.max(Ue.count,pe.start+pe.count-Ue.start):(++ue,J[ue]=pe)}J.length=ue+1;const _e=t.getParameter(r.UNPACK_ROW_LENGTH),j=t.getParameter(r.UNPACK_SKIP_PIXELS),Me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let we=0,Ue=J.length;we<Ue;we++){const pe=J[we],qe=Math.floor(pe.start/4),Fe=Math.ceil(pe.count/4),je=qe%b.width,Ye=Math.floor(qe/b.width),X=Fe;t.pixelStorei(r.UNPACK_SKIP_PIXELS,je),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(r.TEXTURE_2D,0,je,Ye,X,1,I,L,b.data)}N.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,_e),t.pixelStorei(r.UNPACK_SKIP_PIXELS,j),t.pixelStorei(r.UNPACK_SKIP_ROWS,Me)}}function A(N,b,I){let L=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(L=r.TEXTURE_3D);const J=Ve(N,b),ue=b.source;t.bindTexture(L,N.__webglTexture,r.TEXTURE0+I);const _e=i.get(ue);if(ue.version!==_e.__version||J===!0){if(t.activeTexture(r.TEXTURE0+I),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){const le=Qe.getPrimaries(Qe.workingColorSpace),ve=b.colorSpace===""?null:Qe.getPrimaries(b.colorSpace),Te=b.colorSpace===""||le===ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let j=p(b.image,!1,n.maxTextureSize);j=We(b,j);const Me=a.convert(b.format,b.colorSpace),we=a.convert(b.type);let Ue=x(b.internalFormat,Me,we,b.normalized,b.colorSpace,b.isVideoTexture);ke(L,b);let pe;const qe=b.mipmaps,Fe=b.isVideoTexture!==!0,je=_e.__version===void 0||J===!0,Ye=ue.dataReady,X=E(b,j);if(b.isDepthTexture)Ue=M(b.format===1027,b.type),je&&(Fe?t.texStorage2D(r.TEXTURE_2D,1,Ue,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,Ue,j.width,j.height,0,Me,we,null));else if(b.isDataTexture)if(qe.length>0){Fe&&je&&t.texStorage2D(r.TEXTURE_2D,X,Ue,qe[0].width,qe[0].height);for(let le=0,ve=qe.length;le<ve;le++)pe=qe[le],Fe?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,pe.width,pe.height,Me,we,pe.data):t.texImage2D(r.TEXTURE_2D,le,Ue,pe.width,pe.height,0,Me,we,pe.data);b.generateMipmaps=!1}else Fe?(je&&t.texStorage2D(r.TEXTURE_2D,X,Ue,j.width,j.height),Ye&&se(b,j,Me,we)):t.texImage2D(r.TEXTURE_2D,0,Ue,j.width,j.height,0,Me,we,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Fe&&je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,X,Ue,qe[0].width,qe[0].height,j.depth);for(let le=0,ve=qe.length;le<ve;le++)if(pe=qe[le],b.format!==1023)if(Me!==null)if(Fe){if(Ye)if(b.layerUpdates.size>0){const Te=Qs(pe.width,pe.height,b.format,b.type);for(const Pe of b.layerUpdates){const de=pe.data.subarray(Pe*Te/pe.data.BYTES_PER_ELEMENT,(Pe+1)*Te/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,Pe,pe.width,pe.height,1,Me,de)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,pe.width,pe.height,j.depth,Me,pe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,le,Ue,pe.width,pe.height,j.depth,0,pe.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?Ye&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,pe.width,pe.height,j.depth,Me,we,pe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,le,Ue,pe.width,pe.height,j.depth,0,Me,we,pe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Fe&&je&&t.texStorage2D(r.TEXTURE_2D,X,Ue,qe[0].width,qe[0].height);for(let le=0,ve=qe.length;le<ve;le++)pe=qe[le],b.format!==1023?Me!==null?Fe?Ye&&t.compressedTexSubImage2D(r.TEXTURE_2D,le,0,0,pe.width,pe.height,Me,pe.data):t.compressedTexImage2D(r.TEXTURE_2D,le,Ue,pe.width,pe.height,0,pe.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,pe.width,pe.height,Me,we,pe.data):t.texImage2D(r.TEXTURE_2D,le,Ue,pe.width,pe.height,0,Me,we,pe.data)}else if(b.isDataArrayTexture)if(Fe){if(je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,X,Ue,j.width,j.height,j.depth),Ye)if(b.layerUpdates.size>0){const le=Qs(j.width,j.height,b.format,b.type);for(const ve of b.layerUpdates){const Te=j.data.subarray(ve*le/j.data.BYTES_PER_ELEMENT,(ve+1)*le/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ve,j.width,j.height,1,Me,we,Te)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Me,we,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ue,j.width,j.height,j.depth,0,Me,we,j.data);else if(b.isData3DTexture)Fe?(je&&t.texStorage3D(r.TEXTURE_3D,X,Ue,j.width,j.height,j.depth),Ye&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Me,we,j.data)):t.texImage3D(r.TEXTURE_3D,0,Ue,j.width,j.height,j.depth,0,Me,we,j.data);else if(b.isFramebufferTexture){if(je)if(Fe)t.texStorage2D(r.TEXTURE_2D,X,Ue,j.width,j.height);else{let le=j.width,ve=j.height;for(let Te=0;Te<X;Te++)t.texImage2D(r.TEXTURE_2D,Te,Ue,le,ve,0,Me,we,null),le>>=1,ve>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){const le=r.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),j.parentNode!==le){le.appendChild(j),c.add(b),le.onpaint=ve=>{const Te=ve.changedElements;for(const Pe of c)Te.includes(Pe.image)&&(Pe.needsUpdate=!0)},le.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,j);else{const ve=r.RGBA,Te=r.RGBA,Pe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ve,Te,Pe,j)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Fe&&je){const le=Xe(qe[0]);t.texStorage2D(r.TEXTURE_2D,X,Ue,le.width,le.height)}for(let le=0,ve=qe.length;le<ve;le++)pe=qe[le],Fe?Ye&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,Me,we,pe):t.texImage2D(r.TEXTURE_2D,le,Ue,Me,we,pe);b.generateMipmaps=!1}else if(Fe){if(je){const le=Xe(j);t.texStorage2D(r.TEXTURE_2D,X,Ue,le.width,le.height)}Ye&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me,we,j)}else t.texImage2D(r.TEXTURE_2D,0,Ue,Me,we,j);m(b)&&y(L),_e.__version=ue.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function G(N,b,I){if(b.image.length!==6)return;const L=Ve(N,b),J=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+I);const ue=i.get(J);if(J.version!==ue.__version||L===!0){t.activeTexture(r.TEXTURE0+I);const _e=Qe.getPrimaries(Qe.workingColorSpace),j=b.colorSpace===""?null:Qe.getPrimaries(b.colorSpace),Me=b.colorSpace===""||_e===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const we=b.isCompressedTexture||b.image[0].isCompressedTexture,Ue=b.image[0]&&b.image[0].isDataTexture,pe=[];for(let de=0;de<6;de++)!we&&!Ue?pe[de]=p(b.image[de],!0,n.maxCubemapSize):pe[de]=Ue?b.image[de].image:b.image[de],pe[de]=We(b,pe[de]);const qe=pe[0],Fe=a.convert(b.format,b.colorSpace),je=a.convert(b.type),Ye=x(b.internalFormat,Fe,je,b.normalized,b.colorSpace),X=b.isVideoTexture!==!0,le=ue.__version===void 0||L===!0,ve=J.dataReady;let Te=E(b,qe);ke(r.TEXTURE_CUBE_MAP,b);let Pe;if(we){X&&le&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Te,Ye,qe.width,qe.height);for(let de=0;de<6;de++){Pe=pe[de].mipmaps;for(let Be=0;Be<Pe.length;Be++){const Ae=Pe[Be];b.format!==1023?Fe!==null?X?ve&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be,0,0,Ae.width,Ae.height,Fe,Ae.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be,Ye,Ae.width,Ae.height,0,Ae.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be,0,0,Ae.width,Ae.height,Fe,je,Ae.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be,Ye,Ae.width,Ae.height,0,Fe,je,Ae.data)}}}else{if(Pe=b.mipmaps,X&&le){Pe.length>0&&Te++;const de=Xe(pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Te,Ye,de.width,de.height)}for(let de=0;de<6;de++)if(Ue){X?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,pe[de].width,pe[de].height,Fe,je,pe[de].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ye,pe[de].width,pe[de].height,0,Fe,je,pe[de].data);for(let Be=0;Be<Pe.length;Be++){const Ae=Pe[Be].image[de].image;X?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be+1,0,0,Ae.width,Ae.height,Fe,je,Ae.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be+1,Ye,Ae.width,Ae.height,0,Fe,je,Ae.data)}}else{X?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Fe,je,pe[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ye,Fe,je,pe[de]);for(let Be=0;Be<Pe.length;Be++){const Ae=Pe[Be];X?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be+1,0,0,Fe,je,Ae.image[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be+1,Ye,Fe,je,Ae.image[de])}}}m(b)&&y(r.TEXTURE_CUBE_MAP),ue.__version=J.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function B(N,b,I,L,J,ue){const _e=a.convert(I.format,I.colorSpace),j=a.convert(I.type),Me=x(I.internalFormat,_e,j,I.normalized,I.colorSpace),we=i.get(b),Ue=i.get(I);if(Ue.__renderTarget=b,!we.__hasExternalTextures){const pe=Math.max(1,b.width>>ue),qe=Math.max(1,b.height>>ue);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,ue,Me,pe,qe,b.depth,0,_e,j,null):t.texImage2D(J,ue,Me,pe,qe,0,_e,j,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),me(b)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,J,Ue.__webglTexture,0,xe(b)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,J,Ue.__webglTexture,ue),t.bindFramebuffer(r.FRAMEBUFFER,null)}function $(N,b,I){if(r.bindRenderbuffer(r.RENDERBUFFER,N),b.depthBuffer){const L=b.depthTexture,J=L&&L.isDepthTexture?L.type:null,ue=M(b.stencilBuffer,J),_e=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;me(b)?s.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe(b),ue,b.width,b.height):I?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe(b),ue,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ue,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,N)}else{const L=b.textures;for(let J=0;J<L.length;J++){const ue=L[J],_e=a.convert(ue.format,ue.colorSpace),j=a.convert(ue.type),Me=x(ue.internalFormat,_e,j,ue.normalized,ue.colorSpace);me(b)?s.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe(b),Me,b.width,b.height):I?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe(b),Me,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Me,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ne(N,b,I){const L=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(b.depthTexture);if(J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),L){if(J.__webglInit===void 0&&(J.__webglInit=!0,b.depthTexture.addEventListener("dispose",w)),J.__webglTexture===void 0){J.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),ke(r.TEXTURE_CUBE_MAP,b.depthTexture);const we=a.convert(b.depthTexture.format),Ue=a.convert(b.depthTexture.type);let pe;b.depthTexture.format===1026?pe=r.DEPTH_COMPONENT24:b.depthTexture.format===1027&&(pe=r.DEPTH24_STENCIL8);for(let qe=0;qe<6;qe++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,pe,b.width,b.height,0,we,Ue,null)}}else Q(b.depthTexture,0);const ue=J.__webglTexture,_e=xe(b),j=L?r.TEXTURE_CUBE_MAP_POSITIVE_X+I:r.TEXTURE_2D,Me=b.depthTexture.format===1027?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===1026)me(b)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Me,j,ue,0,_e):r.framebufferTexture2D(r.FRAMEBUFFER,Me,j,ue,0);else if(b.depthTexture.format===1027)me(b)?s.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Me,j,ue,0,_e):r.framebufferTexture2D(r.FRAMEBUFFER,Me,j,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y(N){const b=i.get(N),I=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const L=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),L){const J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,L.removeEventListener("dispose",J)};L.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=L}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(I)for(let L=0;L<6;L++)ne(b.__webglFramebuffer[L],N,L);else{const L=N.texture.mipmaps;L&&L.length>0?ne(b.__webglFramebuffer[0],N,0):ne(b.__webglFramebuffer,N,0)}else if(I){b.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[L]),b.__webglDepthbuffer[L]===void 0)b.__webglDepthbuffer[L]=r.createRenderbuffer(),$(b.__webglDepthbuffer[L],N,!1);else{const J=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,ue)}}else{const L=N.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),$(b.__webglDepthbuffer,N,!1);else{const J=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,ue)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(N,b,I){const L=i.get(N);b!==void 0&&B(L.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),I!==void 0&&Y(N)}function re(N){const b=N.texture,I=i.get(N),L=i.get(b);N.addEventListener("dispose",_);const J=N.textures,ue=N.isWebGLCubeRenderTarget===!0,_e=J.length>1;if(_e||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=b.version,o.memory.textures++),ue){I.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps&&b.mipmaps.length>0){I.__webglFramebuffer[j]=[];for(let Me=0;Me<b.mipmaps.length;Me++)I.__webglFramebuffer[j][Me]=r.createFramebuffer()}else I.__webglFramebuffer[j]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){I.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)I.__webglFramebuffer[j]=r.createFramebuffer()}else I.__webglFramebuffer=r.createFramebuffer();if(_e)for(let j=0,Me=J.length;j<Me;j++){const we=i.get(J[j]);we.__webglTexture===void 0&&(we.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&me(N)===!1){I.__webglMultisampledFramebuffer=r.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){const Me=J[j];I.__webglColorRenderbuffer[j]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,I.__webglColorRenderbuffer[j]);const we=a.convert(Me.format,Me.colorSpace),Ue=a.convert(Me.type),pe=x(Me.internalFormat,we,Ue,Me.normalized,Me.colorSpace,N.isXRRenderTarget===!0),qe=xe(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,pe,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+j,r.RENDERBUFFER,I.__webglColorRenderbuffer[j])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(I.__webglDepthRenderbuffer=r.createRenderbuffer(),$(I.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ue){t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),ke(r.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)B(I.__webglFramebuffer[j][Me],N,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me);else B(I.__webglFramebuffer[j],N,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(b)&&y(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let j=0,Me=J.length;j<Me;j++){const we=J[j],Ue=i.get(we);let pe=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(pe,Ue.__webglTexture),ke(pe,we),B(I.__webglFramebuffer,N,we,r.COLOR_ATTACHMENT0+j,pe,0),m(we)&&y(pe)}t.unbindTexture()}else{let j=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(j=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(j,L.__webglTexture),ke(j,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)B(I.__webglFramebuffer[Me],N,b,r.COLOR_ATTACHMENT0,j,Me);else B(I.__webglFramebuffer,N,b,r.COLOR_ATTACHMENT0,j,0);m(b)&&y(j),t.unbindTexture()}N.depthBuffer&&Y(N)}function ce(N){const b=N.textures;for(let I=0,L=b.length;I<L;I++){const J=b[I];if(m(J)){const ue=T(N),_e=i.get(J).__webglTexture;t.bindTexture(ue,_e),y(ue),t.unbindTexture()}}}const ge=[],he=[];function fe(N){if(N.samples>0){if(me(N)===!1){const b=N.textures,I=N.width,L=N.height;let J=r.COLOR_BUFFER_BIT;const ue=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=i.get(N),j=b.length>1;if(j)for(let we=0;we<b.length;we++)t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const Me=N.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let we=0;we<b.length;we++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),j){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_e.__webglColorRenderbuffer[we]);const Ue=i.get(b[we]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ue,0)}r.blitFramebuffer(0,0,I,L,0,0,I,L,J,r.NEAREST),l===!0&&(ge.length=0,he.length=0,ge.push(r.COLOR_ATTACHMENT0+we),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(ge.push(ue),he.push(ue),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,he)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),j)for(let we=0;we<b.length;we++){t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,_e.__webglColorRenderbuffer[we]);const Ue=i.get(b[we]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.TEXTURE_2D,Ue,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const b=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function xe(N){return Math.min(n.maxSamples,N.samples)}function me(N){const b=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function F(N){const b=o.render.frame;u.get(N)!==b&&(u.set(N,b),N.update())}function We(N,b){const I=N.colorSpace,L=N.format,J=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||I!==Un&&I!==""&&(Qe.getTransfer(I)===ot?(L!==1023||J!==1009)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",I)),b}function Xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.getTextureUnits=P,this.setTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=te,this.setTextureCube=oe,this.rebindTextures=W,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=B,this.useMultisampledRTT=me,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function tg(r,e){function t(i,n=""){let a;const o=Qe.getTransfer(n);if(i===1009)return r.UNSIGNED_BYTE;if(i===1017)return r.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return r.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===1012)return r.UNSIGNED_SHORT;if(i===1013)return r.INT;if(i===1014)return r.UNSIGNED_INT;if(i===1015)return r.FLOAT;if(i===1016)return r.HALF_FLOAT;if(i===1021)return r.ALPHA;if(i===1022)return r.RGB;if(i===1023)return r.RGBA;if(i===1026)return r.DEPTH_COMPONENT;if(i===1027)return r.DEPTH_STENCIL;if(i===1028)return r.RED;if(i===1029)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===1031)return r.RG_INTEGER;if(i===1033)return r.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(o===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===36196||i===37492)return o===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===37808)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return o===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===36492)return o===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`;class rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new si({vertexShader:ig,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ag extends Fi{constructor(e,t){super();const i=this;let n=null,a=1,o=null,s="local-floor",l=1,h=null,u=null,c=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new rg,m={},y=t.getContextAttributes();let T=null,x=null;const M=[],E=[],w=new et;let _=null,S=null;const C=new Xt;C.viewport=new rt;const U=new Xt;U.viewport=new rt;const O=[C,U],D=new du;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let se=M[ae];return se===void 0&&(se=new Da,M[ae]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ae){let se=M[ae];return se===void 0&&(se=new Da,M[ae]=se),se.getGripSpace()},this.getHand=function(ae){let se=M[ae];return se===void 0&&(se=new Da,M[ae]=se),se.getHandSpace()};function z(ae){const se=E.indexOf(ae.inputSource);if(se===-1)return;const A=M[se];A!==void 0&&(A.update(ae.inputSource,ae.frame,h||o),A.dispatchEvent({type:ae.type,data:ae.inputSource}))}function H(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",Q);for(let ae=0;ae<M.length;ae++){const se=E[ae];se!==null&&(E[ae]=null,M[ae].disconnect(se))}P=null,k=null,p.reset();for(const ae in m)delete m[ae];if(e.setRenderTarget(T),f=null,d=null,c=null,n=null,x=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),S!==null){const ae=S.camera;ae.fov=S.fov,ae.zoom=S.zoom,ae.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){a=ae,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){s=ae,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ae){h=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(n,t)),c},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(ae){if(n=ae,n!==null){if(T=e.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",H),n.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,A=null,G=null;y.depth&&(G=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?1027:1026,A=y.stencil?1020:1014);const B={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(B),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Jt(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Wn(d.textureWidth,d.textureHeight,A,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Jt(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await n.requestReferenceSpace(s),Ve.setContext(n),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(ae){for(let se=0;se<ae.removed.length;se++){const A=ae.removed[se],G=E.indexOf(A);G>=0&&(E[G]=null,M[G].disconnect(A))}for(let se=0;se<ae.added.length;se++){const A=ae.added[se];let G=E.indexOf(A);if(G===-1){for(let $=0;$<M.length;$++)if($>=E.length){E.push(A),G=$;break}else if(E[$]===null){E[$]=A,G=$;break}if(G===-1)break}const B=M[G];B&&B.connect(A)}}const q=new ee,te=new ee;function oe(ae,se,A){q.setFromMatrixPosition(se.matrixWorld),te.setFromMatrixPosition(A.matrixWorld);const G=q.distanceTo(te),B=se.projectionMatrix.elements,$=A.projectionMatrix.elements,ne=B[14]/(B[10]-1),Y=B[14]/(B[10]+1),W=(B[9]+1)/B[5],re=(B[9]-1)/B[5],ce=(B[8]-1)/B[0],ge=($[8]+1)/$[0],he=ne*ce,fe=ne*ge,xe=G/(-ce+ge),me=xe*-ce;if(se.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(me),ae.translateZ(xe),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),B[10]===-1)ae.projectionMatrix.copy(se.projectionMatrix),ae.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const F=ne+xe,We=Y+xe,Xe=he-me,N=fe+(G-me),b=W*Y/We*F,I=re*Y/We*F;ae.projectionMatrix.makePerspective(Xe,N,b,I,F,We),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Ne(ae,se){se===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(se.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(n===null)return;let se=ae.near,A=ae.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(A=p.depthFar)),D.near=U.near=C.near=se,D.far=U.far=C.far=A,(P!==D.near||k!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,k=D.far),D.layers.mask=ae.layers.mask|6,C.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const G=ae.parent,B=D.cameras;Ne(D,G);for(let $=0;$<B.length;$++)Ne(B[$],G);B.length===2?oe(D,C,U):D.projectionMatrix.copy(C.projectionMatrix),S===null&&ae.isPerspectiveCamera&&(S={camera:ae,fov:ae.fov,zoom:ae.zoom}),be(ae,D,G)};function be(ae,se,A){A===null?ae.matrix.copy(se.matrixWorld):(ae.matrix.copy(A.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(se.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(se.projectionMatrix),ae.projectionMatrixInverse.copy(se.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Ta*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(ae){return m[ae]};let ze=null;function ke(ae,se){if(u=se.getViewerPose(h||o),g=se,u!==null){const A=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let G=!1;A.length!==D.cameras.length&&(D.cameras.length=0,G=!0);for(let $=0;$<A.length;$++){const ne=A[$];let Y=null;if(f!==null)Y=f.getViewport(ne);else{const re=c.getViewSubImage(d,ne);Y=re.viewport,$===0&&(e.setRenderTargetTextures(x,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(x))}let W=O[$];W===void 0&&(W=new Xt,W.layers.enable($),W.viewport=new rt,O[$]=W),W.matrix.fromArray(ne.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(ne.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(Y.x,Y.y,Y.width,Y.height),$===0&&(D.matrix.copy(W.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),G===!0&&D.cameras.push(W)}const B=n.enabledFeatures;if(B&&B.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){c=i.getBinding();const $=c.getDepthInformation(A[0]);$&&$.isValid&&$.texture&&p.init($,n.renderState)}if(B&&B.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let $=0;$<A.length;$++){const ne=A[$].camera;if(ne){let Y=m[ne];Y||(Y=new qs,m[ne]=Y);const W=c.getCameraImage(ne);Y.sourceTexture=W}}}}for(let A=0;A<M.length;A++){const G=E[A],B=M[A];G!==null&&B!==void 0&&B.update(G,se,h||o)}ze&&ze(ae,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const Ve=new el;Ve.setAnimationLoop(ke),this.setAnimationLoop=function(ae){ze=ae},this.dispose=function(){}}}const og=new gt,Cl=new $e;Cl.set(-1,0,0,0,1,0,0,0,1);function sg(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,$s(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,y,T,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),c(p,m)):m.isMeshPhongMaterial?(a(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),v(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&s(p,m)):m.isPointsMaterial?l(p,m,y,T):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===1&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===1&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),T=y.envMap,x=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cl),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function s(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function c(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function lg(r,e,t,i){let n={},a={},o=[];const s=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const E=M.program;i.uniformBlockBinding(x,E)}function h(x,M){let E=n[x.id];E===void 0&&(p(x),E=u(x),n[x.id]=E,x.addEventListener("dispose",y));const w=M.program;i.updateUBOMapping(x,w);const _=e.render.frame;a[x.id]!==_&&(d(x),a[x.id]=_)}function u(x){const M=c();x.__bindingPointIndex=M;const E=r.createBuffer(),w=x.__size,_=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,w,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,E),E}function c(){for(let x=0;x<s;x++)if(o.indexOf(x)===-1)return o.push(x),x;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=n[x.id],E=x.uniforms,w=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let _=0,S=E.length;_<S;_++){const C=E[_];if(Array.isArray(C))for(let U=0,O=C.length;U<O;U++)f(C[U],_,U,w);else f(C,_,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,M,E,w){if(v(x,M,E,w)===!0){const _=x.__offset,S=x.value;if(Array.isArray(S)){let C=0;for(let U=0;U<S.length;U++){const O=S[U],D=m(O);g(O,x.__data,C),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(C+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(S,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,x.__data)}}function g(x,M,E){typeof x=="number"||typeof x=="boolean"?M[0]=x:x.isMatrix3?(M[0]=x.elements[0],M[1]=x.elements[1],M[2]=x.elements[2],M[3]=0,M[4]=x.elements[3],M[5]=x.elements[4],M[6]=x.elements[5],M[7]=0,M[8]=x.elements[6],M[9]=x.elements[7],M[10]=x.elements[8],M[11]=0):ArrayBuffer.isView(x)?M.set(new x.constructor(x.buffer,x.byteOffset,M.length)):x.toArray(M,E)}function v(x,M,E,w){const _=x.value,S=M+"_"+E;if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{const C=w[S];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(x){const M=x.uniforms;let E=0;const w=16;for(let S=0,C=M.length;S<C;S++){const U=Array.isArray(M[S])?M[S]:[M[S]];for(let O=0,D=U.length;O<D;O++){const P=U[O],k=Array.isArray(P.value)?P.value:[P.value];for(let z=0,H=k.length;z<H;z++){const Q=k[z],q=m(Q),te=E%w,oe=te%q.boundary,Ne=te+oe;E+=oe,Ne!==0&&w-Ne<q.storage&&(E+=w-Ne),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=E,E+=q.storage}}}const _=E%w;return _>0&&(E+=w-_),x.__size=E,x.__cache={},this}function m(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),M}function y(x){const M=x.target;M.removeEventListener("dispose",y);const E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),r.deleteBuffer(n[M.id]),delete n[M.id],delete a[M.id]}function T(){for(const x in n)r.deleteBuffer(n[x]);o=[],n={},a={}}return{bind:l,update:h,dispose:T}}const hg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ci=null;function cg(){return ci===null&&(ci=new Fs(hg,16,16,1030,1016),ci.name="DFG_LUT",ci.minFilter=1006,ci.magFilter=1006,ci.wrapS=1001,ci.wrapT=1001,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}class ug{constructor(e={}){const{canvas:t=Pc(),context:i=null,depth:n=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:f=1009}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const v=f,p=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),y=new Uint32Array(4),T=new Int32Array(4),x=new ee;let M=null,E=null;const w=[],_=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,O=null,D=null,P=null,k=null;this._outputColorSpace=Vt;let z=0,H=0,Q=null,q=-1,te=null;const oe=new rt,Ne=new rt;let be=null;const ze=new it(0);let ke=0,Ve=t.width,ae=t.height,se=1,A=null,G=null;const B=new rt(0,0,Ve,ae),$=new rt(0,0,Ve,ae);let ne=!1;const Y=new ks;let W=!1,re=!1;const ce=new gt,ge=new ee,he=new rt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xe=!1;function me(){return Q===null?se:1}let F=i;function We(R,V){return t.getContext(R,V)}let Xe,N,b,I,L,J,ue,_e,j,Me,we,Ue,pe,qe,Fe,je,Ye,X,le,ve,Te,Pe,de;try{const R={alpha:!0,depth:n,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r186"),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Kt,!1),F===null){const V="webgl2";if(F=We(V,R),F===null)throw We(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(R){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Kt,!1),nt("WebGLRenderer: "+R.message),R}function Be(){Xe=new cf(F),Xe.init(),Te=new tg(F,Xe),N=new Qp(F,Xe,e,Te),b=new Qm(F,Xe),N.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),D=F.createFramebuffer(),P=F.createFramebuffer(),k=F.createFramebuffer(),I=new pf(F),L=new Bm,J=new eg(F,Xe,b,L,N,Te,I),ue=new hf(C),_e=new fu(F),Pe=new Jp(F,_e),j=new uf(F,_e,I,Pe),Me=new mf(F,j,_e,Pe,I),X=new ff(F,N,J),Fe=new ef(L),we=new km(C,ue,Xe,N,Pe,Fe),Ue=new sg(C,L),pe=new Hm,qe=new jm(Xe),Ye=new Kp(C,ue,b,Me,g,l),je=new Zm(C,Me,N),de=new lg(F,I,N,b),le=new Zp(F,Xe,I),ve=new df(F,Xe,I),I.programs=we.programs,C.capabilities=N,C.extensions=Xe,C.properties=L,C.renderLists=pe,C.shadowMap=je,C.state=b,C.info=I}v!==1009&&(S=new vf(v,t.width,t.height,s,n,a));const Ae=new ag(C,F);this.xr=Ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=Xe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Xe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(R){R!==void 0&&(se=R,this.setSize(Ve,ae,!1))},this.getSize=function(R){return R.set(Ve,ae)},this.setSize=function(R,V,ie=!0){if(Ae.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=R,ae=V,t.width=Math.floor(R*se),t.height=Math.floor(V*se),ie===!0&&(t.style.width=R+"px",t.style.height=V+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(Ve*se,ae*se).floor()},this.setDrawingBufferSize=function(R,V,ie){Ve=R,ae=V,se=ie,t.width=Math.floor(R*ie),t.height=Math.floor(V*ie),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(v===1009){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(B)},this.setViewport=function(R,V,ie,Z){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,V,ie,Z),b.viewport(oe.copy(B).multiplyScalar(se).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,V,ie,Z){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,V,ie,Z),b.scissor(Ne.copy($).multiplyScalar(se).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(R){b.setScissorTest(ne=R)},this.setOpaqueSort=function(R){A=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,ie=!0){let Z=0;if(R){let K=!1;if(Q!==null){const ye=Q.texture.format;K=p.has(ye)}if(K){const ye=Q.texture.type,Ee=m.has(ye),Ce=Ye.getClearColor(),Ie=Ye.getClearAlpha(),He=Ce.r,Je=Ce.g,tt=Ce.b;Ee?(y[0]=He,y[1]=Je,y[2]=tt,y[3]=Ie,F.clearBufferuiv(F.COLOR,0,y)):(T[0]=He,T[1]=Je,T[2]=tt,T[3]=Ie,F.clearBufferiv(F.COLOR,0,T))}else Z|=F.COLOR_BUFFER_BIT}V&&(Z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Kt,!1),Ye.dispose(),pe.dispose(),qe.dispose(),L.dispose(),ue.dispose(),Me.dispose(),Pe.dispose(),de.dispose(),we.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",rs),Ae.removeEventListener("sessionend",as),Di.stop()};function yt(R){R.preventDefault(),fs("WebGLRenderer: Context Lost."),U=!0}function at(){fs("WebGLRenderer: Context Restored."),U=!1;const R=I.autoReset,V=je.enabled,ie=je.autoUpdate,Z=je.needsUpdate,K=je.type;Be(),I.autoReset=R,je.enabled=V,je.autoUpdate=ie,je.needsUpdate=Z,je.type=K}function Kt(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ai(R){const V=R.target;V.removeEventListener("dispose",ai),wc(V)}function wc(R){bc(R),L.remove(R)}function bc(R){const V=L.get(R).programs;V!==void 0&&(V.forEach(function(ie){we.releaseProgram(ie)}),R.isShaderMaterial&&we.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ie,Z,K,ye){V===null&&(V=fe);const Ee=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ce=Tc(R,V,ie,Z,K);b.setMaterial(Z,Ee);let Ie=ie.index,He=1;if(Z.wireframe===!0){if(Ie=j.getWireframeAttribute(ie),Ie===void 0)return;He=2}const Je=ie.drawRange,tt=ie.attributes.position;let Oe=Je.start*He,st=(Je.start+Je.count)*He;ye!==null&&(Oe=Math.max(Oe,ye.start*He),st=Math.min(st,(ye.start+ye.count)*He)),Ie!==null?(Oe=Math.max(Oe,0),st=Math.min(st,Ie.count)):tt!=null&&(Oe=Math.max(Oe,0),st=Math.min(st,tt.count));const xt=st-Oe;if(xt<0||xt===1/0)return;Pe.setup(K,Z,Ce,ie,Ie);let ut,dt=le;if(Ie!==null&&(ut=_e.get(Ie),dt=ve,dt.setIndex(ut)),K.isMesh)Z.wireframe===!0?(b.setLineWidth(Z.wireframeLinewidth*me()),dt.setMode(F.LINES)):dt.setMode(F.TRIANGLES);else if(K.isLine){let mt=Z.linewidth;mt===void 0&&(mt=1),b.setLineWidth(mt*me()),K.isLineSegments?dt.setMode(F.LINES):K.isLineLoop?dt.setMode(F.LINE_LOOP):dt.setMode(F.LINE_STRIP)}else K.isPoints?dt.setMode(F.POINTS):K.isSprite&&dt.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))dt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const mt=K._multiDrawStarts,De=K._multiDrawCounts,Ct=K._multiDrawCount,Li=Ie?_e.get(Ie).bytesPerElement:1,Gt=L.get(Z).currentProgram.getUniforms();for(let oi=0;oi<Ct;oi++)Gt.setValue(F,"_gl_DrawID",oi),dt.render(mt[oi]/Li,De[oi])}else if(K.isInstancedMesh)dt.renderInstances(Oe,xt,K.count);else if(ie.isInstancedBufferGeometry){const mt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,De=Math.min(ie.instanceCount,mt);dt.renderInstances(Oe,xt,De)}else dt.render(Oe,xt)};function ns(R,V,ie,Z){O!==null&&R.isNodeMaterial&&O.setObject(Z,R),W===!0&&Fe.setState(R,ie,!1),R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,sr(R,V,Z),R.side=0,R.needsUpdate=!0,sr(R,V,Z),R.side=2):sr(R,V,Z)}this.compile=function(R,V,ie=null){ie===null&&(ie=R),O!==null&&O.renderStart(R,V,ie),E=qe.get(ie),E.init(V),_.push(E),ie.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),R!==ie&&R.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),re=this.localClippingEnabled,W=Fe.init(this.clippingPlanes,re),W===!0&&Fe.setGlobalState(this.clippingPlanes,V),O!==null&&je.render(E.state.shadowsArray,ie,V);const Z=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const ye=K.material;if(ye)if(Array.isArray(ye))for(let Ee=0;Ee<ye.length;Ee++){const Ce=ye[Ee];ns(Ce,ie,V,K),Z.add(Ce)}else ns(ye,ie,V,K),Z.add(ye)}),E=_.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(R,V,ie=null){const Z=this.compile(R,V,ie);return new Promise(K=>{function ye(){if(Z.forEach(function(Ee){const Ce=L.get(Ee).currentProgram;(Ce===void 0||Ce.isReady())&&Z.delete(Ee)}),Z.size===0){K(R);return}setTimeout(ye,10)}Xe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ba=null;function Sc(R){ba&&ba(R)}function rs(){Di.stop()}function as(){Di.start()}const Di=new el;Di.setAnimationLoop(Sc),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){ba=R,Ae.setAnimationLoop(R),R===null?Di.stop():Di.start()},Ae.addEventListener("sessionstart",rs),Ae.addEventListener("sessionend",as),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(R,V);const ie=Ae.enabled===!0&&Ae.isPresenting===!0,Z=S!==null&&(Q===null||ie)&&S.begin(C,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(V),V=Ae.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,V,Q),E=qe.get(R,_.length),E.init(V),E.state.textureUnits=J.getTextureUnits(),_.push(E),ce.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y.setFromProjectionMatrix(ce,2e3,V.reversedDepth),re=this.localClippingEnabled,W=Fe.init(this.clippingPlanes,re),M=pe.get(R,w.length),M.init(),w.push(M),Ae.enabled===!0&&Ae.isPresenting===!0){const ye=C.xr.getDepthSensingMesh();ye!==null&&Sa(ye,V,-1/0,C.sortObjects)}Sa(R,V,0,C.sortObjects),M.finish(),O!==null&&O.updateLights(E.state.lightsArray),C.sortObjects===!0&&M.sort(A,G),xe=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,xe&&Ye.addToRenderList(M,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),W===!0&&Fe.beginShadows();const K=E.state.shadowsArray;if(je.render(K,R,V),W===!0&&Fe.endShadows(),(Z&&S.hasRenderPass())===!1){const ye=M.opaque,Ee=M.transmissive;if(E.setupLights(),V.isArrayCamera){const Ce=V.cameras;if(Ee.length>0)for(let Ie=0,He=Ce.length;Ie<He;Ie++){const Je=Ce[Ie];ss(ye,Ee,R,Je)}xe&&Ye.render(R);for(let Ie=0,He=Ce.length;Ie<He;Ie++){const Je=Ce[Ie];os(M,R,Je,Je.viewport)}}else Ee.length>0&&ss(ye,Ee,R,V),xe&&Ye.render(R),os(M,R,V)}Q!==null&&H===0&&(J.updateMultisampleRenderTarget(Q),J.updateRenderTargetMipmap(Q)),Z&&S.end(C),R.isScene===!0&&R.onAfterRender(C,R,V),Pe.resetDefaultState(),q=-1,te=null,_.pop(),_.length>0?(E=_[_.length-1],J.setTextureUnits(E.state.textureUnits),W===!0&&Fe.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,O!==null&&O.renderEnd()};function Sa(R,V,ie,Z){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLightProbeGrid)E.pushLightProbeGrid(R);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(Y)){Z&&he.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ce);const ye=Me.update(R),Ee=R.material;Ee.visible&&M.push(R,ye,Ee,ie,he.z,null,V)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(Y))){const ye=Me.update(R),Ee=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),he.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),he.copy(ye.boundingSphere.center)),he.applyMatrix4(R.matrixWorld).applyMatrix4(ce)),Array.isArray(Ee)){const Ce=ye.groups;for(let Ie=0,He=Ce.length;Ie<He;Ie++){const Je=Ce[Ie],tt=Ee[Je.materialIndex];tt&&tt.visible&&M.push(R,ye,tt,ie,he.z,Je,V)}}else Ee.visible&&M.push(R,ye,Ee,ie,he.z,null,V)}}const K=R.children;for(let ye=0,Ee=K.length;ye<Ee;ye++)Sa(K[ye],V,ie,Z)}function os(R,V,ie,Z){const{opaque:K,transmissive:ye,transparent:Ee}=R;E.setupLightsView(ie),W===!0&&Fe.setGlobalState(C.clippingPlanes,ie),Z&&b.viewport(oe.copy(Z)),K.length>0&&or(K,V,ie),ye.length>0&&or(ye,V,ie),Ee.length>0&&or(Ee,V,ie),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function ss(R,V,ie,Z){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){const tt=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Jt(1,1,{generateMipmaps:!0,type:tt?1016:1009,minFilter:1008,samples:Math.max(4,N.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const K=E.state.transmissionRenderTarget[Z.id],ye=Z.viewport||oe;K.setSize(ye.z*C.transmissionResolutionScale,ye.w*C.transmissionResolutionScale);const Ee=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Ie=C.getActiveMipmapLevel();C.setRenderTarget(K),C.getClearColor(ze),ke=C.getClearAlpha(),ke<1&&C.setClearColor(16777215,.5),C.clear(),xe&&Ye.render(ie);const He=C.toneMapping;C.toneMapping=0;const Je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),W===!0&&Fe.setGlobalState(C.clippingPlanes,Z),or(R,ie,Z),J.updateMultisampleRenderTarget(K),J.updateRenderTargetMipmap(K),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Oe=0,st=V.length;Oe<st;Oe++){const xt=V[Oe],{object:ut,geometry:dt,material:mt,group:De}=xt;if(mt.side===2&&ut.layers.test(Z.layers)){const Ct=mt.side;mt.side=1,mt.needsUpdate=!0,ls(ut,ie,Z,dt,mt,De),mt.side=Ct,mt.needsUpdate=!0,tt=!0}}tt===!0&&(J.updateMultisampleRenderTarget(K),J.updateRenderTargetMipmap(K))}C.setRenderTarget(Ee,Ce,Ie),C.setClearColor(ze,ke),Je!==void 0&&(Z.viewport=Je),C.toneMapping=He}function or(R,V,ie){const Z=V.isScene===!0?V.overrideMaterial:null;for(let K=0,ye=R.length;K<ye;K++){const Ee=R[K],{object:Ce,geometry:Ie,group:He}=Ee;let Je=Ee.material;Je.allowOverride===!0&&Z!==null&&(Je=Z),Ce.layers.test(ie.layers)&&ls(Ce,V,ie,Ie,Je,He)}}function ls(R,V,ie,Z,K,ye){O!==null&&K.isNodeMaterial&&O.setObject(R,K),R.onBeforeRender(C,V,ie,Z,K,ye),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(C,V,ie,Z,R,ye),K.transparent===!0&&K.side===2&&K.forceSinglePass===!1?(K.side=1,K.needsUpdate=!0,C.renderBufferDirect(ie,V,Z,K,R,ye),K.side=0,K.needsUpdate=!0,C.renderBufferDirect(ie,V,Z,K,R,ye),K.side=2):C.renderBufferDirect(ie,V,Z,K,R,ye),R.onAfterRender(C,V,ie,Z,K,ye)}function sr(R,V,ie){V.isScene!==!0&&(V=fe);const Z=L.get(R),K=E.state.lights,ye=E.state.shadowsArray,Ee=K.state.version,Ce=we.getParameters(R,K.state,ye,V,ie,E.state.lightProbeGridArray),Ie=we.getProgramCacheKey(Ce);let He=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;const Je=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=ue.get(R.envMap||Z.environment,Je),Z.envMapRotation=Z.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,He===void 0&&(R.addEventListener("dispose",ai),He=new Map,Z.programs=He);let tt=He.get(Ie);if(tt!==void 0){if(Z.currentProgram===tt&&Z.lightsStateVersion===Ee)return cs(R,Ce),tt}else Ce.uniforms=we.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,ie,Ce),R.onBeforeCompile(Ce,C),tt=we.acquireProgram(Ce,Ie),He.set(Ie,tt),Z.uniforms=Ce.uniforms;const Oe=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=Fe.uniform),cs(R,Ce),Z.needsLights=Ac(R),Z.lightsStateVersion=Ee,Z.needsLights&&(Oe.ambientLightColor.value=K.state.ambient,Oe.lightProbe.value=K.state.probe,Oe.sunLights.value=K.state.sun,Oe.sunLightShadows.value=K.state.sunShadow,Oe.directionalLights.value=K.state.directional,Oe.directionalLightShadows.value=K.state.directionalShadow,Oe.spotLights.value=K.state.spot,Oe.spotLightShadows.value=K.state.spotShadow,Oe.rectAreaLights.value=K.state.rectArea,Oe.ltc_1.value=K.state.rectAreaLTC1,Oe.ltc_2.value=K.state.rectAreaLTC2,Oe.pointLights.value=K.state.point,Oe.pointLightShadows.value=K.state.pointShadow,Oe.hemisphereLights.value=K.state.hemi,Oe.sunShadowMatrix.value=K.state.sunShadowMatrix,Oe.sunShadowCascade.value=K.state.sunShadowCascade,Oe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Oe.spotLightMatrix.value=K.state.spotLightMatrix,Oe.spotLightMap.value=K.state.spotLightMap,Oe.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.lightProbeGrid=E.state.lightProbeGridArray.length>0,Z.currentProgram=tt,Z.uniformsList=null,tt}function hs(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Fr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function cs(R,V){const ie=L.get(R);ie.outputColorSpace=V.outputColorSpace,ie.batching=V.batching,ie.batchingColor=V.batchingColor,ie.instancing=V.instancing,ie.instancingColor=V.instancingColor,ie.instancingMorph=V.instancingMorph,ie.skinning=V.skinning,ie.morphTargets=V.morphTargets,ie.morphNormals=V.morphNormals,ie.morphColors=V.morphColors,ie.morphTargetsCount=V.morphTargetsCount,ie.numClippingPlanes=V.numClippingPlanes,ie.numIntersection=V.numClipIntersection,ie.vertexAlphas=V.vertexAlphas,ie.vertexTangents=V.vertexTangents,ie.toneMapping=V.toneMapping}function Ec(R,V){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;x.setFromMatrixPosition(V.matrixWorld);for(let ie=0,Z=R.length;ie<Z;ie++){const K=R[ie];if(K.texture!==null&&K.boundingBox.containsPoint(x))return K}return null}function Tc(R,V,ie,Z,K){V.isScene!==!0&&(V=fe),J.resetTextureUnits();const ye=V.fog,Ee=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Ce=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qe.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,He=ue.get(Z.envMap||Ee,Ie),Je=Z.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,tt=!!ie.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!ie.morphAttributes.position,st=!!ie.morphAttributes.normal,xt=!!ie.morphAttributes.color;let ut=0;Z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ut=C.toneMapping);const dt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,mt=dt!==void 0?dt.length:0,De=L.get(Z),Ct=E.state.lights;if(W===!0&&(re===!0||R!==te)){const ht=R===te&&Z.id===q;Fe.setState(Z,R,ht)}let Li=!1;Z.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Ct.state.version||De.outputColorSpace!==Ce||K.isBatchedMesh&&De.batching===!1||!K.isBatchedMesh&&De.batching===!0||K.isBatchedMesh&&De.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&De.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&De.instancing===!1||!K.isInstancedMesh&&De.instancing===!0||K.isSkinnedMesh&&De.skinning===!1||!K.isSkinnedMesh&&De.skinning===!0||K.isInstancedMesh&&De.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&De.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&De.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&De.instancingMorph===!1&&K.morphTexture!==null||De.envMap!==He||Z.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Fe.numPlanes||De.numIntersection!==Fe.numIntersection)||De.vertexAlphas!==Je||De.vertexTangents!==tt||De.morphTargets!==Oe||De.morphNormals!==st||De.morphColors!==xt||De.toneMapping!==ut||De.morphTargetsCount!==mt||!!De.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Li=!0):(Li=!0,De.__version=Z.version);let Gt=De.currentProgram;Li===!0&&(Gt=sr(Z,V,K),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,Gt,De));let oi=!1,bi=!1,Qi=!1;const lt=Gt.getUniforms(),vt=De.uniforms;if(b.useProgram(Gt.program)&&(oi=!0,bi=!0,Qi=!0),Z.id!==q&&(q=Z.id,bi=!0),De.needsLights){const ht=Ec(E.state.lightProbeGridArray,K);De.lightProbeGrid!==ht&&(De.lightProbeGrid=ht,bi=!0)}if(oi||te!==R){b.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",R.projectionMatrix),lt.setValue(F,"viewMatrix",R.matrixWorldInverse);const ht=lt.map.cameraPosition;ht!==void 0&&ht.setValue(F,ge.setFromMatrixPosition(R.matrixWorld)),N.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&lt.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),te!==R&&(te=R,bi=!0,Qi=!0)}if(De.needsLights&&(Ct.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",Ct.state.sunShadowMap,J),Ct.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",Ct.state.directionalShadowMap,J),Ct.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",Ct.state.spotShadowMap,J),Ct.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",Ct.state.pointShadowMap,J)),K.isSkinnedMesh){lt.setOptional(F,K,"bindMatrix"),lt.setOptional(F,K,"bindMatrixInverse");const ht=K.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),lt.setValue(F,"boneTexture",ht.boneTexture,J))}K.isBatchedMesh&&(lt.setOptional(F,K,"batchingTexture"),lt.setValue(F,"batchingTexture",K._matricesTexture,J),lt.setOptional(F,K,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",K._indirectTexture,J),lt.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",K._colorsTexture,J));const Si=ie.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&X.update(K,ie,Gt),(bi||De.receiveShadow!==K.receiveShadow)&&(De.receiveShadow=K.receiveShadow,lt.setValue(F,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(vt.envMapIntensity.value=V.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=cg()),bi){if(lt.setValue(F,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&Rc(vt,Qi),ye&&Z.fog===!0&&Ue.refreshFogUniforms(vt,ye),Ue.refreshMaterialUniforms(vt,Z,se,ae,E.state.transmissionRenderTarget[R.id]),De.needsLights&&De.lightProbeGrid){const ht=De.lightProbeGrid;vt.probesSH.value=ht.texture,vt.probesMin.value.copy(ht.boundingBox.min),vt.probesMax.value.copy(ht.boundingBox.max),vt.probesResolution.value.copy(ht.resolution)}Fr.upload(F,hs(De),vt,J)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fr.upload(F,hs(De),vt,J),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&lt.setValue(F,"center",K.center),lt.setValue(F,"modelViewMatrix",K.modelViewMatrix),lt.setValue(F,"normalMatrix",K.normalMatrix),lt.setValue(F,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){const ht=Z.uniformsGroups;for(let In=0,en=ht.length;In<en;In++){const ds=ht[In];de.update(ds,Gt),de.bind(ds,Gt)}}return Gt}function Rc(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Ac(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,V,ie){const Z=L.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),L.get(R.texture).__webglTexture=V,L.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ie,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const ie=L.get(R);ie.__webglFramebuffer=V,ie.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ie=0){Q=R,z=V,H=ie;let Z=null,K=!1,ye=!1;if(R){const Ee=L.get(R);if(Ee.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(F.FRAMEBUFFER,Ee.__webglFramebuffer),oe.copy(R.viewport),Ne.copy(R.scissor),be=R.scissorTest,b.viewport(oe),b.scissor(Ne),b.setScissorTest(be),q=-1;return}else if(Ee.__webglFramebuffer===void 0)J.setupRenderTarget(R);else if(Ee.__hasExternalTextures)J.rebindTextures(R,L.get(R.texture).__webglTexture,L.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const He=R.depthTexture;if(Ee.__boundDepthTexture!==He){if(He!==null&&L.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(R)}}const Ce=R.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);const Ie=L.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ie[V])?Z=Ie[V][ie]:Z=Ie[V],K=!0):R.samples>0&&J.useMultisampledRTT(R)===!1?Z=L.get(R).__webglMultisampledFramebuffer:Array.isArray(Ie)?Z=Ie[ie]:Z=Ie,oe.copy(R.viewport),Ne.copy(R.scissor),be=R.scissorTest}else oe.copy(B).multiplyScalar(se).floor(),Ne.copy($).multiplyScalar(se).floor(),be=ne;if(ie!==0&&(Z=D),b.bindFramebuffer(F.FRAMEBUFFER,Z)&&b.drawBuffers(R,Z),b.viewport(oe),b.scissor(Ne),b.setScissorTest(be),K){const Ee=L.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ee.__webglTexture,ie)}else if(ye){const Ee=V;for(let Ce=0;Ce<R.textures.length;Ce++){const Ie=L.get(R.textures[Ce]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ce,Ie.__webglTexture,ie,Ee)}}else if(R!==null&&ie!==0){const Ee=L.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,ie)}q=-1};function us(R){const V=L.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=N.textureFormatReadable(R.format),V.__typeReadable=N.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,ie,Z,K,ye,Ee,Ce=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=L.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ie=Ie[Ee]),Ie){b.bindFramebuffer(F.FRAMEBUFFER,Ie);try{const He=R.textures[Ce],Je=He.format,tt=He.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);const Oe=us(He);if(Oe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Z&&ie>=0&&ie<=R.height-K&&F.readPixels(V,ie,Z,K,Te.convert(Je),Te.convert(tt),ye)}finally{const He=Q!==null?L.get(Q).__webglFramebuffer:null;b.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,V,ie,Z,K,ye,Ee,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=L.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ie=Ie[Ee]),Ie)if(V>=0&&V<=R.width-Z&&ie>=0&&ie<=R.height-K){b.bindFramebuffer(F.FRAMEBUFFER,Ie);const He=R.textures[Ce],Je=He.format,tt=He.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);const Oe=us(He);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(V,ie,Z,K,Te.convert(Je),Te.convert(tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const xt=Q!==null?L.get(Q).__webglFramebuffer:null;b.bindFramebuffer(F.FRAMEBUFFER,xt);const ut=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nc(F,ut,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(st),F.deleteSync(ut),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,ie=0){const Z=Math.pow(2,-ie),K=Math.floor(R.image.width*Z),ye=Math.floor(R.image.height*Z),Ee=V!==null?V.x:0,Ce=V!==null?V.y:0;J.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,ie,0,0,Ee,Ce,K,ye),b.unbindTexture()},this.copyTextureToTexture=function(R,V,ie=null,Z=null,K=0,ye=0){let Ee,Ce,Ie,He,Je,tt,Oe,st,xt;const ut=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(ie!==null)Ee=ie.max.x-ie.min.x,Ce=ie.max.y-ie.min.y,Ie=ie.isBox3?ie.max.z-ie.min.z:1,He=ie.min.x,Je=ie.min.y,tt=ie.isBox3?ie.min.z:0;else{const vt=Math.pow(2,-K);Ee=Math.floor(ut.width*vt),Ce=Math.floor(ut.height*vt),R.isDataArrayTexture?Ie=ut.depth:R.isData3DTexture?Ie=Math.floor(ut.depth*vt):Ie=1,He=0,Je=0,tt=0}Z!==null?(Oe=Z.x,st=Z.y,xt=Z.z):(Oe=0,st=0,xt=0);const dt=Te.convert(V.format),mt=Te.convert(V.type);let De;V.isData3DTexture?(J.setTexture3D(V,0),De=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(J.setTexture2DArray(V,0),De=F.TEXTURE_2D_ARRAY):(J.setTexture2D(V,0),De=F.TEXTURE_2D),b.activeTexture(F.TEXTURE0),b.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),b.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),b.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const Ct=b.getParameter(F.UNPACK_ROW_LENGTH),Li=b.getParameter(F.UNPACK_IMAGE_HEIGHT),Gt=b.getParameter(F.UNPACK_SKIP_PIXELS),oi=b.getParameter(F.UNPACK_SKIP_ROWS),bi=b.getParameter(F.UNPACK_SKIP_IMAGES);b.pixelStorei(F.UNPACK_ROW_LENGTH,ut.width),b.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut.height),b.pixelStorei(F.UNPACK_SKIP_PIXELS,He),b.pixelStorei(F.UNPACK_SKIP_ROWS,Je),b.pixelStorei(F.UNPACK_SKIP_IMAGES,tt);const Qi=R.isDataArrayTexture||R.isData3DTexture,lt=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const vt=L.get(R),Si=L.get(V),ht=L.get(vt.__renderTarget),In=L.get(Si.__renderTarget);b.bindFramebuffer(F.READ_FRAMEBUFFER,ht.__webglFramebuffer),b.bindFramebuffer(F.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let en=0;en<Ie;en++)Qi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(R).__webglTexture,K,tt+en),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(V).__webglTexture,ye,xt+en)),F.blitFramebuffer(He,Je,Ee,Ce,Oe,st,Ee,Ce,F.DEPTH_BUFFER_BIT,F.NEAREST);b.bindFramebuffer(F.READ_FRAMEBUFFER,null),b.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||L.has(R)){const vt=L.get(R),Si=L.get(V);b.bindFramebuffer(F.READ_FRAMEBUFFER,P),b.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let ht=0;ht<Ie;ht++)Qi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,K,tt+ht):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,K),lt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Si.__webglTexture,ye,xt+ht):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Si.__webglTexture,ye),K!==0?F.blitFramebuffer(He,Je,Ee,Ce,Oe,st,Ee,Ce,F.COLOR_BUFFER_BIT,F.NEAREST):lt?F.copyTexSubImage3D(De,ye,Oe,st,xt+ht,He,Je,Ee,Ce):F.copyTexSubImage2D(De,ye,Oe,st,He,Je,Ee,Ce);b.bindFramebuffer(F.READ_FRAMEBUFFER,null),b.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else lt?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(De,ye,Oe,st,xt,Ee,Ce,Ie,dt,mt,ut.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(De,ye,Oe,st,xt,Ee,Ce,Ie,dt,ut.data):F.texSubImage3D(De,ye,Oe,st,xt,Ee,Ce,Ie,dt,mt,ut):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,Oe,st,Ee,Ce,dt,mt,ut.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Oe,st,ut.width,ut.height,dt,ut.data):F.texSubImage2D(F.TEXTURE_2D,ye,Oe,st,Ee,Ce,dt,mt,ut);b.pixelStorei(F.UNPACK_ROW_LENGTH,Ct),b.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Li),b.pixelStorei(F.UNPACK_SKIP_PIXELS,Gt),b.pixelStorei(F.UNPACK_SKIP_ROWS,oi),b.pixelStorei(F.UNPACK_SKIP_IMAGES,bi),ye===0&&V.generateMipmaps&&F.generateMipmap(De),b.unbindTexture()},this.initRenderTarget=function(R){L.get(R).__webglFramebuffer===void 0&&J.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?J.setTextureCube(R,0):R.isData3DTexture?J.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?J.setTexture2DArray(R,0):J.setTexture2D(R,0),b.unbindTexture()},this.resetState=function(){z=0,H=0,Q=null,b.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Bt=r=>r?.currentCSSZoom||1;function Re(r,e){const t=r.ownerDocument.defaultView.getComputedStyle(r,e),i=Bt(r);if(i===1||r.ownerSVGElement)return t;const n=a=>a.includes("px")?a.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(o,s)=>`${parseFloat(s)*i}px`):a;return new Proxy(t,{get:(a,o)=>{const s=Reflect.get(a,o,a);return typeof s=="string"?n(s):o==="getPropertyValue"?l=>n(a.getPropertyValue(l)):typeof s=="function"?s.bind(a):s}})}const ro=14,Pl=r=>r.ownerDocument.defaultView;function $n(r){const{transform:e,translate:t}=Pl(r).getComputedStyle(r),i=Bt(r),n={x:0,y:0};if(e&&e!=="none"){const a=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!a)return null;const o=a[2].split(",").map(Number),[s,l,h,u,c,d]=a[1]?[o[0],o[1],o[4],o[5],o[12],o[13]]:o;if(Math.abs(s-1)>.001||Math.abs(u-1)>.001||Math.abs(l)>.001||Math.abs(h)>.001)return null;[n.x,n.y]=[c*i,d*i]}if(t&&t!=="none"){const{offsetWidth:a=0,offsetHeight:o=0}=r,[s,l="0"]=t.split(" "),h=(u,c)=>i*(parseFloat(u)||0)*(u.endsWith("%")?c/100:1);n.x+=h(s,a),n.y+=h(l,o)}return n}const Ni=new Map,ao=new WeakMap,Nl=500;function dg(r){const{transform:e,translate:t,opacity:i,filter:n,scale:a}=r.style??{},o=`${e} ${t}`,s=`${i} ${n} ${a}`,l=performance.now(),h=ao.get(r);if(h?.at===o&&h.look===s)return!1;if(!h||l-h.since>Nl||h.look!==s)return Ni.delete(r),ao.set(r,{at:o,look:s,since:l,times:1,looked:h&&h.look!==s?l:h?.looked??0}),!1;if(Object.assign(h,{at:o,since:l,times:h.times+1}),h.times<4||l-h.looked<600)return!1;const u=!Ni.has(r);return Ni.set(r,l),u}const pg=r=>Ni.has(r)||(ao.get(r)?.times??0)>1;function fg(){let r=!1;for(const[e,t]of Ni)performance.now()-t<Nl&&e.isConnected||(Ni.delete(e),r=!0);return r}const Vi=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),Il=r=>Ll(r)||mg(r),mg=({element:r,slides:e})=>!!e&&r.isConnected&&(Ni.has(r)||r.getAnimations().some(Vi));function gg(r){const e=new Set,t=new Set,i=new Map;for(const n of r.getAnimations?.()??[]){const a=n.effect;if(!Vi(n)||!a?.target||a.pseudoElement||Wi.has(a.target))continue;const o=a.getKeyframes();if("transitionProperty"in n){for(const[c,d]of Object.entries(o[o.length-1]??{}))/color$|^boxShadow$/i.test(c)&&i.set(a.target,{...i.get(a.target),[c]:String(d)});const u=parseFloat(String(o[o.length-1]?.opacity??""));(u<.02||u>.98)&&i.set(a.target,{...i.get(a.target),opacity:String(u)})}const s=o.some(u=>"transform"in u||"translate"in u),l=!o.some(u=>"scale"in u||"rotate"in u||/scale|rotate|skew/.test(String(u.transform??""))),h=a.getComputedTiming().iterations===1/0;s&&l&&(h||"transitionProperty"in n)?e.add(a.target):h&&t.add(a.target)}for(const n of Ni.keys())n.ownerDocument===r&&!Wi.has(n)&&e.add(n);return{slides:e,idle:t,ends:i}}function oo(r,e){if(e.transform==="none"&&e.translate==="none")return null;const t=Pl(r);let i=r.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const n=i.getBoundingClientRect();if(n.width<160||n.height<60||n.height>t.innerHeight*.95&&n.width>t.innerWidth*.95)return null;const a=l=>l.width>n.width*.8&&l.width<n.width*1.1&&l.height<n.height*1.1,o=l=>{const[h,u]=[Math.max(...l.map(c=>c.right))-Math.min(...l.map(c=>c.left)),Math.max(...l.map(c=>c.bottom))-Math.min(...l.map(c=>c.top))];return h>n.width*1.7||u>n.height*1.7&&l.every(c=>c.height>n.height*.8)},s=l=>[...l.children].filter(h=>h.getClientRects().length&&h.getBoundingClientRect().height>20);for(const[l,h]of[[r,!0],[r.parentElement,!1]]){const u=s(l);if(u.length<2||u.length>(h?24:8)||!h&&!u.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const c=u.map(d=>d.getBoundingClientRect());if(c.every(a)&&o(c))return{window:i,slides:u}}return null}const _i=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function so(r){if(!r.mover)return r;const{box:e,ride:t}=r.mover;if(t){const o=co(r,r.mover),[s,l]=[Math.max(e.x,o.x),Math.max(e.y,o.y)];return{x:s,y:l,w:Math.max(0,Math.min(e.x+e.w,o.x+o.w)-s),h:Math.max(0,Math.min(e.y+e.h,o.y+o.h)-l)}}const i=$n(r.mover.element)??{x:0,y:0},[n,a]=[Math.max(e.x,r.x+i.x),Math.max(e.y,r.y+i.y)];return{x:n,y:a,w:Math.max(0,Math.min(e.x+e.w,r.x+i.x+r.w)-n),h:Math.max(0,Math.min(e.y+e.h,r.y+i.y+r.h)-a)}}const vg=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,xg=48,_g=24,yg=4e3,Br=new WeakSet,lo=new WeakSet,ui=new Set,Ul=3,zr=r=>r.ownerDocument.defaultView,wn=r=>zr(r).getComputedStyle(r),Hr=r=>!!r&&vg.test(`${r.getAttribute("class")??""} ${r.getAttribute("aria-roledescription")??""} ${r.getAttribute("data-slot")??""} ${r.tagName}`),Gr=r=>[...r.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function Mg(r){return lo.has(r)||Br.has(r)?!1:(lo.add(r),!0)}function wg(r){const e=r.parentElement;if(!e||ui.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=r.getBoundingClientRect();if(t.width<200||t.height<120||t.height>zr(r).innerHeight*1.1)return!1;const i=[...e.children].filter(n=>{const a=n.getBoundingClientRect();return Math.abs(a.left-t.left)<40&&Math.abs(a.top-t.top)<40&&Math.abs(a.width-t.width)<24&&Math.abs(a.height-t.height)<24});for(const n of ui)n.isConnected||ui.delete(n);return i.length<2||i.length<Gr(e).length||ui.size>=Ul||!i.every(n=>n.querySelector("img,video,picture")||n.matches("img,video,picture")||n.textContent.trim())||e.querySelector("iframe,canvas")?!1:(ui.add(e),!0)}function bg(r){const e=r.childElementCount;if(e<2||e>12||ui.size>=Ul)return!1;const t=Gr(r);if(t.length<2||t.some(o=>o.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>zr(r).innerHeight*1.1||!t.every(o=>{const s=o.getBoundingClientRect();return Math.abs(s.left-i.left)<2&&Math.abs(s.top-i.top)<2&&Math.abs(s.width-i.width)<2&&Math.abs(s.height-i.height)<2}))return!1;const n=t.map(o=>parseFloat(wn(o).opacity));if(n.filter(o=>o>.98).length!==1||n.filter(o=>o<.02).length!==t.length-1)return!1;const a=t.map(o=>o.matches("img,video,picture")||!!o.querySelector("img,video,picture"));return a.some(o=>o!==a[0])||!a[0]&&!t.every(o=>o.textContent.trim())||r.querySelector("iframe,canvas")?!1:(ui.add(r),!0)}function Dl(r){for(let e=r;e;e=e.parentElement)if(Br.has(e)||ui.has(e))return!0;return!1}function Sg(r,e,t){if(ui.has(r)||bg(r)){const y=Gr(r);if(y.length>1)return{window:r,row:r,slides:y,down:!1,native:!1,alone:!0}}const[i,n]=[e.overflowX,e.overflowY].map(y=>y!=="visible");if(!i&&!n||r.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:a,clientHeight:o,scrollWidth:s,scrollHeight:l}=r;if(a<120||o<40)return null;const h=r.getBoundingClientRect(),u=zr(r);if(h.height>u.innerHeight*1.2)return null;const c=/auto|scroll/.test(e.overflowX)&&s>a+8,d=!c&&/auto|scroll/.test(e.overflowY)&&l>o+8&&lo.has(r),f=c||d,g=f||Br.has(r),[v,p]=[h.width,h.height];let m=r;for(let y=0;y<6;y++){const T=Gr(m),x=T.filter(z=>wn(z).position!=="absolute"),M=x.length?x:T;if(!M.length)return null;const E=M.map(z=>z.getBoundingClientRect()),[w,_]=[Math.min(...E.map(z=>z.left)),Math.max(...E.map(z=>z.right))],[S,C]=[Math.min(...E.map(z=>z.top)),Math.max(...E.map(z=>z.bottom))],U=E.filter(z=>Math.min(z.bottom,E[0].bottom)-Math.max(z.top,E[0].top)>Math.min(z.height,E[0].height)*.5).length>M.length*.8,O=E.filter(z=>Math.abs(z.left-E[0].left)<24).length>M.length*.8,D=M.length>1&&U&&i&&_-w>v+8,P=M.length>1&&!D&&O&&n&&C-S>p+8;if((D||P)&&(!f||D===c)){if(M.length>xg||E.some(q=>q.width<40||q.height<24))return null;const z=E.every(q=>D?q.width>v*.8:q.height>p*.8);if(!g){if(m.getAnimations().some(ze=>ze.effect?.getComputedTiming().iterations===1/0)||z||P&&!z)return null;const q=[m,...M],te=q.some(ze=>t.has(ze)),oe=te&&q.some(ze=>ze.getAnimations().length);if(te&&!oe)return null;const Ne=q.some(ze=>{const ke=$n(ze);return!ke||Math.abs(ke.x)+Math.abs(ke.y)>1}),be=Hr(r)||Hr(m)||Hr(r.parentElement)||Hr(r.closest("[aria-roledescription]"))||/transform/.test(wn(m).willChange);if(!oe&&!Ne&&!be)return null}if(r.querySelector("iframe")||oo(m,wn(m)))return null;const H=M.map(q=>{const te=wn(q);return`${te.transform} ${te.translate} ${te.scale} ${te.rotate} ${te.opacity}`}),Q=!f&&M.length<=_g&&H.some(q=>q!==H[0]);return Br.add(r),{window:r,row:m,slides:M,down:!D,native:f,alone:Q}}const[k]=[...M].sort((z,H)=>H.scrollWidth*H.scrollHeight-z.scrollWidth*z.scrollHeight);if(M.length>1&&k.getBoundingClientRect().height<(C-S)*.7)return null;m=k}return null}function Eg(r){if($n(r))return()=>{};const{style:e}=r,t=r.getAttribute("style");for(const[i,n]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,n,"important");return()=>{t===null?r.removeAttribute("style"):r.setAttribute("style",t),e.setProperty("transition","none","important"),r.getBoundingClientRect(),t===null?r.removeAttribute("style"):r.setAttribute("style",t)}}function Tg({window:r,native:e,down:t,slides:i},n){const[a,o]=[r.getBoundingClientRect(),n.getBoundingClientRect()],s={x:o.left-a.left,y:o.top-a.top};if(ui.has(r))return s;if(!e)return t?{x:s.x,y:0}:{x:0,y:s.y};const l=Bt(r);return{x:s.x+r.scrollLeft*l,y:s.y+r.scrollTop*l}}const Rg={x:0,y:0,sx:1,sy:1,alpha:1};function ho(r){const{ride:e}=r;if(!e)return{...Rg,...r.element.isConnected&&$n(r.element)};const t=performance.now(),{live:i,window:n,ref:a,rest:o,size:s}=e;if(t-i.at<3||!a.isConnected)return i;const[l,h]=[n.getBoundingClientRect(),a.getBoundingClientRect()];if(i.at=t,!h.width||!h.height)return i.alpha=0,i;const u={x:h.left-l.left-o.x,y:h.top-l.top-o.y,sx:1,sy:1,alpha:1};if(e.alone){const[c,d]=[h.width/s.w,h.height/s.h];Math.abs(c-1)>.004&&(u.sx=c),Math.abs(d-1)>.004&&(u.sy=d);const{opacity:f,visibility:g}=wn(a);u.alpha=g==="visible"?parseFloat(f):0}return(Math.abs(u.x-i.x)+Math.abs(u.y-i.y)>.2||Math.abs(u.alpha-i.alpha)>.01||Math.abs(u.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,u)}const Ll=({ride:r})=>!!r&&performance.now()-r.moved<170&&performance.now()-r.began<yg;function co({x:r,y:e,w:t,h:i},n){const a=ho(n),o=n.ride?.slides[0]??{x:0,y:0};return{x:o.x+(r-o.x)*a.sx+a.x,y:o.y+(e-o.y)*a.sy+a.y,w:t*a.sx,h:i*a.sy}}const uo=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)};function Ol(r){let e=r;for(;e.on?.ride;)e=e.on;return e}function Ag(r,e){const t=co(Ol(r),e),{box:i}=e,[n,a]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:o,alpha:s}=ho(e);return uo(.6,.95,Math.max(0,n)*Math.max(0,a)/(t.w*t.h||1))*uo(.9,.995,o)*uo(.6,.98,s)}const Fl=(r,e)=>{const t=e.on?.top??0;return t+(r.top-t)*Ag(r,e)},Rt=new Map,kl=new WeakMap,po=new WeakSet,Cg=8,Bl=260,zl=2e4;let fo=0;const Vr=r=>fo=Math.max(fo,performance.now()+r),Hl=(r,e)=>r.width>=4&&r.height>=4&&r.height<=420&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Pg(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||po.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!Hl(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const a=n.getBoundingClientRect(),{backgroundColor:o,borderTopWidth:s,boxShadow:l}=e.getComputedStyle(n);if(!Hl(a,e)||a.height>i.height*1.25+8||l!=="none"||s!=="0px"||!/transparent|, 0\)$/.test(o))break;[t,i]=[n,a]}return t}const Wr=r=>{for(let e=r;e&&Rt.size;e=e.parentElement)if(Rt.has(e))return e;return null},Ng=r=>Rt.has(r);function Ig(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Wr(r);if(i){const l=Rt.get(i),{width:h,height:u}=i.getBoundingClientRect();return Math.abs(h-l.w)<1.5&&Math.abs(u-l.h)<1.5?(t-l.last>Bl&&l.bursts++,Object.assign(l,{dirty:!0,last:t}),"known"):(Rt.delete(i),po.add(i),"found")}if(t<fo)return null;const n=Pg(r);if(!n)return null;const{width:a,height:o}=n.getBoundingClientRect(),s=kl.get(n);if(!s)return kl.set(n,{since:t,last:t,bursts:1,w:a,h:o}),null;if(Math.abs(s.w-a)>1.5||Math.abs(s.h-o)>1.5)return s.bursts>1&&po.add(n),Object.assign(s,{w:a,h:o,last:t}),null;if(t-s.last>Bl&&Object.assign(s,{bursts:s.bursts+1,since:t}),s.last=t,s.bursts<2&&!(t-s.since>200&&e(n)))return null;if(Rt.size>=Cg){const[l]=[...Rt].sort((h,u)=>h[1].last-u[1].last)[0];if(t-Rt.get(l).last<zl/2)return null;Rt.delete(l)}for(const l of Rt.keys())n.contains(l)&&Rt.delete(l);return Rt.set(n,{dirty:!0,w:a,h:o,last:t,bursts:s.bursts}),"found"}function Ug(){for(const[r,{last:e,bursts:t}]of Rt)(!r.isConnected||t<3&&performance.now()-e>zl)&&Rt.delete(r)}function Dg(r){const e=Rt.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(Vi)}const Gl=r=>{const e=Rt.get(r);e&&(e.dirty=!0)},Yn=64,Lg=130,Og=650,Vl=4e3,Wl=900,Fg=.25,Wi=new Set,Xr=new Set,kg=.01,Xl=["transform","translate","scale","rotate","opacity","filter"],Bg=/^(transform|translate|scale|rotate|opacity)$/,ql=r=>Xl.some(e=>r.getPropertyValue(e)),zg=({style:r})=>`${r.transform}|${r.translate}|${r.scale}|${r.opacity}`;class Hg{constructor(e,t,i){this.host=e,this.top=t,this.quiet=i,this.texture.minFilter=this.texture.magFilter=1003,this.texture.generateMipmaps=!1}host;top;quiet;all=[];awake=0;latest=0;looked=0;shown=0;usual=16;seen=new WeakMap;habits=new WeakSet;texture=new Fs(new Float32Array(Yn*4*4),Yn,4,1023,1015);uniforms={uActs:{value:this.texture},uActing:{value:0}};playing=[];wake(e=1500){this.awake=Math.max(this.awake,performance.now()+e),e>1e3&&(this.latest=this.awake+4e3)}get busy(){return this.playing.length>0}get leaves(){return this.playing.some(e=>e.leaving&&e.element.isConnected)}get large(){return this.all.some(({rest:e,shots:t})=>{const i=e??t[0];return(i.r-i.l)*(i.b-i.top)>innerWidth*innerHeight*.2})}note(e){if(this.quiet||!(e instanceof HTMLElement))return;const t=performance.now(),i=zg(e),n=this.seen.get(e);if(n?.key===i)return;const a=n&&t-n.at<220?n.times+1:0,o=(n?.alone??0)+(a===1&&t>this.awake?1:0);this.seen.set(e,{key:i,at:t,times:a,alone:o}),o>1&&this.habits.add(e),a>0&&t<this.awake&&this.add(e)}enter(e){const t=performance.now();if(!(this.quiet||t>this.awake)){this.awake=Math.max(this.awake,Math.min(this.latest,t+1200));for(const i of e)if(!(!(i instanceof HTMLElement)||i===this.host||!i.isConnected))for(const n of[i,...i.querySelectorAll("[style]")]){if(!(n instanceof HTMLElement)||!ql(n.style))continue;const{opacity:a,transform:o,translate:s}=getComputedStyle(n),l=o!=="none"||s!=="none";(parseFloat(a)<.6||l&&(n.style.willChange||Gg(n)))&&this.add(n)}}}add(e){if(this.all.length>=Yn||Wi.has(e)||this.habits.has(e)||!this.fits(e))return;const t={element:e,shots:[],last:mo(),rest:null,room:null,clip:null,late:!1,delay:0,doubt:null,doubts:0,leaving:!1,done:!1,stays:!1,fresh:!0},i=this.shot(e);i&&(t.shots.push(i),this.all.push(t),Wi.add(e),this.found.push(t))}found=[];fits(e){if(e.closest('[aria-hidden="true"]')||this.host.contains(e)||e===document.body||e===document.documentElement||Dl(e)||Wr(e))return!1;const{width:t,height:i,top:n,bottom:a}=e.getBoundingClientRect();if(t*i<40||a<-innerHeight||n>innerHeight*4)return!1;const o=Re(e);if(o.display==="inline"||o.display==="contents"||oo(e,o))return!1;for(let s=e;s&&s!==document.body;s=s.parentElement){const{position:l,overflowX:h}=s===e?o:getComputedStyle(s);if(l==="fixed"||l==="sticky"||s!==e&&h!=="visible"&&s.clientWidth<innerWidth*.95&&e.scrollWidth>s.clientWidth*1.3)return!1}return!0}shot(e){if(!e.isConnected)return null;const t=e.getBoundingClientRect();if(!t.width&&!t.height)return null;const i=this.top();let n=1;for(let a=e;a&&a!==document.body;a=a.parentElement){const{opacity:o}=getComputedStyle(a);o!=="1"&&(n*=parseFloat(o))}return{t:mo(),l:t.left,r:t.right,top:t.top+i,b:t.bottom+i,alpha:n}}follow(e){const t=this.looked;if(this.looked=e,e<this.awake)for(const i of document.getAnimations()){const{target:n,pseudoElement:a}=i.effect??{};if(!(n instanceof HTMLElement)||a||Wi.has(n)||!Vi(i))continue;const{iterations:o,endTime:s}=i.effect.getComputedTiming();o===1/0||Number(s)>Vl||Number(s)<60||i.effect.getKeyframes().some(l=>Object.keys(l).some(h=>Bg.test(h)))&&this.add(n)}for(const i of this.all){const n=i.shots[i.shots.length-1],a=this.shot(i.element);if(!a){i.leaving=!0;continue}const o=a.alpha-n.alpha,s=i.shots.length>1?n.alpha-i.shots[i.shots.length-2].alpha:0;if(Math.abs(o)>.3&&o*s<0&&(i.doubt||i.last>t-1)&&!(i.doubts>3&&e-i.doubt.t>300)){i.doubts++,i.doubt??=a;continue}i.doubt=null,i.doubts=0,Math.abs(a.l-n.l)+Math.abs(a.r-n.r)+Math.abs(a.top-n.top)+Math.abs(a.b-n.b)>.05||Math.abs(a.alpha-n.alpha)>.002?(t-n.t>40&&i.shots.length>1&&i.shots.push({...n,t}),i.shots.push(a),i.last=e,i.done=i.stays=!1,i.fresh||(a.alpha<n.alpha?i.leaving||=a.alpha<i.shots[0].alpha*.6:i.leaving&&a.alpha>n.alpha+.01&&this.found.push(Object.assign(i,{leaving:!1,done:!1,stays:!1,fresh:!0,shots:[n,a],rest:null})))):i.shots.length===1&&(n.t=e),i.shots.length>400&&i.shots.splice(1,100)}}at(e,t){const{shots:i,rest:n,element:a}=e,o=i[i.length-1],s=t-e.delay;if(i.length>1&&s<o.t){let h=i.length-1;for(;h>0&&i[h-1].t>s;)h--;const[u,c]=[i[Math.max(0,h-1)],i[h]];return u===c||c.t-u.t<.1?c:Vg(u,c,Math.max(0,Math.min(1,(s-u.t)/(c.t-u.t))))}if(e.leaving)return o;const l=Wg(o,n);return l&&i.length>1&&t-e.last>Lg?null:(t-Math.max(...this.all.map(h=>h.last))<Og||a.isConnected&&a.getAnimations().some(Vi))&&t-i[0].t<Vl+e.delay?o:(l||this.habits.add(a),e.stays=!l,null)}show(e,t,i){const{playing:n}=this,a=this.texture.image.data;let o=!1;const s=e-this.shown,l=Math.max(0,s-Math.max(34,this.usual*1.6));if(s<400&&(this.usual+=(s-this.usual)*.15),this.shown=e,!l)for(const h of n)h.late&&h.shots.length>2&&(h.delay=Math.max(0,h.delay-s*Fg));if(l&&l<1e3)for(const h of n)h.late&&!h.done&&(h.delay=Math.min(Wl,h.delay+l)),h.last=Math.min(e,h.last+l);return n.forEach((h,u)=>{const c=h.rest,d=h.done?null:this.at(h,e);d||(h.done=!0);const f=(m,...y)=>a.set(y,(m*Yn+u)*4),g=d??(h.stays?h.shots[h.shots.length-1]:c),v=h.room;f(0,v.x,v.y,v.x+v.w,v.y+v.h),f(1,(g.l+g.r-c.l-c.r)/2,(g.top+g.b-c.top-c.b)/2,(g.r-g.l)/Math.max(.01,c.r-c.l),(g.b-g.top)/Math.max(.01,c.b-c.top));const{clip:p}=h;p?f(2,p.x-t,p.y+i,p.x+p.w-t,p.y+p.h+i):f(2,-1e6,-1e6,1e6,1e6),f(3,c.alpha>.01?Math.min(1,g.alpha/c.alpha):g.alpha,(c.l+c.r)/2-t,(c.top+c.b)/2+i,0)}),n.length&&n.every(h=>h.done||h.leaving&&(!h.element.isConnected||e-h.last>400))&&(o=!0),this.uniforms.uActing.value=n.length,this.texture.needsUpdate=n.length>0,o}play(e,t){const i=mo();for(const n of e)n.fresh=!1,n.delay=t?Math.min(Wl,Math.max(0,i-n.shots[0].t)):0,n.late=t;this.playing=[...this.playing.filter(n=>!e.includes(n)),...e].sort((n,a)=>n.element.compareDocumentPosition(a.element)&Node.DOCUMENT_POSITION_PRECEDING?1:-1).slice(0,Yn),this.found=this.found.filter(n=>!e.includes(n))}clear(e=this.all){const t=new Set(e);for(const{element:i}of t)Wi.delete(i),Xr.delete(i);this.all=this.all.filter(i=>!t.has(i)),this.found=this.found.filter(i=>!t.has(i)),this.playing=this.playing.filter(i=>!t.has(i)),this.playing.length||(this.uniforms.uActing.value=0)}rested(e,t=null){if(!this.all.length)return e();const i=!!t,n=t?this.all.filter(o=>t.some(s=>o.element.contains(s.element))):this.all,a=[];if(!t){Xr.clear();for(const{element:o,leaving:s}of this.all)s&&Xr.add(o)}for(const{element:o}of n){if(!o.isConnected)continue;const s=o.getAnimations().filter(c=>{const d=c.effect?.getComputedTiming();return d&&d.iterations!==1/0&&Vi(c)});for(const c of s){const d=c.currentTime;c.currentTime=i?0:Number(c.effect.getComputedTiming().endTime)-kg,a.push(()=>c.currentTime=d)}if(s.some(c=>"transitionProperty"in c)||!ql(o.style))continue;const l=o.getAttribute("style"),{style:h}=o,u=[["transition","none"]];for(const c of Xl)h.getPropertyValue(c)&&u.push([c,c==="opacity"?"1":"none"]);for(const[c,d]of u)h.setProperty(c,d,"important");a.push(()=>{const c=()=>l===null?o.removeAttribute("style"):o.setAttribute("style",l);c(),h.setProperty("transition","none","important"),o.getBoundingClientRect(),c()})}try{const o=e();for(const s of t??this.all)s.rest||(s.rest=this.shot(s.element),s.clip=this.clipOf(s.element));return o}finally{for(const o of a)o()}}clipOf(e){let t=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){const{overflowX:n,overflowY:a}=getComputedStyle(i);if(n==="visible"&&a==="visible")continue;const o=i.getBoundingClientRect();if(o.width>innerWidth*.97)continue;const s=t??{l:-1e6,t:-1e6,r:1e6,b:1e6},l=this.top();n!=="visible"&&([s.l,s.r]=[Math.max(s.l,o.left),Math.min(s.r,o.right)]),a!=="visible"&&([s.t,s.b]=[Math.max(s.t,o.top+l),Math.min(s.b,o.bottom+l)]),t=s}return t&&{x:t.l,y:t.t,w:t.r-t.l,h:t.b-t.t}}dispose(){this.clear(),this.texture.dispose()}}const Gg=r=>{const{left:e,right:t}=r.getBoundingClientRect();return e>=innerWidth*.98||t<=innerWidth*.02},mo=()=>Number(document.timeline.currentTime??performance.now()),Vg=(r,e,t)=>({t:r.t+(e.t-r.t)*t,l:r.l+(e.l-r.l)*t,r:r.r+(e.r-r.r)*t,top:r.top+(e.top-r.top)*t,b:r.b+(e.b-r.b)*t,alpha:r.alpha+(e.alpha-r.alpha)*t}),Wg=(r,e)=>Math.abs(r.l-e.l)+Math.abs(r.r-e.r)+Math.abs(r.top-e.top)+Math.abs(r.b-e.b)<1.5&&Math.abs(r.alpha-e.alpha)<.02,Kn=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),qt=(r,e,t)=>{const i=Kn((r-e)/(t-e));return i*i*(3-2*i)},Xg=([r,e,t])=>r+e+t>1.5,jl=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},qg=(r,e,t)=>{const{a:i,b:n}=jl(r,e),a=(o,s,l,h)=>(1-t)**3*o+3*(1-t)**2*t*s+3*(1-t)*t*t*l+t**3*h;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class jg{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];hush=0;leave(){this.hush=performance.now()+700,this.picked=-1}ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,o=Math.min(2,window.devicePixelRatio||1),[s,l]=[Math.round(n.width*o),Math.round(n.height*o)];(t.width!==s||t.height!==l)&&(t.width=s,t.height=l),i.setTransform(o,0,0,o,0,0),i.clearRect(0,0,n.width,n.height);const h=qt(a,.55,1);h<=0||(this.measures(e,h),this.passed=[],this.wires(e,h),this.areas=[],n.width>=1024&&this.notes(e,h),this.parts.progress&&this.progress(e,h),this.parts.rulers&&this.rulers(e,h))}fade(e,t){return qt(e,-10,t*.08)*(1-qt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},o){const{g:s}=this,l=e.width/2+e.gutter,h=t.project(l+25,a.y-i);this.head=h.y;const u=!this.areas.some(g=>g.note.side>0&&h.y>g.y-14&&h.y<g.y+g.h+14),c=h.x<n.width-44;this.readout+=((u&&c?1:0)-this.readout)*.16,this.inset+=((c?0:1)-this.inset)*.16,s.font=`500 ${Kn(12.5*h.scale,10,16)}px ${this.mono}`,s.textBaseline="middle";const d=.95*o*qt(h.y,-10,24)*(1-qt(h.y,n.height*.95,n.height)),f=`${Math.round(a.done*100)}%`;for(const[g,v,p]of[[this.readout,"left",h.x],[this.inset,"right",t.project(l-22,a.y-i).x]]){if(g<.01)continue;s.textAlign=v;const m=v==="right"&&Xg(e.ground)?"20,20,24":"255,255,255";s.fillStyle=`rgba(${m},${d*g})`,s.fillText(f,p,h.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:o}=this,s=e.width/2+e.gutter;o.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let h=l;h<=Math.min(e.height,i+t.bottom);h+=500)for(const u of[-1,1]){const c=t.project(u*(s+25),h-i);if(this.areas.some(v=>v.note.side===u&&c.y>v.y-12&&c.y<v.y+v.h+12)||u>0&&Math.abs(c.y-this.head)<20)continue;o.font=`${Kn(11.5*c.scale,8,15)}px ${this.mono}`;const d=o.measureText(String(h)).width+4;if(u<0?c.x<d:c.x>n.width-d)continue;const f=this.dots,g=u<0?this.free(`${h}`,c.x-d,c.y-7,d,14)*(f.length&&c.x-d<f[0].x+12&&c.y>f[0].y-16&&c.y<f[f.length-1].y+16?0:1):1;o.textAlign=u<0?"right":"left",o.fillStyle=`rgba(255,255,255,${.5*g*a*this.fade(c.y,n.height)})`,o.fillText(String(h),c.x,c.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},o){const{g:s}=this;s.textBaseline="middle";for(const l of e){const h=a.shown[l.thing]??1,u=l.y-i;if(u<t.top-100||u>t.bottom+100)continue;const c=t.project(l.x,u,l.h),d=this.fade(c.y,n.height)*(1-qt(u,t.bottom*.45,t.bottom*.8));d<=.01||c.x<56||c.x>n.width-56||(s.font=`${Kn(12*c.scale,8.5,14)}px ${this.mono}`,s.textAlign=l.align<0?"right":l.align>0?"left":"center",s.fillStyle=`rgba(255,255,255,${.62*o*d*h*h})`,s.fillText(l.text,c.x,c.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:o,things:s,acting:l},h){const{g:u,dots:c}=this,d=e.sections[0]?.y??0,f=d+(i-n+t.current-d)*qt(o.done,0,.07),g=f+Math.max(0,e.height-f)*qt(o.done,.8,1);let v=0;if(e.sections.forEach((E,w)=>{E.y<=g&&(v=w)}),e.sections[this.picked]&&(v=this.picked),v!==this.active&&(this.active=v,this.onActive(v)),s.wire=[],!c.length)return;l&&this.hush&&(this.hush=Math.max(this.hush,performance.now()+60));const p=this.hush>performance.now();p||(this.hush=0),e.sections.forEach((E,w)=>{this.strength[w]=(this.strength[w]??0)+((w===v&&!p?1:0)-(this.strength[w]??0))*(p?.3:.12)});const m=-(e.width/2+e.gutter),y=performance.now(),T=1-Math.exp(-Math.min(50,y-this.last)/110);this.last=y;const x=e.sections.map(E=>({targets:this.settled(E,y,T)})).flatMap(({targets:E},w)=>E.map(_=>({target:_,i:w}))).flatMap(({target:E,i:w})=>{const _=c[w],S=this.strength[w];if(!_||S<.01)return[];const C=E.y-i;if(C<t.top||C>t.bottom)return[];const U=t.project(E.x,C,E.h),O=E.x-m>170?t.project(m,C,E.h):U,D=S*h*qt(U.y,-10,50)*(1-qt(U.y,a.height*.8,a.height*.95))*qt(O.x-_.x,16,60);return D<=.01?[]:[{dot:_,rim:O,p:U,alpha:D,lit:S,pale:E.pale}]});for(const{dot:E,rim:w,alpha:_,lit:S}of x){if(_<.05)continue;const C=Array.from({length:33},(U,O)=>qg(E,w,O/32));this.passed.push(...C),S>.4&&s.wire.push(...C)}const M=[{ink:"255,255,255"}];if(x.some(E=>E.pale)){const E=new Path2D,[w,_]=[t.top,t.bottom];for(let C=0;C<=40;C++){const U=t.project(m,w+(_-w)*C/40);E.lineTo(U.x,U.y)}E.lineTo(a.width,a.height*2),E.lineTo(a.width,-a.height);const S=new Path2D(E);S.rect(-a.width,-a.height*4,a.width*4,a.height*12),M[0].area=S,M.push({ink:"20,20,24",area:E,pale:!0},{ink:"255,255,255",area:E,pale:!1})}for(const{ink:E,area:w,pale:_}of M){u.save(),w&&u.clip(w,"evenodd"),u.lineWidth=1;for(const{dot:S,rim:C,p:U,alpha:O,lit:D,pale:P}of x){if(_!==void 0&&_!==P)continue;const{a:k,b:z}=jl(S,C);u.strokeStyle=`rgba(${E},${.55*O})`;const H=Math.hypot(U.x-S.x,U.y-S.y)*1.3;u.setLineDash(D>.985?[]:[H*D,H*2]),u.beginPath(),u.moveTo(S.x,S.y),u.bezierCurveTo(k.x,k.y,z.x,z.y,C.x,C.y),u.lineTo(U.x,U.y),u.stroke(),u.setLineDash([]),u.fillStyle=`rgba(${E},${O})`,u.beginPath(),u.arc(U.x,U.y,2.2*D,0,6.2832),u.fill()}u.restore()}}settled({name:e,targets:t},i,n){const a=this.ends.get(e);if(!t.length&&a&&i-a.since<900)return a.at;const o=a?.at.length===t.length,s=t.map((l,h)=>{const u=o?a.at[h]:void 0;if(!u||Math.abs(u.y-l.y)>700)return{...l};const c=(d,f)=>Math.abs(f-d)<.3?f:d+(f-d)*n;return{x:c(u.x,l.x),y:c(u.y,l.y),h:c(u.h,l.h),pale:l.pale}});return this.ends.set(e,{at:s,since:i}),s}free(e,t,i,n,a){const o=this.passed.some(h=>h.x>t-8&&h.x<t+n+8&&h.y>i-6&&h.y<i+a+6),s=this.room.get(e)??(o?0:1),l=s+((o?0:1)-s)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:n,hit:a},o){const{g:s}=this,l=e.width/2+e.gutter;s.textBaseline="alphabetic";for(const h of e.notes){const u=h.y-i;if(u<t.top||u>t.bottom)continue;const c=t.project(h.x,u,h.h),{side:d}=h,f=Kn(17*c.scale,11,21),g=20*c.scale,v=c.y-g,p=t.project(d*l,u).x+d*22*c.scale;s.font=`500 ${f}px ${this.sans}`;const m=s.measureText(h.text).width,y=d<0?p-m-200:n.width-24-p-m,T=o*this.fade(c.y,n.height)*qt(y,-6,14)*(d<0?this.free(`${h.text} ${h.y}`,p-m,v-f*1.7,m,f*1.7+4):1);if(T<=.01)continue;const x=a.link===h.link?1:0,M=s.createLinearGradient(p,0,p+d*(m+40),0);M.addColorStop(0,`rgba(3,3,4,${.92*T})`),M.addColorStop(.75,`rgba(3,3,4,${.92*T})`),M.addColorStop(1,"rgba(3,3,4,0)"),s.fillStyle=M,s.fillRect(d<0?p-m-40:p,v-f*1.7,m+40,f*1.7),s.strokeStyle=`rgba(255,255,255,${(.42+.4*x)*T})`,s.lineWidth=1,s.beginPath(),s.moveTo(c.x,c.y),s.lineTo(c.x+d*g,v),s.lineTo(p+d*(m+6),v),s.stroke(),s.fillStyle=`rgba(255,255,255,${T})`,s.beginPath(),s.arc(c.x,c.y,2,0,6.2832),s.fill(),s.textAlign=d<0?"right":"left",s.fillText(h.text,p,v-f*.45),this.areas.push({note:h,x:d<0?p-m:p,y:v-f*1.7,w:m,h:f*2.1})}}}const bn=new WeakMap,Xi=new WeakSet,go=new WeakMap,$g=9e3,Yg=r=>performance.now()-(go.get(r)??-1e6)<$g,Kg=r=>[r,...r.children].some(e=>Xi.has(e)),Jg=r=>{const e=vo.get(r);return bn.get(r)??(e&&Jn(r)?e:r)},Zg=420,Qg=6e3,e0=[90,700,1600,3200];let yi=null;function $l(r,e){if(e.every((i,n)=>n%4!==3||i===0))return!0;if(r.tagName!=="CANVAS"||!e.every((i,n)=>i===(n%4===3?255:0)))return!1;const t=r;try{return t.getContext("2d")?!1:!(t.getContext("webgl2")??t.getContext("webgl"))?.getContextAttributes()?.preserveDrawingBuffer}catch{return!1}}function Jn(r){yi??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),yi.clearRect(0,0,24,24);try{return yi.drawImage(r,0,0,24,24),$l(r,yi.getImageData(0,0,24,24).data)}catch{return!1}}const vo=new WeakMap;function t0(r,e){const t=r.width*r.height;if(!t||bn.has(r)||Xi.has(r))return r;const i=vo.get(r);if(!e)return i&&Jn(r)?i:r;if(t>4e6||Jn(r))return r;const n=i&&i.width===r.width&&i.height===r.height?i:Object.assign(document.createElement("canvas"),{width:r.width,height:r.height}),a=n.getContext("2d");return a.clearRect(0,0,n.width,n.height),a.drawImage(r,0,0),vo.set(r,n),r}const Yl=new WeakMap;function i0(r,e){if(!r.width||!r.height||!r.isConnected)return!1;yi??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),yi.clearRect(0,0,24,24);let t;try{yi.drawImage(r,0,0,24,24),{data:t}=yi.getImageData(0,0,24,24)}catch{return yi=null,!1}if($l(r,t))return!1;const i=String.fromCharCode(...t);if(Yl.get(r)===i&&!e)return!1;Yl.set(r,i);const n=bn.get(r)??(Xi.has(r)||go.has(r)?document.createElement("canvas"):null);if(n){(n.width!==r.width||n.height!==r.height)&&([n.width,n.height]=[r.width,r.height]);const a=n.getContext("2d");a.clearRect(0,0,n.width,n.height),a.drawImage(r,0,0),bn.set(r,n)}return!0}function n0(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||bn.has(t)||Xi.has(t)||Yg(t))return;Xi.add(t);const i=t;return!i.width||!i.height||!Jn(i)?void Xi.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let o=!1;const s=[i,i.parentElement].filter(p=>p!==null),l=s.map(p=>p.getAttribute("style")),h=()=>s.forEach((p,m)=>l[m]===null?p.removeAttribute("style"):p.setAttribute("style",l[m])),u=()=>{o||(o=!0,Xi.delete(i),f.disconnect(),h(),n())};let c=!0;const d=()=>{if(o||Jn(i))return;const p=document.createElement("canvas");[p.width,p.height]=[i.width,i.height],p.getContext("2d").drawImage(i,0,0),bn.set(i,p),c||e(i),u()},f=new a.ResizeObserver(()=>{d(),a.requestAnimationFrame(d)});s.forEach(p=>f.observe(p));const g=()=>{o||a.requestAnimationFrame(()=>{d(),setTimeout(g)})};g();const v=()=>{if(!o){a.dispatchEvent(new a.Event("resize"));for(const p of s)p!==i&&(p.style.width=`${p.getBoundingClientRect().width-1}px`);setTimeout(()=>!o&&h(),90)}};for(const p of e0)setTimeout(v,p);setTimeout(()=>{c=!1,n()},Zg),setTimeout(()=>{o||go.set(i,performance.now()),u()},Qg)})}))}const qr=new WeakMap,Kl=(r,e)=>{const[t,i]=[r.x+r.w/2,r.y+r.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},jr=(r,e)=>Math.abs(r.w-e.w)<8&&Math.abs(r.h-e.h)<8,r0=(r,e)=>{const[t,i]=[Math.max(r.y,...r.clips.map(o=>o.y)),Math.max(r.x,...r.clips.map(o=>o.x))],[n,a]=[Math.min(r.y+r.h,...r.clips.map(o=>o.y+o.h)),Math.min(r.x+r.w,...r.clips.map(o=>o.x+o.w))];return n-t>e.h*1.6||a-i>e.w*1.6},a0=(r,e)=>{const t=r.mover?.element??r.element;return!t||e.contains(t)||t.contains(e)},o0=(r,e)=>Kl(r,e)&&!r0(r,e)&&!jr(r,e)&&r.clips.every(t=>t.x<r.x+r.w&&t.x+t.w>r.x&&t.y<Math.min(r.y+r.h,e.y+e.h)&&t.y+t.h>Math.max(r.y,e.y));function Jl(r,e,t){if(!e&&!t)return r;const i=a=>({...a,x:a.x+e,y:a.y+t}),n={...i(r),clips:r.clips.map(i),masks:r.masks?.map(i)};return n.kind==="text"&&(n.over&&=i(n.over),n.baseline+=t,n.lines=n.lines.map(a=>({...a,y:a.y+t}))),n}function s0(r){const e=r.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=m=>{for(;m;m=m.on)if(m===t)return!0;return!1},n=r.ops.filter(m=>o0(m,t)&&a0(m,t.element)),a=r.solids.filter(m=>m!==t&&i(m)),o=r.cuts.filter(m=>i(m.on)),s=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:n.flatMap(m=>m.mover?.again?m.mover.ops:m.mover?[]:[m]),solids:a,cuts:o,bare:0}),l=qr.get(t.element),h=performance.now(),u=n.reduce((m,y)=>m+(y.mover?y.mover.ops.length:1),0)+a.length+o.length;if(u&&(!l||!jr(l,t)||u>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){qr.set(t.element,s());continue}if(!l||!jr(l,t))continue;const c=t.element.getBoundingClientRect();if(!(c.bottom>0&&c.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(h-(l.bare||=h)>1200){u?qr.set(t.element,s()):qr.delete(t.element);continue}if(u){const[m,y,T]=[new Set(n),new Set(a),new Set(o)];r.ops=r.ops.filter(x=>!m.has(x)),r.solids=r.solids.filter(x=>!y.has(x)),r.cuts=r.cuts.filter(x=>!T.has(x))}const[d,f]=[t.x-l.x,t.y-l.y],g=new Map;for(const m of l.solids)g.set(m,{...m,x:m.x+d,y:m.y+f,cy:m.cy+f,link:t.link});for(const m of g.values())m&&(m.on=g.get(m.on)??t);let v=-1;r.ops.forEach((m,y)=>{Kl(m,t)&&jr(m,t)&&(v=y)});const p=new Map(l.ops.map(m=>[m,Jl(m,d,f)]));r.ops.splice(v+1||r.ops.length,0,...p.values()),r.solids.push(...g.values()),r.cuts.push(...l.cuts.map(m=>({...m,op:p.get(m.op)??Jl(m.op,d,f),cy:m.cy+f,link:t.link,on:g.get(m.on)??t})))}}const Zl=({ops:r,solids:e})=>r.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(n=>t.x>=n.x-1&&t.y>=n.y-1&&t.x+t.w<=n.x+n.w+1&&t.y+t.h<=n.y+n.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(n=>n.top))}]}),$r=new WeakMap,Yr=new WeakSet,l0=r=>$r.get(r),h0=r=>Yr.has(r),c0=(r,{w:e,h:t})=>r.ownerDocument===document&&"showPopover"in r&&!r.hasAttribute("popover")&&e>=160&&t>=90,u0=r=>1-(1-r)**3,Ql=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},eh=r=>1-Ql(-.05,.17,r)*(1+(.78-1)*Ql(.72,1.05,r)),d0=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${eh(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,p0=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${(1-eh(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function th(r,e,t,[i,n,a,o]){const[s,l,h,u]=[n.x-a.x,o.x-a.x,n.y-a.y,o.y-a.y],[c,d]=[i.x-n.x+a.x-o.x,i.y-n.y+a.y-o.y],f=s*u-l*h||1e-9,g=(c*u-l*d)/f,v=(s*d-c*h)/f,[p,m,y]=[(n.x-i.x+g*n.x)/r,(n.y-i.y+g*n.y)/r,g/r],[T,x,M]=[(o.x-i.x+v*o.x)/t,(o.y-i.y+v*o.y)/t,v/t];return`matrix3d(${[p,m,0,y,T,x,0,M,0,0,1,0,i.x-T*e,i.y-x*e,0,1-M*e].map(E=>E.toFixed(9)).join(",")})`}class f0{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(Yr.has(e.target)||$r.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>$r.has(i))}set(e,t,i){const{style:n}=e.frame,a=e.ours.get(t);a?a.mine=i:e.ours.set(t,{value:n.getPropertyValue(t),priority:n.getPropertyPriority(t),mine:i}),n.setProperty(t,i,"important"),e.ours.get(t).mine=n.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[n,a]=[e.offsetWidth,e.offsetHeight],o=document.createElement("div");for(const u of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])o.style.setProperty(u,i.getPropertyValue(u));Object.assign(o.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${n}px`,height:`${a}px`,maxWidth:"100%",pointerEvents:"none"}),o.setAttribute("aria-hidden","true");const s=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(u=>[u,i.getPropertyValue(u)]),l={frame:e,place:o,box:t,w:n,h:a,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};$r.set(o,e),Yr.add(e);for(const[u,c]of s)c&&this.set(l,u,c);const h={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${n}px`,height:`${a}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[u,c]of Object.entries(h))this.set(l,u,c);e.after(o),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:n,ours:a,watch:o}=e;o.disconnect(),n.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[s,{value:l,priority:h,mine:u}]of a)t.style.getPropertyValue(s)!==u||!t.style.getPropertyPriority(s)||(l?t.style.setProperty(s,l,h):t.style.removeProperty(s));i.remove(),Yr.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:n,seen:a}]of this.panes)if(!(a<.5||n.length<4)&&n.every((o,s)=>(n[(s+1)%4].x-o.x)*(t-o.y)-(n[(s+1)%4].y-o.y)*(e-o.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const n=this.fit(i,t);i.h*n>t.height-88&&this.set(i,"height",`${(t.height-88)/n}px`)}fit({w:e,h:t},i){const n=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(n,(i.height-150)/t),i.width<768?n:Math.min(n,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:n,view:a},o){const s=performance.now(),l=Math.min(50,s-this.last);if(this.last=s,!o.length&&!this.panes.size)return;const h=new Map(o.map(u=>[u.frame,u]));for(const u of[...this.panes.values()])(!u.frame.isConnected||!u.place.isConnected||!h.has(u.frame))&&(this.front===u&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(u));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[u,{box:c,h:d}]of h){n===1&&!this.panes.has(u)&&u.isConnected&&this.lift(u,c);const f=this.panes.get(u);if(!f)continue;f.box=c;const g=this.front===f,v=Math.max(c.y,i+t.top-60),p=Math.min(c.y+c.h,i+t.bottom+60),m=p-v>8,y=g||m&&n>.98?1:0;if(f.seen=this.reduced?y:y>f.seen?Math.min(1,f.seen+l/260):n<1?Math.max(0,f.seen-l/120):y,this.set(f,"opacity",f.seen.toFixed(3)),this.set(f,"visibility",f.seen>0?"visible":"hidden"),f.veil.style.visibility=f.seen>0&&!g?"visible":"hidden",!m&&!g)continue;const[T,x]=m?[v,p]:[c.y,c.y+c.h],M=(S,C)=>t.project(S-e.width/2,C-i,d);let E=[M(c.x,T),M(c.x+c.w,T),M(c.x+c.w,x),M(c.x,x)];const[w,_]=[(T-c.y)/c.h*f.h,(x-T)/c.h*f.h];if(g){const S=this.fit(f,a),[C,U]=[(a.width-f.w*S)/2,Math.max(72,(a.height-f.h*S)/2+22)],O=[[0,w],[f.w,w],[f.w,w+_],[0,w+_]],D=u0(this.near);E=E.map((P,k)=>({x:P.x+(C+O[k][0]*S-P.x)*D,y:P.y+(U+O[k][1]*S-P.y)*D}))}f.quad=E,this.set(f,"transform",th(f.w,w,_,E)),f.veil.style.clipPath=`polygon(${E.map(S=>`${S.x.toFixed(1)}px ${S.y.toFixed(1)}px`).join(",")})`,f.veil.style.opacity=f.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const Kr=new Map,Jr=new Set;function xo(r){if(!Kr.has(r)){Kr.set(r,null);const e=m0(r).then(t=>{Kr.set(r,t)},()=>{});Jr.add(e),e.finally(()=>Jr.delete(e))}return Kr.get(r)}async function ih(r){return Jr.size?(await Promise.race([Promise.all(Jr),new Promise(e=>setTimeout(e,r))]),!0):!1}async function m0(r){const e=await fetch(r,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,n)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=n,a.readAsDataURL(t)})}const g0="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class v0{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const o of i.querySelectorAll(n))this.raised.set(o,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",o=i>=34&&[...e.childNodes].some(s=>s.nodeType===3&&s.data.trim().length>1);return!n&&!(a&&i>=15||o)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches(g0)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const o=this.guess(e,t,i,n,a);if(!o||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let s=0;for(let l=a;l;l=l.on)s++;return s>2?null:[o[0],o[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:o},s){const{w:l,h}=i,u=n||a||o,c=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(h>640||c||l<10||h<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||h<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,h)*.4||t.borderTopLeftRadius==="50%"?7:s?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?u?["field",3]:null:!u||t.display==="inline"?null:d&&h<=84&&l<=460?["button",h<26?3:5]:h<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(f=>f.nodeType===3&&f.data.trim().length>2)?null:["tag",3]:l<=96&&h<=96?Math.abs(l-h)<16?["tile",4]:null:l>=90&&h>=40?l/h>24?null:["card",s?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const ii=[0,0,0,0],Zn="dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]",x0="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",_0='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',_o="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",ct=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function ni(r){const e=[];let t=0,i=0,n="";for(let a=0;a<r.length;a++){const o=r[a];o==="\\"?a++:n?n=o===n?"":n:o==='"'||o==="'"?n=o:o==="("?t++:o===")"?t--:o===","&&!t&&(e.push(r.slice(i,a).trim()),i=a+1)}return e.push(r.slice(i).trim()),e}const Zr=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,Qr=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function nh(r,e){const t=r&&(r.on?Le.doc.querySelector(r.on):Le.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),Le.doc.adoptedStyleSheets=[...Le.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),Re(t).color,Le.doc.adoptedStyleSheets=Le.doc.adoptedStyleSheets.filter(a=>a!==n)}}const Lt={at:null};function y0(r,e,t){const i=Math.min(...r.map(c=>c.reach.from)),n=Math.max(...r.map(c=>c.reach.to)),a=r.some(c=>c.anchor()),o=Math.abs(i+n-e)/2,s=!a&&o<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(s-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(s-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(s-i,n-s)+40)*2)),h=Math.round(a?s-l/2:Math.min(e-l,Math.max(0,s-l/2)));if(a||Lt.at?.view!==e)return{left:h,width:l};if(Lt.at.loose&&l<Lt.at.width*.94)return{left:h,width:l};if(!a&&o<e*.12){const c=Math.max(l/2,e/2-Lt.at.left,Lt.at.left+Lt.at.width-e/2);return{left:Math.round(e/2-c),width:Math.round(c*2)}}const u=Math.min(h,Lt.at.left);return{left:u,width:Math.max(h+l,Lt.at.left+Lt.at.width)-u}}function M0(r,e){const t=[],i=new Map;Ug();for(const f of r){ir(f.doc);const{dark:g}=f.settings,v=gg(f.doc),p=nh(g,()=>{const m=f.first?S0(f.scroller):null,y=w0(f.scroller).filter(x=>x!==m?.hung),T=ch(y,m,f.scroller);try{const x=new is(f,e,v);return i.set(x,y),x.lane=m,x.collect()?x:null}finally{T()}});if(p)t.push(p);else if(f.first)return null}const n=r[0].scroller.width,{left:a,width:o}=y0(t,n,r[0].settings.width);let s=0;const l=t.map(f=>{ir(f.source.doc);const g=ch(i.get(f),f.lane,f.source.scroller);try{const v=f.finish(o,a,s);return s=v.to,v}finally{g()}}),h=f=>l.flatMap(g=>g[f]),u=[];for(const f of l){const g=u.length;u.push(...f.links);const v=f.ops.flatMap(({mover:p})=>p?.ride?[...p.ride.solids,...p.ride.cuts]:[]);for(const p of[...f.solids,...f.cuts,...f.notes,...v])p.link>=0&&(p.link+=g)}const c={ops:h("ops"),solids:h("solids"),cuts:h("cuts")};s0(c);let d=h("sections");for(;d.length>16;)d=d.filter((f,g)=>g%3!==2);return{left:a+t[0].anchor(),width:o,height:s,gutter:n>=768?24:8,parts:l.map(({from:f,to:g,background:v,doc:p,shift:m})=>({from:f,to:g,background:v,doc:p,shift:m})),background:l[0].background,ground:l[0].ground,...c,links:u,sections:d,notes:h("notes"),find:f=>{for(const g of l){const v=g.find(f);if(v)return v}return null},remarks:h("remarks"),scene:l.some(f=>f.scene)}}let ea=[];function w0(r){ea=[];const e=r.top<1;return[...r.root.querySelectorAll("*")].filter(t=>{const i=Re(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")&&!(b0(t,r)&&ea.push(t))})}function b0(r,e){const t=r.getBoundingClientRect();if(t.height<e.view*.7||t.width<e.width*.6)return!1;const i=r.parentElement.getBoundingClientRect().height;return i<t.height+e.view*1.2?!1:[...r.parentElement.children].filter(n=>n!==r&&!/absolute|fixed/.test(Re(n).position)).reduce((n,a)=>n+a.getBoundingClientRect().height,t.height)<i*.6}const yo=new Set,Qn=new WeakMap;let rh=0;const er=new Set;let Sn=null;const ah=new WeakMap,oh=72;function S0(r){const{width:e,view:t}=r;if(r.inner)return null;const{documentElement:i,body:n}=r.root.ownerDocument,a=r.most<t*.3&&i.scrollWidth>e*1.8&&![i,n].some(s=>/hidden|clip/.test(Re(s).overflowX));if(!a&&r.most<t*1.2)return null;const o=ah.get(r.root);if(o&&o.hung.isConnected&&o.panels.every(s=>s.isConnected))return o;for(const s of a?[n]:r.root.querySelectorAll("*")){const{position:l}=Re(s);if(!a&&l!=="fixed"&&l!=="sticky")continue;const h=[...s.querySelectorAll("div,section,article,li,a,main,figure")].flatMap(x=>{const M=x.getBoundingClientRect();return M.width<e*.3||M.height<t*(a?.15:.4)||M.width>e*1.02||M.height>t*1.02||En(x)?[]:[{one:x,box:M,left:Math.round(M.left)}]}),u=(x,M)=>Math.abs(x.width-M.width)<=M.width*.1&&Math.abs(x.height-M.height)<=M.height*.1&&Math.abs(x.top-M.top)<=4,c=x=>new Set(h.filter(({box:M})=>u(M,x)).map(({left:M})=>M)).size;let[d,f]=[null,0];for(const{box:x}of h.slice(0,40))c(x)>f&&([d,f]=[x,c(x)]);if(!d||f<3)continue;const g=h.filter(({box:x})=>u(x,d)),v=new Map;for(const{one:x,left:M}of g)!v.has(M)&&!g.some(E=>E.left!==M&&x.contains(E.one))&&v.set(M,x);const p=[...v].sort(([x],[M])=>x-M).map(([,x])=>x);if(p.length<3)continue;const m=p.slice(1).map((x,M)=>x.getBoundingClientRect().left-p[M].getBoundingClientRect().left);if(m.some(x=>x<d.width*.9||x>d.width*1.6)||Math.max(...m)*p.length<e*1.8)continue;const y=(r.root.textContent??"").length-(s.textContent??"").length;if(l==="fixed"&&y>(s.textContent??"").length+400||l==="sticky"&&(s.parentElement?.getBoundingClientRect().height??0)<r.height*.7)continue;const T={hung:s,panels:p,to:0};return ah.set(r.root,T),T}return null}function E0(r,e){const t=[],i=r.panels[0].getBoundingClientRect().width/(r.panels[0].offsetWidth*Bt(r.panels[0])||1),n=r.panels[0].offsetWidth*Bt(r.panels[0])<=e.width*1.02,a=n?1:i||1;if(n&&Math.abs(i-1)>.002&&i>.05){const l=r.hung.getAttribute("style");r.hung.style.setProperty("scale",String(1/i),"important"),t.push(()=>l===null?r.hung.removeAttribute("style"):r.hung.setAttribute("style",l))}const o=r.panels[0].getBoundingClientRect();let s=Math.max(oh,Math.min(o.top,160));return r.panels.forEach(l=>{const h=l.getAttribute("style");l.style.setProperty("translate","none","important");const u=l.getBoundingClientRect(),c=Math.max(0,...[...l.children].map(d=>d.getBoundingClientRect()).filter(d=>d.width).map(d=>u.top-d.top));s+=c,l.style.setProperty("translate",`${((e.width-u.width)/2-u.left)/a}px ${(s-e.top-u.top)/a}px`,"important"),s+=u.height+oh,t.push(()=>h===null?l.removeAttribute("style"):l.setAttribute("style",h))}),r.to=s,()=>t.forEach(l=>l())}function T0(r){const e=[];for(const t of r){yo.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{yo.clear(),e.forEach(t=>t())}}const sh=new WeakMap;function R0(r){const e=tr.get(r.root.ownerDocument);if(!e?.isConnected)return null;const t=[e,...e.querySelectorAll("*")].slice(0,600);for(let o=e.parentElement;o;o=o.parentElement)t.push(o);if(r.top<8)return void sh.set(e,new Map(t.map(o=>[o,o.getAttribute("style")])));const i=sh.get(e);if(!i)return null;const n=(o,s)=>s===null?o.removeAttribute("style"):o.setAttribute("style",s),a=t.flatMap(o=>{const s=o.getAttribute("style");return i.has(o)&&i.get(o)!==s?[[o,s]]:[]});for(const[o]of a)n(o,i.get(o));return()=>a.forEach(([o,s])=>n(o,s))}function lh(r){for(const t of er)t.isConnected||er.delete(t);const e=r.root.ownerDocument.getAnimations().flatMap(({timeline:t,effect:i})=>t&&!(t instanceof DocumentTimeline)&&i?.target||[]);for(const t of new Set([...er,...e,...r.root.querySelectorAll('[style*="opacity"]')])){const{top:i,bottom:n,height:a}=t.getBoundingClientRect();a>4&&n>0&&i<r.view&&parseFloat(getComputedStyle(t).opacity)>=.95&&Qn.set(t,++rh)}for(const t of new Set([...e,...r.root.querySelectorAll('[style*="translate"],[style*="matrix"]')])){const i=t.getBoundingClientRect();if(i.height<40||i.width<40||i.bottom<-r.view||i.top>r.view*2)continue;const n=hh(t,i);n!==null&&n>=(Mo.get(t)?.shown??.6)&&Mo.set(t,{shown:n,x:i.left,y:i.top+r.top})}}const Mo=new WeakMap;function hh(r,e){for(let t=r.parentElement,i=0;t&&i<5&&t!==t.ownerDocument.body;t=t.parentElement,i++){if(!/hidden|clip/.test(Re(t).overflowY))continue;const n=t.getBoundingClientRect();return n.height<40?null:Math.max(0,Math.min(e.bottom,n.bottom)-Math.max(e.top,n.top))/Math.min(e.height,n.height)}return null}function ch(r,e,t){const i=T0(r),n=e&&E0(e,t),a=R0(t),o=A0(t);return Sn=e,()=>{Sn=null,o?.(),a?.(),n?.(),i()}}const ta=40,uh=new WeakSet,wo=new Set;function A0(r){if(r.top<8)return null;const e=i=>getComputedStyle(i).visibility==="hidden"||parseFloat(getComputedStyle(i).opacity)<.95,t=[...wo].filter(i=>i.isConnected&&r.root.ownerDocument===i.ownerDocument||(wo.delete(i),!1)).filter(e).map(i=>{const n=i.getAttribute("style");i.style.setProperty("transition","none","important");const a=i.getAttribute("style");return i.style.setProperty("opacity","1","important"),i.style.setProperty("visibility","visible","important"),()=>{i.setAttribute("style",a),getComputedStyle(i).opacity,n===null?i.removeAttribute("style"):i.setAttribute("style",n)}});return()=>t.forEach(i=>i())}const qi=new WeakMap;class jt{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const C0=6,ia={most:110,kept:84,titleMost:52,titleKept:36},dh=new WeakMap;function ph(r){const e=r.root.ownerDocument,t=dh.get(e);if(t!==void 0&&(!t||t.isConnected))return t;let i=null;if(!r.inner&&r.most>200){const n=s=>s.matches("script,style,template,noscript")?0:s.childElementCount?[...s.children].reduce((l,h)=>l+n(h),0):s.textContent.trim().length,a=n(e.body);let o=[...e.body.children];for(let s=0;s<6&&a>80&&!i&&o.length;s++)o=o.filter(l=>n(l)>a*.7),i=o.find(l=>{const{width:h,height:u,top:c}=l.getBoundingClientRect();return Re(l).position==="fixed"&&h>r.width*.95&&u>r.view*.9&&Math.abs(c)<8&&!l.matches(Zn)})??null,o=o.flatMap(l=>[...l.children]);i&&![...i.querySelectorAll("*")].slice(0,800).some(s=>s.getBoundingClientRect().top>r.view*1.2)&&(i=null)}return dh.set(e,i),i}const tr=new WeakMap;class is{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new v0(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new jt(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,n=null){if(this.mover||i.turn||this.movers>=ro||t.position==="fixed")return!1;const a=$n(e),o=e.getBoundingClientRect();if(!a||o.width<24||o.height<8)return!1;const s=(t.position==="absolute"?i.held:i.clips).filter(v=>!v.turn),[l,h]=[Math.max(-1e4,...s.map(v=>v.x)),Math.max(-1e4,...s.map(v=>v.y))],u={x:l,y:h,w:Math.min(1e6,...s.map(v=>v.x+v.w))-l,h:Math.min(1e6,...s.map(v=>v.y+v.h))-h};if(u.w<8||u.h<8)return!1;const c={element:e,box:u,masks:i.masks,ops:[],on:i.solid};n&&(c.slides=n.slides,this.paged.push(c),this.plates.has(n.window)||this.plates.set(n.window,this.plate(n.slides,u,i)),c.on=this.plates.get(n.window)??i.solid);const d=new jt(0);if(this.mover=c,this.slid=a,this.place(e,t,this.boxOf(o),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},c.ops=d.flat([]).filter(v=>v.alpha>.02),this.tidy(c.ops),!c.ops.length)return!0;if(u.h>this.scroller.view*1.6){const[v,p]=[Math.min(...c.ops.map(y=>y.y)),Math.max(...c.ops.map(y=>y.y+y.h))],m=Math.max(u.y,v+a.y-160);[u.h,u.y]=[Math.min(u.y+u.h,p+a.y+160)-m,m]}this.movers++;const f=parseInt(t.zIndex),g=new jt(Number.isNaN(f)?0:f);return(g.z<0?i.context.under:i.context.over).push(g),g.flow.push({...this.common(u,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:ii,mover:c}),!0}tidy(e){const t=n=>Math.round(n*64)/64,i=new Set;for(const n of e)for(const a of[n,...n.clips,...n.masks??[],...n.kind==="text"?[...n.lines,n.over]:[]])if(!(!a||i.has(a))){i.add(a);for(const o of["x","y","w","h","baseline"])typeof a[o]=="number"&&(a[o]=t(a[o]))}}rows=new Map;alone=null;ride(e,t,i,n){const a=i.clips.filter(p=>!p.turn),o=this.boxOf(n.window.getBoundingClientRect()),[s,l]=[Math.max(o.x,...a.map(p=>p.x)),Math.max(o.y,...a.map(p=>p.y))],h={x:s,y:l,w:Math.min(o.x+o.w,...a.map(p=>p.x+p.w))-s,h:Math.min(o.y+o.h,...a.map(p=>p.y+p.h))-l};if(this.mover||i.turn||this.movers>=ro||h.w<40||h.h<24)return!1;this.movers++;const{window:u,slides:c,alone:d}=n,f=this.slot(c,h),g=(p,m,y)=>{const T=d?Eg(p):()=>{},[x,M]=[u.getBoundingClientRect(),p.getBoundingClientRect()],E=Tg(n,p),w=new jt(0),_={element:d?p:e,box:{...h},masks:i.masks,ops:[],on:i.solid,slides:m};this.mover=_,this.slid={x:M.left-x.left-E.x,y:M.top-x.top-E.y},_.ride={window:u,ref:p,rest:E,alone:d,size:{w:M.width,h:M.height},slides:m.map(D=>this.boxOf(D.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[S,C,U]=[this.solids.length,this.cuts.length,this.links.length];y({...i,clips:[],held:[],masks:void 0,context:w,layer:w}),this.mover=null,this.slid={x:0,y:0},T();for(const D of[...this.solids.slice(S),...this.cuts.slice(C)])D.ride=_;_.ops=w.flat([]).filter(D=>D.alpha>.02);const O=new Set([..._.ride.slides,...this.solids.slice(S),...this.links.slice(U)]);for(const D of O)for(const P of["x","y","w","h"])D[P]=Math.round(D[P]*64)/64;return this.tidy(_.ops),_.ops.length?(this.paged.push({..._,element:e,slides:c,box:d?f:_.ride.slides[0]}),_):null},v=p=>{p&&i.layer.flow.push({...this.common(p.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:ii,mover:p})};if(!d)v(g(c[0],c,p=>this.inside(e,t,p)));else{const p=c.map(m=>({mover:g(m,[m],y=>{this.alone=m,this.walk(m,y),this.alone=null}),z:parseInt(Re(m).zIndex)||0}));for(const{mover:m}of p.sort((y,T)=>y.z-T.z))v(m)}return!0}slot(e,t){const i=e.map(h=>{const u=this.boxOf(h.getBoundingClientRect()),[c,d]=[Math.max(u.x,t.x),Math.max(u.y,t.y)],f={x:c,y:d,w:Math.max(0,Math.min(u.x+u.w,t.x+t.w)-c),h:Math.max(0,Math.min(u.y+u.h,t.y+t.h)-d)};return{seen:f,much:f.w*f.h*parseFloat(Re(h).opacity)}}),n=Math.max(...i.map(h=>h.much)),{x:a,y:o,w:s,h:l}=i.find(h=>h.much>n*.9).seen;return{x:Math.round(a),y:Math.round(o),w:s,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const n=e[0].getBoundingClientRect(),a=f=>{for(let g=f;g;){const[v,p]=[g.getBoundingClientRect(),Re(g)];if(v.width<n.width*.85||v.height<t.h*.8)return null;const m=this.surface(p,i.behind);if(m.filled||m.lined||m.shadow)return g;const y=[...g.children].filter(T=>T.getClientRects().length);g=y.length===1?y[0]:void 0}return null},o=e.map(a);if(!o[0])return null;const s=f=>{if(!f)return"";const g=Re(f),{width:v,height:p}=f.getBoundingClientRect();return[Math.round(v),Math.round(p),g.backgroundColor,g.backgroundImage,g.border,g.borderRadius,g.boxShadow,g.opacity].join("|")};if(o.some(f=>s(f)!==s(o[0])))return null;const[l,h]=[Re(o[0]),o[0].getBoundingClientRect()],u={x:t.x+h.left-n.left,y:t.y+h.top-n.top,w:h.width,h:h.height},[c,d]=[{...i},ra(l,u)];this.raise(o[0],l,u,d,c,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,u,d,c,o[0]);for(const f of o)this.faces.add(f);return c.solid===i.solid?null:c.solid}lies(e){const t=this.boxOf(e.getBoundingClientRect());this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(o=>o.element.contains(e)),n=i?.slides.find(o=>o.contains(e));if(!i||!n)return t;const a=this.boxOf(n.getBoundingClientRect());return i.ride?.alone&&a.w&&([t.w,t.h]=[t.w/a.w*i.box.w,t.h/a.h*i.box.h]),{...t,x:i.box.x+t.x-a.x,y:i.box.y+t.y-a.y}}beats(e){if(this.mover||this.movers>=C0||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=ro||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const a=Math.min(40,10+n.h*.5),o=[...t.position==="absolute"?i.held:i.clips].filter(T=>!T.turn),[s,l]=[Math.max(n.x-a,...o.map(T=>T.x)),Math.max(n.y-a,...o.map(T=>T.y))],h={x:s,y:l,w:Math.min(n.x+n.w+a,...o.map(T=>T.x+T.w))-s,h:Math.min(n.y+n.h+a,...o.map(T=>T.y+T.h))-l};if(h.w<4||h.h<4)return!1;const{source:u,pictures:c,moving:d}=this,f={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let g=null;const v={element:e,box:h,at:{...n},masks:i.masks,ops:[],on:i.solid,again:()=>(ir(u.doc),g??=new is(u,c,d),nh(u.settings.dark,()=>g.part(e,f)))},p=new jt(0);this.mover=v,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:p,layer:p},{...i,context:p,layer:p},t.position!=="static",!1),this.mover=null,v.ops=p.flat([]),this.movers++;const m=parseInt(t.zIndex),y=new jt(Number.isNaN(m)?0:m);return(y.z<0?i.context.under:i.context.over).push(y),y.flow.push({...this.common(h,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:ii,mover:v}),!0}drawing(e,t){if(!this.drawn)return xh(e,t);const i=`${Re(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const a=xh(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=Re(e),n=this.boxOf(e.getBoundingClientRect()),a=new jt(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...n},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",!1),{ops:a.flat([]).filter(o=>o.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(e),this.raw=this.page.flat([]),this.reach=this.across(),this.menus.length&&this.lay();const{width:t,height:i}=this.scroller;for(const n of this.raw)n.kind!=="fill"||n.paint.includes("gradient(")||n.masks||n.alpha<1||n.turn||n.w<t*.97||n.h<i*.92||n.clips.some(a=>a.h<i*.92)||(this.background=ji(n.paint,this.background));return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==Le.doc.body;i=i.parentElement)for(const n of i.parentElement.children){const a=n.getBoundingClientRect();n===i||a.height<8||a.top>=60||(a.height<180&&a.width>200?(this.offset.y=this.tucked(n,a),this.walk(n,e),this.offset.y=0):a.height>this.scroller.view*.9&&this.behind(n,a,e))}this.offset.y=t}behind(e,t,i){const{scroller:n}=this,a=t.width>120&&t.width<n.width*.4,o=t.width>n.width*.97;if(!a&&!(o&&!e.matches(Zn)&&this.free()))return;const s=new jt(o?-1:0);(o?i.context.under:i.context.over).push(s),this.pinned=!0;const l=this.solids.length;this.walk(e,{...i,context:s,layer:s}),this.pinned=!1;for(const u of[...s.flat([]),...this.solids.slice(l)])this.outside.add(u);if(o){const u=Math.round(n.view*.3),c=s.flat([]).at(-1),d=Nt(this.background).map(f=>Math.round(f*255)).join(" ");c&&s.over.push(Object.assign(new jt(1e9),{flow:[{...c,kind:"fill",x:0,y:n.view-u,w:n.width,h:u+1,clips:[],masks:void 0,alpha:1,turn:null,filter:"",blend:"",r:ii,mover:void 0,paint:`linear-gradient(rgb(${d} / 0), rgb(${d}))`}]}))}const h=!/fixed|absolute/.test(Re(e).position);if(a&&h)for(const u of s.flat([]))u.kind==="fill"&&u.h>n.view*.9&&u.x<t.left+2&&u.w>t.width-2&&(u.h=Math.max(u.h,n.height))}held=[];outside=new Set;free(){const{scroller:e}=this;return!this.page.flat([]).some(t=>t.alpha>.2&&t.y<e.view*.6&&t.y+t.h>100&&t.w>40&&t.h>8&&t.kind!=="shadow"&&!(t.kind==="fill"&&(ct(t.paint)||/gradient\(.*[, /]0\)/.test(t.paint))))}lane=null;banner=[];row=new Set;bar(e,t){const i=this.raw.filter(c=>c.kind!=="shadow"&&c.alpha>.1&&c.y>=t&&c.y+c.h<t+130&&c.w<this.scroller.width*.5).filter(c=>c.kind==="text"||c.kind==="image"||c.kind==="ring"),n=[i.filter(c=>c.x<8),i.filter(c=>c.x+c.w>e-8)].map((c,d)=>{if(!c.some(p=>d?p.x+p.w>e+2:p.x<-2))return null;const f=new Set(c);for(const p of f)for(const m of i)Math.max(p.x-m.x-m.w,m.x-p.x-p.w)<48&&m.y<p.y+p.h&&m.y+m.h>p.y&&f.add(m);const g=[...f],v={x:Math.min(...g.map(p=>p.x)),y:Math.min(...g.map(p=>p.y)),w:0,h:0};return v.w=Math.max(...g.map(p=>p.x+p.w))-v.x,v.h=Math.max(...g.map(p=>p.y+p.h))-v.y,{box:v,by:d?e-28-v.x-v.w:28-v.x,group:f}}),[a,o]=n;if(!a&&!o)return;const s=i.filter(c=>!a?.group.has(c)&&!o?.group.has(c)&&c.x<e&&c.x+c.w>0),l=n.filter(c=>c!==null),[h,u]=[a?28+a.box.w+20:0,o?e-28-o.box.w-20:e];if(!(h>u||s.some(c=>l.some(({box:d})=>c.y<d.y+d.h&&c.y+c.h>d.y)&&(c.x<h-20||c.x+c.w>u+20))))for(const{box:c,by:d}of l){const f=new Set,g=v=>v.x>c.x-26&&v.x+v.w<c.x+c.w+26&&v.y>c.y-26&&v.y+v.h<c.y+c.h+26;this.each(this.raw,v=>{g(v)&&f.add(v)},v=>v);for(const v of f)v.x+=d}}finish(e,t,i){const{settings:n,scroller:a,scope:o,source:s}=this,l=this.boxOf(o.getBoundingClientRect());let h=Math.round(o===a.root?this.lane?.to??a.height:l.y+l.h),u=s.first||o===a.root?0:l.y;const c=s.first&&!s.last&&a.most<4;if(!s.first||!s.last){const x=this.raw.filter(w=>w.alpha>.1&&(w.kind==="text"||w.kind==="ring"||w.kind==="image"&&w.h<a.view*.9)),[M,E]=[Math.min(...x.map(w=>w.y)),Math.max(...x.map(w=>w.y+w.h))];(!s.first||c)&&Number.isFinite(M)&&(u=Math.max(u,M-72)),Number.isFinite(E)&&(h=Math.min(h,Math.round(E+(s.last?48:72))))}const d=i-Math.round(u);this.shift(this.raw,Math.round(t+this.anchor()),d),h+=this.extra;const f=s.first&&!c?h+d:this.fold(i,h+d);for(const x of this.banner){if(x.w<=e)continue;const M=(e-24)/x.w;Object.assign(x,{x:12,w:x.w*M,h:x.h*M})}s.first&&a.width>=768&&this.bar(e,i);const[g,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],p=this.raw.filter(x=>a.width>=768&&x.kind!=="fill"&&x.w<220&&x.h<220&&!this.row.has(x)&&(x.x+x.w<=g+1||x.x>=v-1)),m=new Set(p.filter(x=>x.x<-2||x.x+x.w>e+2)),y=[...m];for(const x of m)for(const M of p)Math.max(x.x-M.x-M.w,M.x-x.x-x.w)<30&&Math.max(x.y-M.y-M.h,M.y-x.y-x.h)<24&&m.add(M);if(m.size>y.length*2)for(const x of[...m])y.includes(x)||m.delete(x);const T=this.raw.filter(x=>x.x<e&&x.x+x.w>0&&x.y<f&&x.y+x.h>i&&!m.has(x));if(this.cuts=this.cuts.filter(x=>!m.has(x.op)),!s.first||!s.last){const x={x:-10,y:i,w:e+20,h:f-i,r:ii,turn:null};for(const M of T)(M.y<i||M.y+M.h>f)&&(M.clips=[...M.clips,x])}return this.under(),this.level(e,i,f),{from:i,to:f,shift:d,doc:s.doc,background:this.background,ground:Nt(this.background),ops:T,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(o,e,i,f),notes:n.names===!1?[]:this.notes(o,e),find:x=>{const M=s.doc.querySelector(x),E=M&&this.boxOf(M.getBoundingClientRect());return E&&E.w>0?E:null},remarks:this.remarks,scene:this.staged||ea.length>0}}ground(e){for(let i=e;i;i=i.parentElement){const n=Re(i).backgroundColor;if(!ct(n))return n}const t=Re(Le.doc.body).backgroundColor;return ct(t)?Re(Le.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen||this.staged)return{from:0,to:e};let t=[];for(const p of this.raw){if(p.alpha<.25||p.w>e*.9||p.y+p.h<=0||p.kind!=="text"&&p.kind!=="image"&&p.kind!=="ring"&&!p.mover)continue;let[m,y]=[p.x,p.x+p.w];for(const x of p.clips)[m,y]=[Math.max(m,x.x),Math.min(y,x.x+x.w)];if(y-m<2)continue;const T=p.kind==="ring"||p.clips.some(x=>this.frames.has(x))?0:Math.min(p.h,400)*(y-m);t.push({from:m,to:y,y:p.y,much:T,text:p.kind==="text",op:p,off:p.h>24&&(p.mover?.ride?p.mover.ride.slides.some(x=>x.x+x.w>e+8):!p.mover&&p.x+p.w>e+8)&&y>e-2})}if(!t.length)return{from:0,to:e};if(this.scroller.most<4&&this.source.last&&this.raw.some(p=>(p.kind==="image"||p.mover)&&p.alpha>.4&&p.w>e*.6&&p.h>this.scroller.view*.6))return{from:0,to:e};const i=t.filter(p=>p.op.alpha>.4&&p.op.h>6);if(this.scroller.most<4&&this.source.last&&i.some(p=>p.from<e*.12)&&i.some(p=>p.to>e*.88))return{from:0,to:e};const n=(p,m)=>{let y=0;const T=p.reduce((M,E)=>M+E.much,0),x=[...p].sort((M,E)=>m(M)-m(E));return m(x.find(M=>(y+=M.much)>T*.02)??x[0])},a=t.filter(p=>p.off);if(a.length){const p=M=>a.some(E=>M.y+M.op.h>E.y-4&&M.y<E.y+E.op.h+4),m=t.filter(M=>!p(M)),y=m.filter(M=>M.text&&M.from<Math.min(...a.map(E=>E.from))-110),[T,x]=y.length?[n(y,M=>M.from),-n(y,M=>-M.to)]:[0,e];if(y.length>3&&Math.abs(T+x-e)/2<e*.1){const M=E=>(E.from>x||E.to<T)&&a.some(w=>E.y>w.y&&E.y<w.y+w.op.h+260);this.row=new Set(t.filter(E=>p(E)||M(E)).map(E=>E.op)),t=m.filter(E=>!M(E))}}const o=t.filter(p=>p.text),s=o.length?-n(o,p=>-p.to)-n(o,p=>p.from):e;this.banner=this.raw.filter(p=>p.kind==="image"&&p.y>this.scroller.height-this.scroller.view&&p.w>s*1.35&&Math.abs(p.x+p.w/2-e/2)<20);for(const p of this.banner){const m=t.findIndex(y=>!y.text&&y.y===p.y&&y.to-y.from>s);m>=0&&t.splice(m,1)}let[l,h]=[n(t,p=>p.from),-n(t,p=>-p.to)];const u=[];let c=null;for(const p of[...t].sort((m,y)=>m.y-y.y||m.from-y.from))p.text?c&&Math.abs(p.y-c.y)<2&&p.from>=c.to-4&&p.from-c.to<c.h*.6?c.to=Math.max(c.to,p.to):u.push(c={from:p.from,to:p.to,y:p.y,h:p.op.h}):u.push(p);for(let p=0;p<3;p++)for(const m of u)m.from<l&&m.to>l+20&&(l=m.from),m.to>h&&m.from<h-20&&(h=m.to);const[d,f]=[l,h],g=p=>p<160||p>this.scroller.height-160?e*.06:4;for(const p of t)p.from<l&&p.from>d-g(p.y)&&(l=p.from),p.to>h&&p.to<f+g(p.y)&&(h=p.to);for(const p of this.raw)p.kind!=="fill"||p.alpha<.5||p.w<160||p.h<160||p.w>e*.5||p.x>=l&&p.x+p.w<=h||p.paint.includes("gradient(")||ji(p.paint,this.background)===ji(this.background,this.background)||t.filter(m=>m.text&&m.from>=p.x&&m.to<=p.x+p.w&&m.y>=p.y&&m.y<=p.y+p.h).length>3&&([l,h]=[Math.min(l,p.x),Math.max(h,p.x+p.w)]);h-l<e*.98&&this.banner.push(...this.raw.filter(p=>p.kind==="image"&&!!p.live&&!this.banner.includes(p)&&p.live.tagName==="CANVAS"&&p.w>e*.95&&p.h<this.scroller.view*.9&&p.y+p.h>this.scroller.height-160&&!o.some(m=>m.y>p.y&&m.y<p.y+p.h)));const v=this.anchor();return{from:Math.max(0,l)-v,to:Math.min(e,h)-v}}stays(e){if(e===this.scroller.root||e===ph(this.scroller))return!0;if(!this.source.first||this.scroller.most>=4&&!this.staged)return!1;if(this.source.last&&this.onScreen)return!0;const t=i=>i.matches(Zn)&&!(i.matches("[aria-live],[role=status]")&&i.textContent.trim()&&!i.matches("[class*=toast i]"))&&Re(i).display!=="none";return!t(e)&&![...e.children].some(t)}get onScreen(){return this.wholly()}get staged(){return this.scene??=(()=>{const{scroller:e}=this;if(e.inner||e.most<e.view||!this.source.last)return!1;const t=Le.doc.createTreeWalker(this.scope,1,n=>Re(n).position==="fixed"||Re(n).display==="none"?2:1);let i=0;for(let n=t.nextNode(),a=0;n;n=t.nextNode()){if((n.matches("img,video,canvas,svg,iframe")||[...n.childNodes].some(o=>o.nodeType===3&&o.data.trim()))&&!n.matches("script,style,noscript,template")){const{width:o,height:s}=n.getBoundingClientRect();if(o>4&&s>4&&++i>4)return!1}if(++a>4e3)return!1}return[...this.scope.querySelectorAll("*")].some(n=>{if(Re(n).position!=="fixed")return!1;const{width:a,height:o}=n.getBoundingClientRect(),s=l=>{const h=l.getBoundingClientRect();return h.width>40&&h.height>8&&(h.left>e.width*2||h.right<-e.width||h.top>e.view*2||h.bottom<-e.view)};return a>e.width*.9&&o>e.view*.9&&!!n.textContent.trim()&&![...n.querySelectorAll("*")].slice(0,600).some(s)})})()}scene;wholly(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(Re(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=o=>{!o||n.has(o)||(n.add(o),t(o))};for(const o of e.flatMap(s=>s.mover?[s,...s.mover.ops]:[s]))if(a(o),o.mover&&(a(o.mover.box),a(o.mover.at??null),o.mover.masks?.forEach(a),o.mover.ride?.slides.forEach(a)),o.clips.forEach(a),o.masks?.forEach(a),o.kind==="text"){a(o.over),o.baseline=i(o.baseline);for(const s of o.lines)s.y=i(s.y)}this.solids.forEach(a),this.links.forEach(a);for(const{box:o}of this.paged)a(o);for(const o of this.cuts)a(o.op),o.cy=o.op.y+o.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(l=>l.lift>=3).map(l=>l.op)),n=this.raw.filter(l=>l.alpha>.1&&l.y<t&&l.y+l.h>e&&(l.kind==="text"||l.h<this.scroller.view*.5||l.kind==="image"&&l.w<this.scroller.width*.9)).map(l=>({top:l.y,bottom:l.y+l.h,title:i.has(l)})).sort((l,h)=>l.top-h.top),a=[];let o=e,s=!1;for(const l of n){const[h,u]=s?[ia.titleMost,ia.titleKept]:[ia.most,ia.kept];l.top-o>h&&a.push({at:o+u/2,by:l.top-o-u}),l.bottom>o&&([o,s]=[l.bottom,l.title])}return a.length?(this.folded=l=>a.reduce((h,{at:u,by:c})=>h-Math.min(c,Math.max(0,l-u)),l),this.each(this.raw,l=>{const h=this.folded(l.y);l.h=this.folded(l.y+l.h)-h,l.y=h},this.folded),this.folded(t)):t}folded=e=>e;under(){const e=new Map(this.raw.map((o,s)=>[o,s])),t=this.raw.filter(o=>o.kind==="fill"&&!o.mover&&o.w*o.h>4e3&&o.alpha>.9&&!o.turn&&P0(o.paint));if(!t.length)return;const i=(o,s,l,h)=>t.some(u=>{if(e.get(u)<=s||h&&(!u.element||h.contains(u.element)))return!1;let[c,d,f,g]=[u.x,u.y,u.x+u.w,u.y+u.h];for(const m of u.clips)[c,d,f,g]=[Math.max(c,m.x),Math.max(d,m.y),Math.min(f,m.x+m.w),Math.min(g,m.y+m.h)];const v=Math.min(f,o.x+o.w)-Math.max(c,o.x),p=Math.min(g,o.y+o.h)-Math.max(d,o.y);return v>0&&p>0&&v*p>o.w*o.h*l});this.cuts=this.cuts.filter(o=>o.ride||!i(o.op,e.get(o.op)??1/0,.4));const n=new Map;this.raw.forEach((o,s)=>o.element&&!n.has(o.element)&&n.set(o.element,s));const a=new Map(this.solids.map(o=>[o,null]));for(const o of n.keys()){const s=this.solidOf.get(o);s&&a.get(s)===null&&a.set(s,o)}this.solids=this.solids.filter(o=>{const s=a.get(o);return o.ride||!s||!i(o,n.get(s),.85,s)})}level(e,t,i){const n=c=>!!c.ride||c.x>=-1&&c.x+c.w<=e+1&&c.y>=t-1&&c.y+c.h<=i+1;this.links=this.links.map(c=>c.y+c.h>t&&c.y<i?c:{...c,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),o=this.solids.filter(c=>c.kind==="cell"),[s,l]=[Math.min(...o.map(c=>c.lift)),Math.max(...o.map(c=>c.lift))];for(const c of this.solids)c.kind==="cell"&&(c.lift=l-s<.02?0:this.pieces.cell((c.lift-s)/(l-s),c.w)),c.lift*=a;for(const c of this.cuts)c.lift*=a;this.solids=this.solids.filter(c=>c.lift>.3&&n(c));const h=new Set(this.solids),u=c=>{for(;c&&!h.has(c);)c=c.on;return c};for(const c of this.solids){const d=c.on=u(c.on);c.base=d?.top??0,c.top=Math.round((c.base+c.lift)*4)/4,c.cy=d?.cy??c.y+c.h/2,c.delay=d?.delay??c.x/e*.8}this.cuts=this.cuts.filter(c=>c.ride||n(c.op));for(const c of this.cuts)c.on=u(c.on),c.on?Object.assign(c,{cy:c.on.cy,delay:c.on.delay}):c.delay=c.op.x/e*1.1;for(const c of[...this.solids,...this.cuts]){if(!c.ride)continue;const{box:d,ride:f}=c.ride;c.cy=c.ride.on?.cy??d.y+d.h/2,c.delay=c.ride.on?.delay??Math.min(.5,c.delay),"op"in c?f.cuts.push(c):f.solids.push(c)}this.solids=this.solids.filter(c=>!c.ride),this.cuts=this.cuts.filter(c=>!c.ride)}styleOf(e){const t=Re(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(n,a)=>{if(typeof a=="string"&&a in i)return i[a];if(a==="webkitTextFillColor"&&i.color&&n.webkitTextFillColor===n.color)return i.color;const o=Reflect.get(n,a,n);return typeof o=="function"?o.bind(n):o}}):t}walk(e,t){if(h0(e)||Xr.has(e)||e.matches(x0)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const n=this.mover?null:oo(e,i),a=qi.has(e)&&e.matches("header,nav,:has(header,nav)");if(!(Sn&&Sn.hung.contains(e)&&Sn.panels.some(g=>e.contains(g)))&&(n||this.moving.slides.has(e)&&!a)&&!this.rows.has(e)&&this.slide(e,i,t,n)||(Ng(e)||this.beats(e))&&this.patch(e,i,t))return;const o={...t};(this.moving.idle.has(e)||En(e)&&[...this.moving.idle,...this.moving.slides].some(g=>e.contains(g)))&&(o.idle=!0);const s=e.getBoundingClientRect(),l=this.boxOf(s),{position:h}=i;if((h==="sticky"||yo.has(e))&&s.height<160&&s.width>200&&!e.childElementCount&&!e.textContent.trim())return;const u=h!=="static",c=h==="absolute"||h==="fixed";u&&h!=="fixed"&&this.scroller.top<8&&s.top<60&&s.bottom>4&&s.height<180&&s.width>this.scroller.width*.6&&qi.set(e,s.top);const d=h==="relative"&&i.transform!=="none"&&qi.has(e)?qi.get(e)-s.top-this.scroller.top:0;if(d>4&&d<=s.height+4){const g=this.offset.y;this.offset.y+=d,this.place(e,i,this.boxOf(s),o,t,u,c),this.offset.y=g;return}const f=!this.mover&&Mo.get(e);if(f&&!o.turn&&!this.inWindow(e.parentElement??e)&&hh(e,s)===0){const{slid:g}=this;this.slid={x:g.x+s.left-f.x,y:g.y+s.top+this.scroller.top-f.y},this.place(e,i,this.boxOf(s),o,t,u,c),this.slid=g;return}if(h==="fixed"&&!this.framing&&Sn?.hung!==e&&!this.stays(e)){if(this.pinned)return this.place(e,i,l,o,t,u,c);if(this.opens(e,s)){const m=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(s),o,t,u,c),this.pinned=!1,this.offset.y=m;return}if(this.leads(e,i,s))return void this.menus.push([e,o]);const g=s.top+this.tucked(e,s),v=s.width>=16&&s.height>=16&&s.height<=120&&i.pointerEvents!=="none"&&(e.matches("a,button,img,svg")||!!e.querySelector("a,button"))&&s.left>=0&&s.right<=this.scroller.width;if(e.matches(gh)||e.childElementCount<3&&e.querySelector(`:scope>:is(${gh})`)){if(s.width<8||s.height>this.scroller.view*.9)return;const m=this.offset.y;[...Le.doc.querySelectorAll("[aria-expanded=true]")].some(y=>{for(let T=y;T;T=T.parentElement)if(Re(T).position==="fixed")return!0;return!1})&&(this.offset.y=0),this.place(e,i,this.boxOf(s),o,t,u,c),this.offset.y=m;return}if(g>60||s.height>180&&!uh.has(e)||s.width<200&&!v||i.visibility==="hidden"||!this.source.first)return;uh.add(e),this.scroller.top<8&&parseFloat(i.opacity)>=.95&&wo.add(e),this.held.push(e);const p=this.offset.y;this.offset.y=this.tucked(e,s),l.y=s.top+this.offset.y,this.place(e,i,l,o,t,u,c),this.offset.y=p;return}this.place(e,i,l,o,t,u,c)}leads(e,t,i){const{width:n,view:a}=this.scroller;if(!this.source.first||!this.source.last||this.settings.content||n<768||this.lane||e.matches(Zn)||/chat|widget|banner/i.test(`${e.id} ${e.getAttribute("class")}`)||t.visibility!=="visible"||t.pointerEvents==="none"||parseFloat(t.opacity)<.9||i.width<24||i.height<20||i.left<0||i.right>n||i.top<0||i.bottom>a+2)return!1;const o=i.top>a*.7&&i.height<130,s=i.top>40||i.height>180?i.width<n*.3&&i.height>60&&(i.right<n*.4||i.left>n*.6):!1;return!o&&!s?!1:[...e.querySelectorAll("a[href],button,[role=button],[role=link]")].filter(l=>{const h=l.getBoundingClientRect();return h.width>8&&h.height>8&&Re(l).visibility==="visible"&&!l.parentElement.closest("a[href],button")}).length>1&&!/cookie|consent/i.test(e.textContent)}menus=[];extra=0;lay(){const{scroller:e,reach:t}=this,i={...t},n=this.offset.y,{slid:a}=this;for(const[o,s]of this.menus){const l=o.getBoundingClientRect(),h=l.top>e.view*.7&&l.height<130,u=l.left+l.width/2<e.width/2,c=new jt(0);let d=0;if(h)this.offset.y=e.height+ta-l.top,d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0),this.extra=Math.max(this.extra,Math.round(l.height)+ta*2);else{this.offset.y=0,d=u?Math.max(0,t.from-ta-l.right):Math.min(0,t.to+ta-l.left);const[g,v]=[l.left+d,l.right+d];if(this.raw.some(p=>(p.kind==="text"||p.kind==="image")&&p.alpha>.3&&p.w<e.width*.9&&p.x<v&&p.x+p.w>g&&p.y<l.bottom&&p.y+p.h>l.top))continue;i.from=Math.min(i.from,g),i.to=Math.max(i.to,v)}this.slid={x:a.x-d,y:a.y};const f=[this.solids.length,this.cuts.length];this.pinned=!0,this.walk(o,{...s,clips:[],held:[],masks:void 0,context:c,layer:c}),this.pinned=!1,this.page.over.push(c);for(const g of[...c.flat([]),...this.solids.slice(f[0])])this.outside.add(g);for(const g of c.flat([]))this.row.add(g)}if(this.slid=a,this.offset.y=n,this.reach=i,this.raw=this.page.flat([]),this.extra)for(const o of this.raw)o.kind==="fill"&&!o.turn&&!o.mover&&o.w>e.width*.97&&o.y+o.h>e.height-3&&o.y+o.h<e.height+3&&(o.h+=this.extra)}opening(){if(!this.source.first||this.staged)return null;const{scroller:e}=this,t=Le.doc;if(e.top<8&&!tr.get(t)){let n=null;for(let o=this.scope.querySelector("h1");o&&o!==t.body;o=o.parentElement)Re(o).position==="fixed"&&(n=o);const a=n?.getBoundingClientRect();n&&a&&a.height>e.view*(a.width>e.width*.9?.6:.9)&&Math.abs(a.top)<8&&!n.closest("dialog,[role=dialog],[aria-modal]")&&!n.contains(this.scroller.root)&&Re(n).visibility==="visible"&&parseFloat(Re(n).opacity)>.5&&tr.set(t,n)}const i=tr.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening();return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():this.source.first&&t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.textContent.trim()&&!e.matches(Zn)&&[e,...e.querySelectorAll("canvas,video")].some(n=>n.matches("canvas,video")&&n.getBoundingClientRect().height>this.scroller.view*.6)&&this.bare()}bare(){return this.empty??=(()=>{const{scroller:e}=this,t=Le.doc.createTreeWalker(this.scope,5,n=>n.nodeType===1&&/^(fixed)$/.test(Re(n).position)?2:1);let i=0;for(let n=t.nextNode();n;n=t.nextNode()){const a=(n.nodeType===3?n.data.trim()?n.parentElement:null:n.matches("img,video,canvas,svg,iframe")?n:null)?.getBoundingClientRect();if(!(!a?.width||!a.height||a.top+e.top>e.view*.7)&&a.bottom+e.top>120&&++i>1)return!1}return!0})()}empty;tucked(e,t){return this.scroller.top<8&&(t.bottom>4||!qi.has(e))&&qi.set(e,t.top),Math.max(0,(qi.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,o,s){n.element=e;let l=parseFloat(!this.mover&&this.moving.ends.get(e)?.opacity||t.opacity);const h=l<.98&&(tr.get(Le.doc)===e||this.arriving(e,t,l,s));if((h||e===this.alone||this.lasting(e,l))&&(l=1),l<.02)return void(er.size<400&&er.add(e));if(s&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(s&&t.clip.startsWith("rect(")){const[w,_,S,C]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(S-w<=1||_-C<=1)return}n.alpha*=l;const u=mh(t);u&&(n.turn=n.turn?na(n.turn,u):u);const c=h?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;c!=="none"&&(n.filter=`${n.filter} ${c}`.trim()),t.mixBlendMode!=="normal"&&(e.childElementCount&&!En(e)&&!n.group?[n.group,n.blend]=[{blend:t.mixBlendMode},""]:n.blend=t.mixBlendMode),s&&(n.clips=n.held);const d=parseInt(t.zIndex),f=o||/flex|grid/.test(e.parentElement?Re(e.parentElement).display:""),g=f&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||I0(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(o||g){const w=new jt(f&&!Number.isNaN(d)?d:0);(w.z<0?a.context.under:a.context.over).push(w),n.layer=w,g&&(n.context=w)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(s||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const v=n.turn?this.sizeOf(e,t,i,n.turn):i,p=t.visibility==="visible",m=ra(t,v),y=this.linkOf(e,t,i,p);y>=0&&(n.link=y);const T=h||v.w<=0||v.h<=0?[]:this.masksOf(t,v,m,n.turn);T.length&&(n.masks=[...n.masks??[],...T]);const x=this.surface(t,n.behind);if(p&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,m,n,x),ct(t.backgroundColor)||(n.behind=ji(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...v,r:ii,turn:n.turn,path:t.clipPath}]),p&&v.w>0&&v.h>0&&e!==Le.doc.documentElement&&!this.faces.has(e)){const w=e===Le.doc.body&&!g?this.page.own:n.layer.own.length||!(o||g)?n.layer.flow:n.layer.own,_=t.display==="inline"&&!n.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(S=>S.width>.5):[];if(_.length>1)for(const[S,C]of _.entries()){const[U,O]=[S===0,S===_.length-1],D=m.map((P,k)=>(k===0||k===3?U:O)?P:0);this.paintBox(w,t,this.boxOf(C),D,n,e)}else this.paintBox(w,t,v,m,n,e)}if(!this.mover&&!n.turn&&e!==this.scroller.root){const w=Sg(e,t,this.moving.slides);w&&this.rows.set(w.row,w)}const M=e===this.scroller.root||e===ph(this.scroller)?null:this.clipOf(t,v,m,n.turn);if(M&&(n.clips=[...n.clips,M]),(o||u)&&(n.held=n.clips),p&&this.replaced(e,t,v,m,n))return;const E=this.rows.get(e);E&&this.ride(e,t,n,E)||this.inside(e,t,n)}inWindow(e){const{top:t,bottom:i,height:n}=e.getBoundingClientRect(),{view:a}=this.scroller;return Math.min(i,a)-Math.max(t,0)>Math.min(n,a)*.3}lasting(e,t){if(this.inWindow(e))return t>=.95?Qn.set(e,++rh):Qn.delete(e),!1;const i=Qn.get(e);if(t>=.95||!i)return!1;const n=e.getBoundingClientRect();return![...e.parentElement?.children??[]].some(a=>{if(a===e||(Qn.get(a)??0)<i)return!1;const o=a.getBoundingClientRect();return Math.min(o.right,n.right)-Math.max(o.left,n.left)>n.width*.5&&Math.min(o.bottom,n.bottom)-Math.max(o.top,n.top)>n.height*.5})}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal))return!0;if(ft(e,"IMG")||ft(e,"PICTURE"))return!(n&&this.waits(e));if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(n&&this.waits(e)||n&&this.covers(e)||n&&this.stacked(e))return!1;if(a)return t.pointerEvents!=="none"||!n;if(n||this.doubled(e))return!1;const o=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s",{width:s,height:l}=e.getBoundingClientRect(),h=l>200&&s>this.scroller.width*.4;return i<.05&&(o||h)}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||ft(i,"IMG")&&(i.currentSrc.startsWith("data:")||i.naturalWidth<64))return!1;const n=i.getBoundingClientRect();return Math.abs(n.left-t.left)+Math.abs(n.top-t.top)+Math.abs(n.width-t.width)+Math.abs(n.height-t.height)<8&&parseFloat(Re(i).opacity)>.9&&Re(i).visibility==="visible"})}stacked(e){const t=e.getBoundingClientRect();return!e.textContent.trim()||t.height<4?!1:[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||!i.textContent.trim())return!1;const n=Re(i);if(n.position!=="absolute"||parseFloat(n.opacity)>.02)return!1;const a=i.getBoundingClientRect();return Math.max(0,Math.min(a.right,t.right)-Math.max(a.left,t.left))*Math.max(0,Math.min(a.bottom,t.bottom)-Math.max(a.top,t.top))>Math.min(t.width*t.height,a.width*a.height)*.6})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=Re(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}framed(e,t,i,n){let a=null;try{a=e.contentDocument}catch{}if(!a?.defaultView||!a.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const o=()=>[n.layer,n.context].reduce((f,g)=>f+g.flow.length+g.over.length+g.under.length,0),[s,l,h]=[Le.doc,this.slid,o()],u=e.getBoundingClientRect(),[c,d]=[u.left+e.clientLeft,u.top+e.clientTop];this.framing=!0,ir(a),this.slid={x:l.x-c,y:l.y-d};try{const f=Re(a.body),g={...t,r:i,turn:null};this.frames.add(g);const v=[...n.clips,g],p={...n,clips:v,held:v,title:0};for(const m of[Re(a.documentElement).backgroundColor,f.backgroundColor])ct(m)||(n.layer.flow.push({...this.common(t,n),kind:"fill",paint:m,r:i}),p.behind=ji(m,p.behind));this.inside(a.body,f,p)}finally{this.slid=l,this.framing=!1,ir(s)}return o()>h}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const o=ft(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const s of o)n&&s.tagName!=="SUMMARY"||(s.nodeType===3?t.visibility==="visible"&&this.text(s,e,t,i):s.nodeType===1&&this.walk(s,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,...t.group&&{group:t.group},idle:t.idle,element:t.element}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let o=a?e.offsetWidth*Bt(e):parseFloat(t.width),s=a?e.offsetHeight*Bt(e):parseFloat(t.height);return(!o||!s)&&([o,s]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-o)/2,y:i.y+(i.h-s)/2,w:o,h:s}}linkOf(e,t,i,n){if(!e.matches(_o)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const o of e.querySelectorAll(":scope > span")){if(Re(o).position!=="absolute")continue;const s=this.boxOf(o.getBoundingClientRect());s.w*s.h>a.w*a.h&&(a=s)}for(const o of["::before","::after"]){const s=Re(e,o);if(s.content!=="none"&&s.position==="absolute"&&s.top==="0px"&&s.left==="0px"&&s.right==="0px"&&s.bottom==="0px"){const l=bo(e),h=l&&this.boxOf(l.getBoundingClientRect());h&&h.w*h.h>a.w*a.h&&(a=h)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(_0),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[a,o]=[this.links[t.link],t.solid];return o&&a.w*a.h>o.w*o.h*.8?(o.link<0&&(o.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!ct(e.backgroundColor)&&fh(e.backgroundColor,t)>.008||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(o=>parseFloat(e[`border${o}Width`])>0&&e[`border${o}Style`]!=="none"&&!ct(e[`border${o}Color`])).length,a=e.boxShadow!=="none"&&ni(e.boxShadow).some(o=>!ct(Zr.exec(o)?.[0]??"")&&N0(o));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,o){if(this.mover&&(!this.mover.ride||this.mover.masks))return;const s=this.pieces.title(e,t);if(s&&a.solid?.kind!=="button"&&(a.title=s),o.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,D0(i,t),t.backgroundColor,a.alpha,a);if(ft(e,"IMG")&&!this.sourceOf(e))return;const l=this.pieces.kind(e,t,i,o,a.solid);if(!l||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(_o)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[h,u]=l,c=T=>!T.childElementCount&&!T.textContent?.trim()&&!T.matches(_o);if(h==="tile"&&!this.pieces.asked(e)&&c(e)&&[...e.parentElement?.children??[]].filter(c).length>5||h==="image"&&this.seeThrough(e,o.filled)||h==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<7&&Math.abs(a.solid.h-i.h)<14)return;const d=!o.lined&&!o.shadow&&ct(t.backgroundColor),f=h!=="image"&&d?Qr(ni(t.backgroundImage)[0]):null;if(f&&this.pictures.seeThrough(this.address(f)))return;const g=f?this.address(f):h==="image"&&ft(e,"IMG")&&!o.lined&&!o.shadow?this.address(this.sourceOf(e)):"",v=ft(e,"VIDEO")&&!o.lined&&!o.shadow?this.pictures.filmGround(e):g&&this.pictures.ground(g);if(v&&Nt(a.behind).every((T,x)=>Math.abs(T-v[x])<.035)||h==="card"&&!o.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||h==="card"&&!o.filled&&!o.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const p=a.clips.filter(T=>!T.path&&!T.turn&&Math.abs(T.x-i.x)<6&&Math.abs(T.y-i.y)<6&&Math.abs(T.w-i.w)<12&&Math.abs(T.h-i.h)<12).map(T=>Math.max(...T.r)),m=Math.min(Math.max(...n,...p),i.w/2,i.h/2),y={...i,r:m,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:h,link:a.link,on:a.solid,element:e};this.solids.push(y),this.solidOf.set(e,y),a.solid=y}ruled(e,t){if(ct(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Nt(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-Nt(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const o=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return o>-1.5&&o<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,o]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const s of t.clips)s.turn||([i,n,a,o]=[Math.max(i,s.x),Math.max(n,s.y),Math.min(a,s.x+s.w),Math.min(o,s.y+s.h)]);return Math.max(0,a-i)*Math.max(0,o-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:En(e)?!0:ft(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ft(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=c=>parseFloat(e[`border${c}Width`])||0,[o,s,l,h]=[a("Top"),a("Right"),a("Bottom"),a("Left")],u={x:t.x+h,y:t.y+o,w:t.w-h-s,h:t.h-o-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(u,{y:u.y-1e4,h:u.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(u,{x:u.x-1e4,w:u.w+2e4}),{...u,r:i.map(c=>Math.max(0,c-Math.max(o,h))),turn:n}}paintBox(e,t,i,n,a,o){const s=this.common(i,a),l=t.boxShadow==="none"?[]:ni(t.boxShadow).reverse(),h=(c,d)=>{if(c.includes("inset")!==d)return;const f=Zr.exec(c)?.[0]??"",[g=0,v=0,p=0,m=0]=(c.replace(f,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);ct(f)||!g&&!v&&!p&&!m||e.push({...s,kind:"shadow",color:f,r:n,dx:g,dy:v,blur:p,spread:m,inset:d})};if(l.forEach(c=>h(c,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const c=ni(t.backgroundImage)[0];c.includes("gradient(")?a.ink={paint:c,box:{...i}}:ct(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else{if(!ct(t.backgroundColor)){const c=t,[d,f,g,v]=["Top","Right","Bottom","Left"].map(m=>/^(padding|content)-box$/.test(t.backgroundClip)&&ct(c[`border${m}Color`])&&parseFloat(c[`border${m}Width`])||0),p=d||f||g||v?{x:i.x+v,y:i.y+d,w:Math.max(0,i.w-v-f),h:Math.max(0,i.h-d-g)}:i;e.push({...s,...p,kind:"fill",paint:t.backgroundColor,r:p===i?n:n.map(m=>Math.max(0,m-Math.max(d,v)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,s,o)}l.forEach(c=>h(c,!0)),this.borders(e,t,s,n);const u=parseFloat(t.outlineWidth);if(u&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!ct(t.outlineColor)){const c=u+(parseFloat(t.outlineOffset)||0);e.push({...s,...U0(i,c),kind:"ring",color:t.outlineColor,r:n.map(d=>d?d+c:0),width:u})}}masksOf(e,t,i,n){const a=e,o=ni(e.maskImage||a.webkitMaskImage||"none").filter(c=>c!=="none");if(!o.length)return[];const s={...t,r:i,turn:n},l=(c,d)=>{const f=ni(c);return f[d%f.length]},h=`${e.maskComposite} ${a.webkitMaskComposite}`;if(o.length>1&&/exclude|subtract|xor/.test(h)){const c=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${d}`])||0)+(parseFloat(a[`border${d}Width`])||0);return[{...s,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:c("Top"),r:c("Right"),b:c("Bottom"),l:c("Left")}}]}const u=o.flatMap((c,d)=>{const f={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},g=Qr(c);return g?[{...s,src:this.address(g),fit:f}]:c.includes("gradient(")?[{...s,paint:c,fit:f}]:[]});return/intersect|source-in/.test(h)?u:u.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Le.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Le.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,o){const s=ni(t.backgroundImage),l=(h,u)=>{const c=ni(h);return c[u%c.length]};for(let h=s.length-1;h>=0;h--){const u=s[h];if(u==="none")continue;const c={size:l(t.backgroundSize,h),position:l(t.backgroundPosition,h),repeat:l(t.backgroundRepeat,h)},d=l(t.backgroundBlendMode,h),f=d==="normal"?a:{...a,blend:d};l(t.backgroundAttachment,h)==="fixed"&&c.size==="auto"&&(c.size="cover");const g=Qr(u);g?e.push({...f,kind:"image",src:this.address(g),fit:c,r:n}):u.includes("gradient(")&&o&&o!==Le.doc.body&&!a.turn&&l(t.backgroundAttachment,h)==="fixed"&&Re(Le.doc.body).backgroundImage.includes(u)?e.push({...f,...this.boxOf(Le.doc.body.getBoundingClientRect()),clips:[...f.clips,{...i,r:n,turn:null}],kind:"fill",paint:u,r:ii,fit:c}):u.includes("gradient(")?e.push({...f,kind:"fill",paint:u,r:n,fit:c}):o&&!this.remarks.includes(`background ${u.slice(0,24)}`)&&this.remarks.push(`background ${u.slice(0,24)}`)}}borders(e,t,i,n){const a=l=>{const[h,u]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:u==="none"||u==="hidden"||ct(h)?0:parseFloat(t[`border${l}Width`]),color:h,style:u}},o=[a("Top"),a("Right"),a("Bottom"),a("Left")],[s]=o;if(o.every(l=>l.width===s.width&&l.color===s.color&&l.style===s.style)&&s.width&&(s.style==="solid"||n.some(l=>l>0)))e.push({...i,kind:"ring",color:s.color,r:n,width:s.width});else if(o.some(l=>l.width)){const l=h=>parseFloat(t.getPropertyValue(`border-${h}-width`))||0;e.push({...i,kind:"sides",sides:o,...n.some(h=>h>0)&&{round:{r:n,by:[l("top"),l("right"),l("bottom"),l("left")]}}})}}replaced(e,t,i,n,a){const o=a.layer.flow,s=()=>{const c=p=>parseFloat(t.getPropertyValue(p))||0,[d,f,g,v]=["top","right","bottom","left"].map(p=>c(`border-${p}-width`)+c(`padding-${p}`));return{x:i.x+v,y:i.y+d,w:i.w-v-f,h:i.h-d-g}},l=c=>{o.push(c),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(c,this.pieces.stands(e,t,i,a.solid),a)},h={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ft(e,"IMG")){const c=this.sourceOf(e),d=s();if(!c||d.w<1||d.h<1)return!0;const f={...this.common(d,a),kind:"image",src:this.address(c),fit:h,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(f.src)?o.push(f):l(f),!0}if(En(e)){const c=this.cells(e,a),d=s();return d.w>0&&d.h>0&&(c?f=>o.push(f):l)({...this.common(d,a),kind:"image",src:this.drawing(e,d),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:ii}),!0}if(ft(e,"CANVAS")||ft(e,"VIDEO")){const c=ft(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",d={...this.common(s(),a),kind:"image",src:c?this.address(c):"",fit:h,r:n};return c||(d.live=ft(e,"CANVAS")?t0(e,this.inWindow(e)):e),o.push(d),!0}const u=l0(e);if(u||ft(e,"IFRAME")){if(!u&&this.framed(e,s(),n,a))return!0;const c=u??e,d=!!u||!a.turn&&a.alpha>.5&&c0(c,i);return o.push({...this.common(d?i:s(),a),kind:"fill",paint:d?"transparent":"rgba(127, 127, 127, 0.18)",r:n,...d&&{pane:c}}),this.remarks.push(`iframe ${c.src.slice(0,80)}`),!0}return ft(e,"INPUT")||ft(e,"TEXTAREA")||ft(e,"SELECT")?(this.field(e,t,s(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const o=Re(a),s=this.boxOf(a.getBoundingClientRect());Math.abs(s.w-n.width)>1||Math.abs(s.h-n.height)>1||this.cell(a,s,o.fill,parseFloat(o.fillOpacity)*parseFloat(o.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(s=>t.x+t.w>s.x+s.w+1||t.x<s.x-1))return;const o=fh(i,a.behind)*n;this.solids.push({...t,r:0,lift:o,top:o,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const n=o=>Nt(o,i.behind).reduce((s,l)=>s+l,0),a=e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&n(e.paint)<n(i.behind));this.cuts.push({op:e,lift:t,low:a,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ft(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const M=e.type==="radio",E=M?[50,50,50,50]:[2,2,2,2],w=this.common(i,n);if(e.type==="range")n.layer.flow.push({...w,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const _=(e.type==="checkbox"||M)&&e.checked;n.layer.flow.push({...w,kind:"fill",paint:_?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:E}),n.layer.flow.push({...w,kind:"ring",color:_?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:E,width:1})}return}const a=ft(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,o=!a&&!ft(e,"SELECT"),s=ft(e,"INPUT")&&e.type==="password",l=o?e.placeholder:s?"\u2022".repeat(a.length):a;if(!l)return;const h=$i(l,o?Re(e,"::placeholder").textTransform:t.textTransform),u=o?Re(e,"::placeholder").letterSpacing:t.letterSpacing,c=o?Re(e,"::placeholder").color:t.color,d=o&&parseFloat(Re(e,"::placeholder").opacity)||1,f=aa(t),g=oa(f),v=ft(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),p=$t(h,f,u),m=parseFloat(t.lineHeight)||g.ascent+g.descent,y=ft(e,"TEXTAREA")?i.y+m/2:i.y+i.h/2,T=v||t.textAlign==="center"?i.x+(i.w-p)/2:i.x,x={...i,r:ii,turn:n.turn};n.layer.flow.push({...this.common({x:T,y:y-m/2,w:p,h:m},n),alpha:n.alpha*d,clips:[...n.clips,x],kind:"text",text:h,font:f,paint:c,over:null,spacing:u==="normal"?"0px":u,baseline:y+(g.ascent-g.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],o=Le.doc.createRange();o.selectNodeContents(e);const s=o.getClientRects()[0];if(!s)return;const l=t.listStylePosition==="inside",h=Re(e,"::marker"),u=aa(h.fontSize?h:t),c=oa(u),d=this.boxOf(e.getBoundingClientRect()),f=[...e.parentElement?.children??[]].filter(_=>_.tagName==="LI").indexOf(e),g=e.parentElement?.start??1,v=e.value||g+f,p=String.fromCharCode(97+(v-1)%26),m=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${p}.`,"upper-alpha":`${p.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${v}.`),y=parseFloat(t.fontSize),T=m==="\u2022"||m==="\u25E6"||m==="\u25AA",x=parseFloat(t.lineHeight)||c.ascent+c.descent,M=T?y*.36:$t(m,u),E=this.boxOf(s).y,w=l?this.boxOf(s).x-M-y*(a?.12:.3):d.x-M-y*.3;if(T){const _=c.ascent*2/3,S=(_+1)/4,C=l?this.boxOf(s).x-S*2-8:d.x-_-8,[U,O]=[C+S,E+(s.height-c.ascent-c.descent)/2+(c.ascent-_)*1.5+S];i.layer.flow.push({...this.common({x:U-S,y:O-S,w:S*2,h:S*2},i),kind:"fill",paint:h.color||t.color,r:m==="\u25AA"?ii:[S,S,S,S]});return}i.layer.flow.push({...this.common({x:w,y:E,w:M,h:s.height},i),kind:"text",text:m,font:u,paint:h.color||t.color,over:null,spacing:"0px",baseline:E+(Math.min(x,s.height)-c.ascent-c.descent)/2+c.ascent,lines:[],rtl:!1})}pseudo(e,t,i,n){const a=Re(e,t),{content:o}=a;if(o==="none"||o==="normal"||a.display==="none"||a.visibility!=="visible")return;let s=parseFloat(a.opacity);if(s<.02)return;const l=[...o.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(H=>H[1].replace(/\\(.)/g,"$1")).join(""),h=Qr(o.split(" / ")[0]),u=aa(a),c=oa(u),d=mh(a),f={...n,alpha:n.alpha*s};a.filter!=="none"&&(f.filter=`${f.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(f.blend=a.mixBlendMode);const g=H=>parseFloat(H)||0,v={t:g(a.paddingTop)+g(a.borderTopWidth),r:g(a.paddingRight)+g(a.borderRightWidth),b:g(a.paddingBottom)+g(a.borderBottomWidth),l:g(a.paddingLeft)+g(a.borderLeftWidth)},p=parseFloat(a.lineHeight)||c.ascent+c.descent,m=a.boxSizing==="border-box";let y=g(a.width)+(m?0:v.l+v.r),T=g(a.height)+(m?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(y=(l?$t(l,u,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(T=(l?p:0)+v.t+v.b);let x,M;const E=a.position==="absolute"||a.position==="fixed";if(E){if(a.position==="fixed")return;const H=bo(e)??Le.doc.documentElement,Q=this.boxOf(H.getBoundingClientRect()),q=Re(H),te={x:Q.x+g(q.borderLeftWidth),y:Q.y+g(q.borderTopWidth)};if(H===Le.doc.documentElement&&Object.assign(te,{x:-this.left,y:0}),x=te.x+g(a.left)+g(a.marginLeft),M=te.y+g(a.top)+g(a.marginTop),n.turn&&H!==Le.doc.documentElement){const{offsetWidth:oe=Q.w,offsetHeight:Ne=Q.h}=H,[be,ze]=[x-Q.x+y/2-oe/2,M-Q.y+T/2-Ne/2],[ke,Ve,ae,se]=n.turn;x=Q.x+Q.w/2+ke*be+ae*ze-y/2,M=Q.y+Q.h/2+Ve*be+se*ze-T/2}}else{const H=this.boxOf(e.getBoundingClientRect()),Q={x:H.x+g(i.borderLeftWidth)+g(i.paddingLeft),y:H.y+g(i.borderTopWidth)+g(i.paddingTop)},q={x:H.x+H.w-g(i.borderRightWidth)-g(i.paddingRight),y:H.y+H.h-g(i.borderBottomWidth)-g(i.paddingBottom)},te=i.display.includes("flex")||i.display.includes("grid"),oe=a.display.startsWith("inline")||te,Ne=Le.doc.createRange();Ne.selectNodeContents(e);const be=[...Ne.getClientRects()].filter(G=>G.width>0),ze=t==="::before"?be[0]:be.at(-1),ke=ze&&this.boxOf(ze),[Ve,ae,se,A]=[g(a.marginLeft),g(a.marginRight),g(a.marginTop),g(a.marginBottom)];if(oe&&!(te&&i.flexDirection.startsWith("column"))){const G=te?g(i.columnGap):0;ke?x=t==="::before"?ke.x-y-ae-G:ke.x+ke.w+Ve+G:x=i.textAlign==="center"||te&&i.justifyContent==="center"?Q.x+(q.x-Q.x-y)/2:Q.x+Ve,M=(ke&&!te?ke.y+ke.h/2:(Q.y+q.y)/2)-T/2+(se-A)/2}else x=Q.x+Ve,M=t==="::before"?Q.y+se:q.y-T-A}const w=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(w){const H=w[2].split(",").map(Number),[Q,q]=w[1]?[H[12],H[13]]:[H[4],H[5]],[te,oe]=a.transformOrigin.split(" ").map(parseFloat),Ne=d??[1,0,0,1],[be,ze]=[y/2-te,T/2-oe];x+=Q+te+Ne[0]*be+Ne[2]*ze-y/2,M+=q+oe+Ne[1]*be+Ne[3]*ze-T/2}if(a.translate&&a.translate!=="none"){const[H,Q="0"]=a.translate.split(" "),q=(te,oe)=>g(te)*(te.endsWith("%")?oe/100:1);x+=q(H,y),M+=q(Q,T)}d&&(f.turn=f.turn?na(f.turn,d):d);const _={x,y:M,w:y,h:T};if(y<=0||T<=0)return;const S=parseInt(a.zIndex),C=E||a.position==="relative"?new jt(Number.isNaN(S)?0:S):null;C&&(C.z<0?n.context.under:n.context.over).push(C),E&&(f.clips=bo(e)===e?n.clips:n.held);const U=C?C.flow:n.layer.flow,O=this.masksOf(a,_,ra(a,_),f.turn);if(O.length&&(f.masks=[...f.masks??[],...O]),this.paintBox(U,a,_,ra(a,_),f,null),h&&U.push({...this.common(_,f),kind:"image",src:this.address(h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:ii}),!l.trim())return;const D=M+v.t+(T-v.t-v.b)/2,P=$t(l,u,a.letterSpacing),k=y-v.l-v.r,z=x+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(k-P)/2:0);U.push({...this.common({x:z,y:D-p/2,w:P,h:p},f),kind:"text",text:$i(l,a.textTransform),font:u,paint:So(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:D+(c.ascent-c.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const o=aa(i),s=oa(o),l=Le.doc.createRange(),h=i.letterSpacing==="normal"?"0px":i.letterSpacing,u=n.ink&&ct(So(i))?n.ink:null,c=u?.paint??So(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:f}=i,g=parseFloat(d)>0&&!ct(f)?{color:f,width:parseFloat(d)}:void 0;if(ct(c)&&!g)return;const v=parseFloat(i.fontSize),p=i.fontVariationSettings!=="normal"||i.fontOpticalSizing==="none"||i.fontFeatureSettings!=="normal",m=i.direction==="rtl",y=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*Bt(t)-(parseFloat(i.paddingRight)||0):1/0;let T=t;for(let S=0;S<3&&T&&!(parseInt(Re(T).webkitLineClamp)>0);S++)T=T.parentElement;const x=T&&parseInt(Re(T).webkitLineClamp)>0&&T.scrollHeight>T.clientHeight+2?T.getBoundingClientRect():null,M=(S,C,U)=>{if(n.turn||S.length>24||S.length<2||!/\d/.test(S)||$i(S,i.textTransform)!==S||Math.abs($t(S,o,h)-U)<Math.max(.6,U*.01))return;const O=[];let D=0;for(const P of S){l.setStart(e,C),l.setEnd(e,C+=P.length);const k=l.getBoundingClientRect();O.length||(D=k.left),O.push(k.left-D+(/\d/.test(P)?(k.width-$t(P,o))/2:0))}return O},E=n.title||n.link<0||v<9?0:this.worded(t,n);let w=null;const _=(S,C,U)=>{const O=this.boxOf(C);let D=O;if(n.turn){const Q=$t($i(S,i.textTransform),o,h),q=s.ascent+s.descent;D={x:O.x+(O.w-Q)/2,y:O.y+(O.h-q)/2,w:Q,h:q}}const P=D.y+(D.h-s.ascent-s.descent)/2+s.ascent;let k=h;if(p&&!U&&!n.turn&&S.length>1){const Q=(D.w-$t($i(S,i.textTransform),o,h))/[...S].length;Math.abs(Q)>.04&&Math.abs(Q)<v*.12&&(k=`${(parseFloat(h)+Q).toFixed(3)}px`)}if(D.x+D.w>y){const Q=y-D.x;for(;S&&$t(`${S}\u2026`,o,h)>Q;)S=S.slice(0,-1);S+="\u2026",U=void 0,D={...D,w:$t(S,o,h)}}const z={...this.common(D,n),kind:"text",text:$i(S,i.textTransform),font:o,paint:c,over:u?.box??null,stroke:g,spacing:k,baseline:P,...U&&{places:U},lines:L0(n.deco??i,P,v),rtl:m};if(w?.lines.length&&z.lines.length&&Math.abs(w.baseline-P)<1&&D.x>w.x)for(const Q of w.lines)Q.w=D.x-w.x;w=z,n.layer.flow.push(z);const H=n.title||E;return H&&!n.turn&&!ct(c)&&n.alpha>.4&&this.cut(z,H,n),D.x+D.w<y};for(const S of a.matchAll(/\S+/gu)){l.setStart(e,S.index),l.setEnd(e,S.index+S[0].length);const C=l.getClientRects();if(!C.length)continue;if(x&&C[0].top>x.bottom-3){const P=w;if(!P)break;const k=this.boxOf(x).x+x.width-P.x;let{text:z}=P;for(;z&&$t(`${z}\u2026`,o,h)>k;)z=z.slice(0,-1);Object.assign(P,{text:`${z}\u2026`,w:$t(`${z}\u2026`,o,h),places:void 0});break}if(C.length===1){const[P]=C;if(P.width>0&&!_(S[0],P,M(S[0],S.index,P.width)))break;continue}let U="",O=null,D=S.index;for(const P of S[0]){l.setStart(e,D),l.setEnd(e,D+=P.length);const k=l.getClientRects()[0];if(!k)continue;O&&Math.abs(k.top-O.top)>2&&(_(U,O),U="",O=null),U+=P;const z=O??k;O=new DOMRect(Math.min(z.left,k.left),z.top,Math.max(z.right,k.right)-Math.min(z.left,k.left),z.height)}U&&O&&_(U,O)}}sections(e,t,i,n){const{settings:a}=this;let o=[];const s=A=>{const{y:G}=this.lies(A),B=ea.find($=>$!==A&&$.contains(A));return B?G-this.lies(B).y+this.lies(B.parentElement).y:G},l=A=>{if(!/\p{L}/u.test(A))return"";const G=A.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"").replace(/^[-–—•·*›»→|/\\]+\s+|\s+[-–—•·*›»→|/\\]+$/g,"").replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu,"$1").trim();if(G.length<=18)return G;const B=G.slice(0,18);return`${(B.lastIndexOf(" ")>7?B.slice(0,B.lastIndexOf(" ")):B).replace(/[\s.,;:…]+$/,"")}\u2026`};if(this.lane&&!a.sections){const A=B=>{const $=[...B.children].find(ne=>zt(ne).trim());return $&&!En($)?A($):zt(B)},G=B=>{const $=B.querySelector("h1,h2,h3,h4"),ne=[...B.children].find(Y=>Y.getBoundingClientRect().height<40&&zt(Y).trim());return l(B.getAttribute("aria-label")??(ne&&zt(ne))??($&&Mi($))??A(B))};return this.lane.panels.map((B,$)=>({name:G(B)||($?"":"Top"),y:s(B)-30,at:B})).filter(B=>B.name).map(({name:B,y:$,at:ne},Y,W)=>{const re=this.lies(ne),ce={x:re.x-t/2,y:re.y+Math.min(re.h/2,150),h:this.solidOf.get(ne)?.top??0,pale:Nt(this.background).reduce((he,fe)=>he+fe,0)>1.5},ge=W[Y+1]?.y??n;return{name:B,x:0,y:Y?$:i,w:t,h:ge-(Y?$:i),targets:[ce]}})}a.sections&&(o=a.sections.flatMap(({name:A,at:G})=>{const B=Le.doc.querySelector(G);return B||this.remarks.push(`section "${A}": nothing matches ${G}`),B?[{name:A,y:s(B),at:B}]:[]}));const h=A=>{const G=Re(A);return G.clip.startsWith("rect(")||/inset\((50|100)%/.test(G.clipPath)||A.getBoundingClientRect().height<A.offsetHeight*Bt(A)*.75?!1:A.getClientRects().length&&G.visibility==="visible"&&A.getBoundingClientRect().height>8&&A.getBoundingClientRect().width>4&&!A.closest("nav,footer,dialog,aside")},u=A=>{const G=A.closest('a,button,[role="button"]')??A.querySelector('a,button,[role="button"]');return!G||G.getBoundingClientRect().height>72||zt(G).trim()!==zt(A).trim()?!1:[G,...G.querySelectorAll("*")].some(B=>{const[$,ne]=[G.getBoundingClientRect(),B.getBoundingClientRect()];if(ne.width<$.width*.9||ne.height<$.height*.9)return!1;const Y=Re(B);return!ct(Y.backgroundColor)||Y.backgroundImage!=="none"||Y.boxShadow!=="none"||parseFloat(Y.borderTopWidth)>0&&parseFloat(Y.borderLeftWidth)>0})},c=A=>{const G=[...Le.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(G.some(A))return G;const B=[...Le.doc.querySelectorAll('a[href*="#"]')].filter($=>$.getClientRects().length&&$.getBoundingClientRect().height<72&&A($)&&zt($).trim());for(const $ of B)for(let ne=$.parentElement;ne&&ne!==Le.doc.body;ne=ne.parentElement){const Y=B.filter(W=>ne.contains(W));if(!(new Set(Y.map(A)).size<3)){if(Y.reduce((W,re)=>W+zt(re).trim().length,0)>zt(ne).trim().length*.7)return Y;break}}return G},d=(A,G)=>{const[B,$]=[A.getBoundingClientRect(),G.getBoundingClientRect()];return B.top>$.top-8&&B.bottom<$.bottom+8&&(B.right<=$.left+4||B.left>=$.right-4)},f=A=>{const G=parseFloat(Re(A).fontSize);return G<22&&A.getBoundingClientRect().height>G*2.2&&zt(A).trim().length>60};let g=[...e.querySelectorAll("h1,h2")].filter(A=>h(A)&&!u(A)&&!f(A));g=g.filter(A=>{const G=A.getBoundingClientRect();return!g.some(B=>{if(B===A||B.getBoundingClientRect().left>G.left-60||B.getBoundingClientRect().top>G.top+8)return!1;let $=B;for(;$.parentElement&&!$.parentElement.contains(A);)$=$.parentElement;const ne=$.getBoundingClientRect();return $!==B&&ne.right<=G.left+4&&ne.bottom>G.bottom+this.scroller.view*.6&&ne.width>G.width*1.2})});const v=A=>{for(let G=A.parentElement,B=0;G&&G!==e&&B<6;G=G.parentElement,B++){const $=G.getAttribute("class"),ne=[...G.parentElement?.children??[]].filter(re=>re.tagName===G.tagName&&re.getAttribute("class")===$&&re.querySelector(A.tagName));if(ne.length<2)continue;const Y=G.getBoundingClientRect();if(A.closest("article,li,a,figure")&&ne.some(re=>re!==G&&Math.abs(re.getBoundingClientRect().top-Y.top)<8&&Y.width>0))return!0;const W=Re(G);return ne.length>2&&[W.borderLeftWidth,W.borderTopWidth,W.borderBottomWidth].every(re=>parseFloat(re)>0)&&!ct(W.borderLeftColor)&&Y.height<this.scroller.view*.6}return!1},p=A=>{if(A.matches("h1"))return!1;const G=[...A.parentElement?.children??[]].find($=>$.matches("h1")&&$.getClientRects().length),B=G?A.getBoundingClientRect().top-G.getBoundingClientRect().bottom:-1;return!!G&&B>-8&&B<60};g.filter(A=>!v(A)).length>1&&(g=g.filter(A=>!v(A))),g=g.filter(A=>!p(A));const m=[...e.querySelectorAll("h3,h4,h5,h6")].filter(A=>h(A)&&!u(A)),y=A=>{const G=A.length<3,B=W=>W.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim()||null,$=W=>{let re=W.parentElement;for(;re?.parentElement&&re.childElementCount===1;)re=re.parentElement;return re},ne=new Set(A.flatMap(({at:W})=>(W?.closest("section")?$(W.closest("section")):null)??[]));let Y=[...e.querySelectorAll("section,[id]")].flatMap(W=>{const re=W.getBoundingClientRect();if(re.height<100||re.width<200||g.some(N=>W.contains(N))||W.closest("nav,footer,aside,dialog,header")||!W.matches("section")&&re.height<240)return[];const ce=[...W.querySelectorAll("*")].filter(N=>[...N.childNodes].some(b=>b.nodeType===3&&b.data.trim())).map(N=>({at:N,box:N.getBoundingClientRect()})).filter(({at:N,box:b})=>b.height>6&&b.width>6&&b.left<this.scroller.width&&Re(N).visibility==="visible"),ge=Math.min(...ce.map(N=>N.box.top)),he=ce.filter(N=>N.box.top<ge+40).sort((N,b)=>N.box.left-b.box.left)[0];if(!he||ge>re.top+140)return[];const fe=he.at.closest("a,button,li,label,[role=tab]");for(let N=he.at;N&&N!==W&&N.getBoundingClientRect().height<48;N=N.parentElement)B(N)&&(he.at=N);for(;he.at.parentElement!==W&&W.contains(he.at.parentElement)&&he.at.parentElement.getBoundingClientRect().height<48&&(B(he.at.parentElement)||zt(he.at.parentElement).trim().length<=30);)he.at=he.at.parentElement;const xe=B(he.at)??Mi(he.at),[me,F]=[xe.trim(),l(xe)];if(!F||me.length>30||he.box.height>48||he.box.left>Math.min(...ce.map(N=>N.box.left))+60||fe&&W.contains(fe)&&!(fe.matches("a")&&W.matches("section")))return[];const{fontWeight:We,fontSize:Xe}=Re(he.at);return[{name:F,y:s(W)-24,at:W,strong:parseInt(We)>=600||parseFloat(Xe)>=18}]});return Y=Y.filter((W,re)=>!Y.some((ce,ge)=>ge<re&&(Math.abs(ce.y-W.y)<90||ce.name===W.name&&ce.at.contains(W.at)))&&!A.some(ce=>Math.abs(ce.y-W.y)<90)),new Set(Y.map(W=>W.name)).size<Y.length?[]:Y.length>2&&(G||Y.length>=A.length-1)?Y:Y.filter(W=>W.strong&&W.at.matches("section")&&ne.has($(W.at)))},T=new Map,x=A=>{const G=A.getBoundingClientRect();for(let B=A.parentElement,$=0;B&&B!==e&&$<5;B=B.parentElement,$++){if(B.querySelectorAll("h1,h2").length>1)return null;const ne=[...B.querySelectorAll("img,video,canvas")].map(Y=>Y.getBoundingClientRect()).find(Y=>Y.height>120&&Y.width>160&&Y.bottom<=G.top+8&&G.top-Y.bottom<90&&Y.left<G.right&&Y.right>G.left);if(ne&&B.getBoundingClientRect().height<this.scroller.view*1.6)return this.boxOf(ne)}return null};if(!a.sections){const A=new Set,G=Y=>Y.pathname===Le.doc.location.pathname&&Y.hash.length>1?Le.doc.getElementById(decodeURIComponent(Y.hash.slice(1))):null;for(const Y of c(G)){const W=G(Y);if(!W||A.has(W)||!e.contains(W)||!W.getClientRects().length||W.getBoundingClientRect().height<4&&!W.textContent.trim()&&![...g,...e.querySelectorAll("h3,h4,section,article")].some(he=>he.getClientRects().length&&s(he)>s(W)-8&&s(he)<s(W)+240))continue;A.add(W);const re=W.contains(e)||W.getBoundingClientRect().height>this.scroller.height*.8,ce=re&&e.querySelector("h1"),ge=re?ce&&zt(ce).trim().length<=18&&l(Mi(ce))||"Top":l(Mi(Y));ge&&o.push({name:ge,y:s(W),at:W})}if(o.length>=3){const Y=new Set([...A].map(W=>(W.matches("h1,h2")?W:W.querySelector("h1,h2"))?.tagName));for(const W of g){const re=s(W)-24,ce=l(Mi(W));ce&&Y.has(W.tagName)&&![...A].some(ge=>ge.contains(W)||W.contains(ge)||d(W,ge))&&!o.some(ge=>Math.abs(ge.y-re)<90)&&o.push({name:ce,y:re,at:W})}}else{o=g.map((ce,ge)=>{const he=ge||!ce.matches("h1")?x(ce):null;return he&&T.set(ce,he),{name:l(Mi(ce)),y:(he?.y??s(ce))-24,at:ce}}).filter(ce=>ce.name),o.length<3&&o.push(...y(o));let Y=[];const W=ce=>ce.length?ce[ce.length-1].y-ce[0].y+1:0,re=[];for(const ce of o.length>2?[]:["H3","H4","H5","H6"]){const ge=m.filter(fe=>fe.tagName===ce),he=[];for(const fe of ge.sort((xe,me)=>s(xe)-s(me))){const xe=l(Mi(fe));xe&&(!he.length||s(fe)-24-he[he.length-1].y>60)&&he.push({name:xe,y:s(fe)-24,at:fe})}!he.length||ge.length/he.length>2||new Set(he.map(fe=>fe.name)).size<he.length||(o.length+re.length<3&&re.push(...he.filter(fe=>parseFloat(Re(fe.at).fontSize)>=19&&!re.some(xe=>Math.abs(xe.y-fe.y)<90))),W(he)>W(Y)*1.3&&(Y=he))}o.push(...(re.length?re:Y).filter(ce=>!o.some(ge=>Math.abs(ge.y-ce.y)<90)))}const B=o.flatMap(({at:Y})=>Y?[Y.matches("h1,h2,h3,h4,h5,h6")?Y:Y.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter(Y=>Y!==null&&!Y.matches("h1"));if(B.length){const Y=(fe,xe)=>{const[me,F]=[fe.getBoundingClientRect(),xe.getBoundingClientRect()];return Math.abs(s(fe)-s(xe))<90&&(me.right<=F.left+4||me.left>=F.right-4)},W=fe=>parseFloat(Re(fe).fontSize)*Bt(fe),re=B.map(W).sort((fe,xe)=>fe-xe)[Math.floor(B.length/2)],ce=[...g,...m].filter(fe=>!B.includes(fe)&&!fe.matches("h1")&&W(fe)>=Math.max(20,re*.72)&&!fe.closest("li,a,button,figure,table")&&!v(fe)&&!g.some(xe=>xe.matches("h1")&&Y(xe,fe))).sort((fe,xe)=>s(fe)-s(xe)),ge=ce.filter(fe=>!ce.some(xe=>xe!==fe&&Math.abs(s(xe)-s(fe))<60)),he=[...o.map(fe=>fe.y+24),...ge.map(s),n].sort((fe,xe)=>fe-xe);for(const fe of ge){const xe=s(fe),me=l(Mi(fe)),F=he.find(N=>N>xe+1)??n;if(!me||F-xe<260||o.some(N=>Math.abs(N.y+24-xe)<200))continue;const We=B.filter(N=>s(N)<xe).sort((N,b)=>s(b)-s(N))[0];let Xe=We??null;for(;Xe?.parentElement&&!B.some(N=>N!==We&&Xe.parentElement.contains(N));)Xe=Xe.parentElement;Xe?.contains(fe)&&W(fe)<re*.95||o.push({name:me,y:xe-24,at:fe})}}{const Y=o.length<3,W=o.flatMap(({at:re})=>re?[re.closest("section")??re]:[]);for(const re of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const ce=re.getBoundingClientRect(),ge=re.getAttribute("aria-labelledby"),he=l(re.getAttribute("aria-label")??(ge&&Le.doc.getElementById(ge.split(" ")[0])?.textContent)??"");if(!he||ce.height<60||ce.width<200||Re(re).visibility!=="visible"||g.some(xe=>re.contains(xe))||!Y&&(ce.height<160||W.some(xe=>xe.contains(re)||re.contains(xe))||re.closest("nav,footer,aside,dialog,[role=dialog]")||!W.some(xe=>xe.matches("section")&&(xe.parentElement===re.parentElement||xe.parentElement===re.parentElement?.parentElement)))||re.querySelector("section[aria-label],section[aria-labelledby]"))continue;const fe=s(re)-24;o.some(xe=>Math.abs(xe.y-fe)<90)||o.push({name:he,y:fe,at:re})}}o.length>=3&&o.push(...y(o)),o.sort((Y,W)=>Y.y-W.y),o=o.filter((Y,W)=>W===0||Y.y-o[W-1].y>(o[W-1].at?.matches("h1")?90:60)),o=o.filter(Y=>Y.y>=i-40&&Y.y<n);const $=Y=>(o[Y+1]?.y??n)-o[Y].y,ne=new Map;if(o.forEach((Y,W)=>{const re=ne.get(Y.name);(re===void 0||o[re].y-i<this.scroller.view&&$(W)>$(re)*1.5)&&ne.set(Y.name,W)}),o=o.filter((Y,W)=>ne.get(Y.name)===W),this.staged?o=[{name:e.querySelector("h1")&&l(Mi(e.querySelector("h1")))||"Top",y:i}]:this.source.name&&!(this.source.first&&this.source.last)?o=[{name:this.source.name,y:i}]:(!o.length||o[0].y-i>500||o[0].y-i>100&&!o[0].at?.matches("h1")&&!o[0].at?.querySelector("h1"))&&o.unshift({name:this.source.name??"Top",y:i}),o.length>16){const Y=(o.length-1)/15;o=Array.from({length:16},(W,re)=>o[Math.round(re*Y)])}}const M=o[0]?.at;if(!a.sections&&M?.matches("h1")&&!o.some(A=>A.name==="Top")){const A=Le.doc.createRange();([...M.querySelectorAll("svg,img")].some(G=>{const B=G.getBoundingClientRect(),$=Le.doc.createTreeWalker(M,4);for(;$.nextNode();){const ne=$.currentNode;if(!/^\p{Ll}/u.test(ne.data))continue;A.setStart(ne,0),A.setEnd(ne,1);const Y=A.getBoundingClientRect();if(Math.abs(Y.left-B.right)<4&&Y.top<B.bottom&&Y.bottom>B.top)return!0}return!1})||/^\p{Ll}\S*\s+\S+[\s…]/u.test(o[0].name))&&(o[0].name="Top")}o.sort((A,G)=>A.y-G.y);const E=A=>!this.outside.has(A)&&A.clips.every(G=>A.y+A.h/2>G.y&&A.y+A.h/2<G.y+G.h&&A.x+A.w>G.x&&A.x<G.x+G.w),w=[...this.raw,...this.cuts.map(A=>A.op)].filter(A=>A.kind==="text"&&A.alpha>.2&&E(A)),_=new Map(this.cuts.map(A=>[A.op,A.lift])),S=(A,G)=>A.x+A.w>G.x-2&&A.x<G.x+G.w+2&&A.y+A.h/2>G.y&&A.y+A.h/2<G.y+G.h,C=A=>A.reduce((G,B)=>!G||B.y+B.h/2<G.y||B.x<G.x&&B.y<G.y+G.h/2?B:G,null),U=[...w.map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:_.get(A)??0,solid:!1})),...this.raw.filter(A=>A.kind!=="text"&&A.kind!=="shadow"&&A.alpha>.2&&E(A)&&A.w>3&&A.h>3&&Math.max(A.w,A.h)<(A.kind==="image"?240:48)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:0,solid:!1})),...this.cuts.filter(A=>A.op.kind==="image"&&!A.on&&!this.outside.has(A.op)&&(A.op.w>=48||A.op.h>=48)).map(({op:A,lift:G})=>({x:A.x,y:A.y,w:A.w,h:A.h,top:G,solid:!0})),...this.solids.filter(A=>!A.on&&!this.outside.has(A)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:A.top,solid:!0})),...this.raw.filter(A=>A.kind==="fill"&&A.pane&&E(A)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:0,solid:!0}))],O=new Map([...new Map(this.paged.map(A=>[Object.values(A.box).join(),A.box])).values()].map(A=>{const G=this.solids.find($=>!$.on&&$.x<A.x+8&&$.y<A.y+8&&$.x+$.w>A.x+A.w-8&&$.y+$.h>A.y+A.h-8),B=G&&U.find($=>$.solid&&$.x===G.x&&$.y===G.y&&$.w===G.w)||{x:A.x,y:A.y,w:A.w,h:A.h,top:G?.top??0,solid:!0};return U.includes(B)||U.push(B),[B,A]})),D=(A,G)=>{const B=(W,re)=>Nt(W,re).reduce((ce,ge)=>ce+ge,0)>1.5;let $=this.background,ne=!1;for(const W of this.raw)W.kind!=="fill"&&W.kind!=="image"||W.alpha<.6||W.turn||W.w<60||W.h<30||W.x>A||W.x+W.w<A||W.y>G||W.y+W.h<G||W.clips.some(re=>A<re.x||A>re.x+re.w||G<re.y||G>re.y+re.h)||(W.kind==="image"?ne=!0:W.paint.includes("gradient(")?[$,ne]=[ji(Zr.exec(W.paint)?.[0]??$,$),!1]:[$,ne]=[ji(W.paint,$),ne&&Nt(W.paint,"#000").join()!==Nt(W.paint,"#fff").join()]);if(!ne)return B($,"#fff");const Y=w.reduce((W,re)=>Math.abs(re.y+re.h/2-G)<60&&re.x>A-20&&(!W||re.x<W.x)?re:W,null);return Y?.kind==="text"&&!Y.paint.includes("gradient(")?!B(Y.paint,$):B($,"#fff")},P=A=>{const G=A.y+Math.min(A.h/2,150);let B=A;for(const $ of U)$.x<B.x-1&&$.y+2<G&&$.y+$.h-2>G&&(B=$);return{x:B.x-(B.solid?0:10)-t/2,y:G,h:B.top/(B.solid?1:2),pale:D(B.x-14,G)}},k=A=>A.reduce((G,B)=>!G||B.x<G.x?B:G,null),z=(A,G)=>A.x+A.w/2>G.x-4&&A.x+A.w/2<G.x+G.w+4&&A.y+A.h/2>G.y&&A.y+A.h/2<G.y+G.h,H=(A,G=[])=>{const B=U.filter(W=>z(W,A)&&!G.some(re=>z(W,re))),$=B.reduce((W,re)=>!W||re.y+re.h/2<W.y?re:W,null);if(!$)return null;const ne=k(B.filter(W=>W.y<$.y+$.h&&W.y+W.h>$.y)),Y=B.find(W=>O.has(W))??k(B.filter(W=>W.solid));return Y&&O.has(Y)?P(Y):P(Y&&Y.x<ne.x-6?Y:ne)},Q=A=>this.lies(A),q=A=>!A.getClientRects().length&&Re(A).display==="contents",te=A=>{const G=[...A.children];return G.filter(q).length>2?G.flatMap(B=>q(B)?[...B.children]:[B]):G},oe=(A,G,B)=>{const $=new Map,ne=new Set,Y=te(A);for(const he of Y){if(he.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||A.matches("pre,code")||!he.getClientRects().length)continue;const fe=Q(he);if(fe.h<12||fe.w<60||fe.y<G||fe.y+fe.h>B+30)continue;const xe=`${he.tagName} ${A.matches("ul,ol,dl")?"":he.getAttribute("class")??""}`;if(!U.some(me=>z(me,fe))){fe.h>80&&he.textContent.trim()&&ne.add(xe);continue}$.set(xe,[...$.get(xe)??[],fe])}const W=Y.filter(he=>he.getClientRects().length),re=W[0]?.querySelector("h2,h3,h4,h5,h6")?.tagName;if(W.length>2&&$.size>1&&re&&Re(A).display.includes("grid")&&W.every(he=>he.tagName===W[0].tagName&&he.querySelectorAll(re).length===1)){const he=[...$.values()].flat();$.clear(),$.set("",he)}const ce=[...$].filter(([,he])=>he.length===1);for(const[he,[fe]]of ce){const xe=ce.find(([me,[F]])=>me!==he&&$.has(me)&&me.split(" ")[0]===he.split(" ")[0]&&Math.abs(F.x-fe.x)<6&&Math.abs(F.w-fe.w)<6&&Math.abs(F.h-fe.h)<fe.h*.3);xe&&($.get(xe[0]).push(...$.get(he)),$.delete(he))}const ge=[];for(const[he,fe]of $){const xe=[];for(const me of fe.sort((F,We)=>F.y-We.y||F.x-We.x)){const F=xe[xe.length-1];F&&me.y<F.y+F.h-4?me.x<F.x&&(xe[xe.length-1]=me):xe.push(me)}(xe.length>1||ne.has(he)&&xe[0].h>80)&&Math.max(...xe.map(me=>me.x))-Math.min(...xe.map(me=>me.x))<40&&ge.push(xe)}return ge.length?ge:Y.flatMap(he=>{if(he.matches("nav,footer,dialog,aside,svg,pre")||!he.getClientRects().length&&!q(he))return[];if(q(he))return oe(he,G,B);const fe=Q(he);return fe.y+fe.h<G||fe.y>B?[]:oe(he,G,B)})},Ne=A=>!g.some(G=>s(G)>s(A)-90&&s(G)<s(A)+200&&!d(G,A)),be=(A,G,B)=>{const $=Q(A);let ne=A;for(;ne.parentElement&&ne.parentElement!==e&&e.contains(ne.parentElement)&&Q(ne.parentElement).x>$.x-40;)ne=ne.parentElement;const Y=Q(ne);if(ne===A||Y.x<t*.16||Math.min(B,Y.y+Y.h)-$.y<(B-G)*.5)return null;const W=U.filter(me=>me.x+me.w<Y.x+4&&me.y<B&&me.y+me.h>G),re=this.raw.some(me=>me.kind==="image"&&me.alpha>.5&&me.w>200&&me.h>160&&me.x+me.w<Y.x+40&&me.y<B-60&&me.y+me.h>$.y+60);if(!re&&!W.some(me=>me.w>60||me.solid))return null;const ce=$.y+$.h-2,ge=me=>Math.abs(me[0].x-$.x)<t*.2,he=[...new Set([...ne.querySelectorAll("p")].map(me=>me.parentElement))].map(me=>te(me).filter(F=>F.matches("p")).map(Q).filter(F=>F.h>12&&F.h<90&&F.y>ce&&F.y+F.h<B)).filter(me=>re&&me.length>2),fe=[...oe(ne,ce,B).filter(ge),...he.filter(ge)].sort((me,F)=>F.length-me.length)[0];if(!fe){const me=U.filter(We=>We.y>=ce&&We.y+We.h<=B&&z(We,Y)).sort((We,Xe)=>We.y-Xe.y||We.x-Xe.x)[0];if(!me)return null;const F=me.y+Math.min(me.h/2,150);return{to:[{x:me.x-(me.solid?0:10)-t/2,y:F,h:me.top/(me.solid?1:2),pale:D(me.x-14,F)}],x:Y.x,points:!1}}const xe=fe.flatMap(me=>{const F=U.filter(b=>z(b,me)),We=k(F.filter(b=>b.solid&&b.h>me.h*.4))??k(F);if(!We)return[];const Xe=We.y+Math.min(We.h/2,150),N=b=>!W.some(I=>I.h<60&&I.y-5<b&&I.y+I.h+5>b);for(let b=0;b<Math.max(We.h,me.h);b+=3)for(const I of[Xe+b,Xe-b]){const L=k(F.filter(J=>J.y<I&&J.y+J.h>I));if(I>me.y&&I<me.y+me.h&&L&&N(I))return[{x:L.x-(L.solid?0:10)-t/2,y:I,h:L.top/(L.solid?1:2),pale:D(L.x-14,I)}]}return[]});return xe.length?{to:sa(xe),x:Y.x,points:he.includes(fe)}:null},ze=(A,G)=>{const B=this.solids.filter(ce=>ce.kind!=="image"&&ce.element!==A&&ce.element.contains(A)&&ce.w<t*.6&&ce.h>90&&ce.y+ce.h<=G+30).sort((ce,ge)=>ce.w*ce.h-ge.w*ge.h)[0];if(!B)return null;let $=B.element;for(;$&&$!==e&&Re($).position!=="absolute";)$=$.parentElement;const ne=U.filter(ce=>ce.x<B.x-8&&ce.y+ce.h>B.y&&ce.y<B.y+B.h);if(!$||$===e||!ne.length)return null;const Y=B.y+Math.min(B.h/2,150),W=ce=>Math.min(20,...ne.map(ge=>Math.max(ge.y-ce,ce-ge.y-ge.h)));let re=Y;for(let ce=0;ce<B.h/2-12;ce+=3)for(const ge of[Y+ce,Y-ce])ge>B.y+12&&ge<B.y+B.h-12&&W(ge)>W(re)+2&&(re=ge);return[{x:B.x-t/2,y:re,h:B.top,pale:D(B.x-14,re)}]},ke=[...new Set([...this.held,...Le.doc.querySelectorAll("nav,header,[role=navigation]")])].flatMap(A=>{if(!A.isConnected||A.ownerDocument!==Le.doc||!A.getClientRects().length||A.querySelector("h1"))return[];const G=Q(A);return G.y<120&&G.h<160?[G]:[]}),Ve=(A,G,B,$)=>{const ne=A&&!$&&T.get(A);if(ne){const ge=ne.y+Math.min(ne.h/2,150);return[{x:Math.max(0,ne.x)-4-t/2,y:ge,h:0,pale:D(ne.x-14,ge)}]}const Y=ae(A,G,B,$),W=$?null:A&&(A.matches("h1,h2,h3,h4,h5,h6")?A:A.querySelector("h1,h2,h3,h4,h5,h6")),re=W&&ze(W,B);if(re)return re;const ce=W&&be(W,G,B);return ce&&(ce.points||Y.some(ge=>ge.x+t/2<ce.x-20))?ce.to:Y},ae=(A,G,B,$)=>{const ne=A&&(A.matches("h1,h2,h3,h4,h5,h6")?A:A.querySelector("h1,h2,h3,h4,h5,h6")),Y=g.filter(I=>s(I)>G-30&&s(I)<B).sort((I,L)=>s(I)-s(L)),W=ne?[ne]:A&&!A.contains(e)&&Ne(A)?[]:[Y.find(I=>I.matches("h1")),...Y].filter(I=>I!==void 0);let re=null,ce=null;for(const I of W)if(re=C(w.filter(L=>S(L,Q(I)))),re){ce=I;break}if($&&re&&ce?.matches("h1")&&(o.length>1||B-G<this.scroller.view*2))return[P({...re,top:_.get(re)??0,solid:!1})];const ge=re?re.y+re.h:G,he=oe(e,ge-2,B),fe=Math.max(1,Math.max(...U.filter(I=>I.y>=ge-2&&I.y+I.h<=B).map(I=>I.y+I.h),ge)-ge);for(const I of[...he]){const[L,J]=[I[0],I[I.length-1]];he.some(ue=>ue!==I&&ue.every(_e=>_e.w<t*.3&&_e.h<130)&&L.w>ue[0].w*1.5&&ue[0].x+Math.max(...ue.map(_e=>_e.w))<=L.x+8&&ue[0].y<J.y+J.h&&ue[ue.length-1].y+ue[ue.length-1].h>L.y)&&he.splice(he.indexOf(I),1)}const xe=I=>I[I.length-1].y+I[I.length-1].h-I[0].y,me=Math.min(...U.filter(I=>I.y>=ge-2&&I.y+I.h<=B).map(I=>I.x)),F=I=>I.x+t/2<me+t*.2,We=he.filter(I=>xe(I)>fe*.2).flatMap(I=>{const L=I.flatMap(J=>H(J)??[]);return L.filter(F).length>1?L.filter(J=>F(J)||J.x+t/2<me+t*.35):L.filter(F)}),Xe=ne||!A||!Ne(A)?null:he.filter(I=>xe(I)>fe*.2).map(I=>I.flatMap(L=>{const J=U.some(ue=>ue.solid&&ue.h>120&&z(ue,L))?H(L):null;return J&&J.x+t/2>L.x-20?[J]:[]})).find(I=>I.length>2&&I.length>We.length);if(Xe)return sa(Xe);if(!We.length&&re){const I=he.filter(L=>L.length>2&&xe(L)>fe*.3&&Math.abs(L[0].x-re.x)<t*.06).flat().flatMap(L=>{const J=H(L);return J&&J.x+t/2>L.x-20?[J]:[]});if(I.length>2)return sa(I)}if(!We.length){const I=this.raw.find(L=>L.kind==="image"&&L.w>t*.4&&L.h>120&&L.x<t*.2&&!(L.live&&L.w>t*1.1)&&L.y>=ge-2&&L.y+L.h<=B+30);if(I)return[{x:Math.max(0,I.x)-4-t/2,y:I.y+I.h/2,h:0,pale:D(I.x-14,I.y+I.h/2)}]}if(We.length){const I=he.filter(L=>xe(L)>fe*.2).flat();for(const L of this.raw){if(L.kind!=="image"||L.w<t*.35||L.w>t*.9||L.x<2||L.h<200||L.alpha<.5||L.x>me+t*.2||L.y<ge-2||L.y+L.h>B+30)continue;const J=U.some(_e=>_e.x<L.x-2&&_e.y<L.y+L.h&&_e.y+_e.h>L.y)||We.some(_e=>_e.y>L.y-12&&_e.y<L.y+L.h+12),ue=L.y+Math.min(L.h/2,150);!J&&!I.some(_e=>z(L,_e))&&We.push({x:L.x-4-t/2,y:ue,h:0,pale:D(L.x-14,ue)})}}const N=We.length?null:U.filter(I=>I.solid&&I.w>t*.15&&I.h>90&&I.y>=ge-2&&I.y+I.h<=B+30).sort((I,L)=>I.y-L.y||I.x-L.x)[0],b=We.length?We:[N?P(N):H({x:0,y:ge-2,w:t,h:B-ge},ke.filter(I=>I.y+I.h>ge))??H({x:0,y:ge-2,w:t,h:B-ge})].filter(I=>I!==null);if($&&re&&ce?.matches("h1")&&b.length>40)return[P({...re,top:_.get(re)??0,solid:!1})];if(!b.length){const I=this.raw.filter(L=>(L.kind==="image"||L.mover)&&L.alpha>.2&&L.y>=ge-30&&L.y+L.h<=B+60&&L.x<t*.6&&L.w*L.h>6e3).sort((L,J)=>J.w*J.h-L.w*L.h)[0];if(I){const[L,J]=[Math.max(0,I.x,...I.clips.filter(ue=>!ue.turn).map(ue=>ue.x)),I.y+Math.min(I.h/2,150)];return[{x:L-4-t/2,y:J,h:0,pale:D(L-14,J)}]}if(re)return[P({...re,top:_.get(re)??0,solid:!1})]}return sa(b)},se=[...e.querySelectorAll("footer")].filter(A=>A.getClientRects().length&&!A.closest("article,li,blockquote")&&s(A)+A.getBoundingClientRect().height>n-300).map(s).sort((A,G)=>G-A)[0]??n;return o.map(({name:A,y:G,at:B},$)=>{const ne=$===0?i:Math.max(i,G),Y=o[$+1]?.y??n,W=$===o.length-1&&se>ne+120&&se<Y&&!(B&&B.closest("footer"))?se-4:Y;return{name:A,x:0,y:ne,w:t,h:Y-ne,targets:Ve(B,ne,W,this.source.first&&$===0)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(o,s,l,h)=>{const u=(s??"").replace(/\s+/g," ").trim();if(!u||u.length>28||n.length>=40)return;const c=o.x+o.w/2<t/2-20?-1:1,d=c<0?o.x:o.x+o.w;(c<0?d>t*.2:d<t*.8)||n.some(f=>f.side===c&&Math.abs(f.y-o.y)<40)||n.push({text:u,x:d-t/2,y:o.y,h,side:c,link:l})};if(i){for(const o of e.querySelectorAll(i.at)){const s=this.solidOf.get(o),l=s&&this.solids.includes(s)?s:null,h=this.links.findIndex(u=>o.contains(u.element)||u.element.contains(o));a(l??this.boxOf(o.getBoundingClientRect()),(o.querySelector(i.name)??o).textContent,h,l?.top??0)}return n}for(const o of this.solids){if(o.kind!=="image"||o.w<140||o.w>t*.62)continue;let s=o.element.parentElement;for(let u=0;u<5&&s&&!s.querySelector("h1,h2,h3,h4,h5,h6");u++)s=s.parentElement;const l=s?.querySelectorAll("h2,h3,h4,h5,h6");if(!s||l?.length!==1)continue;const h=l[0].textContent;this.solids.filter(u=>u!==o&&u.kind==="image"&&!u.on&&s.contains(u.element)&&u.w>o.w*.6).length>1||a(o,h,o.link>=0?o.link:this.links.findIndex(u=>s.contains(u.element)),o.top)}return n.filter(o=>n.every(s=>s===o||s.text!==o.text))}}const P0=r=>!/gradient\(|url\(/.test(r)&&!ct(r)&&Nt(r,"#000").every((e,t)=>Math.abs(e-Nt(r,"#fff")[t])<.06),ji=(r,e)=>`rgb(${Nt(r,e).map(t=>Math.round(t*255)).join(", ")})`;function zt(r){const e=Le.doc.createTreeWalker(r,4),t=Le.doc.createRange();let i="",n=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}t.selectNodeContents(a);const o=t.getBoundingClientRect();n&&(o.left-n.right>2||o.top>=n.bottom-2||o.left<n.right-4&&o.top>n.top+n.height*.4)&&(i+=" "),i+=a.data,n=o}return i}const Mi=r=>$i(zt(r),Re(r).textTransform==="capitalize"?"capitalize":"none");function N0(r){const[,,e=0,t=0]=r.replace(Zr,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function fh(r,e){const[t,i]=[Nt(r,e),Nt(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const I0=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",U0=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),na=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function mh(r){let e=[1,0,0,1];if(r.rotate&&r.rotate!=="none"){const i=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(r.scale&&r.scale!=="none"){const[i,n=i]=r.scale.split(" ").map(Number);e=na(e,[i,0,0,n])}const t=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(t){const i=t[2].split(",").map(Number);e=na(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function D0(r,e){const t=ct(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:r.x+t,y:r.y+t,w:r.w-t*2,h:r.h-t*2}:r}function ra(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const h=r[l],u=parseFloat(h)||0;return h.includes("%")?u/100*Math.min(e.w,e.h):u}),[i,n,a,o]=t,s=Math.min(1,e.w/(i+n||1),e.w/(a+o||1),e.h/(i+o||1),e.h/(n+a||1));return t.map(l=>l*s)}function bo(r){for(let e=r;e;e=e.parentElement){const t=Re(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const aa=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},So=r=>r.webkitTextFillColor||r.color,$i=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function L0(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,o=[],s=r.textDecorationColor||r.color;return ct(s)?[]:(i.includes("underline")&&o.push({y:e+a,h:n,color:s}),i.includes("line-through")&&o.push({y:e-t*.28,h:n,color:s}),o)}const Eo=new WeakMap;let Le;function ir(r){let e=Eo.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Eo.set(r,e)}Le=e}const O0=r=>Eo.get(r)?.metrics.clear(),gh="[role=menu],[role=listbox],[data-radix-popper-content-wrapper]",ft=(r,e)=>r.tagName===e,En=r=>r.tagName==="svg";function oa(r){let e=Le.metrics.get(r);if(!e){Le.g.font=r;const t=Le.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Le.metrics.set(r,e)}return e}function $t(r,e,t="0px"){const{g:i}=Le;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const vh=new Map;function Nt(r,e="#fff"){const t=`${r} ${e}`,i=vh.get(t);if(i)return i;const{g:n}=Le;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),o=[a[0]/255,a[1]/255,a[2]/255];return vh.set(t,o),o}const F0=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],k0={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function B0(r){const e=Re(r),t=s=>s.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=ni(e.fontFamily).map(t),n=[...r.textContent??""].map(s=>s.codePointAt(0));if(!n.length)return[];const a=[],o=(s,l)=>{for(const h of s){if("cssRules"in h&&o(h.cssRules,l),h.constructor.name!=="CSSFontFaceRule"||a.length>3)continue;const u=h.style,c=m=>u.getPropertyValue(m);if(!i.includes(t(c("font-family")))||/italic|oblique/.test(c("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(c("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),f=Number(e.fontWeight);if(d.length>1?f<d[0]||f>d[1]:f!==d[0])continue;const g=c("unicode-range").split(",").flatMap(m=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(m)?.slice(1).map(y=>y&&parseInt(y,16))??[]);if(g.length&&!n.some(m=>g.some((y,T)=>T%2===0&&m>=y&&m<=(g[T+1]??y))))continue;const v=/url\((["']?)(.*?)\1\)/.exec(c("src"))?.[2],p=v&&(v.startsWith("data:")?v:xo(new URL(v,l).href));p&&a.push(`@font-face{font-family:${c("font-family")};font-style:${c("font-style")||"normal"};font-weight:${c("font-weight")||"400"};src:url(${p})}`)}};for(const s of Le.doc.styleSheets)try{o(s.cssRules,s.href??Le.doc.baseURI)}catch{}return a}function z0(r){if(!To.has(r)){const e=xo(r);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));To.set(r,new DOMParser().parseFromString(t,"image/svg+xml"))}return To.get(r)}const To=new Map;function xh(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((u,c)=>{const d=Le.win.getComputedStyle(u),f=u.closest("defs,symbol")&&u.parentElement?Le.win.getComputedStyle(u.parentElement):null,g=u.parentElement&&Le.win.getComputedStyle(u.parentElement),v=c>0&&d.display==="none",p=v?[]:F0;n[c].removeAttribute("class"),n[c].setAttribute("style",p.map(m=>[m,d.getPropertyValue(m)]).filter(([m,y])=>y&&!(f&&/^(fill|stroke)/.test(m)&&f.getPropertyValue(m)===y&&!u.hasAttribute(m))&&(k0[m]!==y||c>0&&/^(fill|stroke)/.test(m)&&g?.getPropertyValue(m)!==y)&&!(c===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(m))&&!(m.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(m)&&!/^t(ext|span)$/i.test(u.tagName))&&!(m.startsWith("stop")&&u.tagName!=="stop")).map(([m,y])=>`${m}:${y.replace(/url\("[^"#]*#/g,'url("#')}`).join(";")),v&&/^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(u.tagName)&&n[c].setAttribute("style","display:none")}),i.forEach((u,c)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(u.tagName))return;const d=u.parentElement,f=u.getAttribute("attributeName")??"",g=d?.[f]?.animVal,v=n[i.indexOf(d)];g&&typeof g.value=="number"&&v?.setAttribute(f,String(g.value)),n[c].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),o=new Set,s=u=>{for(const c of u.querySelectorAll("use")){const[d,f]=(c.getAttribute("href")??c.getAttribute("xlink:href")??"").split("#");if(!f)continue;const g=d?z0(new URL(d,Le.doc.baseURI).href):null;if(d&&c.setAttribute("href",`#${f}`),o.has(f)||t.querySelector(`[id="${CSS.escape(f)}"]`))continue;const v=(d&&new URL(d,Le.doc.baseURI).pathname!==Le.doc.location.pathname?g:Le.doc)?.getElementById(f);if(!v)continue;o.add(f);const p=v.cloneNode(!0);a.append(p),s(p)}};s(t);for(const u of t.querySelectorAll("image")){const c=u.getAttribute("href")??u.getAttribute("xlink:href")??"";if(!c||c.startsWith("data:"))continue;const d=xo(new URL(c,Le.doc.baseURI).href);d&&u.setAttribute("href",d)}a.childNodes.length&&t.prepend(a);const l=[...r.querySelectorAll("text,tspan")].flatMap(u=>B0(u));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/Bt(r)} ${e.h/Bt(r)}`);const h=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*h)),t.setAttribute("height",String(e.h*h)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=Re(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function sa(r){const e=(n,a)=>n.filter((o,s)=>s===0||o.y-n[s-1].y>a),t=e(r.sort((n,a)=>n.y-a.y),8),i=t.slice(1).map((n,a)=>n.y-t[a].y).sort((n,a)=>n-a);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}class Ro{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement,this.look(t.scroller)}doc;root;inner;win;page;look(e){const{doc:t}=this,i=(e?t.querySelector(e):null)??this.find();this.inner=!!i&&i!==t.documentElement&&i!==t.body,this.root=this.inner?i:t.body}renew(e){const{root:t}=this;return(this.inner?t.isConnected&&t.scrollHeight>t.clientHeight+4:this.page.scrollHeight>this.page.clientHeight+40)?!1:(this.look(e),this.root!==t)}find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+40||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!n||a.scrollHeight>n.scrollHeight)&&(n=a);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function _h(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),Tn(e)])}}const Tn=r=>new Promise(e=>setTimeout(e,r));function H0(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const o=a.scrollHeight-a.clientHeight;o<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=o)}return n}class G0{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async o=>{const{at:s,name:l,open:h,settings:u={}}=typeof o=="string"?{at:o}:o,c=document.createElement("iframe");c.setAttribute("scrolling","no"),c.setAttribute("aria-hidden","true"),c.tabIndex=-1,c.dataset.curved3dPage="",c.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const d=new Promise(v=>c.addEventListener("load",v,{once:!0}));c.src=s,this.host.append(c),await Promise.race([d,Tn(9e3)]);const f=c.contentDocument;if(!f?.body?.childElementCount)return this.missing.push(s),c.remove(),null;if(await Promise.race([f.fonts.ready,Tn(1500)]),await Promise.all([Tn(350),_h(f,2500)]),h){const v=f.querySelector(h);v?v.click():this.missing.push(`${s} ${h}`),await Tn(1400)}let g=0;for(let v=0;v<3;v++){const p=H0(f,u.content);if(p<8||g>6e3)break;g+=p,c.style.height=`${window.innerHeight+g}px`,await Tn(500)}return{frame:c,more:g,name:l??(f.querySelector("h1")?.textContent?.trim()||f.title),settings:{dark:t,width:i,picture:n,...u}}}));this.joined=a.filter(o=>o!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:o,name:s,settings:l},h)=>{const u=o.contentDocument;a.push({doc:u,scroller:new Ro(u,l),settings:l,first:!1,last:h===n.length-1,name:s})}),M0(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const yh=["top","right","bottom","left","width","height","margin-top","margin-right","margin-bottom","margin-left","padding-top","padding-right","padding-bottom","padding-left","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","overflow-x","overflow-y","color","background-color"],Mh="[role=dialog],[role=alertdialog],[aria-modal=true]",V0=[[.5,.5],[.12,.5],[.88,.5],[.5,.12],[.5,.88]];class W0{constructor(e){this.host=e}host;up=new Map;before=new Map;timers=[];beat=0;get open(){return this.up.size>0}own=e=>e.attributeName==="style"&&this.up.has(e.target);expect(){"showPopover"in this.host&&(this.open||(this.before=this.over()),this.timers.forEach(clearTimeout),this.timers=[20,90,200,400,800,1500].map(e=>window.setTimeout(this.look,e)))}over(){const e=new Set,t=[];for(const[n,a]of V0){let o=-1;for(const s of document.elementsFromPoint(innerWidth*n,innerHeight*a).reverse()){if(s===this.host||s===document.body||s===document.documentElement)continue;let l=null,h=!1;for(let c=s;c&&c!==document.body;c=c.parentElement){if(!(c instanceof HTMLElement)||getComputedStyle(c).position!=="fixed")continue;l=c;const{width:d,height:f}=c.getBoundingClientRect();h||=d>innerWidth*.7&&f>innerHeight*.7}if(!l||l.hasAttribute("data-curved-3d-ignore"))continue;(h||l.matches(Mh)||l.querySelector(Mh))&&e.add(l);const u=t.indexOf(l);u>=0?o=Math.max(o,u):t.splice(++o,0,l)}}const i=t.filter(n=>{const{opacity:a,visibility:o}=getComputedStyle(n);return o==="visible"&&parseFloat(a)>.004});return new Map(i.map(n=>[n,e.has(n)]))}look=()=>{const e=this.over();for(const i of[...this.up.keys()])(!i.isConnected||!e.has(i)||this.before.has(i)&&!e.get(i))&&this.lower(i);const t=[...e].filter(([i,n])=>!this.before.has(i)||n&&!this.before.get(i));if(this.open||t.some(([,i])=>i))for(const[i]of t)this.up.has(i)||this.lift(i);this.open&&!this.beat&&(this.beat=window.setInterval(this.look,120)),this.open||this.rest()};rest(){clearInterval(this.beat),this.beat=0}lift(e){if(e.hasAttribute("popover")||e.matches(":modal"))return;const t=getComputedStyle(e),i=yh.map(a=>t.getPropertyValue(a));e.setAttribute("popover","manual");try{e.showPopover()}catch{e.removeAttribute("popover");return}const n=[];for(const[a,o]of yh.entries())t.getPropertyValue(o)===i[a]||e.style.getPropertyValue(o)||(e.style.setProperty(o,a<6?"auto":i[a],"important"),n.push(o));this.up.set(e,n)}lower(e){for(const t of this.up.get(e)??[])e.style.removeProperty(t);e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),this.up.delete(e)}dispose(){this.timers.forEach(clearTimeout),this.rest();for(const e of[...this.up.keys()])this.lower(e)}}const Ao="data-curved-hover",X0=450;class q0{constructor(e){this.changed=e}changed;sheet=null;known=new WeakMap;menu=null;going=0;over(e){if(this.menu){if(e&&this.menu.item.contains(e)){clearTimeout(this.going),this.going=0;return}this.going||(this.going=window.setTimeout(()=>this.leave(),X0))}if(!e||e.ownerDocument!==document)return;const t=this.menuOf(e);t&&this.enter(t,e)}menuOf(e){const t=this.known.get(e);if(t!==void 0)return t?.item.isConnected?t:null;let i=null;const n=[e];for(let a=e.parentElement,o=0;a&&o<4&&!i&&!/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(a.tagName)&&(n.push(a),!(a.getBoundingClientRect().height>120));a=a.parentElement,o++)for(const s of a.children){if(!(s instanceof HTMLElement)||s.contains(e)||!s.querySelector("a,button"))continue;const{position:l,display:h,visibility:u,opacity:c}=getComputedStyle(s);(h==="none"||u==="hidden"||parseFloat(c)<.05)&&(l==="absolute"||l==="fixed")&&(i={item:a,drop:s,chain:[...n]})}return this.known.set(e,i),i}enter(e,t){this.menu&&this.leave(),this.rules();const i=()=>{const{display:a,visibility:o,opacity:s}=getComputedStyle(e.drop);return`${a} ${o} ${s} ${e.drop.getAnimations().length}`},n=i();for(const a of e.chain)a.setAttribute(Ao,"");if(wh(e,t,!0),this.menu=e,i()!==n)return this.changed();window.setTimeout(()=>{if(this.menu===e){if(i()!==n)return this.changed();this.known.set(t,null),this.leave(!1)}},90)}leave(e=!0){clearTimeout(this.going),this.going=0;const{menu:t}=this;if(t){this.menu=null;for(const i of t.chain)i.removeAttribute(Ao);wh(t,t.chain[0],!1),e&&this.changed()}}rules(){if(this.sheet)return;const e=i=>{const{cssText:n}=i;if(!j0.test(n))return"";const a=i.cssRules;return a?.length&&!("selectorText"in i)?`${n.slice(0,n.indexOf("{")+1)}${[...a].map(e).join(`
`)}}`:n.replace($0,`[${Ao}]`)};this.sheet=new CSSStyleSheet;let t="";for(const i of[...document.styleSheets,...document.adoptedStyleSheets])try{const n=[...i.cssRules].map(e).join(`
`);t+=i.media.length?`@media ${i.media.mediaText}{${n}}`:n}catch{}this.sheet.replaceSync(t),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}dispose(){this.leave(!1),this.sheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.sheet))}}const j0=/(?<!\\):hover\b/,$0=/(?<!\\):hover\b/g;function wh({item:r},e,t){const i=e.getBoundingClientRect(),n={bubbles:!0,cancelable:!0,composed:!0,view:window,clientX:i.x+i.width/2,clientY:i.y+i.height/2,relatedTarget:t?null:document.body},a={...n,pointerId:1,pointerType:"mouse",isPrimary:!0};if(t){e.dispatchEvent(new PointerEvent("pointerover",a)),r.dispatchEvent(new PointerEvent("pointerenter",{...a,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseover",n)),r.dispatchEvent(new MouseEvent("mouseenter",{...n,bubbles:!1}));return}e.dispatchEvent(new PointerEvent("pointerout",a)),r.dispatchEvent(new PointerEvent("pointerleave",{...a,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseout",n)),r.dispatchEvent(new MouseEvent("mouseleave",{...n,bubbles:!1}))}const bh=33,Y0=300,Sh=4,Co=8,K0=24e6,Po=()=>window.ImageDecoder;class J0{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>K0)throw new Error;const n=this.decoder=new(Po())({data:i,type:"image/gif"});if(await Promise.all([n.tracks.ready,n.completed]),this.count=n.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:n}=this;n.width!==i.displayWidth&&([n.width,n.height]=[i.displayWidth,i.displayHeight]);const a=n.getContext("2d");a.clearRect(0,0,n.width,n.height),a.drawImage(i,0,0);const o=(i.duration??0)/1e3;this.due=performance.now()+(o>10?o:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class Z0{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.group||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||ca(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!Po()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),n=[];for(const a of e.filter(o=>o.next<=t).sort((o,s)=>o.next-s.next)){if(performance.now()-i>Sh)break;const{op:o}=a;if(!o.live){let l=this.reels.get(o.src);l||this.reels.set(o.src,l=new J0(o.src)),l.dead?a.next=1/0:l.turn(t)&&(a.time=t,a.paint({...o,src:"",live:l.canvas}),a.next=t+a.cost*Co);continue}if(o.live.tagName==="CANVAS"){n.push(a);continue}const s=o.live;a.next=t+Math.max(bh,a.cost*Co),!(s.readyState<2||a.ready&&s.currentTime===a.time)&&(a.time=s.currentTime,a.paint(o))}!n.length||this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const a=performance.now();for(const o of n){if(performance.now()-a>Sh)break;const s=performance.now(),l=i0(o.op.live,!o.ready);o.rest=l?0:o.rest+1,o.next=s+(o.rest>6?Y0:Math.max(bh,o.cost*Co)),l&&o.paint(o.op)}})))}}async function No(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function Q0(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await No(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function ev(r){const e=Po();if(!e)return null;try{const t=await fetch(r,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const n=i.tracks.selectedTrack?.frameCount??1,{image:a}=await i.decode({frameIndex:Math.floor((n-1)*.6)}),o=Object.assign(document.createElement("canvas"),{width:a.displayWidth,height:a.displayHeight});o.getContext("2d").drawImage(a,0,0),a.close(),i.close();const s=await new Promise(l=>o.toBlob(l));return s&&await No(URL.createObjectURL(s),!1)}catch{return null}}const Eh=new WeakMap,[tv,iv]=[6e6,3200];async function nv(r,e){const{naturalWidth:t,naturalHeight:i}=e;if(t*i<tv||!/^(https?|blob):/.test(r))return;const n=Math.min(1,iv/Math.max(t,i));try{const a=await fetch(r,{mode:"cors",credentials:"omit",cache:"force-cache"});a.ok&&Eh.set(e,await createImageBitmap(await a.blob(),{resizeWidth:Math.round(t*n),resizeHeight:Math.round(i*n),resizeQuality:"high"}))}catch{}}const Io=r=>Eh.get(r)??r;class rv{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=n0(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const a=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&a.add(l.src);for(const h of l.masks??[])h.src&&!this.found.has(h.src)&&a.add(h.src)}if(!a.size)return void await n;let o=!0;const s=Promise.all([...a].map(l=>{let h=this.coming.get(l);return h||this.coming.set(l,h=this.fetch(l)),h.then(()=>{o||i(l)})}));await Promise.race([s,new Promise(l=>setTimeout(l,t))]),o=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await ev(e):null)??await No(e,t)??(t?await Q0(e):null);if(i&&await dv(e,i)&&Nh.add(i),i&&await nv(i.src,i),this.found.set(e,i),i)return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const n=(this.tries.get(e)??0)+1;this.tries.set(e,n),n<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(n-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...o]=[[1,1],[22,1],[1,22],[22,22]].map(([s,l])=>[...i.getImageData(s,l,1,1).data]);o.every(s=>s.every((l,h)=>Math.abs(l-a[h])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const n=24,a=document.createElement("canvas");a.width=a.height=n;const o=a.getContext("2d",{willReadFrequently:!0});let s=!1;try{o.drawImage(Io(i),0,0,n,n);const{data:l}=o.getImageData(0,0,n,n),h=(c,d)=>l[(d*n+c)*4+3]<128,u=[0,n-1].flatMap(c=>[0,n-1].map(d=>[...l.slice((c*n+d)*4,(c*n+d)*4+4)]));u.every(c=>c[3]>250&&c.every((d,f)=>Math.abs(d-u[0][f])<5))&&this.grounds.set(e,[u[0][0]/255,u[0][1]/255,u[0][2]/255]),s=[h(1,1),h(n-2,1),h(1,n-2),h(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,s),s}}const Th=/drop-shadow\((?:[^()]|\([^()]*\))*\)/g,la=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return(r.filter.includes("drop-shadow")?[...r.filter.matchAll(Th)].reduce((n,[a])=>Math.max(n,[...a.matchAll(/(-?[\d.]+)px/g)].reduce((o,[,s])=>o+Math.abs(Number(s))*1.5,0)),0):0)+t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},Ii=(r,e)=>{const t=la(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function ha(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const o=r.getContext("2d",{alpha:!1});o.fillStyle=n,o.fillRect(0,0,r.width,r.height),o.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),o.translate(-e.x,-e.y),Yi(o),Uo(o,i.filter(s=>Ii(s,e)),t,a)}function Uo(r,e,t,i){for(let n=0;n<e.length;n++){const{group:a}=e[n];if(!a){Rn(r,e[n],t,i);continue}const o=Object.assign(document.createElement("canvas"),{width:r.canvas.width,height:r.canvas.height}).getContext("2d");for(Yi(o),o.setTransform(r.getTransform());e[n]?.group===a;n++)Rn(o,e[n],t,i);n--,r.save(),r.setTransform(1,0,0,1,0,0),r.globalCompositeOperation=Do(a.blend),r.drawImage(o.canvas,0,0),r.restore()}}const Do=r=>r==="plus-lighter"?"lighter":r;function Yi(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function av(r,e,t,i){const n=r.getTransform(),a=la(e)+1,[o,s]=[Math.max(0,Math.floor(n.a*(e.x-a)+n.e)),Math.max(0,Math.floor(n.d*(e.y-a)+n.f))],l=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+a)+n.e))-o,h=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+a)+n.f))-s;if(l<=0||h<=0)return;const u=()=>{const d=Object.assign(document.createElement("canvas"),{width:l,height:h}).getContext("2d");return Yi(d),d.setTransform(n.a,0,0,n.d,n.e-o,n.f-s),d},c=u();Rn(c,{...e,masks:void 0,blend:""},t,i);for(const d of e.masks){const f=u();d.turn&&Lo(f,d,d.turn),f.beginPath(),Ht(f,d,d.r);const{hole:g}=d;if(g){const v={x:d.x+g.l,y:d.y+g.t,w:d.w-g.l-g.r,h:d.h-g.t-g.b};Ht(f,v,d.r.map(p=>Math.max(0,p-g.t))),f.fill("evenodd")}else{f.clip();const v=d.src?i.get(d.src):null;if(d.src&&!v)return;try{Oo(f,d,v?Ph(v,d):null,d.fit,t,(p,m)=>v?p.drawImage(Io(v),m.x,m.y,m.w,m.h):Ah(p,d.paint,m,m))}catch{continue}}c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="destination-in",c.drawImage(f.canvas,0,0)}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=Do(e.blend)),r.drawImage(c.canvas,o,s),r.restore()}function ov(r,e,t,i){const n=r.getTransform(),a=Number(/blur\(([\d.]+)px\)/.exec(e.filter)?.[1]??0),o=a&&!e.filter.includes("drop-shadow")?1/Math.max(1,Math.min(8,a*t/6)):1,s=la(e)+2,l=[Math.max(-s*n.a,n.a*(e.x-s)+n.e),Math.max(-s*n.d,n.d*(e.y-s)+n.f)].map(Math.floor),h=[Math.min(r.canvas.width+s*n.a,n.a*(e.x+e.w+s)+n.e),Math.min(r.canvas.height+s*n.d,n.d*(e.y+e.h+s)+n.f)].map(Math.ceil),[u,c]=[h[0]-l[0],h[1]-l[1]];if(u<=0||c<=0)return;const d=()=>{const v=Object.assign(document.createElement("canvas"),{width:Math.ceil(u*o),height:Math.ceil(c*o)}).getContext("2d");return Yi(v),v},f=d();f.setTransform(n.a*o,0,0,n.d*o,(n.e-l[0])*o,(n.f-l[1])*o),e.turn&&Lo(f,e,e.turn),Ch(f,e,t*o,i);const g=d();g.filter=e.filter.replace(/(-?[\d.]+)px/g,(v,p)=>`${Number(p)*t*o}px`),g.drawImage(f.canvas,0,0),r.setTransform(1,0,0,1,0,0),r.drawImage(g.canvas,l[0],l[1],g.canvas.width/o,g.canvas.height/o)}function Rn(r,e,t,i){if(e.masks?.length)return av(r,e,t,i);r.save();try{for(const n of e.clips){const a=la(e);!n.path&&!n.turn&&n.r.every(o=>!o)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(sv(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=Do(e.blend)),e.filter&&"filter"in r?ov(r,e,t,i):(e.turn&&Lo(r,e,e.turn),Ch(r,e,t,i))}catch{}r.restore()}function Lo(r,e,[t,i,n,a]){const[o,s]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,o-t*o-n*s,s-i*o-a*s)}function Ht(r,{x:e,y:t,w:i,h:n},a){a.every(o=>o<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(o=>Math.max(0,o)))}function sv(r){const e=new Path2D;if(r.path?lv(e,r):Ht(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[o,s]=[r.x+r.w/2,r.y+r.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,n,a,o-t*o-n*s,s-i*o-a*s])),l}const St=(r,e)=>{let t=0,i=!1;for(const[,n,a,o]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const s=o==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-s:s,i=!0}return i?t:e/2};function lv(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")ni(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[o,s]=di(n),l=[e.x+St(o,e.w),e.y+St(s,e.h)];a?r.lineTo(...l):r.moveTo(...l)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[o,s="50%"]=di(a),[l,h]=[e.x+St(o,e.w),e.y+St(s,e.h)],[u,c=u]=di(n),d=Math.min(l-e.x,e.x+e.w-l,h-e.y,e.y+e.h-h),f=(v,p)=>!v||/closest|farthest/.test(v)?d:St(v,p),g=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(l,h,f(u,g||e.w),f(c,g||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[o,s=o,l=o,h=s]=di(n),u={x:e.x+St(h,e.w),y:e.y+St(o,e.h),w:0,h:0};u.w=e.x+e.w-St(s,e.w)-u.x,u.h=e.y+e.h-St(l,e.h)-u.y;const c=a?Math.min(St(di(a)[0],Math.min(e.w,e.h)),u.w/2,u.h/2):0;Ht(r,u,[c,c,c,c])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function di(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function hv(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const c=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*c,e.h*c]}}else{const[c,d="auto"]=di(t.size||"auto"),[f,g]=[c==="auto",d==="auto"];i=f?e?.w??r.w:St(c,r.w),n=g?e?.h??r.h:St(d,r.h),f&&!g&&a&&(i=n*a),g&&!f&&a&&(n=i/a)}const o=(c,d,f)=>{const g={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[c]??c;let v=0;for(const[,p,m,y]of g.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const T=y==="%"?Number(m)/100*(d-f):Number(m);v+=p.startsWith("-")?-T:T}return v},[s,l="center"]=di(t.position||"0% 0%"),[h,u=h]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+o(s,r.w,i),y:r.y+o(l,r.h,n),w:i,h:n,rx:h!=="no-repeat",ry:u!=="no-repeat"}}function Oo(r,e,t,i,n,a){const o=hv(e,t,i);if(o.w<.5||o.h<.5)return;if(o.x<=e.x+.5&&o.y<=e.y+.5&&o.x+o.w>=e.x+e.w-.5&&o.y+o.h>=e.y+e.h-.5||!o.rx&&!o.ry)return a(r,o);const s=document.createElement("canvas");s.width=Math.max(1,Math.min(4096,Math.round(o.w*n))),s.height=Math.max(1,Math.min(4096,Math.round(o.h*n)));const l=s.getContext("2d");Yi(l),l.scale(s.width/o.w,s.height/o.h),a(l,{x:0,y:0,w:o.w,h:o.h});const h=r.createPattern(s,o.rx&&o.ry?"repeat":o.rx?"repeat-x":"repeat-y");h.setTransform(new DOMMatrix([o.w/s.width,0,0,o.h/s.height,o.x,o.y])),r.fillStyle=h,r.fillRect(e.x,e.y,e.w,e.h)}function Rh(r,e,{x:t,y:i,w:n,h:a}){const[,o,s,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!s)return e;const h=ni(l),u=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let c="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(h[0])||!u.test(h[0]))&&(c=h.shift()),c=c.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,f;if(s==="linear"){let T=Math.PI;const x=/(-?[\d.]+)(deg|turn|rad)/.exec(c);if(x)T=Number(x[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[x[2]];else if(c.startsWith("to ")){const[S,C,U,O]=["right","left","top","bottom"].map(z=>c.includes(z)),D=S||C,P=U||O,k=D&&P?Math.atan2(a,n):0;D&&P?T=U?S?k:-k:S?Math.PI-k:Math.PI+k:T=S?Math.PI/2:C?-Math.PI/2:U?0:Math.PI}const[M,E]=[Math.sin(T),-Math.cos(T)];f=Math.abs(n*M)+Math.abs(a*E)||1;const[w,_]=[t+n/2,i+a/2];d=S=>r.createLinearGradient(w-M*f/2,_-E*f/2,w+M*f*(S-.5),_+E*f*(S-.5))}else{const[T,x="50% 50%"]=c.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),M=C=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[C]??C,[E,w="50%"]=di(x).map(M),[_,S]=[t+St(E,n),i+St(w,a)];if(s==="conic"){const C=/from (-?[\d.]+)(deg|turn|rad)/.exec(c),U=C?Number(C[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[C[2]]:0;f=360,d=()=>r.createConicGradient(U-Math.PI/2,_,S)}else{const[C,U,O,D]=[_-t,t+n-_,S-i,i+a-S].map(Math.abs),P=/circle/.test(T)||/^[\d.]+px$/.test(T.trim())&&!/ellipse/.test(T);let[k,z]=[0,0];const H=T.includes("closest")?Math.min:Math.max;if(/side/.test(T))[k,z]=P?[H(C,U,O,D),H(C,U,O,D)]:[H(C,U),H(O,D)];else if(/\d/.test(T)){const[q,te=q]=di(T.replace(/circle|ellipse/,""));[k,z]=[St(q,n),St(te,P?n:a)]}else{const[q,te]=[H(C,U),H(O,D)];[k,z]=P?[Math.hypot(q,te),Math.hypot(q,te)]:[q*Math.SQRT2,te*Math.SQRT2]}f=k||1;const Q=z/(k||1);d=q=>Object.assign(r.createRadialGradient(_,S,0,_,S,Math.max(.01,f*q)),{squash:{cy:S,by:Q}})}}const g=[];for(const T of h){const x=di(T),M=x.filter(w=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(w)).map(w=>{const _=/(-?[\d.]+)(turn|rad)/.exec(w);return _?Number(_[1])*(_[2]==="turn"?1:1/(Math.PI*2)):St(w.replace("deg","px"),f)/f}),E=x.find(w=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(w));if(E){M.length||g.push({color:E,at:null});for(const w of M)g.push({color:E,at:w})}}if(!g.length)return"transparent";g[0].at??=0,g[g.length-1].at??=1;let v=-1/0;for(const T of g)T.at!==null&&(v=T.at=Math.max(T.at,v));for(let T=1;T<g.length;T++){if(g[T].at!==null)continue;let x=T;for(;g[x].at===null;)x++;const[M,E]=[g[T-1].at,g[x].at];for(let w=T;w<x;w++)g[w].at=M+(E-M)*(w-T+1)/(x-T+1)}let p=g;if(o){const T=p[p.length-1].at-p[0].at;if(T>5e-4){const x=p;p=[];for(let M=Math.floor(-x[0].at/T)-1;M*T<=1+T&&p.length<3e3;M++)for(const E of x)p.push({color:E.color,at:E.at+M*T});p=p.filter((M,E)=>(p[E+1]?.at??1)>=0&&(p[E-1]?.at??0)<=1)}}const m=s==="conic"?1:Math.max(1,p[p.length-1].at),y=d(m);return p.forEach((T,x)=>{let{color:M}=T;if(ct(M)){const E=p[x-1]&&!ct(p[x-1].color)?p[x-1]:p.slice(x+1).find(w=>!ct(w.color));M=E?cv(E.color):"rgba(0,0,0,0)"}y.addColorStop(Math.min(1,Math.max(0,T.at/m)),M)}),y}const cv=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function Ah(r,e,t,i){const n=Rh(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:o,by:s}=a;s<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,s,0,o-s*o),r.fillRect(i.x,o+(i.y-o)/s,i.w,i.h/s),r.restore())}function uv(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function Ch(r,e,t,i){const n=uv(e,t),{x:a,y:o,w:s,h:l}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),Ht(r,n,n.r),r.clip(),Oo(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(h,u)=>Ah(h,n.paint,u,u))):(r.fillStyle=n.paint,r.beginPath(),Ht(r,n,n.r),r.fill());case"shadow":{const{spread:h,inset:u}=n,c=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(h)+40,d=Math.ceil(n.w+c*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const f=r.getTransform();r.shadowOffsetX=f.a*(n.dx+d)+f.c*n.dy,r.shadowOffsetY=f.b*(n.dx+d)+f.d*n.dy,r.fillStyle="#000";const g=new Path2D,v=_=>n.blur?_:Math.round(_*t)/t,[p,m]=[v(n.x),v(n.y)],[y,T]=[v(n.x+n.w)-p,v(n.y+n.h)-m];Ht(g,{x:p,y:m,w:y,h:T},n.r);const x=new Path2D,M=u?-h:h,E={x:p-M-d,y:m-M,w:y+M*2,h:T+M*2};if(E.w<=0||E.h<=0)return;const w=n.r.map(_=>_>0?Math.max(0,_+M):0);return u?(r.clip(g),x.rect(E.x-c,E.y-c,E.w+c*2,E.h+c*2),Ht(x,E,w),r.fill(x,"evenodd")):(g.rect(p-c,m-c,y+c*2,T+c*2),r.clip(g,"evenodd"),Ht(x,E,w),r.fill(x))}case"ring":{const h=new Path2D;Ht(h,n,n.r);const u=n.width;return s>u*2&&l>u*2&&Ht(h,{x:a+u,y:o+u,w:s-u*2,h:l-u*2},n.r.map(c=>Math.max(0,c-u))),r.fillStyle=n.color,r.fill(h,"evenodd")}case"sides":{const[h,u,c,d]=n.sides.map(p=>p.width),[f,g]=[a+s,o+l],v=[[[a,o],[f,o],[f-u,o+h],[a+d,o+h]],[[f,o],[f,g],[f-u,g-c],[f-u,o+h]],[[f,g],[a,g],[a+d,g-c],[f-u,g-c]],[[a,g],[a,o],[a+d,o+h],[a+d,g-c]]];n.sides.forEach((p,m)=>{if(p.width){if(p.style==="dashed"||p.style==="dotted"){const y=p.width/2,T=[[a,o+y,f,o+y],[f-y,o,f-y,g],[a,g-y,f,g-y],[a+y,o,a+y,g]][m];return r.strokeStyle=p.color,r.lineWidth=p.width,r.lineCap=p.style==="dotted"&&p.width>1.5?"round":"butt",r.setLineDash(p.style==="dotted"?p.width>1.5?[.01,p.width*2]:[p.width,p.width]:[Math.max(3,p.width*2),Math.max(3,p.width*2)]),r.beginPath(),r.moveTo(T[0],T[1]),r.lineTo(T[2],T[3]),r.stroke()}if(r.fillStyle=p.color,r.beginPath(),n.round){const[y,T,x,M]=n.round.by,E=Math.min(s,l)/2,w=(Q,q)=>Q||q?[E*Q/Math.max(Q,q),E*q/Math.max(Q,q)]:[E,E],[_,S,C,U]=[w(M,y),w(T,y),w(T,x),w(M,x)],O=[[a,o,a+_[0],o+_[1]],[f,o,f-S[0],o+S[1]],[f,g,f-C[0],g-C[1]],[a,g,a+U[0],g-U[1]]],[D,P]=[O[m],O[(m+1)%4]],k=new Path2D;Ht(k,n,n.round.r);const z=n.round.r.map((Q,q)=>({x:Math.max(0,Q-[M,T,T,M][q]),y:Math.max(0,Q-[y,y,x,x][q])}));s>M+T&&l>y+x&&k.roundRect(a+M,o+y,s-M-T,l-y-x,z);const H=new Path2D;return H.moveTo(D[0],D[1]),H.lineTo(P[0],P[1]),H.lineTo(P[2],P[3]),H.lineTo(D[2],D[3]),H.closePath(),r.save(),r.clip(H),r.fill(k,"evenodd"),r.restore()}v[m].forEach(([y,T],x)=>x?r.lineTo(y,T):r.moveTo(y,T)),r.fill()}});return}case"image":{const h=n.live?Jg(n.live):i.get(n.src);if(!h||n.live&&!ca(n.live))return;r.beginPath(),Ht(r,n,n.r),r.clip();const u=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:Ph(h,n);return Oo(r,n,u,n.fit,t,(c,d)=>c.drawImage(n.live?h:Io(h),d.x,d.y,d.w,d.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?Rh(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),n.places)[...n.text].forEach((h,u)=>r.fillText(h,a+n.places[u],n.baseline));else if("letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let h=a;for(const u of n.text)r.fillText(u,h,n.baseline),h+=r.measureText(u).width+parseFloat(n.spacing)}for(const h of n.lines)r.fillStyle=h.color,r.fillRect(a,h.y,h.w??s,h.h)}}}const Ph=(r,e)=>{const{naturalWidth:t,naturalHeight:i}=r;if(!t)return{w:e.w,h:e.h};const n=Nh.has(r)?Math.min(e.w/t,e.h/i):1;return{w:t*n,h:i*n}},Nh=new WeakSet;async function dv(r,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(r))return!1;const[t,...i]=r.startsWith("data:")?r.split(","):[];let n=null;try{n=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(r).then(o=>o.ok?o.text():null)}catch{n=t?i.join(","):null}const a=n&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(n)?.[0];return!!a&&/\sviewBox\s*=/.test(a)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(a)}const pv=r=>Fo.get(r)===!1||fv(r);function fv(r){const{currentSrc:e,crossOrigin:t}=r;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const Fo=new WeakMap;function ca(r){let e=Fo.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1);const[,,,n]=i.getImageData(0,0,1,1).data;if("readyState"in r&&!n)return!1;e=!0}catch{e=!1}Fo.set(r,e)}return e}function Ih(r,{items:e,w:t,h:i},n,a){r.width=Math.ceil(t*n),r.height=Math.ceil(i*n);const o=r.getContext("2d");Yi(o);for(const{cut:s,x:l,y:h,pad:u}of e){const{op:c}=s;o.setTransform(r.width/t,0,0,r.height/i,0,0),o.beginPath(),o.save(),o.rect(l,h,c.w+u*2,c.h+u*2),o.clip(),o.translate(l+u-c.x,h+u-c.y),Rn(o,{...c,filter:c.filter.replace(Th,"").trim(),clips:c.clips.filter(d=>!!d.path)},n,a),o.restore()}}const mv=9,gv=40,Uh=(r,e,t=0)=>r.x<e.x+e.w+t&&r.x+r.w+t>e.x&&r.y<e.y+e.h+t&&r.y+r.h+t>e.y,ko=(r,e)=>{const[t,i]=[Math.max(r.x,e.x),Math.max(r.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(r.x+r.w,e.x+e.w)-t),h:Math.max(0,Math.min(r.y+r.h,e.y+e.h)-i)}},vv=(r,e)=>{const[t,i]=[Math.min(r.x,e.x),Math.min(r.y,e.y)];return{x:t,y:i,w:Math.max(r.x+r.w,e.x+e.w)-t,h:Math.max(r.y+r.h,e.y+e.h)-i}};function Dh({x:r,y:e,w:t,h:i},n){const a=Math.min(t,i)/2,[o,s,l,h]=n.map(c=>Math.min(c,a)),u=c=>+c.toFixed(1);return`M${u(r+o)} ${u(e)}H${u(r+t-s)}A${u(s)} ${u(s)} 0 0 1 ${u(r+t)} ${u(e+s)}V${u(e+i-l)}A${u(l)} ${u(l)} 0 0 1 ${u(r+t-l)} ${u(e+i)}H${u(r+h)}A${u(h)} ${u(h)} 0 0 1 ${u(r)} ${u(e+i-h)}V${u(e+o)}A${u(o)} ${u(o)} 0 0 1 ${u(r+o)} ${u(e)}Z`}function xv(r,e){if(r.kind!=="image"||r.w<24||r.h<24||r.alpha<.5||r.turn||r.blend||r.group||r.masks)return!1;const{live:t}=r;if(!t)return/^https?:/.test(r.src)&&e.has(r.src)&&!e.get(r.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!ca(i)&&pv(i)}function _v({ops:r,solids:e,cuts:t},i){const n=[];return r.forEach((a,o)=>{if(n.length>=gv||!xv(a,i))return;const s=a.clips.reduce((y,T)=>T.turn?y:ko(y,T),a);if(s.w<24||s.h<24)return;const l=e.filter(y=>s.x>=y.x-2&&s.y>=y.y-2&&s.x+s.w<=y.x+y.w+2&&s.y+s.h<=y.y+y.h+2),h=Math.max(0,...l.map(y=>y.top)),u=[a.r,...a.clips.filter(y=>Math.abs(y.x-s.x)+Math.abs(y.y-s.y)+Math.abs(y.w-s.w)+Math.abs(y.h-s.h)<8).map(y=>y.r),...l.filter(y=>Math.abs(y.w-s.w)+Math.abs(y.h-s.h)<12).map(y=>typeof y.r=="number"?[y.r,y.r,y.r,y.r]:y.r)],c=[0,1,2,3].map(y=>Math.max(...u.map(T=>T[y]))),d=y=>Uh(y,s)&&y.w*y.h<s.w*s.h*.5,f=y=>y.kind==="fill"&&y.w>s.w*.9&&(y.paint.includes("gradient(")||!y.paint.startsWith("rgb(")),g=[...r.slice(o+1).filter(y=>y.kind!=="shadow"&&y.alpha>.1&&!y.mover&&d(y)&&!f(y)).map(y=>y.clips.reduce((T,x)=>x.turn?T:ko(T,x),y)).filter(y=>y.w>1&&y.h>1),...e.filter(y=>y.top>h+.1&&d(y)),...t.filter(y=>d(y.op)).map(y=>y.op)],v=[];for(const y of g){let T=ko({x:y.x-5,y:y.y-3,w:y.w+10,h:y.h+6},s);for(let x=0;x<v.length;x++)Uh(v[x],T,2)&&(T=vv(T,v[x]),v.splice(x,1),x=-1);T.w>0&&T.h>0&&v.push(T)}if(v.reduce((y,T)=>y+T.w*T.h,0)>s.w*s.h*.6)return;const p=y=>({...y,x:y.x-a.x,y:y.y-a.y}),m=[Dh(p(s),c),...v.map(y=>{const T=e.some(x=>Math.abs(x.w-x.h)<4&&(typeof x.r=="number"?x.r:x.r[0])>x.w*.4&&Math.abs(x.x+x.w/2-y.x-y.w/2)<4&&Math.abs(x.y+x.h/2-y.y-y.h/2)<6&&y.w<x.w+14)?y.w/2:6;return Dh(p(y),[T,T,T,T])})].join("");n.push({op:a,box:s,h,outline:m,key:`${a.live?a.live.currentSrc:a.src} ${Math.round(a.x)} ${Math.round(a.w)} ${Math.round(a.h)}`})}),n}class yv{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=p0}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,n=document.createElement(i?"video":"img"),a=document.createElement("div"),o={frame:a,own:n,twin:e,seen:0,ready:!1},{size:s,position:l}=t.fit;if(n.style.objectFit=/cover|contain/.exec(s)?.[0]??(s.startsWith("100%")?"fill":"none"),n.style.objectPosition=l,i){const h=n;Object.assign(h,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),h.addEventListener("loadeddata",()=>o.ready=!0)}else n.addEventListener("load",()=>o.ready=!0),n.src=t.src;return a.append(n),this.room.append(a),o}draw({scan:e,path:t,scroll:i,open:n}){const a=performance.now(),o=Math.min(50,a-this.last);if(this.last=a,e!==this.of||a-this.looked>700){this.of=e,this.looked=a,this.twins=n>.98?_v(e,this.pictures):this.twins;const l=new Set(this.twins.map(h=>h.key));for(const[h,u]of this.prints)l.has(h)||this.drop(h,u)}let s=0;for(const l of this.twins){const{op:h,box:u,h:c,key:d}=l,f=u.y+u.h>i+t.top&&u.y<i+t.bottom;let g=this.prints.get(d);const v=!!h.live;if(v&&f&&s++,!f||v&&s>mv){g&&(g.frame.style.visibility="hidden",g.seen=0,v&&g.own.pause());continue}g||this.prints.set(d,g=this.make(l));const{style:p}=g.frame;(g.twin.outline!==l.outline||!p.clipPath)&&(p.width=`${h.w}px`,p.height=`${h.h}px`,p.clipPath=`path(evenodd, "${l.outline}")`),g.twin=l;const m=g.own;v&&!this.still&&m.paused&&m.play().catch(()=>{}),g.seen=g.ready&&n>.98?Math.min(1,g.seen+o/260):n<1?Math.max(0,g.seen-o/120):g.seen,p.opacity=(g.seen*h.alpha).toFixed(3),p.visibility=g.seen>0?"visible":"hidden";const[y,T]=[Math.max(h.y,i+t.top-60),Math.min(h.y+h.h,i+t.bottom+60)],x=(M,E)=>t.project(M-e.width/2,E-i,c);p.transform=th(h.w,y-h.y,T-y,[x(h.x,y),x(h.x+h.w,y),x(h.x+h.w,T),x(h.x,T)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const Bo=32,Mv=r=>-10-r,Lh=8,wv=.15,bv=34,Sv=.17,Ev=220;function Tv(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const o=-10-i[a*3+2];if(o<0)continue;const s=e[o]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,h,u]=[t[a*3],t[a*3+1],t[a*3+2]],[c,d,f,g]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],v=g>5e5,p=g!==0&&!v,m=p?Math.hypot(l-c,h-d):0,[y,T]=p?[c,d]:[l,h];s.x0=Math.min(s.x0,y-m),s.x1=Math.max(s.x1,y+m),s.y0=Math.min(s.y0,T-m),s.y1=Math.max(s.y1,T+m),s.h=Math.max(s.h,u+(v?Math.max(0,f):0))}return e}const Rv=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),ua=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},Av=240,da=10;class Cv{shown=new Float32Array(Bo).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Bo),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,o={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const h of[e.x0,e.x1])for(const u of[t-a,t+a])for(const c of[0,e.h]){const d=i.project(h,u,c);o.x0=Math.min(o.x0,d.x),o.x1=Math.max(o.x1,d.x),o.y0=Math.min(o.y0,d.y),o.y1=Math.max(o.y1,d.y)}const s=Math.min(o.x0,n.width-o.x1);let l=ua(0,n.height*Sv,o.y1);for(const h of this.taken){const u=h.y1-h.y0>100?n.height*wv:bv;l=Math.min(l,ua(Lh,Lh+u,Rv(o,h)))}return l*=n.width>=1024?ua(-30,4,s):ua(-2,10,s),{box:o,free:l}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const o=e.top-300;this.stays=this.bounds.map(s=>{const l=[];for(let u=o;u<=e.bottom+300;u+=da){const c=this.at(s,u,e,t);l.push(c.box.y1>0&&c.box.y0<t.height?c.free:0)}let h=[0,0];for(let u=0;u<l.length;u++){let c=u;for(;l[c]>.3;)c++;c-u>h[1]-h[0]&&(h=[u,c]),u=c}if((h[1]-h[0])*da<Av)return[0,0];for(;h[0]>0&&l[h[0]]>0&&l[h[0]-1]<=l[h[0]];)h[0]--;for(;h[1]<l.length-1&&l[h[1]]>0&&l[h[1]+1]<=l[h[1]];)h[1]++;return[o+h[0]*da,o+h[1]*da]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const o=this.fresh?1:1-Math.exp(-a/Ev);this.fresh=!1,this.bounds.forEach((s,l)=>{const h=(s.y0+s.y1)/2-t,[u,c]=this.stays[l];if(h<=u||h>=c){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:f}=this.at(s,h,e,i);this.boxes[l]=d;const g=this.wire.some(v=>v.x>d.x0-10&&v.x<d.x1+10&&v.y>d.y0-10&&v.y<d.y1+10);this.shown[l]=Math.min(f,this.shown[l]+((g?0:f)-this.shown[l])*o)})}}function zo(r,e){return r.setAttribute("act",new pt(new Float32Array(r.attributes.position.count).fill(-1),1)),r.userData.runs=e,r}function Pv(r,e){const t=r.attributes.act;t.array.fill(-1);for(const{of:i,from:n,to:a}of r.userData.runs)t.array.fill(e(i),n,a);t.needsUpdate=!0}class Oh{position=[];uv=[];shade=[];seed=[];runs=[];vertex(e,t,i,n,a,o,s,l){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(o,s),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new It;return e.setAttribute("position",new pt(new Float32Array(this.position),3)),e.setAttribute("uv",new pt(new Float32Array(this.uv),2)),e.setAttribute("shade",new pt(new Float32Array(this.shade),2)),e.setAttribute("seed",new pt(new Float32Array(this.seed),3)),zo(e,this.runs)}}class Fh{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;runs=[];thing(e,t){this.seed=[e,t,Mv(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const o of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o,e[2]+(t[2]-e[2])*o),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new It;return e.setAttribute("position",new pt(new Float32Array(this.position),3)),e.setAttribute("alpha",new pt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new pt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new pt(new Float32Array(this.spins),4)),zo(e,this.runs)}}const Nv=(r,e)=>.44+.2*e-.18*r;function Iv(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let o=0;o<=i&&i;o++){const s=o/i*(Math.PI/2);t.push({y:e-e*Math.cos(s),inset:e-e*Math.sin(s)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let o=1;o<=a;o++)t.push({y:e+n*o/a,inset:0});for(let o=1;o<=i;o++){const s=o/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(s),inset:e-e*Math.cos(s)})}return t}function kh(r,e,t,i,n){const a=[t.cy,t.delay,n],o=[a[0],a[1],-1],s=Iv(t,t.r),[l,h]=[r.position.length/3,e.position.length/3],u=t.x-i,c=u+t.w,{top:d,base:f}=t,g=t.x+t.w/2,v=t.y+t.h/2,p=[...s.map(({y:T,inset:x})=>[c-x,t.y+T]),...s.toReversed().map(({y:T,inset:x})=>[u+x,t.y+T])];for(let T=0;T+1<s.length;T++){const x=s[T],M=s[T+1],E=[[u+x.inset,t.y+x.y],[u+M.inset,t.y+M.y],[c-M.inset,t.y+M.y],[c-x.inset,t.y+x.y]];for(const w of[0,1,2,0,2,3])r.vertex(E[w][0],E[w][1],d,E[w][0],E[w][1],1,1,a)}for(let T=0;T<p.length;T++){const[x,M]=p[T],[E,w]=p[(T+1)%p.length],_=Math.hypot(E-x,w-M);if(_<.01)continue;const S=Nv((w-M)/_,-(E-x)/_),C=D=>D+Math.sign(g-i-D)*Math.min(3,Math.abs(g-i-D)),U=D=>D+Math.sign(v-D)*Math.min(3,Math.abs(v-D)),O=[[x,M,d],[x,M,f],[E,w,f],[E,w,d]];for(const D of[0,1,2,0,2,3]){const[P,k,z]=O[D];r.vertex(P,k,z,C(P),U(k),S*(z===f?.72:1),1,z===f?o:a)}}e.seed=a;const m=t.top-t.base>5,y=(T,x)=>e.path(p.map(([M,E])=>[M,E,T]),!0,x);if(y(d,m?.42:.3),m){e.seed=o,y(f,.2),e.seed=a;for(const T of[u+t.r*.3,c-t.r*.3])e.segment([T,t.y+t.h-t.r*.3,f],[T,t.y+t.h-t.r*.3,d],.3)}r.runs.push({of:t,from:l,to:r.position.length/3}),e.runs.push({of:t,from:h,to:e.position.length/3})}const Ho=9,Uv=.16;function Bh(r,e){const t=r.map(s=>({cut:s,x:0,y:0,pad:s.op.kind==="text"?Math.ceil(s.op.h*Uv)+2:2})).sort((s,l)=>l.cut.op.h-s.cut.op.h),i=Math.min(e,Math.max(256,...t.map(s=>s.cut.op.w+s.pad*2+2),Math.sqrt(t.reduce((s,l)=>s+(l.cut.op.w+l.pad*2)*(l.cut.op.h+l.pad*2),0))*1.3));let[n,a,o]=[1,1,0];for(const s of t){const[l,h]=[s.cut.op.w+s.pad*2,s.cut.op.h+s.pad*2];n+l+1>i&&n>1&&([n,a,o]=[1,a+o+1,0]),[s.x,s.y]=[n,a],n+=l+1,o=Math.max(o,h)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+o+1)}}function zh(r,e,t,i){const n=[],a=[],o=[],s=[],l=[],h=[];for(let c=-1;c<Ho;c++){const d=c<0?-1:(c+1)/Ho;for(const{cut:f,x:g,y:v,pad:p}of r.items){const{op:m}=f,y=f.low;if(f.lift<2.6&&!y&&c>=0&&c%3!==2||y&&c>=0&&c<Ho-1)continue;const[T,x]=[m.x-p-e,m.x+m.w+p-e],M=m.h+p*2,E=Math.max(1,Math.ceil(M/22)),w=f.on?.top??0,_=t(f),S=a.length/3;for(let C=0;C<E;C++){const[U,O]=[M*C/E,M*(C+1)/E];for(const[D,P]of[[0,U],[0,O],[1,O],[0,U],[1,O],[1,U]])a.push(D?x:T,m.y-p+P,f.lift),o.push((g+(D?m.w+p*2:0))/r.w,(v+P)/r.h),s.push(f.cy,f.delay,_),l.push(w,y?c<0?-2:2:d),i&&n.push(...i(f))}h.push({of:m,from:S,to:a.length/3})}}const u=new It;return u.setAttribute("position",new pt(new Float32Array(a),3)),u.setAttribute("uv",new pt(new Float32Array(o),2)),u.setAttribute("seed",new pt(new Float32Array(s),3)),u.setAttribute("slab",new pt(new Float32Array(l),2)),i&&u.setAttribute("span",new pt(new Float32Array(n),4)),zo(u,h)}const Yt=121,An=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Go=r=>r*r*(3-2*r);class Dv{table=new Float32Array(Yt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(Yt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),o=x=>t.lean*(1-Go(An(x)));let s=0;const l=400;for(let x=0;x<l;x++)s+=Math.sin(o((x+.5)/l))/l;const h=(n-a)/s;let u=-e.height/2*(1-n/i),c=n;const d=h/l,f=e.height*(.5-t.anchor);let g=-1,v=-1;for(let x=0;x<l*3&&v<0;x++){const M=o((x+.5)/l);u+=Math.cos(M)*d,c-=Math.sin(M)*d;const E=u*i/(i-c);g<0&&E>=f&&(g=(x+1)*d,this.rest={y:u,z:c}),E>=e.height/2&&(v=(x+1)*d)}v<0&&(v=l*3*d),this.bottom=g,this.top=g-v;const p=Math.min(this.top-160,-e.height*.7),m=Math.max(this.bottom+320,e.height*.7);this.start=p,this.step=(m-p)/(Yt-1);for(let x=0;x<Yt;x++)this.lean[x]=o((g-(p+x*this.step))/h);this.bend(1);const{yaw:y,pitch:T}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:y,pitch:T}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(Yt-1),o=c=>{const d=c*i/a;return this.lean[c]*Go(An(e*1.35-d*.35))},s=Go(An(e)),l=Math.round(-n/i),h=l*i+n,u=o(l);t[l*3]=this.rest.y*s-Math.cos(u)*h,t[l*3+1]=this.rest.z*s+Math.sin(u)*h,t[l*3+2]=u;for(const c of[1,-1])for(let d=l+c;d>=0&&d<Yt;d+=c){const f=o(d),g=(f+t[(d-c)*3+2])/2;t[d*3]=t[(d-c)*3]-Math.cos(g)*i*c,t[d*3+1]=t[(d-c)*3+1]+Math.sin(g)*i*c,t[d*3+2]=f}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(Yt-2,Math.max(0,Math.floor(n))),o=n-a,s=this.table,l=s[a*3+2]+(s[a*3+5]-s[a*3+2])*An(o),h=s[a*3]+(s[a*3+3]-s[a*3])*o+Math.sin(l)*i;let u=s[a*3+1]+(s[a*3+4]-s[a*3+1])*o+Math.cos(l)*i;const c=e*Math.cos(this.yaw)+u*Math.sin(this.yaw);u=-e*Math.sin(this.yaw)+u*Math.cos(this.yaw);const d=h*Math.cos(this.pitch)-u*Math.sin(this.pitch);u=h*Math.sin(this.pitch)+u*Math.cos(this.pitch);const f=this.distance,g=f/Math.max(1,f-u);return{x:this.view.width/2+c*g,y:this.view.height/2-d*g,scale:g}}unproject(e,t,i=0){let n=0,a=0;for(let o=0;o<3;o++){let s=this.start,l=this.start+this.step*(Yt-1);for(let c=0;c<24;c++)a=(s+l)/2,this.project(n,a,i).y<t?s=a:l=a;const h=this.project(0,a,i),u=(this.project(100,a,i).x-h.x)/100;n=(e-h.x)/(u||1)}return{x:n,s:a}}}function Hh(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?69+5*An((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*An((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Vo=6,Ui=`
  #define HOVER 2.2
  #define HOVERS ${Vo}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${Yt}];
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
    float at = clamp((s - uStart) / uStep, 0.0, ${(Yt-1).toFixed(1)});
    int i = min(int(at), ${Yt-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(Yt-2).toFixed(1)}));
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
`,Cn=`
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
`,Wo=`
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
`,Xo=`
  flat in float vAct;
  in vec2 vNow;
  in float vThere;
`,qo=`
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
`,jo=`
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
`,Lv=`
  uniform float uTime;
  uniform float uThings[${Bo}];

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
`,pa=`${Ui}${qo}${Wo}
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
`,Ki=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,Gh=`
  // Light from above and behind: it pools where the sheet turns up towards it.
  vec3 lit(vec3 page, float lean, float pale) {
    float light = exp(-pow((lean - 0.52) / 0.36, 2.0));
    vec3 there = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    return mix(page, mix(there, page * (0.9 + 0.09 * light), pale), uOpen);
  }
`,fa=`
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
  ${Ki}${Gh}${jo}${Cn}${Xo}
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
`,$o=`${Ui}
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
`,Yo=`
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
  ${Ki}${Gh}${Cn}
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
`,Vh=`${Ui}${qo}${Wo}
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
`,Wh=`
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
  ${Ki}${jo}${Cn}${Xo}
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
`,Xh=`${Ui}${Lv}${qo}${Wo}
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
`,qh=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Ki}${jo}${Cn}${Xo}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,ma=12,Ov=26,Fv=`${Ui}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,kv=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${ma}];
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
    for (int i = 0; i < ${ma}; i++) {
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
`,jh=`${Ui}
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
`,$h=`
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
  ${Ki}${Cn}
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
`,Bv=`${Ui}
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
`,zv=`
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
  ${Ki}${Cn}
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
`,Hv=`${Ui}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,Gv=`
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
  ${Ki}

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
`,Pn=Math.PI*2,Ji=(r,e)=>Array.from({length:r},(t,i)=>e(i));class Vv{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,o,s=.5){const l=c=>[[e-n/2,t-a/2,c],[e+n/2,t-a/2,c],[e+n/2,t+a/2,c],[e-n/2,t+a/2,c]],[h,u]=[l(i),l(i+o)];this.poly(h,!0,s*.7),this.poly(u,!0,s),h.forEach((c,d)=>this.line(c,u[d],s))}circle(e,t,i,n,a=28,o=.5){this.poly(Array.from({length:a},(s,l)=>[e+Math.cos(l/a*6.28318)*n,t+Math.sin(l/a*6.28318)*n,i]),!0,o)}disc(e,t,i,n,a=28,o=.5){this.poly(Array.from({length:a},(s,l)=>[e+Math.cos(l/a*6.28318)*n,t,i+Math.sin(l/a*6.28318)*n]),!0,o)}label(e,t,i,n,a=0){const[o,s,l]=this.to([t,i,n]);this.labels.push({text:e,x:o,y:s,h:l,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const o of[n,a])this.line([t-4,i,o],[t+4,i,o],.35);this.label(e,t+8,i,(n+a)/2,1)}}function Wv(r,e,t=5){return r.flatMap(([i,n],a)=>{const[o,s]=r[(a+r.length-1)%r.length],[l,h]=r[(a+1)%r.length],u=Math.hypot(o-i,s-n),c=Math.hypot(l-i,h-n),d=Math.min(e,u/2)/u,f=Math.min(e,c/2)/c;return Ji(t+1,g=>{const v=g/t,p=1-v;return[i+(o-i)*d*p*p+(l-i)*f*v*v,n+(s-n)*d*p*p+(h-n)*f*v*v]})})}const Xv=(r,e)=>Ji(r,t=>[Math.cos((t+.5)/r*Pn)*e,Math.sin((t+.5)/r*Pn)*e]);function Yh(r){const e=(i,n,a)=>{for(let o=0;o<n;o++){const s=o/n*6.28318+.3;r.disc(Math.cos(s)*i,0,74+Math.sin(s)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const o=-.9+a/15*1.8;return[Math.cos(o)*i,0,74+Math.sin(o)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function Kh(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function Jh(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let o=0;o<6;o++){const s=Wv(Xv(4,a*(1-o*.15)),24*(1-o*.12),7);r.poly(s.map(([l,h])=>[l*i-h*n,l*n+h*i,10+e*27]),!0,o?.34-o*.035:.9)}}}function Zh(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function Qh(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,o=[Math.cos(a)*n,Math.sin(a)*n,i],s=h=>[o[0]*h,o[1]*h,98+o[2]*h],l=62+7*Math.sin(t*1.7);r.line(s(30),s(l),.2),r.line(s(l),s(l+3.5),1)}r.poly(Ji(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function qv(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const o of[-1,1]){for(let s=0;s<=e.height;s+=50){const l=s%500===0?13:s%100===0?7:4;r.segment([o*(t+5),s,0],[o*(t+5+l),s,0],s%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((s,l)=>{let h=n+l*170;for(;h<a;){const u=520+(h*7+l*131)%460;r.segment([o*(t+s),h,0],[o*(t+s),Math.min(a,h+u),0],.15-l*.025),h+=u+180+h*3%160}});for(let s=n;s<a;s+=100)r.segment([o*(t+34),s,0],[o*(t+(i?400:2200)),s,0],s%500===0?.085:.04)}}function ec(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(Ji(56,i=>{const n=i/56*Pn;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function tc(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(Ji(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function jv(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const g=document.createElementNS(i,"path");g.setAttribute("d",e),a.append(g),document.body.append(a),n=[g]}else{const g=t.querySelector(e);n=[...(g?.closest("svg")??g?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const o=[];for(const g of n.slice(0,24)){const v=g.getTotalLength();if(!v)continue;const p=Math.min(260,Math.max(24,Math.round(v/2))),m=v/p;let y=[];for(let T=0;T<=p;T++){const x=g.getPointAtLength(T*m),M=y[y.length-1];M&&Math.hypot(x.x-M[0],x.y-M[1])>m*1.6&&(o.push(y),y=[]),y.push([x.x,x.y])}o.push(y)}a.remove();const s=o.flat();if(!s.length)return;const[l,h]=[Math.min(...s.map(g=>g[0])),Math.max(...s.map(g=>g[0]))],[u,c]=[Math.min(...s.map(g=>g[1])),Math.max(...s.map(g=>g[1]))],d=112/Math.max(h-l,c-u,.001);r.swaying(.5,66);const f=11;for(let g=0;g<f;g++){const v=(g/(f-1)-.5)*40,p=g===0||g===f-1?.85:.26;for(const m of o)m.length>2&&r.poly(m.map(([y,T])=>[(y-(l+h)/2)*d,v,(c-T)*d+14]),!0,p)}}function ic(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*Pn*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly(Ji(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function nc(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Pn;r.poly(Ji(150,i=>{const n=i/150*Pn,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const rc=r=>{Zh(r,-30,0),Zh(r,44,-26)},$v={layers:Jh,burst:Qh,blossom:Yh,pixels:Kh,rings:ec,wave:tc,drums:rc,helix:ic,knot:nc};function Yv(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],qv(r,e,n,t);const o=new Vv(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:u,at:c,side:d,from:f},g)=>{const v=e.find(c);if(!v)return void e.remarks.push(`shape "${u}": nothing matches ${c}`);const p=d==="left"||!d&&g%2===0?-1:1;o.place(p*a,v.y+Math.min(v.h/2,260),p,p>0?.3:0),u==="logo"?jv(o,f??"header svg",document):$v[u]?.(o)}),o.labels;const s=[Jh,Yh,ec,rc,nc],l=[Qh,tc,ic,Kh],h=(u,c,d,f)=>{const g=e.height-160-d,v=Math.min(u.length,Math.floor(g/f)+1),p=Math.max(f,g/Math.max(1,u.length-.5));for(let m=0;m<v;m++){let y=d+m*p;for(;e.notes.some(T=>T.side===c&&y>T.y-90&&y<T.y+210)&&y<e.height;)y+=30;if(m&&y>e.height-100)break;o.place(c*a,y,c,c>0?.3:0),u[m](o)}};return h(s,1,460,t?900:720),h(l,-1,900,t?1100:860),o.labels}const ac=1500,Kv=800,wi=6,ga=2,oc=2,Jv=4,Zv=60,Qv=40,ex=14e5;let sc=0;const lc=new WeakMap,nr=r=>lc.get(r)??(lc.set(r,++sc),sc),tx=r=>!!r.blend||!!r.group;class ix{constructor(e,t,i,n){this.renderer=e,this.pictures=t,this.view=i,this.quiet=n,this.films=new Z0(t)}renderer;pictures;view;quiet;all=[];films;density=ga;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:n}=this.view();for(const a of _i(e.ops.filter(o=>!o.mover?.again)))t.size>=Qv||a.w*a.h>i*n*1.5||!this.films.moves(a)||a.live&&!ca(a.live)||t.set(a,{bare:!this.films.solid(a)});return t}build(e,t,i,n,a){const o=new Map(this.all.map(u=>[u.key,u]));this.all=[];const s=e.width/2,l=new Set(e.solids),h=new Set(e.cuts.map(u=>u.op));e.ops.forEach((u,c)=>{const{mover:d}=u,f=(M,E)=>e.ops.slice(c+1).filter(w=>!w.mover&&!n.has(w)&&!tx(w)&&w.alpha>.02&&!h.has(w)&&Ii(w,M)&&!e.solids.some(_=>_!==E&&_.top>(E?.top??0)&&w.x>=_.x-1&&w.y>=_.y-1&&w.x+w.w<=_.x+_.w+1&&w.y+w.h<=_.y+_.h+1));if(!d){if(!n.has(u))return;const M=pc(u),E=a.get(u)??e.solids.reduce((S,C)=>C.top>(S?.top??0)&&dc(C,M)?C:S,null),w=this.film(o,u,null,E,t,s,e.width),_=w?f(w,E):[];_.length&&this.add(o,null,E,w,_,void 0,t,s,i);return}let g=d.on;for(;g&&!l.has(g);)g=g.on;const v=Math.max(0,d.box.x),p={...d.box,x:v,w:Math.min(e.width,d.box.x+d.box.w)-v};if(p.w<oc||p.h<oc)return;const{ride:m}=d;m&&(m.cuts=m.cuts.filter(M=>!n.has(M.op)));const y=new Set(m?.cuts.filter(M=>M.op.kind==="text").map(M=>M.op));if(this.add(o,d,g,p,d.ops.filter(M=>!n.get(M)?.bare&&!y.has(M)),d.masks,t,s,i),d.ops.forEach((M,E)=>{if(!n.has(M))return;const w=m?.solids.reduce((S,C)=>C.top>(S?.top??0)&&dc(C,pc(M))?C:S,null)??null,_=this.film(o,M,d,w??g,t,s,e.width,w)?d.ops.slice(E+1).filter(S=>!n.has(S)&&!y.has(S)&&S.alpha>.02&&Ii(S,M)):[];_.length&&this.add(o,null,w??g,p,_,d.masks,t,s,i,d,w)}),m&&e.ops.slice(c+1).some(M=>M.mover?.ride?.window===m.window))return;const T=f(p,g),x=m?e.ops.reduce((M,{mover:E})=>(E?.ride?.window===m.window?E.ride.solids:[]).reduce((w,_)=>_.top>(w?.top??0)?_:w,M),null):null;T.length&&this.add(o,null,x?{...x,link:-1}:g,p,T,void 0,t,s,i)});for(const u of o.values())this.drop(u);return this.all.flatMap(u=>u.chunks.flatMap(c=>[c.mesh,...c.up]))}add(e,t,i,n,a,o,s,l,h,u=t,c=null){if(!a.length)return;const d=t?.again,f=u&&!d?{x:Math.min(...a.map(_=>_.x)),y:Math.min(...a.map(_=>_.y)),r:Math.max(...a.map(_=>_.x+_.w)),b:Math.max(...a.map(_=>_.y+_.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};u&&!d&&([f.r,f.b]=[Math.min(f.r,f.x+14e3),Math.min(f.b,f.y+6e3)]);const g=t?.ride,v=`${g?`rides ${nr(u.element)} ${g.solids.length} ${g.cuts.length}`:t?"on":u?`along ${nr(u.element)}`:"over"} ${Object.values(n)} ${JSON.stringify(o??0)} ${d?`part ${nr(t.element)}`:h(a)}`,p=e.get(v);e.delete(v);const m={key:v,mover:t,rides:u,film:null,foot:c,box:n,ops:a,chunks:[],fade:p?.fade??null,stale:p?.stale??!1,next:p?.next??0,news:p?.news??0};p&&(p.fade=null),!m.fade&&o?.length&&(m.fade=this.fade(n,o));const y={...s,uBox:{value:new rt(n.x-l,n.y,n.w,n.h)},uStand:{value:new rt(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...hc(u,l),uFade:{value:m.fade},uFaded:{value:m.fade?1:0},uActOf:{value:-1},uNear:{value:t?3e-5:4e-5}},[T,x]=d?[1,1]:[Math.max(1,Math.ceil((f.r-f.x)/ac)),Math.max(1,Math.ceil((f.b-f.y)/ac))],[M,E]=[(f.r-f.x)/T,(f.b-f.y)/x],w=g?nx(g.slides,f):Array.from({length:x*T},(_,S)=>({x:f.x+S%T*M,y:f.y+Math.floor(S/T)*E,w:M,h:E}));for(const[_,S]of w.entries()){const C=g?`${Object.values(S)} ${this.density} ${h(a.filter(H=>Ii(H,cc(S))))} ${h(g.cuts.map(H=>H.op).filter(H=>Ii(H,S)))}`:"",U=p?.chunks[_]??(g?[...e.values()].flatMap(H=>H.rides?.ride?.window===g.window?H.chunks:[]).find(H=>H.key===C&&H.map):void 0),O=U?.map??null,D=U?.cuts??null;U&&(U.map=U.cuts=null);const P=new gn({glslVersion:Oi,vertexShader:jh,fragmentShader:$h,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...y,uMap:{value:O},uArea:{value:new rt(S.x-l,S.y,S.w,S.h)},uPad:{value:wi}}}),k=new Dt(fc(n,l),P);k.frustumCulled=!1,k.renderOrder=3.5+Math.min(.4,this.all.length*.002);const z={key:C,area:S,map:O,mesh:k,up:[],packed:null,cuts:D};g&&this.raise(z,t,l,w),m.chunks.push(z)}this.all.push(m)}film(e,t,i,n,a,o,s,l=null){const h=(E,w)=>{const[_,S]=[Math.max(E.x,w.x),Math.max(E.y,w.y)];return{x:_,y:S,w:Math.min(E.x+E.w,w.x+w.w)-_,h:Math.min(E.y+E.h,w.y+w.h)-S}},u=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(E=>!E.turn).reduce(h,{x:t.x,y:t.y,w:t.w,h:t.h}),c=h(i?i.box:u,{x:0,y:-1e6,w:s,h:2e6});if(u.w<8||u.h<8||c.w<8||c.h<8)return null;const d=`plays ${t.live?`film ${nr(t.live)}`:t.src} ${i?nr(i.element):""} ${Object.values(u)} ${Object.values(c)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${n?n.top:0}`,f=e.get(d);e.delete(d);const g=f?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};g.op=t;const v=i?.masks,p={key:d,mover:null,rides:i,film:g,foot:l,box:c,ops:[t],chunks:[],fade:f?.fade??null,stale:!1,next:0,news:0};f&&(f.fade=null),!p.fade&&v?.length&&(p.fade=this.fade(c,v));const m=f?.chunks[0].map??null;f&&(f.chunks[0].map=null);const y=new gn({glslVersion:Oi,vertexShader:jh,fragmentShader:$h,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...a,uBox:{value:new rt(c.x-o,c.y,c.w,c.h)},uStand:{value:new rt(n?.top??0,n?.cy??0,n?.delay??0,n?n.link:-1)},...hc(i,o),uFade:{value:p.fade},uFaded:{value:p.fade?1:0},uActOf:{value:-1},uNear:{value:4e-5},uMap:{value:m},uArea:{value:new rt(u.x-o,u.y,u.w,u.h)},uPad:{value:0}}}),T=new Dt(fc(c,o),y);T.frustumCulled=!1,T.renderOrder=3.5+Math.min(.4,this.all.length*.002);const x={key:"",area:u,map:m,mesh:T,up:[],packed:null,cuts:null};p.chunks.push(x);const M=Math.min(ga,Math.max(1,this.films.fine(t)),Math.sqrt(ex/(u.w*u.h)));return g.paint=E=>{const w=performance.now(),_=x.map?.image??va(u,M),S=xa(_,u);S.clearRect(u.x,u.y,u.w,u.h),Rn(S,E,M,this.pictures),x.map?x.map.needsUpdate=!0:y.uniforms.uMap.value=x.map=this.texture(_,!0),g.ready=!0;const C=performance.now()-w;g.cost=g.cost?g.cost*.7+C*.3:Math.min(C,6)},m||(g.paint(t),t.live?.tagName==="CANVAS"&&(g.ready=!1)),this.all.push(p),c}update(e,t,i){const n=[];let a=!i,o=!1;for(const s of this.all){const{box:l,mover:h,rides:u}=s,c=Math.max(0,e-l.y-l.h,l.y-t);if(c>500){if(c>4e3&&!s.film)for(const g of s.chunks)this.empty(g);for(const g of s.chunks)uc(g,!1);continue}if(h?.again){i&&s.chunks[0].map?s.chunks[0].mesh.visible=!0:this.renew(s);continue}const d=u?.element.isConnected?ho(u):null,f=u?.ride?.slides[0]??{x:0,y:0};for(const g of s.chunks){const{area:v,mesh:p}=g,{uniforms:m}=p.material,y=m.uPlace.value;d&&(y.set(d.x,d.y,d.sx,d.sy),m.uAlpha.value=d.alpha,s.foot&&(m.uStand.value.x=Fl(s.foot,u)));const T={x:f.x+(v.x-f.x)*y.z+y.x,y:f.y+(v.y-f.y)*y.w+y.y,w:v.w*y.z,h:v.h*y.w},x=m.uAlpha.value<.004,M=w=>!(x&&!w)&&T.x<l.x+l.w+w&&T.x+T.w>l.x-w&&T.y<l.y+l.h+w&&T.y+T.h>l.y-w;if(s.film){s.stale&&s.film.time<0&&s.film.paint(s.film.op),p.visible=!!g.map&&M(0),M(0)&&!c&&n.push(s.film);continue}const E=!g.map||s.stale;E&&M(400)&&(M(0)||!o)?(o=!0,this.paint(s,g)):E&&a&&u?.slides&&(a=!1,this.paint(s,g)),uc(g,!!g.map&&M(0))}s.stale=!1}!i&&n.length&&this.films.update(n,performance.now())}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>Zv||!Dg(t.element)))return;const{ops:a,x:o,y:s}=t.again();if(a.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>Gl(t.element)),e.next=n+30,i.map))return Gl(t.element);const{box:l,at:h}=t,u={x:l.x-wi,y:l.y-wi,w:l.w+wi*2,h:l.h+wi*2},c=Math.min(ga,4096/u.w,4096/u.h),d=i.map?.image??va(u,c),f=xa(d,u);f.clearRect(u.x,u.y,u.w,u.h),f.translate(h.x-o,h.y-s),Uo(f,a,c,this.pictures),i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(d,!0),i.mesh.visible=!0;const g=performance.now();e.next=Math.max(e.next,g+(g-n)*Jv-14)}assign(e){for(const{mover:t,rides:i,ops:n,chunks:a}of this.all){const o=e((t??i)?.element??n[0]?.element);for(const{mesh:s}of a)s.material.uniforms.uActOf.value=o}}late(e){for(const t of this.all)_i(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=cc(t.area),n=Math.min(e.rides?.slides?this.density:ga,4096/i.w,4096/i.h),a=va(i,n),o=xa(a,i);if(Uo(o,e.ops.filter(l=>Ii(l,i)),n,this.pictures),t.map=this.texture(a),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const s=document.createElement("canvas");Ih(s,t.packed,this.density,this.pictures),t.cuts=this.texture(s);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,n){const a=t.ride,{area:o,mesh:s,cuts:l}=e,h=m=>n.findIndex(y=>m.x+m.w/2<y.x+y.w&&m.y+m.h/2<y.y+y.h)===n.indexOf(o),u=a.solids.filter(h),c=a.cuts.filter(m=>h(m.op)),d=rx(a.ground),f={...s.material.uniforms,uSolid:s.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new rt(1,0,1,0)},uCuts:{value:l}},g=m=>[m.x-i,m.y,m.x+m.w-i,m.y+m.h],v=m=>g(Ol(m)),p=(m,y,T,x,M,E={},w={},_=!1)=>{y&&m.setAttribute("span",new pt(new Float32Array(y.flat()),4));const S=new gn({glslVersion:Oi,vertexShader:T,fragmentShader:x,uniforms:{...f,...w},defines:{RIDE:""},side:2,...E}),C=_?new Vs(m,S):new Dt(m,S);C.frustumCulled=!1,C.renderOrder=M,C.visible=!1,e.up.push(C)};if(u.length){const[m,y]=[new Oh,new Fh],[T,x]=[[],[]];for(const M of u){kh(m,y,M,i,M.link);const E=v(M);for(;T.length<m.position.length/3;)T.push(E);for(;x.length<y.position.length/3;)x.push(E)}p(m.geometry(),T,pa,fa,3.45),p(m.geometry(),T,pa,fa,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilZPass:7682},{uShadow:{value:1}}),p(y.geometry(),x,Xh,qh,5,{transparent:!0,depthWrite:!1},{},!0)}if(c.length){e.packed=Bh(c,Math.min(2e3,3600/this.density));const m=zh(e.packed,i,y=>y.on&&y.on.link>=0?y.on.link:y.link,y=>y.on?.ride?v(y.on):g(y.op));p(m,null,Vh,Wh,4,{transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=va(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return Rn(xa(n,e),a,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new Xs(e);return i.generateMipmaps=!0,i.minFilter=1008,i.magFilter=1006,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:n}of[t.mesh,...t.up])i.dispose(),n.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function hc(r,e){const t=r?.ride?.slides[0];return{uPlace:{value:new rt(0,0,1,1)},uOrigin:{value:new et(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const cc=({x:r,y:e,w:t,h:i})=>({x:r-wi,y:e-wi,w:t+wi*2,h:i+wi*2});function uc({mesh:r,up:e},t){r.visible=t;for(const i of e)i.visible=t}const dc=(r,e)=>e.x>r.x-2&&e.y>r.y-2&&e.x+e.w<r.x+r.w+2&&e.y+e.h<r.y+r.h+2;function nx(r,e){const t=e.b-e.y>e.r-e.x&&r.length>1&&Math.abs(r[1].x-r[0].x)<24,[i,n]=t?[e.y,e.b]:[e.x,e.r],a=r.map(s=>t?[s.y,s.y+s.h]:[s.x,s.x+s.w]).sort((s,l)=>s[0]-l[0]),o=[i];return a.forEach(([,s],l)=>{const h=a[l+1],u=o[o.length-1];h&&h[0]>=s-1&&h[1]-u>Kv&&s<n&&o.push((s+h[0])/2)}),o.push(n),o.slice(1).map((s,l)=>t?{x:e.x,y:o[l],w:e.r-e.x,h:s-o[l]}:{x:o[l],y:e.y,w:s-o[l],h:e.b-e.y})}function rx(r){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=r,e.fillRect(0,0,1,1);const[t,i,n]=[...e.getImageData(0,0,1,1).data].map(a=>a/255);return{color:new it().setRGB(t,i,n),light:t*.3+i*.59+n*.11}}function pc(r){return r.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,n]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:n,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-n}},r)}function va(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function xa(r,e){const t=r.getContext("2d");return Yi(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function fc(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let s=0;s<t;s++){const[l,h]=[r.y+r.h*s/t,r.y+r.h*(s+1)/t];a.set([i,l,0,i,h,0,n,h,0,i,l,0,n,h,0,n,l,0],s*18)}const o=new It;return o.setAttribute("position",new pt(a,3)),o}const Ko=4,ax=1450,ox=1e3,sx=85,lx=170,hx=7,Jo=1600,Zo=15,cx=520,ux=260,Qo={link:-1,solid:null},dx=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,px=r=>1-Math.pow(1-Math.pow(r,1.35),2.6);class fx{constructor(e,t,i,n,a,o,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=o,this.acts=s,this.renderer=new ug({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Un,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new ix(this.renderer,a,()=>this.view,o),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new et},uHover:{value:Array.from({length:Vo},()=>new et(-7,0))},uScreen:{value:new et(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new ee},uWide:{value:0},uClean:{value:null},uCleaned:{value:0},...s.uniforms}}canvas;settings;scroller;pages;pictures;reduced;acts;scan;path;open=0;hit=Qo;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new jc;root=new Fn;camera=new Xt;view={width:1,height:1};shared;labels=[];things=new Cv;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";standing=[];prints=[];widened={from:0,at:-1e4};onAct=()=>{};dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),_h(document,1500)]),O0(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(_i(t.ops),Jo,this.late);const i=await ih(Jo);return this.dead||((i||_i(t.ops).some(n=>n.kind==="image"&&n.src&&!n.src.startsWith("data:")&&(e.seeThrough(n.src)||e.ground(n.src))))&&(t=this.pages.read(this.scroller,e)??t),await e.load(_i(t.ops),Jo,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){const i=this.acts.all.length?90:700;let n=this.read();if(await ih(i)){if(t())return null;n=this.read()}return!n||this.dead?!1:!e&&mc(n)===this.signature?(this.scan.links=n.links,this.follow(n),this.frames=Zl(n),this.scan.ops.forEach((a,o)=>a.element=n.ops[o]?.element),this.scan.solids.forEach((a,o)=>a.element=n.solids[o]?.element??a.element),this.enter(),!1):(await this.pictures.load(_i(n.ops),i,this.late),this.dead?!1:t()?null:(this.build(n),this.enter(),!0))}read(){return this.acts.rested(()=>this.pages.read(this.scroller,this.pictures))}shows(e){return this.scan.ops.some(t=>t.alpha>.02&&t.element&&e.contains(t.element))}hold(){const{left:e,width:t}=this.scan;Lt.at={left:e,width:t,view:this.scroller.width}}loosen(){return!Lt.at||Lt.at.loose?!1:(Lt.at.loose=!0,!0)}enter(){const{acts:e}=this;e.all.length&&(e.clear(e.all.filter(t=>t.leaving||t.fresh&&(!t.rest||!this.shows(t.element)))),e.play(e.all.filter(t=>t.fresh),!0),this.act())}set(e){this.acts.rested(()=>{},e),this.acts.play(e.filter(t=>t.rest),!1),this.act()}act(){const{acts:e,scan:t}=this;for(const u of this.prints)this.root.remove(u),u.geometry.dispose(),u.material.dispose();this.prints=[];const i=t.width/2,{shift:n}=t.parts[0],a=(u,c)=>!!c&&u.element.contains(c),o=({rest:u})=>({x:u.l-t.left,y:u.top+n,w:u.r-u.l,h:u.b-u.top}),s=e.playing.filter(u=>e.playing.some(c=>{if(c===u||!c.element.contains(u.element))return!1;const d=o(u);return t.ops.some(f=>(f.kind==="fill"||f.kind==="image")&&!f.mover&&a(c,f.element)&&!a(u,f.element)&&f.x<=d.x+1&&f.y<=d.y+1&&f.x+f.w>=d.x+d.w-1&&f.y+f.h>=d.y+d.h-1)}));s.length&&e.clear(s);const{playing:l}=e,h=u=>{for(let c=l.length-1;c>=0;c--)if(a(l[c],u))return c;return-1};for(const u of this.standing)Pv(u,c=>l.length?h(c.element):-1);this.strips.assign(h);for(const[u,c]of l.entries()){const d=o(c);let[f,g,v,p]=[d.x,d.y,d.x+d.w,d.y+d.h];for(const m of t.ops)m.mover||m.kind==="shadow"||h(m.element)!==u||([f,g]=[Math.min(f,Math.max(m.x-2,d.x-_a)),Math.min(g,Math.max(m.y-2,d.y-_a))],[v,p]=[Math.max(v,Math.min(m.x+m.w+2,d.x+d.w+_a)),Math.max(p,Math.min(m.y+m.h+2,d.y+d.h+_a))]);c.room={x:f-i,y:g,w:v-f,h:p-g}}for(const u of this.tiles){const c=l.filter(({room:v})=>v.y<u.to&&v.y+v.h>u.from);if(u.clean?.dispose(),u.clean=null,u.uniforms.uCleaned.value=c.length?1:0,u.uniforms.uClean.value=null,!c.length)continue;const d=u.doc.createElement("canvas"),f=u.ops.filter(v=>h(v.element)<0),g=!f.some(v=>!(v.kind==="fill"&&v.w>t.width*.9)&&c.some(({room:p})=>Ii(v,{...p,x:p.x+i})));ha(d,u,g?.5:this.fine(u),f,u.background,this.pictures),u.uniforms.uClean.value=u.clean=this.texture(d,!1);for(const v of c){const{x:p,y:m,w:y,h:T}=v.room,[x,M]=[Math.max(m,u.from),Math.min(m+T,u.to)],E=t.solids.reduce((S,C)=>C.top>(S?.top??0)&&!a(v,C.element)&&h(C.element)<0&&p+i>=C.x-2&&m>=C.y-2&&p+i+y<=C.x+C.w+2&&m+T<=C.y+C.h+2?C:S,null),w=new gn({glslVersion:Oi,vertexShader:Bv,fragmentShader:zv,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...u.uniforms,uActOf:{value:l.indexOf(v)},uStand:{value:new rt(E?.top??0,E?.cy??0,E?.delay??0,E?E.link:-1)}}}),_=new Dt(vc(p,p+y,x,M),w);_.frustumCulled=!1,_.renderOrder=(E?3.2:.6)+l.indexOf(v)*.002,this.prints.push(_)}}this.prints.length&&this.root.add(...this.prints)}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},n)=>{const a=t[n]?.mover;if(!a)return;const{window:o,ref:s,rest:l,size:h,alone:u}=a.ride;i.element=a.element,Object.assign(i.ride,{window:o,ref:s,rest:l,size:h,alone:u})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=co(t,e),{box:n}=e,[a,o]=[Math.max(i.x,n.x),Math.max(i.y,n.y)],[s,l]=[Math.min(i.x+i.w,n.x+n.w)-a,Math.min(i.y+i.h,n.y+n.h)-o];return s>4&&l>4?[{...t,x:a,y:o,w:s,h:l,top:Math.round(Fl(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}carryOn=()=>{};late=e=>{this.strips.late(e),this.scan?.ops.some(t=>t.kind==="image"&&(t.src===e||t.live===e)&&t.w>this.scan.width*.9)&&this.carryOn();for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t=this.scan?.width,i={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.standing=[],this.trash=[],this.tiles=[],this.scan=e,this.signature=mc(e),this.frames=Zl(e),this.resize();const{shared:n,pictures:a}=this,o=e.width/2,s=e.width+e.gutter*2;t&&t!==e.width&&this.open>.9&&!this.reduced&&(this.widened={from:t,at:performance.now()});const l={...n,uHalf:{value:o},uGutter:{value:e.gutter},uShadow:{value:0}},h=[],u=this.path.near,c=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*u),c/s),this.strips.density=this.density;const d=xx(e),f=({from:P,to:k},z,H)=>z+H/2>=P&&z+H/2<k,g=d.map(P=>{const k=[...e.solids,...e.cuts.map(z=>z.op)].filter(z=>f(P,z.y,z.h)&&z.h<ts);return{top:Math.min(P.from,...k.map(z=>z.y-3)),end:Math.max(P.to,...k.map(z=>z.y+z.h+3))}}),v=(P,k)=>d.some((z,H)=>f(z,P,k)&&P>=g[H].top&&P+k<=g[H].end);e.solids=e.solids.filter(P=>v(P.y,P.h));const p=new Set(e.solids);e.cuts=e.cuts.filter(P=>v(P.op.y,P.op.h)&&(!P.on||p.has(P.on)));const m=new Fh,y=new Map(i.tiles.map(P=>[P.key,P])),T=new Set(e.cuts.filter(P=>P.op.kind==="text").map(P=>P.op)),x=this.strips.pick(e),M=new Map;for(const{op:P,on:k,lift:z,cy:H,delay:Q,link:q}of e.cuts)x.has(P)&&M.set(P,{...P,r:0,lift:z,base:k?.top??0,top:(k?.top??0)+z,cy:H,delay:Q,link:q,kind:"image",on:k,element:document.body});e.cuts=e.cuts.filter(P=>!M.has(P.op));for(const[P,{bare:k}]of x)(k||M.has(P))&&T.add(P);for(const[P,{from:k,to:z,background:H,doc:Q}]of d.entries()){const{top:q,end:te}=g[P],oe={x:0,y:q-gc,w:e.width,h:te-q+gc*2},Ne=e.ops.filter(ne=>Ii(ne,oe)&&!T.has(ne)),be=e.cuts.filter(ne=>ne.op.y+ne.op.h/2>=k&&ne.op.y+ne.op.h/2<z),ze=vx(H,e),ke=ze[0]*.3+ze[1]*.59+ze[2]*.11>.5,Ve={...l,uMap:{value:null},uCuts:{value:null},uGround:{value:new it().setRGB(...ze)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uClean:{value:null},uCleaned:{value:0},uDark:{value:ke?.26:.5},uTile:{value:new ee(oe.w,oe.y,oe.h)}},ae=be.length?Bh(be,Math.min(2e3,c/this.density)):null,se=`${k} ${z} ${oe.y} ${oe.h} ${e.width} ${this.density} ${H} ${es(Ne)} ${be.length}`,A={...oe,from:k,to:z,background:H,doc:Q,ops:Ne,key:se,packed:ae,uniforms:Ve,meshes:[],map:null,cuts:null,was:null,stale:!1,clean:null},G=y.get(se);if(G&&!G.stale)[A.map,A.cuts]=[G.map,G.cuts],[G.map,G.cuts]=[null,null],this.dress(A);else if(!this.reduced&&this.open>.9&&!this.acts.all.length&&!Ne.some(ne=>ne.mover)){const ne=i.tiles.find(Y=>Y.map&&!Y.was&&Y.from===k&&Y.to===z&&Y.w===oe.w&&Y.y===oe.y&&Y.h===oe.h&&!Y.ops.some(W=>W.mover));ne&&([A.was,ne.map]=[ne.map,null],Ve.uWas.value=A.was,Ve.uMix.value=0)}const B=(ne,Y,W,re,ce,ge={})=>{const he=this.mesh(ne,Y,W,re,ce,ge);return h.push(he),he};B(rr(o+e.gutter,k,z),$o,Yo,Ve,0);const $=new Oh;for(const ne of e.solids)ne.y+ne.h/2>=k&&ne.y+ne.h/2<z&&kh($,m,ne,o,ne.link);if($.position.length){const ne=$.geometry();this.standing.push(ne),A.meshes.push(B(ne,pa,fa,Ve,3)),A.meshes.push(B(ne,pa,fa,{...Ve,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilZPass:7682}))}if(ae){const ne=zh(ae,o,Y=>Y.on&&Y.on.link>=0?Y.on.link:Y.link);this.standing.push(ne),A.meshes.push(B(ne,Vh,Wh,Ve,4,{transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}))}for(const ne of A.meshes)ne.visible=!!A.map;this.tiles.push(A)}const[E,w]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],_=P=>({...l,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new ee(1,0,1)},uGround:{value:new it().setRGB(...P)}}),S=[_(E),_(w)];h.push(this.mesh(rr(o+e.gutter,-3200,0),$o,Yo,S[0],0)),h.push(this.mesh(rr(o+e.gutter,e.height,e.height+3200),$o,Yo,S[1],0));const C=P=>new ee(...P[0]*.3+P[1]*.59+P[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=o+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const P=e.sections.map(k=>k.y).slice(0,ma);for(;P.length<ma;)P.push(-9999);h.push(this.mesh(rr(Ov,-40,e.height+40),Fv,kv,{...l,uDot:{value:C(e.ground)},uTrack:{value:this.track},uStops:{value:P},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const U=[];this.carryOn=()=>[this.edgeColor(e,0),this.edgeColor(e,e.height-1)].forEach((P,k)=>{S[k].uGround.value.setRGB(...P),U[k]&&(U[k].value=C(P))});const O=this.view.width<768;if(this.settings.stars!==!1){const P=(H,Q,q,te,oe,Ne={value:C(te)})=>{U.push(Ne);const be={value:e.width/Math.round(e.width/q)};h.push(this.mesh(rr(o,H,Q),Hv,Gv,{...l,uPitch:be,uDot:Ne,...oe},.5,{transparent:!0,depthWrite:!1}))},k=Math.max(1,1.2/u);P(-3200,-4,(O?6.5:9)*k,E,{uTop:this.above,uEnd:{value:-4}});const z=e.height+6;P(z,e.height+3200,(O?5:6.5)*k,w,{uTop:this.below,uEnd:{value:z},uSince:this.arrived}),this.horizon()}h.push(...this.strips.build(e,l,es,x,M)),this.labels=Yv(m,e,O,this.settings.shapes),this.things.set(Tv(m));const D=m.geometry();this.standing.push(D),h.push(this.mesh(D,Xh,qh,l,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...h),this.renderer.compile(this.scene,this.camera),this.root.remove(...i.objects),this.prints=this.prints.filter(P=>(P.geometry.dispose(),P.material.dispose(),!1));for(const P of i.trash)P.dispose();for(const P of i.tiles)this.strip(P),this.fade(P);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,o={},s=!1){const l=new gn({glslVersion:Oi,vertexShader:t,fragmentShader:i,uniforms:n,side:2,...o});this.trash.push(l,e);const h=s?new Vs(e,l):new Dt(e,l);return h.frustumCulled=!1,h.renderOrder=a,h}edgeColor(e,t){const i=document.createElement("canvas"),n=t>0?e.width/24:Math.min(24,e.width/24),a=t>0?Math.max(0,t+1-n*1.5):0;if(ha(i,{x:0,y:a,w:e.width,h:n},1/n,e.ops.filter(c=>(c.kind==="fill"||c.kind==="image"&&c.alpha>.5)&&!c.mover&&c.w>e.width*.9&&c.y<=a+1&&c.y+c.h>=a+n-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:o}=i.getContext("2d").getImageData(0,0,i.width,1),s=c=>o.reduce((d,f,g)=>g%4===c?d+f:d,0)/i.width/255,l=[s(0),s(1),s(2)],h=Math.max(...l),u=h>.12&&h<.62&&e.ops.some(c=>c.kind==="image"&&c.w>e.width*.9&&c.y<=a+1&&c.y+c.h>=a+n-1)?.2:1;return l.map(c=>c*u)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.clean?.dispose(),e.clean=e.uniforms.uClean.value=null,e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t,i=!1){const{path:n,middle:a,tiles:o}=this,[s,l]=[a+n.top,a+n.bottom],h=v=>Math.max(0,s-v.to,v.from-l),u=performance.now(),c=o.filter(v=>(!v.map||v.stale)&&h(v)<=t).sort((v,p)=>h(v)-h(p));for(const v of c)if(this.paint(v),this.painted=performance.now(),this.painted-u>e)break;const d=o.filter(v=>v.map),f=(this.view.width<768?26e6:72e6)/(this.density*this.density);let g=d.reduce((v,p)=>v+p.w*p.h,0);if(i&&!c.length){const v=o.filter(p=>!p.map||p.stale).sort((p,m)=>h(p)-h(m))[0];v&&g+v.w*v.h<f*.9&&(this.paint(v),this.painted=performance.now())}if(!(g<=f))for(const v of d.sort((p,m)=>h(m)-h(p))){if(g<=f||h(v)<300)break;g-=v.w*v.h,this.strip(v),this.dress(v)}}fine=e=>Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h);paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=this.fine(e),n=e.doc.createElement("canvas");if(ha(n,e,i,e.ops,e.background,t),e.map=this.texture(n,!1),e.packed){const a=e.doc.createElement("canvas");Ih(a,e.packed,i,t),e.cuts=this.texture(a,!0)}this.dress(e)}texture(e,t){const i=new Xs(e);return i.generateMipmaps=!0,i.minFilter=1008,i.magFilter=1006,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=Hh(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new Dv(e,t);const{path:i,camera:n,shared:a}=this;this.widen(performance.now()),n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}widen(e){const{path:t,view:i,scan:n,shared:a,widened:o}=this,s=Math.min(1,(e-o.at)/cx),l=1-(1-s)**3,h=o.from+(n.width-o.from)*l,u=s<1?h:n.width;a.uWide.value!==u/2&&(a.uWide.value=u/2,t.fit(i,Hh(i,u+n.gutter*2)),a.uPath.value=t.table,a.uStart.value=t.start,a.uStep.value=t.step,a.uRange.value.set(t.top,t.bottom),this.horizon())}frames=[];painted=0;moved=-1e4;drawn=0;out=()=>{};start(){const e=new Promise(t=>this.out=t);return this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick)),e}keepClear(e){this.things.keepClear(e)}close(){this.out(),this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-this.given/this.most)}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[n,a]=[t+this.scan.width/2,i+this.middle],o=this.scan.ops.find(({mover:s})=>s?.ride&&n>=s.box.x&&n<=s.box.x+s.box.w&&a>=s.box.y&&a<=s.box.y+s.box.h)?.mover.ride.window;return o&&o.scrollWidth>o.clientWidth+8&&/auto|scroll/.test(getComputedStyle(o).overflowX)?o:null}beneath(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0);return{x:t+this.scan.width/2+this.scan.left,y:i+this.middle-this.scan.parts[0].shift-this.scroller.top}}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e){const{left:t,top:i,right:n,bottom:a}=e.getBoundingClientRect();if(this.scan.ops.some(l=>l.mover?.slides&&e.contains(l.mover.element)))return!1;const o=this.scroller.top+this.scan.parts[0].shift,s=({x:l,y:h,w:u,h:c})=>l+u>t-this.scan.left&&l<n-this.scan.left&&h+c>i+o&&h<a+o;return!this.scan.cuts.some(l=>s(l.op))&&![...this.scan.solids,...this.riders()].some(l=>s(l)&&!(l.w>n-t&&l.h>a-i))}pick(e){if(this.open<.9)return Qo;const{scan:t,path:i}=this,n=t.width/2,a=h=>{const{x:u,s:c}=i.unproject(e.x,e.y,h);return{x:u+n,y:c+this.middle}},o=a(0),s=[...t.solids,...this.riders()].filter(h=>Math.abs(h.y+h.h/2-o.y)<h.h/2+60),l=[...new Set(s.map(h=>h.top))].sort((h,u)=>u-h);for(const h of l){const u=a(h),c=s.find(f=>f.top===h&&u.x>=f.x&&u.x<=f.x+f.w&&u.y>=f.y&&u.y<=f.y+f.h);if(!c)continue;const d=this.linkAt(u);return{link:d>=0?d:c.link,solid:c.link>=0?c:null}}return{link:this.linkAt(o),solid:null}}linkAt(e){let t=-1,i=1/0;if(this.scan.links.forEach((a,o)=>{const s=so(a);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[o,s.w*s.h])}),t>=0)return t;let n=hx;return this.scan.links.forEach((a,o)=>{const s=so(a);if(s.w<=0||s.h>32||s.w>200)return;const l=Math.hypot(Math.max(s.x-e.x,0,e.x-s.x-s.w),Math.max(s.y-e.y,0,e.y-s.y-s.h));l<n&&([t,n]=[o,l])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+(this.path.lead-this.given*e)*this.open,e}get given(){return Math.min(this.path.lead,this.most*.5)}above={value:-1};below={value:1};horizon(){const{path:e,view:t,scan:i,given:n}=this;this.above.value=Math.min(-44,e.top+t.height/2+e.lead),this.below.value=Math.max(i.height+46,this.most+t.height/2+e.lead-n+e.bottom)}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now();this.acts.follow(e),this.acts.found.length&&this.onAct("new"),this.widen(t);const i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/ax:-i/ox;this.drawn<Ko&&++this.drawn===Ko?this.out():this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+(this.drawn<Ko?0:n))),this.open=this.wanted?px(this.progress):dx(this.progress);const a=this.position(),o=this.reduced?1:1-Math.exp(-i/sx);this.scroll+=(a-this.scroll)*o,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const s=this.middleAt();this.done+=(s-this.done)*(this.reduced?1:1-Math.exp(-i/lx));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},h=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*h,this.lean.y+=(l.y-this.lean.y)*h,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const u=e-this.moved<140,c=mx(this.scan),d=this.progress===1&&!c&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:5,this.progress<1||c?0:this.view.height*(u?.6:1.4),d),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=u?Qo:this.pick(this.pointer)),this.hover(i);for(const m of this.tiles)m.was&&(m.uniforms.uMix.value=Math.min(1,m.uniforms.uMix.value+i/ux),m.uniforms.uMix.value===1&&this.fade(m));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:f}=this;f.uOpen.value=this.open,this.reduced||(f.uTime.value=(e-this.started)/1e3),this.open>.45&&(f.uSince.value=this.reduced?99:f.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const g=f.uTouch.value,v=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;v&&g.set(v.x,v.s+this.middle,g.z),g.z+=((v?1:0)-g.z)*h,f.uDone.value=this.done*this.scan.height,f.uScroll.value=this.middle,this.acts.playing.length&&this.acts.show(e,this.scan.left+this.scan.width/2,this.scan.parts[0].shift)&&this.onAct("done"),this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,acting:this.acts.playing.length>0&&this.acts.large,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const p=performance.now()-t;this.cost.frames++,this.cost.total+=p,this.cost.worst=Math.max(this.cost.worst,p),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Vo;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let o=e/1e3;o>0;o-=.008){const s=Math.min(.008,o);n.speed+=((a-n.amount)*Zo*Zo-2*Zo*n.speed)*s,n.amount+=n.speed*s}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return ha(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,_i(t.ops).filter(a=>!a.mover),t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const mx=r=>r.ops.some(e=>e.mover&&Il(e.mover)),gx=(r,e)=>r==="mover"&&e?.again?e.at:r==="ride"||r==="live"||r==="pane"||r==="slides"||r==="element"||r==="on"?void 0:r==="turn"&&e?e.map(t=>Math.round(t*100)):e,es=r=>JSON.stringify(r.filter(e=>!e.idle),gx),mc=r=>`${r.width} ${r.height} ${r.links.length} ${es(r.ops)}`;function vx(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const _a=40,gc=24,ts=1100;function xx(r){const[e,t]=[260,620],i=[...r.solids.map(o=>[o.y-3,o.y+o.h+3]),...r.cuts.map(o=>[o.op.y-3,o.op.y+o.op.h+3])].sort((o,s)=>o[0]-s[0]),n=[];for(const[o,s]of i){const l=n[n.length-1];l&&o<=l[1]?l[1]=Math.max(l[1],s):n.push([o,s])}const a=[];for(const o of r.parts){let s=o.from;for(;s<o.to;){let l=Math.min(o.to,s+t);o.to-l<120&&(l=Math.min(o.to,s+ts));const h=l<o.to&&n.find(([u,c])=>l>u&&l<c);h&&(h[0]>=s+e?l=h[0]:h[1]<=s+ts&&(l=h[1])),l=Math.min(o.to,l),a.push({from:s,to:l,background:o.background,doc:o.doc}),s=l}}return a}const rr=(r,e,t)=>vc(-r,r,e,t);function vc(r,e,t,i){const n=Math.max(1,Math.ceil((i-t)/16)),a=new Float32Array(n*18);for(let s=0;s<n;s++){const l=t+(i-t)*s/n,h=t+(i-t)*(s+1)/n;a.set([r,l,0,r,h,0,e,h,0,r,l,0,e,h,0,e,l,0],s*18)}const o=new It;return o.setAttribute("position",new pt(a,3)),o}const _x=`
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
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${d0}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,xc=r=>r.kind==="text"?r.text:r.kind==="image"?r.src:r.kind,_c=420,yx=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Nn=new rv;let ya=null;const yc=()=>{const{style:r}=document.documentElement,e=["scrollbar-width","scrollbar-gutter"].map(i=>[i,r.getPropertyValue(i),r.getPropertyPriority(i)]),{overflowY:t}=getComputedStyle(document.documentElement);return window.innerWidth===document.documentElement.clientWidth&&document.documentElement.getBoundingClientRect().width>=window.innerWidth-.5?()=>{}:(t!=="hidden"&&r.setProperty("scrollbar-width","none","important"),r.setProperty("scrollbar-gutter","auto","important"),()=>{for(const[i,n,a]of e)n?r.setProperty(i,n,a):r.removeProperty(i);r.length||document.documentElement.removeAttribute("style")})},Mx=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},Ma=r=>(ya?.of!==r&&(ya={of:r,is:new G0(r,Mx())}),ya.is);async function wx(r){const e=Ma(r);await e.open();const t=e.read(new Ro(document,r),Nn);t&&await Nn.load(_i(t.ops),8e3,()=>{})}class bx{constructor(e){this.settings=e,this.unbar=yc();const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new Ro(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(_x),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this}),this.acts=new Hg(this.host,()=>this.scroller.top,this.reduced),this.stage=new fx(this.canvas,e,this.scroller,Ma(e),Nn,this.reduced,this.acts),this.overlay=new jg(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new yv(a(".twins"),Nn,this.reduced),this.fronts=new W0(this.host),this.hovers=new q0(()=>{this.pressed=performance.now(),this.again(!1,!0),this.waits.push(window.setTimeout(()=>this.again(!1,!0),320))}),this.panes=new f0(i,this.back.parentElement,this.reduced),document.body.append(this.host);const o=Bt(document.body);o!==1&&this.host.style.setProperty("zoom",String(1/o))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;acts;overlay;panes;fronts;hovers;twins;scroller;abort=new AbortController;observers=[];reduced=yx();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};unbar;closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted||(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.twins.draw(a),this.panes.draw(a,e.frames),this.root.dataset.phase==="open"&&this.hovers.over(e.scan.links[a.hit.link]?.element??null),this.root.toggleAttribute("data-hot",a.hit.link>=0||!!this.over&&!!this.panes.at(this.over))},t.onActive=a=>{this.list.querySelectorAll("button").forEach((o,s)=>s===a?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current"))},e.onAct=a=>a==="done"?this.finish():this.begin(),e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),await e.start(),this.abort.signal.aborted||this.root.dataset.phase!=="loading")?!1:(this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.sweeps=1,this.sweep(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}sweeping=!1;sweeps=0;sweep=async()=>{const{scroller:e,track:t}=this;if(this.sweeping||this.waking||this.sweeps<1)return;const i=window.innerHeight*.85;if(e.most<40)return;this.sweeps--,this.sweeping=!0,Vr(1500);let n=e.top,a=!1;const o=performance.now(),s=()=>new Promise(l=>requestAnimationFrame(l));await s(),await s(),e.top<n-i/3&&(n=e.top);for(let l=n>i/2?0:i,h=0;h<15;l+=i,h++){const u=e.most;if(e.to(Math.min(l,u)),this.put=e.top,this.walked=performance.now(),await s(),await s(),lh(e),this.abort.signal.aborted)return;if(Math.abs(e.top-this.put)>i/3&&([n,a]=[e.top,!0]),l>=u||performance.now()-o>1200||this.went>o)break}!a&&this.root.dataset.phase==="open"&&(n=Math.min(t.scrollTop,e.most)),e.to(n),this.put=e.top,this.walked=performance.now(),await s(),this.sweeping=!1,a&&(this.jump=n,this.land())};async arrived(){const e=this.went;await this.sweep(),!(e!==this.went||this.abort.signal.aborted||this.acts.leaves)&&(this.unbar(),this.unbar=yc(),this.stage.loosen()&&this.again(!1,!0))}woken=0;walked=-1e4;strolling=!1;wake=async()=>{const{scroller:e}=this,t=performance.now();if(this.sweeping||t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,n=e.top,a=Math.min(e.most,i*14);if(a<40)return;Vr(2e3);const o=h=>{e.to(h),this.put=e.top,this.walked=performance.now()};this.waking=this.strolling=!0,n>i/2&&!this.gone&&(o(0),await new Promise(h=>setTimeout(h,400)));const s=h=>h.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(h=>{const{top:u,bottom:c,width:d,height:f}=h.getBoundingClientRect();return c>0&&u<window.innerHeight&&d>80&&f>60&&s(h)>3&&s(h)<200});for(const h of[!1,!0]){if(h&&l.filter(c=>!c.isConnected||s(c)<2).length<2)break;this.waking=!h;let u=h?i:Math.max(i,this.gone);for(;u<a+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.moved>t||this.pressed>t||performance.now()-t>(h?9e3:1500));u+=i)if(o(Math.min(u,a)),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),lh(e),!!h){if(await new Promise(c=>setTimeout(c,320)),this.moved>t||this.pressed>t)break;this.stage.glance(),this.again(!1,!0)}h||(this.gone=u<a+i?u:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),o(this.moved>t?Math.min(this.track.scrollTop,e.most):n);for(const h of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0),!(h<1e3||this.sweeping||!this.strolling)&&(this.strolling=!1,performance.now()-this.moved>300&&this.sync())},h))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),clearTimeout(this.naming),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),this.panes.dispose(),this.fronts.dispose(),this.hovers.dispose(),this.stage.dispose(),this.acts.dispose(),Lt.at=null,this.host.remove(),this.unbar(),ya?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,o)=>{const s=document.createElement("li");return s.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',s.querySelector(".name").textContent=a,s.querySelector("button").addEventListener("click",()=>this.goTo(o)),o===this.overlay.active&&s.firstElementChild.setAttribute("aria-current","true"),s}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;again=(e=!1,t=!1,i=0)=>{if(!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const n=performance.now(),a=n+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-n):e?140:350*2**this.busy));this.timer&&this.due<=a&&!e||(clearTimeout(this.timer),this.due=a,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&(this.coming||this.acts.busy)&&this.kept<50)return this.kept++,this.again(e,t,90);if(this.kept=0,this.sweeping||this.waking&&this.stage.scan?.scene)return this.again(e,t,40);if(!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const o=performance.now()-this.moved,s=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<_c;if(s()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,_c-o),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const l=this.scroller.root;this.scroller.renew(this.settings.scroller)&&(this.grown?.unobserve(l),this.grown?.observe(this.scroller.root));const h=performance.now(),u=this.stage.refresh(e,s);this.watch?.takeRecords();const c=await u;if(c===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-h,this.busy=c&&!e&&!t?Math.min(5,this.busy+1):0,c&&this.arrange(),this.land(),c&&performance.now()-this.went<5e3&&this.arrived()},a-n))};begin(){const{acts:e,stage:t}=this;if(this.sweeping)return;if(this.waking||this.root.dataset.phase!=="open")return e.clear(e.found);const i=e.found.filter(n=>t.shows(n.element));i.length&&t.set(i),e.found.length&&!e.leaves&&this.arrive()}coming=!1;async arrive(){if(this.coming)return;this.coming=!0,clearTimeout(this.timer),this.timer=0,this.changed=!1;const e=this.stage.refresh();this.watch?.takeRecords();const t=await e;this.lastRead=performance.now(),this.coming=!1,t&&this.arrange(),this.land(),performance.now()-this.went<5e3&&this.arrived()}finish(){if(this.acts.all.some(e=>e.leaving))return void this.arrive();this.acts.clear(),this.stage.act(),this.again(!1,!0)}jump=-1;land(){this.jump<0||(this.track.scrollTo({top:this.jump,behavior:"instant"}),this.jump=-1)}went=-1e4;moveOn(){if(this.address===location.href)return;const[e,t]=[new URL(this.address),location];this.address=location.href,!(e.pathname===t.pathname&&e.search===t.search)&&(this.went=performance.now(),this.busy=this.named=0,this.stage.hold(),this.acts.wake(3e3),this.overlay.leave(),this.sweeps=3,this.rewake())}settle(e){if(Dl(e)||this.stage.carries(e))return!1;const t=Ig(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"&&this.named<3&&e.closest("h1,h2")&&(clearTimeout(this.naming),this.naming=window.setTimeout(()=>{this.named++,this.again(!0,!0)},900)),t==="known"}naming=0;named=0;answer(e=!1){Vr(1500),this.acts.wake(),this.pressed=performance.now(),this.waking=this.strolling=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),e||this.again(!1,!0);const{scan:t}=this.stage,i=new Set(t.ops.map(xc));this.waits.push(window.setTimeout(()=>{const n=this.scroller.top+this.stage.scan.parts[0].shift;(this.stage.scan===t?[]:this.stage.scan.ops.filter(a=>!a.mover&&!i.has(xc(a))&&(a.y>n+window.innerHeight||a.y+a.h<n))).length>3&&this.rewake()},1100));for(const n of e?[900,1600]:[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),n))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&Il(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&Ll(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}kept=0;held=0;watch;grown;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:o}=this.abort;n.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,Vr(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),(this.changed||document.getAnimations().some(w=>w.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:o,passive:!0}),window.addEventListener("scroll",w=>{if(w.target!==(a.inner?a.root:document)||this.fronts.open||this.sweeping||this.strolling||Math.abs(a.top-this.put)<1||performance.now()-this.walked<500)return;this.put=-1;const _=performance.now(),S=Math.abs(a.top-Math.min(n.scrollTop,a.most));if(!(S<=1||_-this.hands<300)){if(this.moveOn(),_-this.went<1200){if(this.acts.leaves)return n.scrollTo({top:a.top,behavior:"instant"});this.jump=a.top,this.waits.push(window.setTimeout(()=>this.land(),1500));return}S>140&&(this.gliding=_+900),n.scrollTo({top:a.top,behavior:_<this.gliding&&!this.reduced?"smooth":"instant"})}},{signal:o,capture:!0,passive:!0});const s=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const w of["wheel","touchmove"])e.addEventListener(w,s,{signal:o,passive:!0});const l=w=>({x:w.clientX,y:w.clientY});let h=null,u=0;const c=(w,_)=>{const S=h??t.scrolls(_);S&&(h||S.style.setProperty("scroll-snap-type","none"),h=S,S.scrollBy({left:w,behavior:"instant"}),clearTimeout(u),u=window.setTimeout(()=>{h=null,S.style.removeProperty("scroll-snap-type")},180))},d=(w,_,S)=>{if(this.scroller.most>=4||this.fronts.open)return;const{x:C,y:U}=t.beneath(l(w)),O=document.elementsFromPoint(C,U).find(P=>!this.host.contains(P))??document.body;let D=O;for(;D&&!(D.scrollHeight>D.clientHeight+4&&/auto|scroll/.test(getComputedStyle(D).overflowY));)D=D.parentElement;O.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,composed:!0,deltaX:_,deltaY:S,clientX:C,clientY:U,view:window}))&&D&&D!==document.documentElement&&D!==document.body&&D.scrollBy({top:S,behavior:"instant"})};e.addEventListener("wheel",w=>{Math.abs(w.deltaX)>Math.abs(w.deltaY)*1.2&&c(w.deltaX,l(w)),d(w,w.deltaX,w.deltaY)},{signal:o,passive:!0});let f=null;e.addEventListener("touchstart",({touches:[w]})=>f={x:w.clientX,y:w.clientY,sideways:!1},{signal:o,passive:!0}),e.addEventListener("touchmove",({touches:[w]})=>{if(!f)return;const[_,S]=[w.clientX-f.x,w.clientY-f.y];!f.sideways&&Math.abs(_)<Math.max(8,Math.abs(S)*1.5)||(c(-_,{x:f.x,y:f.y}),f={x:w.clientX,y:w.clientY,sideways:!0})},{signal:o,passive:!0}),n.addEventListener("pointerdown",s,{signal:o});let g=0,v=0;window.addEventListener("keydown",()=>this.fronts.expect(),{signal:o,capture:!0}),window.addEventListener("keydown",w=>{const _=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(w.key)&&(w.key!==" "||_)||(s(),w.ctrlKey||w.metaKey||w.altKey||w.defaultPrevented))return;w.preventDefault();const S=n.scrollHeight-n.clientHeight,C=n.clientHeight*.875,U=w.timeStamp-v<400?g:n.scrollTop,O={ArrowUp:-40,ArrowDown:40,PageUp:-C,PageDown:C," ":w.shiftKey?-C:C,Home:-S,End:S}[w.key];g=Math.max(0,Math.min(S,U+(w.key==="Home"||w.key==="End"?O*2:O))),v=w.timeStamp,n.scrollTo({top:g,behavior:this.reduced?"instant":"smooth"})},{signal:o,capture:!0});const p=w=>w.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",w=>{if(w.pointerType!=="mouse")return;this.stirred=performance.now();const _=l(w),S=i.noteAt(_);this.over=p(w)?null:_,t.setPointer(p(w)||S?null:_),S?t.point(S.link):p(w)&&t.point(-1)},{signal:o}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:o});for(const w of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(w,_=>_.stopPropagation(),{signal:o,passive:!0});for(const w of["click","auxclick"])e.addEventListener(w,_=>{if(p(_)||w==="auxclick"&&_.button!==1)return;const S=l(_),C=w==="click"&&this.panes.at(S);if(C)return this.panes.bring(C);this.press(i.noteAt(S)?.link??t.pick(S).link,_)},{signal:o});document.addEventListener("click",()=>this.acts.wake(),{signal:o,capture:!0}),document.addEventListener("focusin",w=>{if(this.host.contains(w.target))return;t.setPointer(null);const _=t.scan.links.findIndex(C=>C.element===w.target);t.point(_);const S=t.scan.links[_]&&so(t.scan.links[_]);S?.w&&n.scrollTo({top:S.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:o});const m=w=>{w.key!=="Escape"||w.defaultPrevented||this.fronts.open||(this.panes.inFront?this.panes.release():this.close())};this.host.addEventListener("keydown",m,{signal:o}),window.addEventListener("keydown",w=>w.target!==this.host&&m(w),{signal:o});const y=new ResizeObserver(()=>{const w=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(w===T)return;const _=!T;T=w;const S=`${e.clientWidth} ${e.clientHeight}`;!_&&S!==x&&this.panes.dispose(),x=S,Ma(this.settings).resize(),_||this.again(!0)});let T="",x="";y.observe(e),y.observe(document.body),a.inner?y.observe(a.root):y.observe(document.documentElement),this.grown=y;const M=new MutationObserver(w=>{if(this.moveOn(),this.root.dataset.phase==="open"&&!this.waking)for(const S of w)this.host.contains(S.target)||this.fronts.own(S)||(S.addedNodes.length?this.acts.enter(S.addedNodes):S.attributeName==="style"&&!this.follows.has(S.target)&&this.acts.note(S.target));const _=w.filter(S=>this.panes.own(S)||this.fronts.own(S)?!1:S.attributeName!=="style"||S.target===document.documentElement?!0:this.host.contains(S.target)||Kg(S.target)||Wi.has(S.target)?!1:Wr(S.target)?!0:this.follows.has(S.target)?!1:(dg(S.target)&&this.again(!1,!0),!pg(S.target))).filter(S=>{const C=S.target.nodeType===1?S.target:S.target.parentElement;return!C||this.host.contains(C)||C===document.documentElement||C===document.body?!0:!this.settle(S.type==="childList"?C.firstElementChild??C:C)});_.some(S=>!this.host.contains(S.target)&&!S.target.closest?.("[data-curved-3d-ignore]"))&&this.again(!1,performance.now()-this.went<1200&&_.some(S=>S.type==="childList"))});this.watch=M,M.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),M.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const E=window.setInterval(()=>{fg()&&this.again(!1,!0);for(const w of document.getAnimations()){const{effect:_}=w,{target:S,pseudoElement:C}=_??{};Vi(w)&&S&&!C&&!this.host.contains(S)&&_.getComputedTiming().iterations!==1/0&&this.settle(S)}},300);for(const w of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])document.body.addEventListener(w,_=>{this.host.contains(_.target)||Wr(_.target)||(this.acts.wake(200),!(_ instanceof TransitionEvent&&this.follows.has(_.target)&&/transform|translate|scale|opacity/.test(_.propertyName))&&(_ instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(_.propertyName)||this.again(!1,!0)))},{signal:o,passive:!0});document.body.addEventListener("scroll",w=>{const _=w.target;_.nodeType===1&&_!==a.root&&!this.host.contains(_)&&Mg(_)&&this.again(!1,!0)},{signal:o,capture:!0,passive:!0}),document.body.addEventListener("transitionrun",w=>{const _=w.target;w.propertyName==="opacity"&&!this.host.contains(_)&&wg(_)&&this.again(!1,!0)},{signal:o,capture:!0,passive:!0}),document.body.addEventListener("load",w=>{const{currentSrc:_}=w.target;_&&Nn.retry(_)},{signal:o,capture:!0}),document.body.addEventListener("playing",w=>{!this.host.contains(w.target)&&!_i(t.scan.ops).some(_=>_.kind==="image"&&_.live===w.target)&&this.again(!1,!0)},{signal:o,capture:!0}),this.observers.push(y,M,{disconnect:()=>clearInterval(E)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:n,field:a}=i;if(a&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:o,metaKey:s,shiftKey:l,altKey:h,button:u}=t;if(n.ownerDocument!==document){const d=n.closest("a[href]");if(!d)return n.click(),this.answer();const f=document.createElement("a");return f.href=d.href,f.target=d.target,f.rel=d.rel,document.body.append(f),f.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:o,metaKey:s,shiftKey:l,altKey:h,button:u})),f.remove()}this.tap(n,t);const c=n.closest("a[href]");this.answer(!!c&&c.origin===location.origin&&c.pathname!==location.pathname)}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:o}){this.fronts.expect();const s=e.getBoundingClientRect(),l={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:o,clientX:s.x+s.width/2,clientY:s.y+s.height/2},h={...l,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...h,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...l,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",h)),e.dispatchEvent(new MouseEvent("mouseup",l)),e.dispatchEvent(new MouseEvent("click",l))}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const o of t.solids)n[o.kind]=(n[o.kind]??0)+1;const a=Ma(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(o=>({name:o.name,at:Math.round(o.y),lines:o.targets.map(s=>[Math.round(s.x),Math.round(s.y)])})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...Nn.blocked]},notes:[...new Set(t.remarks),...a.map(o=>`page not opened: ${o}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{bx as View,wx as warm};
