/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Gt="srgb",Dn="srgb-linear",ar="linear",at="srgb",Oi="300 es";function bh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sh(){const n=or("canvas");return n.style.display="block",n}const co={};function ho(...n){const e="THREE."+n.shift();console.log(e,...n)}function uo(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=uo(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=uo(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function en(...n){const e=n.join(" ");e in co||(co[e]=!0,Ve(...n))}function Eh(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Th={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ws=Math.PI/180,bs=180/Math.PI;function Un(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Ah(n,e){return(n%e+e)%e}function Ss(n,e,t){return(1-t)*n+t*e}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Qe{static{Qe.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(h!==v||l!==d||c!==f||u!==g){let p=l*d+c*f+u*g+h*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const y=Math.acos(p),E=Math.sin(y);m=Math.sin(m*y)/E,o=Math.sin(o*y)/E,l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+v*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+v*o;const y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),d=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{static{ee.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(po.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(po.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Es.copy(this).projectOnVector(e),this.sub(Es)}reflect(e){return this.sub(Es.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Es=new ee,po=new tn;class je{static{je.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],v=r[0],p=r[3],m=r[6],y=r[1],E=r[4],_=r[7],b=r[2],M=r[5],S=r[8];return s[0]=a*v+o*y+l*b,s[3]=a*p+o*E+l*M,s[6]=a*m+o*_+l*S,s[1]=c*v+u*y+h*b,s[4]=c*p+u*E+h*M,s[7]=c*m+u*_+h*S,s[2]=d*v+f*y+g*b,s[5]=d*p+f*E+g*M,s[8]=d*m+f*_+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,g=t*h+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return en("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ts.makeScale(e,t)),this}rotate(e){return en("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ts.makeRotation(-e)),this}translate(e,t){return en("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ts.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ts=new je,fo=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mo=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rh(){const n={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=nn(r.r),r.g=nn(r.g),r.b=nn(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ar:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return en("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return en("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dn]:{primaries:e,whitePoint:i,transfer:ar,toXYZ:fo,fromXYZ:mo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:fo,fromXYZ:mo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}const Je=Rh();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let rn;class Ch{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rn===void 0&&(rn=or("canvas")),rn.width=e.width,rn.height=e.height;const r=rn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=rn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=or("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=di(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(di(t[i]/255)*255):t[i]=di(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ph=0;class As{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Rs(r[a].image)):s.push(Rs(r[a]))}else s=Rs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Rs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ch.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let Lh=0;const Cs=new ee;class Rt extends ki{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=Rt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Un(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Cs).x}get height(){return this.source.getSize(Cs).y}get depth(){return this.source.getSize(Cs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=300,Rt.DEFAULT_ANISOTROPY=1;class rt{static{rt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const a=e.elements,o=a[0],l=a[4],c=a[8],u=a[1],h=a[5],d=a[9],f=a[2],g=a[6],v=a[10];if(Math.abs(l-u)<.01&&Math.abs(c-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(c+f)<.1&&Math.abs(d+g)<.1&&Math.abs(o+h+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(o+1)/2,y=(h+1)/2,E=(v+1)/2,_=(l+u)/4,b=(c+f)/4,M=(d+g)/4;return m>y&&m>E?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=_/i,s=b/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=_/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=b/s,r=M/s),this.set(i,r,s,t),this}let p=Math.sqrt((g-d)*(g-d)+(c-f)*(c-f)+(u-l)*(u-l));return Math.abs(p)<.001&&(p=1),this.x=(g-d)/p,this.y=(c-f)/p,this.z=(u-l)/p,this.w=Math.acos((o+h+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dh extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Rt(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new As(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends Dh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class go extends Rt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uh extends Rt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class gt{static{gt.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,u,h,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,d,f,g,v,p)}set(e,t,i,r,s,a,o,l,c,u,h,d,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/sn.setFromMatrixColumn(e,0).length(),s=1/sn.setFromMatrixColumn(e,1).length(),a=1/sn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,f=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nh,e,Ih)}lookAt(e,t,i){const r=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Ei.crossVectors(i,Ot),Ei.lengthSq()===0&&(Math.abs(i.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Ei.crossVectors(i,Ot)),Ei.normalize(),lr.crossVectors(Ot,Ei),r[0]=Ei.x,r[4]=lr.x,r[8]=Ot.x,r[1]=Ei.y,r[5]=lr.y,r[9]=Ot.y,r[2]=Ei.z,r[6]=lr.z,r[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],E=i[7],_=i[11],b=i[15],M=r[0],S=r[4],x=r[8],T=r[12],P=r[1],N=r[5],L=r[9],I=r[13],D=r[2],k=r[6],X=r[10],B=r[14],re=r[3],V=r[7],Q=r[11],ae=r[15];return s[0]=a*M+o*P+l*D+c*re,s[4]=a*S+o*N+l*k+c*V,s[8]=a*x+o*L+l*X+c*Q,s[12]=a*T+o*I+l*B+c*ae,s[1]=u*M+h*P+d*D+f*re,s[5]=u*S+h*N+d*k+f*V,s[9]=u*x+h*L+d*X+f*Q,s[13]=u*T+h*I+d*B+f*ae,s[2]=g*M+v*P+p*D+m*re,s[6]=g*S+v*N+p*k+m*V,s[10]=g*x+v*L+p*X+m*Q,s[14]=g*T+v*I+p*B+m*ae,s[3]=y*M+E*P+_*D+b*re,s[7]=y*S+E*N+_*k+b*V,s[11]=y*x+E*L+_*X+b*Q,s[15]=y*T+E*I+_*B+b*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=l*f-c*d,E=o*f-c*h,_=o*d-l*h,b=a*f-c*u,M=a*d-l*u,S=a*h-o*u;return t*(v*y-p*E+m*_)-i*(g*y-p*b+m*M)+r*(g*E-v*b+m*S)-s*(g*_-v*M+p*S)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*o-i*a,E=t*l-r*a,_=t*c-s*a,b=i*l-r*o,M=i*c-s*o,S=r*c-s*l,x=u*v-h*g,T=u*p-d*g,P=u*m-f*g,N=h*p-d*v,L=h*m-f*v,I=d*m-f*p,D=y*I-E*L+_*N+b*P-M*T+S*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/D;return e[0]=(o*I-l*L+c*N)*k,e[1]=(r*L-i*I-s*N)*k,e[2]=(v*S-p*M+m*b)*k,e[3]=(d*M-h*S-f*b)*k,e[4]=(l*P-a*I-c*T)*k,e[5]=(t*I-r*P+s*T)*k,e[6]=(p*_-g*S-m*E)*k,e[7]=(u*S-d*_+f*E)*k,e[8]=(a*L-o*P+c*x)*k,e[9]=(i*P-t*L-s*x)*k,e[10]=(g*M-v*_+m*y)*k,e[11]=(h*_-u*M-f*y)*k,e[12]=(o*T-a*N-l*x)*k,e[13]=(t*N-i*T+r*x)*k,e[14]=(v*E-g*b-p*y)*k,e[15]=(u*b-h*E+d*y)*k,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,g=s*h,v=a*u,p=a*h,m=o*h,y=l*c,E=l*u,_=l*h,b=i.x,M=i.y,S=i.z;return r[0]=(1-(v+m))*b,r[1]=(f+_)*b,r[2]=(g-E)*b,r[3]=0,r[4]=(f-_)*M,r[5]=(1-(d+m))*M,r[6]=(p+y)*M,r[7]=0,r[8]=(g+E)*S,r[9]=(p-y)*S,r[10]=(1-(d+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=sn.set(r[0],r[1],r[2]).length();const o=sn.set(r[4],r[5],r[6]).length(),l=sn.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Yt.copy(this);const c=1/a,u=1/o,h=1/l;return Yt.elements[0]*=c,Yt.elements[1]*=c,Yt.elements[2]*=c,Yt.elements[4]*=u,Yt.elements[5]*=u,Yt.elements[6]*=u,Yt.elements[8]*=h,Yt.elements[9]*=h,Yt.elements[10]*=h,t.setFromRotationMatrix(Yt),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=2e3,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===2e3)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===2001)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===2e3)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===2001)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const sn=new ee,Yt=new gt,Nh=new ee(0,0,0),Ih=new ee(1,1,1),Ei=new ee,lr=new ee,Ot=new ee,vo=new gt,xo=new tn;class Zi{constructor(e=0,t=0,i=0,r=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xo.setFromEuler(this),this.setFromQuaternion(xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class _o{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Oh=0;const yo=new ee,an=new tn,pi=new gt,cr=new ee,In=new ee,kh=new ee,Fh=new tn,Mo=new ee(1,0,0),wo=new ee(0,1,0),bo=new ee(0,0,1),So={type:"added"},Bh={type:"removed"},on={type:"childadded",child:null},Ps={type:"childremoved",child:null};class It extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new ee,t=new Zi,i=new tn,r=new ee(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new je}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.multiply(an),this}rotateOnWorldAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.premultiply(an),this}rotateX(e){return this.rotateOnAxis(Mo,e)}rotateY(e){return this.rotateOnAxis(wo,e)}rotateZ(e){return this.rotateOnAxis(bo,e)}translateOnAxis(e,t){return yo.copy(e).applyQuaternion(this.quaternion),this.position.add(yo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mo,e)}translateY(e){return this.translateOnAxis(wo,e)}translateZ(e){return this.translateOnAxis(bo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cr.copy(e):cr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),In.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(In,cr,this.up):pi.lookAt(cr,In,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),an.setFromRotationMatrix(pi),this.quaternion.premultiply(an.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(So),on.child=e,this.dispatchEvent(on),on.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(So),on.child=e,this.dispatchEvent(on),on.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(In,e,kh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(In,Fh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new ee(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class On extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zh={type:"move"};class Ls{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new On;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Eo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Ds(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=Ah(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ds(a,s,e+1/3),this.g=Ds(a,s,e),this.b=Ds(a,s,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=Eo[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Je.workingToColorSpace(Tt.copy(this),e),Math.round(Ze(Tt.r*255,0,255))*65536+Math.round(Ze(Tt.g*255,0,255))*256+Math.round(Ze(Tt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Tt.copy(this),t);const i=Tt.r,r=Tt.g,s=Tt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Gt){Je.workingToColorSpace(Tt.copy(this),e);const t=Tt.r,i=Tt.g,r=Tt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(hr);const i=Ss(Ti.h,hr.h,t),r=Ss(Ti.s,hr.s,t),s=Ss(Ti.l,hr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new tt;tt.NAMES=Eo;class Hh extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Kt=new ee,fi=new ee,Us=new ee,mi=new ee,ln=new ee,cn=new ee,To=new ee,Ns=new ee,Is=new ee,Os=new ee,ks=new rt,Fs=new rt,Bs=new rt;class ii{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Kt.subVectors(r,t),fi.subVectors(i,t),Us.subVectors(e,t);const a=Kt.dot(Kt),o=Kt.dot(fi),l=Kt.dot(Us),c=fi.dot(fi),u=fi.dot(Us),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ks.setScalar(0),Fs.setScalar(0),Bs.setScalar(0),ks.fromBufferAttribute(e,t),Fs.fromBufferAttribute(e,i),Bs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ks,s.x),a.addScaledVector(Fs,s.y),a.addScaledVector(Bs,s.z),a}static isFrontFacing(e,t,i,r){return Kt.subVectors(i,t),fi.subVectors(e,t),Kt.cross(fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Kt.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ii.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ln.subVectors(r,i),cn.subVectors(s,i),Ns.subVectors(e,i);const l=ln.dot(Ns),c=cn.dot(Ns);if(l<=0&&c<=0)return t.copy(i);Is.subVectors(e,r);const u=ln.dot(Is),h=cn.dot(Is);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(ln,a);Os.subVectors(e,s);const f=ln.dot(Os),g=cn.dot(Os);if(g>=0&&f<=g)return t.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(cn,o);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return To.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(To,o);const m=1/(p+v+d);return a=v*m,o=d*m,t.copy(i).addScaledVector(ln,a).addScaledVector(cn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kn{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(s,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ur.copy(i.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fn),dr.subVectors(this.max,Fn),hn.subVectors(e.a,Fn),un.subVectors(e.b,Fn),dn.subVectors(e.c,Fn),Ai.subVectors(un,hn),Ri.subVectors(dn,un),Fi.subVectors(hn,dn);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Fi.z,Fi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Fi.z,0,-Fi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Fi.y,Fi.x,0];return!zs(t,hn,un,dn,dr)||(t=[1,0,0,0,1,0,0,0,1],!zs(t,hn,un,dn,dr))?!1:(pr.crossVectors(Ai,Ri),t=[pr.x,pr.y,pr.z],zs(t,hn,un,dn,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Zt=new ee,ur=new kn,hn=new ee,un=new ee,dn=new ee,Ai=new ee,Ri=new ee,Fi=new ee,Fn=new ee,dr=new ee,pr=new ee,Bi=new ee;function zs(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Bi.fromArray(n,s);const o=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const _t=new ee,fr=new Qe;let Gh=0;class pt extends ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Ao extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ro extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Jt extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Vh=new kn,Bn=new ee,Hs=new ee;class mr{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Vh.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bn.subVectors(e,this.center);const t=Bn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Bn,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bn.copy(e.center).add(Hs)),this.expandByPoint(Bn.copy(e.center).sub(Hs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Wh=0;const Vt=new gt,Gs=new It,pn=new ee,kt=new kn,zn=new kn,bt=new ee;class Dt extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bh(e)?Ro:Ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return Gs.lookAt(e),Gs.updateMatrix(),this.applyMatrix4(Gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pn).negate(),this.translate(pn.x,pn.y,pn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];kt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const i=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];zn.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(kt.min,zn.min),kt.expandByPoint(bt),bt.addVectors(kt.max,zn.max),kt.expandByPoint(bt)):(kt.expandByPoint(zn.min),kt.expandByPoint(zn.max))}kt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bt.fromBufferAttribute(o,c),l&&(pn.fromBufferAttribute(e,c),bt.add(pn)),r=Math.max(r,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new ee,l[x]=new ee;const c=new ee,u=new ee,h=new ee,d=new Qe,f=new Qe,g=new Qe,v=new ee,p=new ee;function m(x,T,P){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,P),d.fromBufferAttribute(s,x),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,P),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const N=1/(f.x*g.y-g.x*f.y);isFinite(N)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(N),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(N),o[x].add(v),o[T].add(v),o[P].add(v),l[x].add(p),l[T].add(p),l[P].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,T=y.length;x<T;++x){const P=y[x],N=P.start,L=P.count;for(let I=N,D=N+L;I<D;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const E=new ee,_=new ee,b=new ee,M=new ee;function S(x){b.fromBufferAttribute(r,x),M.copy(b);const T=o[x];E.copy(T),E.sub(b.multiplyScalar(b.dot(T))).normalize(),_.crossVectors(M,T);const P=_.dot(l[x])<0?-1:1;a.setXYZW(x,E.x,E.y,E.z,P)}for(let x=0,T=y.length;x<T;++x){const P=y[x],N=P.start,L=P.count;for(let I=N,D=N+L;I<D;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const r=new ee,s=new ee,a=new ee,o=new ee,l=new ee,c=new ee,u=new ee,h=new ee;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new pt(d,u,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vs=new ee,Xh=new ee,qh=new je;class Ci{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Vs.subVectors(i,t).cross(Xh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Vs),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||qh.getNormalMatrix(e),r=this.coplanarPoint(Vs).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jh=0;class Hn extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const vi=new ee,Ws=new ee,gr=new ee,vr=new ee;class Co{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ws.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(Ws);const s=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=vr.dot(this.direction),l=-vr.dot(gr),c=vr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ws).addScaledVector(gr,d),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);const i=vi.dot(this.direction),r=vi.dot(vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=i.x-a.x,y=i.y-a.y,E=i.z-a.z,_=Math.abs(l),b=Math.abs(c),M=Math.abs(u);let S,x,T,P,N,L,I,D,k,X,B,re;if(_>=b&&_>=M?(T=l,L=h,k=g,re=m,l>=0?(S=c,x=u,P=d,N=f,I=v,D=p,X=y,B=E):(S=u,x=c,P=f,N=d,I=p,D=v,X=E,B=y)):b>=M?(T=c,L=d,k=v,re=y,c>=0?(S=u,x=l,P=f,N=h,I=p,D=g,X=E,B=m):(S=l,x=u,P=h,N=f,I=g,D=p,X=m,B=E)):(T=u,L=f,k=p,re=E,u>=0?(S=l,x=c,P=h,N=d,I=g,D=v,X=m,B=y):(S=c,x=l,P=d,N=h,I=v,D=g,X=y,B=m)),T===0)return null;const V=S/T,Q=x/T,ae=1/T,Le=P-V*L,Se=N-Q*L,Be=I-V*k,ke=D-Q*k,qe=X-V*re,A=B-Q*re,U=qe*ke-A*Be,O=Le*A-Se*qe,$=Be*Se-ke*Le;if(r){if(U<0||O<0||$<0)return null}else if((U<0||O<0||$<0)&&(U>0||O>0||$>0))return null;const K=U+O+$;if(K===0)return null;const W=ae*(U*L+O*k+$*re);return(K>0?W<0:W>0)?null:this.at(W/K,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Po extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lo=new gt,zi=new Co,xr=new mr,Do=new ee,_r=new ee,yr=new ee,Mr=new ee,Xs=new ee,wr=new ee,Uo=new ee,br=new ee;class Nt extends It{constructor(e=new Dt,t=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){wr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Xs.fromBufferAttribute(h,e),a?wr.addScaledVector(Xs,u):wr.addScaledVector(Xs.sub(t),u))}t.add(wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(xr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(xr,Do)===null||zi.origin.distanceToSquared(Do)>(e.far-e.near)**2))&&(Lo.copy(s).invert(),zi.copy(e.ray).applyMatrix4(Lo),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=E;_<b;_+=3){const M=o.getX(_),S=o.getX(_+1),x=o.getX(_+2);r=Sr(this,m,e,i,c,u,h,M,S,x),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=o.getX(p),E=o.getX(p+1),_=o.getX(p+2);r=Sr(this,a,e,i,c,u,h,y,E,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=E;_<b;_+=3){const M=_,S=_+1,x=_+2;r=Sr(this,m,e,i,c,u,h,M,S,x),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=p,E=p+1,_=p+2;r=Sr(this,a,e,i,c,u,h,y,E,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function $h(n,e,t,i,r,s,a,o){let l;if(e.side===1?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;br.copy(o),br.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(br);return c<t.near||c>t.far?null:{distance:c,point:br.clone(),object:n}}function Sr(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,_r),n.getVertexPosition(l,yr),n.getVertexPosition(c,Mr);const u=$h(n,e,t,i,_r,yr,Mr,Uo);if(u){const h=new ee;ii.getBarycoord(Uo,_r,yr,Mr,h),r&&(u.uv=ii.getInterpolatedAttribute(r,o,l,c,h,new Qe)),s&&(u.uv1=ii.getInterpolatedAttribute(s,o,l,c,h,new Qe)),a&&(u.normal=ii.getInterpolatedAttribute(a,o,l,c,h,new ee),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new ee,materialIndex:0};ii.getNormal(_r,yr,Mr,d.normal),u.face=d,u.barycoord=h}return u}class No extends Rt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,u=1003,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hi=new mr,Yh=new Qe(.5,.5),Er=new ee;class Io{constructor(e=new Ci,t=new Ci,i=new Ci,r=new Ci,s=new Ci,a=new Ci){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],v=s[9],p=s[10],m=s[11],y=s[12],E=s[13],_=s[14],b=s[15];if(r[0].setComponents(c-a,f-u,m-g,b-y).normalize(),r[1].setComponents(c+a,f+u,m+g,b+y).normalize(),r[2].setComponents(c+o,f+h,m+v,b+E).normalize(),r[3].setComponents(c-o,f-h,m-v,b-E).normalize(),i)r[4].setComponents(l,d,p,_).normalize(),r[5].setComponents(c-l,f-d,m-p,b-_).normalize();else if(r[4].setComponents(c-l,f-d,m-p,b-_).normalize(),t===2e3)r[5].setComponents(c+l,f+d,m+p,b+_).normalize();else if(t===2001)r[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);const t=Yh.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Er.x=r.normal.x>0?e.max.x:e.min.x,Er.y=r.normal.y>0?e.max.y:e.min.y,Er.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Er)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Kh extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tr=new ee,Ar=new ee,Oo=new gt,Gn=new Co,Rr=new mr,qs=new ee,ko=new ee;class Zh extends It{constructor(e=new Dt,t=new Kh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Tr.fromBufferAttribute(t,r-1),Ar.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Tr.distanceTo(Ar);e.setAttribute("lineDistance",new Jt(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(r),Rr.radius+=s,e.ray.intersectsSphere(Rr)===!1)return;Oo.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(Oo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f-1;g<v;g+=c){const p=u.getX(g),m=u.getX(g+1),y=Cr(this,e,Gn,l,p,m,g);y&&t.push(y)}if(this.isLineLoop){const g=u.getX(f-1),v=u.getX(d),p=Cr(this,e,Gn,l,g,v,f-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,v=f-1;g<v;g+=c){const p=Cr(this,e,Gn,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Cr(this,e,Gn,l,f-1,d,f-1);g&&t.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Cr(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Tr.fromBufferAttribute(o,r),Ar.fromBufferAttribute(o,s),t.distanceSqToSegment(Tr,Ar,qs,ko)>i)return;qs.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(qs);if(!(l<e.near||l>e.far))return{distance:l,point:ko.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Fo=new ee,Bo=new ee;class zo extends Zh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Fo.fromBufferAttribute(t,r),Bo.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Fo.distanceTo(Bo);e.setAttribute("lineDistance",new Jt(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ho extends Rt{constructor(e=[],t=301,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Go extends Rt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vn extends Rt{constructor(e,t,i=1014,r,s,a,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jh extends Vn{constructor(e,t=1014,i=301,r,s,a=1003,o=1003,l,c=1026){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vo extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nr extends Dt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function g(v,p,m,y,E,_,b,M,S,x,T){const P=_/S,N=b/x,L=_/2,I=b/2,D=M/2,k=S+1,X=x+1;let B=0,re=0;const V=new ee;for(let Q=0;Q<X;Q++){const ae=Q*N-I;for(let Le=0;Le<k;Le++){const Se=Le*P-L;V[v]=Se*y,V[p]=ae*E,V[m]=D,c.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[m]=M>0?1:-1,u.push(V.x,V.y,V.z),h.push(Le/S),h.push(1-Q/x),B+=1}}for(let Q=0;Q<x;Q++)for(let ae=0;ae<S;ae++){const Le=d+ae+k*Q,Se=d+ae+k*(Q+1),Be=d+(ae+1)+k*(Q+1),ke=d+(ae+1)+k*Q;l.push(Le,Se,ke),l.push(Se,Be,ke),re+=6}o.addGroup(f,re,T),f+=re,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _s extends Dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const y=m*d-a;for(let E=0;E<c;E++){const _=E*h-s;g.push(_,-y,0),v.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const E=y+c*m,_=y+c*(m+1),b=y+1+c*(m+1),M=y+1+c*m;f.push(E,_,M),f.push(_,b,M)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.widthSegments,e.heightSegments)}}function fn(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Wo(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Wo(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pt(n){const e={};for(let t=0;t<n.length;t++){const i=fn(n[t]);for(const r in i)e[r]=i[r]}return e}function Wo(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xo(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const eu={clone:fn,merge:Pt};var tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fn(e.uniforms),this.uniformsGroups=Qh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(r.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class mn extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nu extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ru extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Pr=new ee,Lr=new tn,ai=new ee;class qo extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pr,Lr,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Lr,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Pr,Lr,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Lr,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new ee,jo=new Qe,$o=new Qe;class Wt extends qo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,jo,$o),t.subVectors($o,jo)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ws*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Yo extends qo{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const gn=-90,vn=1;class su extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wt(gn,vn,e,t);r.layers=this.layers,this.add(r);const s=new Wt(gn,vn,e,t);s.layers=this.layers,this.add(s);const a=new Wt(gn,vn,e,t);a.layers=this.layers,this.add(a);const o=new Wt(gn,vn,e,t);o.layers=this.layers,this.add(o);const l=new Wt(gn,vn,e,t);l.layers=this.layers,this.add(l);const c=new Wt(gn,vn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class au extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class mh{static{mh.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}}function Ko(n,e,t,i){const r=ou(i);switch(t){case 1021:return n*e;case 1028:return n*e/r.components*r.byteLength;case 1029:return n*e/r.components*r.byteLength;case 1030:return n*e*2/r.components*r.byteLength;case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:return n*e*4/r.components*r.byteLength;case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ou(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}})),typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Zo(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lu(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hu=`#ifdef USE_ALPHAHASH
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
#endif`,uu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mu=`#ifdef USE_AOMAP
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
#endif`,gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vu=`#ifdef USE_BATCHING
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
#endif`,xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wu=`#ifdef USE_IRIDESCENCE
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
#endif`,bu=`#ifdef USE_BUMPMAP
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
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Du=`#define PI 3.141592653589793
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
} // validated`,Uu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nu=`vec3 transformedNormal = objectNormal;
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
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ou=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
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
#endif`,Wu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ku=`#ifdef USE_GRADIENTMAP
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
}`,Zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ju=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ed=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,td=`#ifdef USE_ENVMAP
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
#endif`,id=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ad=`PhysicalMaterial material;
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
#endif`,od=`uniform sampler2D dfgLUT;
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
}`,ld=`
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
#endif`,cd=`#if defined( RE_IndirectDiffuse )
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
#endif`,hd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ud=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,dd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_d=`#if defined( USE_POINTS_UV )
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
#endif`,yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Md=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ed=`#ifdef USE_MORPHTARGETS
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
#endif`,Td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dd=`#ifdef USE_NORMALMAP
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
#endif`,Ud=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Od=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$d=`float getShadowMask() {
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
}`,Yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kd=`#ifdef USE_SKINNING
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
#endif`,Zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,Qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Sp=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Up=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Op=`#define TOON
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
}`,kp=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,zp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:cu,alphahash_pars_fragment:hu,alphamap_fragment:uu,alphamap_pars_fragment:du,alphatest_fragment:pu,alphatest_pars_fragment:fu,aomap_fragment:mu,aomap_pars_fragment:gu,batching_pars_vertex:vu,batching_vertex:xu,begin_vertex:_u,beginnormal_vertex:yu,bsdfs:Mu,iridescence_fragment:wu,bumpmap_pars_fragment:bu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:Eu,clipping_planes_pars_vertex:Tu,clipping_planes_vertex:Au,color_fragment:Ru,color_pars_fragment:Cu,color_pars_vertex:Pu,color_vertex:Lu,common:Du,cube_uv_reflection_fragment:Uu,defaultnormal_vertex:Nu,displacementmap_pars_vertex:Iu,displacementmap_vertex:Ou,emissivemap_fragment:ku,emissivemap_pars_fragment:Fu,colorspace_fragment:Bu,colorspace_pars_fragment:zu,envmap_fragment:Hu,envmap_common_pars_fragment:Gu,envmap_pars_fragment:Vu,envmap_pars_vertex:Wu,envmap_physical_pars_fragment:td,envmap_vertex:Xu,fog_vertex:qu,fog_pars_vertex:ju,fog_fragment:$u,fog_pars_fragment:Yu,gradientmap_pars_fragment:Ku,lightmap_pars_fragment:Zu,lights_lambert_fragment:Ju,lights_lambert_pars_fragment:Qu,lights_pars_begin:ed,lights_toon_fragment:id,lights_toon_pars_fragment:nd,lights_phong_fragment:rd,lights_phong_pars_fragment:sd,lights_physical_fragment:ad,lights_physical_pars_fragment:od,lights_fragment_begin:ld,lights_fragment_maps:cd,lights_fragment_end:hd,lightprobes_pars_fragment:ud,logdepthbuf_fragment:dd,logdepthbuf_pars_fragment:pd,logdepthbuf_pars_vertex:fd,logdepthbuf_vertex:md,map_fragment:gd,map_pars_fragment:vd,map_particle_fragment:xd,map_particle_pars_fragment:_d,metalnessmap_fragment:yd,metalnessmap_pars_fragment:Md,morphinstance_vertex:wd,morphcolor_vertex:bd,morphnormal_vertex:Sd,morphtarget_pars_vertex:Ed,morphtarget_vertex:Td,normal_fragment_begin:Ad,normal_fragment_maps:Rd,normal_pars_fragment:Cd,normal_pars_vertex:Pd,normal_vertex:Ld,normalmap_pars_fragment:Dd,clearcoat_normal_fragment_begin:Ud,clearcoat_normal_fragment_maps:Nd,clearcoat_pars_fragment:Id,iridescence_pars_fragment:Od,opaque_fragment:kd,packing:Fd,premultiplied_alpha_fragment:Bd,project_vertex:zd,dithering_fragment:Hd,dithering_pars_fragment:Gd,roughnessmap_fragment:Vd,roughnessmap_pars_fragment:Wd,shadowmap_pars_fragment:Xd,shadowmap_pars_vertex:qd,shadowmap_vertex:jd,shadowmask_pars_fragment:$d,skinbase_vertex:Yd,skinning_pars_vertex:Kd,skinning_vertex:Zd,skinnormal_vertex:Jd,specularmap_fragment:Qd,specularmap_pars_fragment:ep,tonemapping_fragment:tp,tonemapping_pars_fragment:ip,transmission_fragment:np,transmission_pars_fragment:rp,uv_pars_fragment:sp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:pp,cube_frag:fp,depth_vert:mp,depth_frag:gp,distance_vert:vp,distance_frag:xp,equirect_vert:_p,equirect_frag:yp,linedashed_vert:Mp,linedashed_frag:wp,meshbasic_vert:bp,meshbasic_frag:Sp,meshlambert_vert:Ep,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Up,meshphysical_frag:Np,meshtoon_vert:Ip,meshtoon_frag:Op,points_vert:kp,points_frag:Fp,shadow_vert:Bp,shadow_frag:zp,sprite_vert:Hp,sprite_frag:Gp},Me={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},oi={basic:{uniforms:Pt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Pt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Pt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Pt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Pt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Pt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Pt([Me.points,Me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Pt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Pt([Me.common,Me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Pt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Pt([Me.sprite,Me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Pt([Me.common,Me.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Pt([Me.lights,Me.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};oi.physical={uniforms:Pt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Dr={r:0,b:0,g:0},Vp=new gt,Jo=new je;Jo.set(-1,0,0,0,1,0,0,0,1);function Wp(n,e,t,i,r,s){const a=new tt(0);let o=r===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){const _=y.backgroundBlurriness>0;E=e.get(E,_)}return E}function g(y){let E=!1;const _=f(y);_===null?p(a,o):_&&_.isColor&&(p(_,1),E=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,E){const _=f(E);_&&(_.isCubeTexture||_.mapping===306)?(c===void 0&&(c=new Nt(new nr(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:fn(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jo),c.material.toneMapped=Je.getTransfer(_.colorSpace)!==at,(u!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Nt(new _s(2,2),new si({name:"BackgroundMaterial",uniforms:fn(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,E){y.getRGB(Dr,Xo(n)),t.buffers.color.setClear(Dr.r,Dr.g,Dr.b,E,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function Xp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(N,L,I,D,k){let X=!1;const B=h(N,D,I,L);s!==B&&(s=B,c(s.object)),X=f(N,D,I,k),X&&g(N,D,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(N,L,I,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,L,I,D){const k=D.wireframe===!0;let X=i[L.id];X===void 0&&(X={},i[L.id]=X);const B=N.isInstancedMesh===!0?N.id:0;let re=X[B];re===void 0&&(re={},X[B]=re);let V=re[I.id];V===void 0&&(V={},re[I.id]=V);let Q=V[k];return Q===void 0&&(Q=d(l()),V[k]=Q),Q}function d(N){const L=[],I=[],D=[];for(let k=0;k<t;k++)L[k]=0,I[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,L,I,D){const k=s.attributes,X=L.attributes;let B=0;const re=I.getAttributes();for(const V in re)if(re[V].location>=0){const Q=k[V];let ae=X[V];if(ae===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),Q===void 0||Q.attribute!==ae||ae&&Q.data!==ae.data)return!0;B++}return s.attributesNum!==B||s.index!==D}function g(N,L,I,D){const k={},X=L.attributes;let B=0;const re=I.getAttributes();for(const V in re)if(re[V].location>=0){let Q=X[V];Q===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));const ae={};ae.attribute=Q,Q&&Q.data&&(ae.data=Q.data),k[V]=ae,B++}s.attributes=k,s.attributesNum=B,s.index=D}function v(){const N=s.newAttributes;for(let L=0,I=N.length;L<I;L++)N[L]=0}function p(N){m(N,0)}function m(N,L){const I=s.newAttributes,D=s.enabledAttributes,k=s.attributeDivisors;I[N]=1,D[N]===0&&(n.enableVertexAttribArray(N),D[N]=1),k[N]!==L&&(n.vertexAttribDivisor(N,L),k[N]=L)}function y(){const N=s.newAttributes,L=s.enabledAttributes;for(let I=0,D=L.length;I<D;I++)L[I]!==N[I]&&(n.disableVertexAttribArray(I),L[I]=0)}function E(N,L,I,D,k,X,B){B===!0?n.vertexAttribIPointer(N,L,I,k,X):n.vertexAttribPointer(N,L,I,D,k,X)}function _(N,L,I,D){v();const k=D.attributes,X=I.getAttributes(),B=L.defaultAttributeValues;for(const re in X){const V=X[re];if(V.location>=0){let Q=k[re];if(Q===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){const ae=Q.normalized,Le=Q.itemSize,Se=e.get(Q);if(Se===void 0)continue;const Be=Se.buffer,ke=Se.type,qe=Se.bytesPerElement,A=ke===n.INT||ke===n.UNSIGNED_INT||Q.gpuType===1013;if(Q.isInterleavedBufferAttribute){const U=Q.data,O=U.stride,$=Q.offset;if(U.isInstancedInterleavedBuffer){for(let K=0;K<V.locationSize;K++)m(V.location+K,U.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let K=0;K<V.locationSize;K++)p(V.location+K);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let K=0;K<V.locationSize;K++)E(V.location+K,Le/V.locationSize,ke,ae,O*qe,($+Le/V.locationSize*K)*qe,A)}else{if(Q.isInstancedBufferAttribute){for(let U=0;U<V.locationSize;U++)m(V.location+U,Q.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let U=0;U<V.locationSize;U++)p(V.location+U);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let U=0;U<V.locationSize;U++)E(V.location+U,Le/V.locationSize,ke,ae,Le*qe,Le/V.locationSize*U*qe,A)}}else if(B!==void 0){const ae=B[re];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(V.location,ae);break;case 3:n.vertexAttrib3fv(V.location,ae);break;case 4:n.vertexAttrib4fv(V.location,ae);break;default:n.vertexAttrib1fv(V.location,ae)}}}}y()}function b(){T();for(const N in i){const L=i[N];for(const I in L){const D=L[I];for(const k in D){const X=D[k];for(const B in X)u(X[B].object),delete X[B];delete D[k]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;const L=i[N.id];for(const I in L){const D=L[I];for(const k in D){const X=D[k];for(const B in X)u(X[B].object),delete X[B];delete D[k]}}delete i[N.id]}function S(N){for(const L in i){const I=i[L];for(const D in I){const k=I[D];if(k[N.id]===void 0)continue;const X=k[N.id];for(const B in X)u(X[B].object),delete X[B];delete k[N.id]}}}function x(N){for(const L in i){const I=i[L],D=N.isInstancedMesh===!0?N.id:0,k=I[D];if(k!==void 0){for(const X in k){const B=k[X];for(const re in B)u(B[re].object),delete B[re];delete k[X]}delete I[D],Object.keys(I).length===0&&delete i[L]}}}function T(){P(),a=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function qp(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function jp(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==1023&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const x=S===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==1009&&S!==1015&&!x&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:_,maxSamples:b,samples:M}}function $p(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ci,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const y=s?0:i,E=y*4;let _=m.clippingState||null;l.value=_,_=u(g,d,E,f);for(let b=0;b!==E;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,_=f;E!==v;++E,_+=4)a.copy(h[E]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const xn=4,Yp=6,Kp=20,Zp=256,Wn=new Yo,Qo=new tt;let js=null,$s=0,Ys=0,Ks=!1;const Jp=new ee,Gi=new ee;class el{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Jp}=s;js=this._renderer.getRenderTarget(),$s=this._renderer.getActiveCubeFace(),Ys=this._renderer.getActiveMipmapLevel(),Ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(js,$s,Ys),this._renderer.xr.enabled=Ks,e.scissorTest=!1,_n(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),js=this._renderer.getRenderTarget(),$s=this._renderer.getActiveCubeFace(),Ys=this._renderer.getActiveMipmapLevel(),Ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Dn,depthBuffer:!1},r=tl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Qp(s)),this._blurMaterial=tf(s,e,t),this._ggxMaterial=ef(s,e,t)}return r}_compileMaterial(e){const t=new Nt(new Dt,e);this._renderer.compile(t,Wn)}_sceneToCubeUV(e,t,i,r,s){const a=new Wt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,h=c.toneMapping;c.getClearColor(Qo),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Nt(new nr,new Po({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,f=d.material;let g=!1;const v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,g=!0):(f.color.copy(Qo),g=!0);for(let p=0;p<6;p++){const m=p%3;m===0?(a.up.set(0,o[p],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[p],s.y,s.z)):m===1?(a.up.set(0,0,o[p]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[p],s.z)):(a.up.set(0,o[p],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[p]));const y=this._cubeSize;_n(r,m*y,p>2?y:0,y,y),c.setRenderTarget(r),g&&c.render(d,a),c.render(e,a)}c.toneMapping=h,c.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;_n(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Wn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=c*1.25,f=h*d,{_lodMax:g}=this,v=this._sizeLods[i],p=3*v*(i>g-xn?i-g+xn:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,_n(s,p,m,3*v,2*v),r.setRenderTarget(s),r.render(o,Wn),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,_n(e,p,m,3*v,2*v),r.setRenderTarget(e),r.render(o,Wn)}_blur(e,t,i,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,a),this._blurPass(s,e,i,i,a)}_blurPass(e,t,i,r,s){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;const u=this._sizeLods[r],h=3*u*(r>this._lodMax-xn?r-this._lodMax+xn:0),d=4*(this._cubeSize-u);_n(t,h,d,3*u,2*u),a.setRenderTarget(t),a.render(l,Wn)}}function Qp(n){const e=[],t=[];let i=n;const r=n-xn+1+Yp;for(let s=0;s<r;s++){const a=Math.pow(2,i);e.push(a);const o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,d=6,f=3,g=new Float32Array(f*d*h),v=new Float32Array(f*d*h);for(let m=0;m<h;m++){const y=m%3*2/3-1,E=m>2?0:-1,_=[y,E,0,y+2/3,E,0,y+2/3,E+1,0,y,E,0,y+2/3,E+1,0,y,E+1,0];g.set(_,f*d*m);for(let b=0;b<d;b++){const M=u[b*2]*2-1,S=u[b*2+1]*2-1;m===0?Gi.set(1,S,M):m===1?Gi.set(-M,1,-S):m===2?Gi.set(-M,S,1):m===3?Gi.set(-1,S,-M):m===4?Gi.set(-M,-1,S):Gi.set(M,S,-1),Gi.toArray(v,(m*d+b)*f)}}const p=new Dt;p.setAttribute("position",new pt(g,f)),p.setAttribute("outputDirection",new pt(v,f)),t.push(new Nt(p,null)),i>xn&&i--}return{lodMeshes:t,sizeLods:e}}function tl(n,e,t){const i=new $t(n,e,t);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _n(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ef(n,e,t){return new si({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ur(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function tf(n,e,t){return new si({name:"SphericalGaussianBlur",defines:{SAMPLES:Kp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ur(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function il(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ur(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function nl(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ur(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ur(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class rl extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ho(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new si({name:"CubemapFromEquirect",uniforms:fn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new Nt(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new su(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function nf(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===303||f===304)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new rl(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,g=f===303||f===304,v=f===301||f===302;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new el(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new el(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===303?d.mapping=301:f===304&&(d.mapping=302),d}function l(d){let f=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function rf(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&en("WebGLRenderer: "+i+" extension not supported."),r}}}function sf(n,e,t,i){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(g===void 0)return;if(f!==null){const y=f.array;v=f.version;for(let E=0,_=y.length;E<_;E+=3){const b=y[E+0],M=y[E+1],S=y[E+2];d.push(b,M,M,S,S,b)}}else{const y=g.array;v=g.version;for(let E=0,_=y.length/3-1;E<_;E+=3){const b=E+0,M=E+1,S=E+2;d.push(b,M,M,S,S,b)}}const p=new(g.count>=65535?Ro:Ao)(d,1);p.version=v;const m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function af(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*a),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v];t.update(g,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function of(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function lf(n,e,t){const i=new WeakMap,r=new rt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let f=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let b=o.attributes.position.count*_,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const S=new Float32Array(b*M*4*h),x=new go(S,b,M,h);x.type=1015,x.needsUpdate=!0;const T=_*4;for(let P=0;P<h;P++){const N=m[P],L=y[P],I=E[P],D=b*M*4*P;for(let k=0;k<N.count;k++){const X=k*T;g===!0&&(r.fromBufferAttribute(N,k),S[D+X+0]=r.x,S[D+X+1]=r.y,S[D+X+2]=r.z,S[D+X+3]=0),v===!0&&(r.fromBufferAttribute(L,k),S[D+X+4]=r.x,S[D+X+5]=r.y,S[D+X+6]=r.z,S[D+X+7]=0),p===!0&&(r.fromBufferAttribute(I,k),S[D+X+8]=r.x,S[D+X+9]=r.y,S[D+X+10]=r.z,S[D+X+11]=I.itemSize===4?r.w:1)}}d={count:h,texture:x,size:new Qe(b,M)},i.set(o,d),o.addEventListener("dispose",f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function cf(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const hf={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function uf(n,e,t,i,r,s){const a=new $t(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Dt;c.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Jt([0,2,0,0,2,0],2));const u=new mn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Nt(c,u),d=new Yo(-1,1,1,-1,0,1);let f=null,g=null,v=!1,p,m=null,y=[],E=!1;this.setSize=function(_,b){a.setSize(_,b),o!==null&&o.setSize(_,b),l!==null&&l.setSize(_,b);for(let M=0;M<y.length;M++){const S=y[M];S.setSize&&S.setSize(_,b)}},this.setEffects=function(_){y=_,E=y.length>0&&y[0].isRenderPass===!0;const b=a.width,M=a.height;y.length>0&&o===null&&(o=new $t(b,M,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new $t(b,M,{type:1016,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<y.length;S++){const x=y[S];x.setSize&&x.setSize(b,M)}},this.begin=function(_,b){if(v||_.toneMapping===0&&y.length===0)return!1;if(m=b,b!==null){const M=b.width,S=b.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return E===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=0,!0},this.hasRenderPass=function(){return E},this.end=function(_,b){_.toneMapping=p,v=!0;let M=a,S=o;for(let x=0;x<y.length;x++){const T=y[x];T.enabled!==!1&&(T.render(_,S,M,b),T.needsSwap!==!1&&(M=S,S=S===o?l:o))}if(f!==_.outputColorSpace||g!==_.toneMapping){f=_.outputColorSpace,g=_.toneMapping,u.defines={},Je.getTransfer(f)===at&&(u.defines.SRGB_TRANSFER="");const x=hf[g];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(m),_.render(h,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const sl=new Rt,Zs=new Vn(1,1),al=new go,ol=new Uh,ll=new Ho,cl=[],hl=[],ul=new Float32Array(16),dl=new Float32Array(9),pl=new Float32Array(4);function yn(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=cl[r];if(s===void 0&&(s=new Float32Array(r),cl[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nr(n,e){let t=hl[e];t===void 0&&(t=new Int32Array(e),hl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function df(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function ff(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function mf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function gf(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;pl.set(i),n.uniformMatrix2fv(this.addr,!1,pl),wt(t,i)}}function vf(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;dl.set(i),n.uniformMatrix3fv(this.addr,!1,dl),wt(t,i)}}function xf(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;ul.set(i),n.uniformMatrix4fv(this.addr,!1,ul),wt(t,i)}}function _f(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function Mf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function wf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function bf(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function Ef(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function Tf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function Af(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Zs.compareFunction=t.isReversedDepthBuffer()?518:515,s=Zs):s=sl,t.setTexture2D(e||s,r)}function Rf(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ol,r)}function Cf(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ll,r)}function Pf(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||al,r)}function Lf(n){switch(n){case 5126:return df;case 35664:return pf;case 35665:return ff;case 35666:return mf;case 35674:return gf;case 35675:return vf;case 35676:return xf;case 5124:case 35670:return _f;case 35667:case 35671:return yf;case 35668:case 35672:return Mf;case 35669:case 35673:return wf;case 5125:return bf;case 36294:return Sf;case 36295:return Ef;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return Af;case 35679:case 36299:case 36307:return Rf;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return Pf}}function Df(n,e){n.uniform1fv(this.addr,e)}function Uf(n,e){const t=yn(e,this.size,2);n.uniform2fv(this.addr,t)}function Nf(n,e){const t=yn(e,this.size,3);n.uniform3fv(this.addr,t)}function If(n,e){const t=yn(e,this.size,4);n.uniform4fv(this.addr,t)}function Of(n,e){const t=yn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kf(n,e){const t=yn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ff(n,e){const t=yn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bf(n,e){n.uniform1iv(this.addr,e)}function zf(n,e){n.uniform2iv(this.addr,e)}function Hf(n,e){n.uniform3iv(this.addr,e)}function Gf(n,e){n.uniform4iv(this.addr,e)}function Vf(n,e){n.uniform1uiv(this.addr,e)}function Wf(n,e){n.uniform2uiv(this.addr,e)}function Xf(n,e){n.uniform3uiv(this.addr,e)}function qf(n,e){n.uniform4uiv(this.addr,e)}function jf(n,e,t){const i=this.cache,r=e.length,s=Nr(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zs:a=sl;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function $f(n,e,t){const i=this.cache,r=e.length,s=Nr(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ol,s[a])}function Yf(n,e,t){const i=this.cache,r=e.length,s=Nr(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ll,s[a])}function Kf(n,e,t){const i=this.cache,r=e.length,s=Nr(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||al,s[a])}function Zf(n){switch(n){case 5126:return Df;case 35664:return Uf;case 35665:return Nf;case 35666:return If;case 35674:return Of;case 35675:return kf;case 35676:return Ff;case 5124:case 35670:return Bf;case 35667:case 35671:return zf;case 35668:case 35672:return Hf;case 35669:case 35673:return Gf;case 5125:return Vf;case 36294:return Wf;case 36295:return Xf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return Kf}}class Jf{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Lf(t.type)}}class Qf{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zf(t.type)}}class em{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Js=/(\w+)(\])?(\[|\.)?/g;function fl(n,e){n.seq.push(e),n.map[e.id]=e}function tm(n,e,t){const i=n.name,r=i.length;for(Js.lastIndex=0;;){const s=Js.exec(i),a=Js.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){fl(t,c===void 0?new Jf(o,n,e):new Qf(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new em(o),fl(t,u)),t=u}}}class Ir{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tm(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ml(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const im=37297;let nm=0;function rm(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const gl=new je;function sm(n){Je._getMatrix(gl,Je.workingColorSpace,n);const e=`mat3( ${gl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case ar:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+rm(n.getShaderSource(e),a)}else return r}function am(n,e){const t=sm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const om={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function lm(n,e){const t=om[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Or=new ee;function cm(){Je.getLuminanceCoefficients(Or);const n=Or.x.toFixed(4),e=Or.y.toFixed(4),t=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xn).join(`
`)}function um(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Xn(n){return n!==""}function xl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _l(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qs(n){return n.replace(pm,mm)}const fm=new Map;function mm(n,e){let t=Ye[e];if(t===void 0){const i=fm.get(e);if(i!==void 0)t=Ye[i],Ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Qs(t)}const gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(n){return n.replace(gm,vm)}function vm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ml(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const xm={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function _m(n){return xm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ym={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function Mm(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":ym[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const wm={302:"ENVMAP_MODE_REFRACTION"};function bm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sm={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Em(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sm[n.combine]||"ENVMAP_BLENDING_NONE"}function Tm(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Am(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=_m(t),c=Mm(t),u=bm(t),h=Em(t),d=Tm(t),f=hm(t),g=um(s),v=r.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xn).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xn).join(`
`),m.length>0&&(m+=`
`)):(p=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xn).join(`
`),m=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ye.tonemapping_pars_fragment:"",t.toneMapping!==0?lm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,am("linearToOutputTexel",t.outputColorSpace),cm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xn).join(`
`)),a=Qs(a),a=xl(a,t),a=_l(a,t),o=Qs(o),o=xl(o,t),o=_l(o,t),a=yl(a),o=yl(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Oi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=y+p+a,_=y+m+o,b=ml(r,r.VERTEX_SHADER,E),M=ml(r,r.FRAGMENT_SHADER,_);r.attachShader(v,b),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(N){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",I=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(M)||"",k=L.trim(),X=I.trim(),B=D.trim();let re=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,M);else{const Q=vl(r,b,"vertex"),ae=vl(r,M,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+Q+`
`+ae)}else k!==""?Ve("WebGLProgram: Program Info Log:",k):(X===""||B==="")&&(V=!1);V&&(N.diagnostics={runnable:re,programLog:k,vertexShader:{log:X,prefix:p},fragmentShader:{log:B,prefix:m}})}r.deleteShader(b),r.deleteShader(M),x=new Ir(r,v),T=dm(r,v)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(v,im)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}let Rm=0;class Cm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Pm(e),t.set(e,i)),i}}class Pm{constructor(e){this.id=Rm++,this.code=e,this.usedTimes=0}}function Lm(n){return n===1030||n===37490||n===36285}function Dm(n,e,t,i,r,s){const a=new _o,o=new Cm,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,P,N,L,I){const D=N.fog,k=L.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,re=e.get(x.envMap||X,B),V=re&&re.mapping===306?re.image.height:null,Q=f[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const ae=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Le=ae!==void 0?ae.length:0;let Se=0;k.morphAttributes.position!==void 0&&(Se=1),k.morphAttributes.normal!==void 0&&(Se=2),k.morphAttributes.color!==void 0&&(Se=3);let Be,ke,qe,A;if(Q){const yt=oi[Q];Be=yt.vertexShader,ke=yt.fragmentShader}else{Be=x.vertexShader,ke=x.fragmentShader;const yt=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,yt,st),qe=yt.id,A=st.id}const U=n.getRenderTarget(),O=n.state.buffers.depth.getReversed(),$=L.isInstancedMesh===!0,K=L.isBatchedMesh===!0,W=!!x.map,j=!!x.matcap,te=!!re,se=!!x.aoMap,ge=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,ce=!!x.normalMap,fe=!!x.displacementMap,pe=!!x.emissiveMap,Ce=!!x.metalnessMap,we=!!x.roughnessMap,F=x.anisotropy>0,it=x.clearcoat>0,Ge=x.dispersion>0,C=x.retroreflectivity>0,w=x.iridescence>0,z=x.sheen>0,Y=x.transmission>0,ie=F&&!!x.anisotropyMap,xe=it&&!!x.clearcoatMap,ye=it&&!!x.clearcoatNormalMap,q=it&&!!x.clearcoatRoughnessMap,ve=w&&!!x.iridescenceMap,_e=w&&!!x.iridescenceThicknessMap,De=z&&!!x.sheenColorMap,ue=z&&!!x.sheenRoughnessMap,We=!!x.specularMap,Oe=!!x.specularColorMap,Xe=!!x.specularIntensityMap,$e=Y&&!!x.transmissionMap,G=Y&&!!x.thicknessMap,oe=!!x.gradientMap,de=!!x.alphaMap,Ee=x.alphaTest>0,Re=!!x.alphaHash,he=!!x.extensions;let ze=0;x.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ze=n.toneMapping);const Te={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:ke,defines:x.defines,customVertexShaderID:qe,customFragmentShaderID:A,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:K,batchingColor:K&&L._colorsTexture!==null,instancing:$,instancingColor:$&&L.instanceColor!==null,instancingMorph:$&&L.morphTexture!==null,outputColorSpace:U===null?n.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:W,matcap:j,envMap:te,envMapMode:te&&re.mapping,envMapCubeUVHeight:V,aoMap:se,lightMap:ge,bumpMap:le,normalMap:ce,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:ce&&x.normalMapType===1,normalMapTangentSpace:ce&&x.normalMapType===0,packedNormalMap:ce&&x.normalMapType===0&&Lm(x.normalMap.format),metalnessMap:Ce,roughnessMap:we,anisotropy:F,anisotropyMap:ie,clearcoat:it,clearcoatMap:xe,clearcoatNormalMap:ye,clearcoatRoughnessMap:q,dispersion:Ge,retroreflection:C,iridescence:w,iridescenceMap:ve,iridescenceThicknessMap:_e,sheen:z,sheenColorMap:De,sheenRoughnessMap:ue,specularMap:We,specularColorMap:Oe,specularIntensityMap:Xe,transmission:Y,transmissionMap:$e,thicknessMap:G,gradientMap:oe,opaque:x.transparent===!1&&x.blending===1&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:Ee,alphaHash:Re,combine:x.combine,mapUv:W&&g(x.map.channel),aoMapUv:se&&g(x.aoMap.channel),lightMapUv:ge&&g(x.lightMap.channel),bumpMapUv:le&&g(x.bumpMap.channel),normalMapUv:ce&&g(x.normalMap.channel),displacementMapUv:fe&&g(x.displacementMap.channel),emissiveMapUv:pe&&g(x.emissiveMap.channel),metalnessMapUv:Ce&&g(x.metalnessMap.channel),roughnessMapUv:we&&g(x.roughnessMap.channel),anisotropyMapUv:ie&&g(x.anisotropyMap.channel),clearcoatMapUv:xe&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ye&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(x.sheenRoughnessMap.channel),specularMapUv:We&&g(x.specularMap.channel),specularColorMapUv:Oe&&g(x.specularColorMap.channel),specularIntensityMapUv:Xe&&g(x.specularIntensityMap.channel),transmissionMapUv:$e&&g(x.transmissionMap.channel),thicknessMapUv:G&&g(x.thicknessMap.channel),alphaMapUv:de&&g(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ce||F),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(W||de),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:O,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:W&&x.map.isVideoTexture===!0&&Je.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:pe&&x.emissiveMap.isVideoTexture===!0&&Je.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===2,flipSided:x.side===1,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:he&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&x.extensions.multiDraw===!0||K)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(T,x),y(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function y(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function E(x){const T=f[x.type];let P;if(T){const N=oi[T];P=eu.clone(N.uniforms)}else P=x.uniforms;return P}function _(x,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new Am(n,T,x,r),c.push(P),u.set(T,P)),P}function b(x){if(--x.usedTimes===0){const T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:E,acquireProgram:_,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:S}}function Um(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Nm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,f,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);const E=o(d,f,g,v,p,m);g.transmission>0?i.push(E):g.transparent===!0?r.push(E):t.push(E)}function c(d,f,g,v,p,m){const y=o(d,f,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||Nm),i.length>1&&i.sort(f||wl),r.length>1&&r.sort(f||wl)}function h(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Im(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new bl,n.set(i,[a])):r>=s.length?(a=new bl,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Om(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new tt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function km(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Fm=0;function Bm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zm(n){const e=new Om,t=km(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ee);const r=new ee,s=new gt,a=new gt;function o(c){let u=0,h=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,E=0,_=0,b=0,M=0,S=0,x=0,T=0,P=0;c.sort(Bm);for(let L=0,I=c.length;L<I;L++){const D=c[L],k=D.color,X=D.intensity,B=D.distance;let re=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===1030?re=D.shadow.map.texture:re=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*X,h+=k.g*X,d+=k.b*X;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],X);P++}else if(D.isSunLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,ae=t.get(D);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=ae,i.sunShadowMap[g]=re;const Le=Q.getViewportCount();for(let Se=0;Se<Le;Se++)i.sunShadowMatrix[v+Se]=Q.getMatrix(Se),i.sunShadowCascade[v+Se]=Q._cascadeData[Se];v+=Le,g++}i.sun[f]=V,f++}else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Q=D.shadow,ae=t.get(D);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,i.directionalShadow[p]=ae,i.directionalShadowMap[p]=re,i.directionalShadowMatrix[p]=D.shadow.matrix,b++}i.directional[p]=V,p++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(k).multiplyScalar(X),V.distance=B,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[y]=V;const Q=D.shadow;if(D.map&&(i.spotLightMap[x]=D.map,x++,Q.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[y]=Q.matrix,D.castShadow){const ae=t.get(D);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,i.spotShadow[y]=ae,i.spotShadowMap[y]=re,S++}y++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(k).multiplyScalar(X),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=V,E++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const Q=D.shadow,ae=t.get(D);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,ae.shadowCameraNear=Q.camera.near,ae.shadowCameraFar=Q.camera.far,i.pointShadow[m]=ae,i.pointShadowMap[m]=re,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=V,m++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(X),V.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[_]=V,_++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const N=i.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==y||N.rectAreaLength!==E||N.hemiLength!==_||N.numSunShadows!==g||N.numDirectionalShadows!==b||N.numPointShadows!==M||N.numSpotShadows!==S||N.numSpotMaps!==x||N.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=m,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=y,N.rectAreaLength=E,N.hemiLength=_,N.numSunShadows=g,N.numDirectionalShadows=b,N.numPointShadows=M,N.numSpotShadows=S,N.numSpotMaps=x,N.numLightProbes=P,i.version=Fm++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0,p=0;const m=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){const _=c[y];if(_.isSunLight){const b=i.sun[h];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),h++}else if(_.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(_.isSpotLight){const b=i.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),g++}else if(_.isRectAreaLight){const b=i.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const b=i.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Sl(n){const e=new zm(n),t=[],i=[],r=[];function s(d){h.camera=d,t.length=0,i.length=0,r.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){r.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Hm(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Sl(n),e.set(r,[o])):s>=a.length?(o=new Sl(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vm=`uniform sampler2D shadow_pass;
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
}`,Wm=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],Xm=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],El=new gt,qn=new ee,ea=new ee;function qm(n,e,t){let i=new Io;const r=new Qe,s=new Qe,a=new rt,o=new nu,l=new ru,c={},u=t.maxTextureSize,h={0:1,1:0,2:2},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Gm,fragmentShader:Vm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Dt;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(M,S,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===2&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const T=n.getRenderTarget(),P=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),L=n.state;L.setBlending(0),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=m!==this.type;I&&S.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=M.length;D<k;D++){const X=M[D],B=X.shadow;if(B===void 0){Ve("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const re=B.getFrameExtents();r.multiply(re),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,B.mapSize.y=s.y));const V=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===3){if(X.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $t(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Vn(r.x,r.y,1015),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=1026,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=1003,B.map.depthTexture.magFilter=1003}else X.isPointLight?(B.map=new rl(r.x),B.map.depthTexture=new Jh(r.x,1014)):(B.map=new $t(r.x,r.y),B.map.depthTexture=new Vn(r.x,r.y,1014)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=1026,this.type===1?(B.map.depthTexture.compareFunction=V?518:515,B.map.depthTexture.minFilter=1006,B.map.depthTexture.magFilter=1006):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=1003,B.map.depthTexture.magFilter=1003);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,x);for(let ae=0;ae<Q;ae++){const Le=B.getCamera(ae);if(X.isPointLight){const Se=B.camera,Be=B.matrix,ke=X.distance||Se.far;ke!==Se.far&&(Se.far=ke,Se.updateProjectionMatrix()),qn.setFromMatrixPosition(X.matrixWorld),Se.position.copy(qn),ea.copy(Se.position),ea.add(Wm[ae]),Se.up.copy(Xm[ae]),Se.lookAt(ea),Se.updateMatrixWorld(),Be.makeTranslation(-qn.x,-qn.y,-qn.z),El.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),B._frustum.setFromProjectionMatrix(El,Se.coordinateSystem,Se.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(B.map),n.clear());const Se=B.getViewport(ae);a.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),L.viewport(a)}i=B.getFrustum(ae),_(S,x,Le,X,this.type)}B.isPointLightShadow!==!0&&this.type===3&&y(B,x),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,P,N)};function y(M,S){const x=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new $t(r.x,r.y,{format:1030,type:1016}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,x,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,x,f,v,null)}function E(M,S,x,T){let P=null;const N=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)P=N;else if(P=x.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const L=P.uuid,I=S.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let k=D[I];k===void 0&&(k=P.clone(),D[I]=k,S.addEventListener("dispose",b)),P=k}if(P.visible=S.visible,P.wireframe=S.wireframe,T===3?P.side=S.shadowSide!==null?S.shadowSide:S.side:P.side=S.shadowSide!==null?S.shadowSide:h[S.side],P.alphaMap=S.alphaMap,P.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,P.map=S.map,P.clipShadows=S.clipShadows,P.clippingPlanes=S.clippingPlanes,P.clipIntersection=S.clipIntersection,P.displacementMap=S.displacementMap,P.displacementScale=S.displacementScale,P.displacementBias=S.displacementBias,P.wireframeLinewidth=S.wireframeLinewidth,P.linewidth=S.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=n.properties.get(P);L.light=x}return P}function _(M,S,x,T,P){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===3)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);const L=e.update(M),I=M.material;if(Array.isArray(I)){const D=L.groups;for(let k=0,X=D.length;k<X;k++){const B=D[k],re=I[B.materialIndex];if(re&&re.visible){const V=E(M,re,T,P);M.onBeforeShadow(n,M,S,x,L,V,B),n.renderBufferDirect(x,null,L,V,M,B),M.onAfterShadow(n,M,S,x,L,V,B)}}}else if(I.visible){const D=E(M,I,T,P);M.onBeforeShadow(n,M,S,x,L,D,null),n.renderBufferDirect(x,null,L,D,M,null),M.onAfterShadow(n,M,S,x,L,D,null)}}const N=M.children;for(let L=0,I=N.length;L<I;L++)_(N[L],S,x,T,P)}function b(M){M.target.removeEventListener("dispose",b);for(const S in c){const x=c[S],T=M.target.uuid;T in x&&(x[T].dispose(),delete x[T])}}}function jm(n,e){function t(){let G=!1;const oe=new rt;let de=null;const Ee=new rt(0,0,0,0);return{setMask:function(Re){de!==Re&&!G&&(n.colorMask(Re,Re,Re,Re),de=Re)},setLocked:function(Re){G=Re},setClear:function(Re,he,ze,Te,yt){yt===!0&&(Re*=Te,he*=Te,ze*=Te),oe.set(Re,he,ze,Te),Ee.equals(oe)===!1&&(n.clearColor(Re,he,ze,Te),Ee.copy(oe))},reset:function(){G=!1,de=null,Ee.set(-1,0,0,0)}}}function i(){let G=!1,oe=!1,de=null,Ee=null,Re=null;return{setReversed:function(he){if(oe!==he){const ze=e.get("EXT_clip_control");he?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),oe=he;const Te=Re;Re=null,this.setClear(Te)}},getReversed:function(){return oe},setTest:function(he){he?U(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function(he){de!==he&&!G&&(n.depthMask(he),de=he)},setFunc:function(he){if(oe&&(he=Th[he]),Ee!==he){switch(he){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=he}},setLocked:function(he){G=he},setClear:function(he){Re!==he&&(Re=he,oe&&(he=1-he),n.clearDepth(he))},reset:function(){G=!1,de=null,Ee=null,Re=null,oe=!1}}}function r(){let G=!1,oe=null,de=null,Ee=null,Re=null,he=null,ze=null,Te=null,yt=null;return{setTest:function(st){G||(st?U(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(st){oe!==st&&!G&&(n.stencilMask(st),oe=st)},setFunc:function(st,jt,ni){(de!==st||Ee!==jt||Re!==ni)&&(n.stencilFunc(st,jt,ni),de=st,Ee=jt,Re=ni)},setOp:function(st,jt,ni){(he!==st||ze!==jt||Te!==ni)&&(n.stencilOp(st,jt,ni),he=st,ze=jt,Te=ni)},setLocked:function(st){G=st},setClear:function(st){yt!==st&&(n.clearStencil(st),yt=st)},reset:function(){G=!1,oe=null,de=null,Ee=null,Re=null,he=null,ze=null,Te=null,yt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,E=null,_=null,b=null,M=null,S=null,x=new tt(0,0,0),T=0,P=!1,N=null,L=null,I=null,D=null,k=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,re=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=re>=1):V.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=re>=2);let Q=null,ae={};const Le=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),Be=new rt().fromArray(Le),ke=new rt().fromArray(Se);function qe(G,oe,de,Ee){const Re=new Uint8Array(4),he=n.createTexture();n.bindTexture(G,he),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<de;ze++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(oe+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return he}const A={};A[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),A[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),A[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(n.DEPTH_TEST),a.setFunc(3),le(!1),ce(1),U(n.CULL_FACE),se(0);function U(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function O(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function $(G,oe){return d[G]!==oe?(n.bindFramebuffer(G,oe),d[G]=oe,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=oe),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function K(G,oe){let de=g,Ee=!1;if(G){de=f.get(oe),de===void 0&&(de=[],f.set(oe,de));const Re=G.textures;if(de.length!==Re.length||de[0]!==n.COLOR_ATTACHMENT0){for(let he=0,ze=Re.length;he<ze;he++)de[he]=n.COLOR_ATTACHMENT0+he;de.length=Re.length,Ee=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(de)}function W(G){return v!==G?(n.useProgram(G),v=G,!0):!1}const j={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};j[103]=n.MIN,j[104]=n.MAX;const te={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function se(G,oe,de,Ee,Re,he,ze,Te,yt,st){if(G===0){p===!0&&(O(n.BLEND),p=!1);return}if(p===!1&&(U(n.BLEND),p=!0),G!==5){if(G!==m||st!==P){if((y!==100||b!==100)&&(n.blendEquation(n.FUNC_ADD),y=100,b=100),st)switch(G){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",G);break}else switch(G){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",G);break}E=null,_=null,M=null,S=null,x.set(0,0,0),T=0,m=G,P=st}return}Re=Re||oe,he=he||de,ze=ze||Ee,(oe!==y||Re!==b)&&(n.blendEquationSeparate(j[oe],j[Re]),y=oe,b=Re),(de!==E||Ee!==_||he!==M||ze!==S)&&(n.blendFuncSeparate(te[de],te[Ee],te[he],te[ze]),E=de,_=Ee,M=he,S=ze),(Te.equals(x)===!1||yt!==T)&&(n.blendColor(Te.r,Te.g,Te.b,yt),x.copy(Te),T=yt),m=G,P=!1}function ge(G,oe){G.side===2?O(n.CULL_FACE):U(n.CULL_FACE);let de=G.side===1;oe&&(de=!de),le(de),G.blending===1&&G.transparent===!1?se(0):se(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const Ee=G.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?U(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(G){N!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),N=G)}function ce(G){G!==0?(U(n.CULL_FACE),G!==L&&(G===1?n.cullFace(n.BACK):G===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),L=G}function fe(G){G!==I&&(B&&n.lineWidth(G),I=G)}function pe(G,oe,de){G?(U(n.POLYGON_OFFSET_FILL),(D!==oe||k!==de)&&(D=oe,k=de,a.getReversed()&&(oe=-oe),n.polygonOffset(oe,de))):O(n.POLYGON_OFFSET_FILL)}function Ce(G){G?U(n.SCISSOR_TEST):O(n.SCISSOR_TEST)}function we(G){G===void 0&&(G=n.TEXTURE0+X-1),Q!==G&&(n.activeTexture(G),Q=G)}function F(G,oe,de){de===void 0&&(Q===null?de=n.TEXTURE0+X-1:de=Q);let Ee=ae[de];Ee===void 0&&(Ee={type:void 0,texture:void 0},ae[de]=Ee),(Ee.type!==G||Ee.texture!==oe)&&(Q!==de&&(n.activeTexture(de),Q=de),n.bindTexture(G,oe||A[G]),Ee.type=G,Ee.texture=oe)}function it(){const G=ae[Q];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ge(){try{n.compressedTexImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function w(){try{n.texSubImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function z(){try{n.texSubImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function ie(){try{n.compressedTexSubImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function xe(){try{n.texStorage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function ye(){try{n.texStorage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function q(){try{n.texImage2D(...arguments)}catch(G){nt("WebGLState:",G)}}function ve(){try{n.texImage3D(...arguments)}catch(G){nt("WebGLState:",G)}}function _e(G){return h[G]!==void 0?h[G]:n.getParameter(G)}function De(G,oe){h[G]!==oe&&(n.pixelStorei(G,oe),h[G]=oe)}function ue(G){Be.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Be.copy(G))}function We(G){ke.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ke.copy(G))}function Oe(G,oe){let de=c.get(oe);de===void 0&&(de=new WeakMap,c.set(oe,de));let Ee=de.get(G);Ee===void 0&&(Ee=n.getUniformBlockIndex(oe,G.name),de.set(G,Ee))}function Xe(G,oe){const de=c.get(oe).get(G);l.get(oe)!==de&&(n.uniformBlockBinding(oe,de,G.__bindingPointIndex),l.set(oe,de))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,ae={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,E=null,_=null,b=null,M=null,S=null,x=new tt(0,0,0),T=0,P=!1,N=null,L=null,I=null,D=null,k=null,Be.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:U,disable:O,bindFramebuffer:$,drawBuffers:K,useProgram:W,setBlending:se,setMaterial:ge,setFlipSided:le,setCullFace:ce,setLineWidth:fe,setPolygonOffset:pe,setScissorTest:Ce,activeTexture:we,bindTexture:F,unbindTexture:it,compressedTexImage2D:Ge,compressedTexImage3D:C,texImage2D:q,texImage3D:ve,pixelStorei:De,getParameter:_e,updateUBOMapping:Oe,uniformBlockBinding:Xe,texStorage2D:xe,texStorage3D:ye,texSubImage2D:w,texSubImage3D:z,compressedTexSubImage2D:Y,compressedTexSubImage3D:ie,scissor:ue,viewport:We,reset:$e}}function $m(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,h=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,w){return g?new OffscreenCanvas(C,w):or("canvas")}function p(C,w,z){let Y=1;const ie=Ge(C);if((ie.width>z||ie.height>z)&&(Y=z/Math.max(ie.width,ie.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const xe=Math.floor(Y*ie.width),ye=Math.floor(Y*ie.height);d===void 0&&(d=v(xe,ye));const q=w?v(xe,ye):d;return q.width=xe,q.height=ye,q.getContext("2d").drawImage(C,0,0,xe,ye),Ve("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+xe+"x"+ye+")."),q}else return"data"in C&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function m(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,w,z,Y,ie,xe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;Y&&(ye=e.get("EXT_texture_norm16"),ye||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=w;if(w===n.RED&&(z===n.FLOAT&&(q=n.R32F),z===n.HALF_FLOAT&&(q=n.R16F),z===n.UNSIGNED_BYTE&&(q=n.R8),z===n.UNSIGNED_SHORT&&ye&&(q=ye.R16_EXT),z===n.SHORT&&ye&&(q=ye.R16_SNORM_EXT)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.R8UI),z===n.UNSIGNED_SHORT&&(q=n.R16UI),z===n.UNSIGNED_INT&&(q=n.R32UI),z===n.BYTE&&(q=n.R8I),z===n.SHORT&&(q=n.R16I),z===n.INT&&(q=n.R32I)),w===n.RG&&(z===n.FLOAT&&(q=n.RG32F),z===n.HALF_FLOAT&&(q=n.RG16F),z===n.UNSIGNED_BYTE&&(q=n.RG8),z===n.UNSIGNED_SHORT&&ye&&(q=ye.RG16_EXT),z===n.SHORT&&ye&&(q=ye.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RG8UI),z===n.UNSIGNED_SHORT&&(q=n.RG16UI),z===n.UNSIGNED_INT&&(q=n.RG32UI),z===n.BYTE&&(q=n.RG8I),z===n.SHORT&&(q=n.RG16I),z===n.INT&&(q=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(q=n.RGB16UI),z===n.UNSIGNED_INT&&(q=n.RGB32UI),z===n.BYTE&&(q=n.RGB8I),z===n.SHORT&&(q=n.RGB16I),z===n.INT&&(q=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),z===n.UNSIGNED_INT&&(q=n.RGBA32UI),z===n.BYTE&&(q=n.RGBA8I),z===n.SHORT&&(q=n.RGBA16I),z===n.INT&&(q=n.RGBA32I)),w===n.RGB&&(z===n.UNSIGNED_SHORT&&ye&&(q=ye.RGB16_EXT),z===n.SHORT&&ye&&(q=ye.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),w===n.RGBA){const ve=xe?ar:Je.getTransfer(ie);z===n.FLOAT&&(q=n.RGBA32F),z===n.HALF_FLOAT&&(q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(q=ve===at?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ye&&(q=ye.RGBA16_EXT),z===n.SHORT&&ye&&(q=ye.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(C,w){let z;return C?w===null||w===1014||w===1020?z=n.DEPTH24_STENCIL8:w===1015?z=n.DEPTH32F_STENCIL8:w===1012&&(z=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===1014||w===1020?z=n.DEPTH_COMPONENT24:w===1015?z=n.DEPTH_COMPONENT32F:w===1012&&(z=n.DEPTH_COMPONENT16),z}function M(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){const w=C.target;w.removeEventListener("dispose",S),T(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function x(C){const w=C.target;w.removeEventListener("dispose",x),N(w)}function T(C){const w=i.get(C);if(w.__webglInit===void 0)return;const z=C.source,Y=f.get(z);if(Y){const ie=Y[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&P(C),Object.keys(Y).length===0&&f.delete(z)}i.remove(C)}function P(C){const w=i.get(C);n.deleteTexture(w.__webglTexture);const z=C.source,Y=f.get(z);delete Y[w.__cacheKey],a.memory.textures--}function N(C){const w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let ie=0;ie<w.__webglFramebuffer[Y].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[Y][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)n.deleteFramebuffer(w.__webglFramebuffer[Y]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const z=C.textures;for(let Y=0,ie=z.length;Y<ie;Y++){const xe=i.get(z[Y]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(z[Y])}i.remove(C)}let L=0;function I(){L=0}function D(){return L}function k(C){L=C}function X(){const C=L;return C>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function B(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function re(C,w){const z=i.get(C);if(C.isVideoTexture&&F(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const Y=C.image;if(Y===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{O(z,C,w);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function V(C,w){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){O(z,C,w);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function Q(C,w){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){O(z,C,w);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function ae(C,w){const z=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&z.__version!==C.version){$(z,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}const Le={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},Se={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},Be={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function ke(C,w){if(w.type===1015&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===1006||w.magFilter===1007||w.magFilter===1005||w.magFilter===1008||w.minFilter===1006||w.minFilter===1007||w.minFilter===1005||w.minFilter===1008)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Le[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Le[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Le[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Se[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Se[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===1003||w.minFilter!==1005&&w.minFilter!==1008||w.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function qe(C,w){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",S));const Y=w.source;let ie=f.get(Y);ie===void 0&&(ie={},f.set(Y,ie));const xe=B(w);if(xe!==C.__cacheKey){ie[xe]===void 0&&(ie[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ie[xe].usedTimes++;const ye=ie[C.__cacheKey];ye!==void 0&&(ie[C.__cacheKey].usedTimes--,ye.usedTimes===0&&P(w)),C.__cacheKey=xe,C.__webglTexture=ie[xe].texture}return z}function A(C,w,z){return Math.floor(Math.floor(C/z)/w)}function U(C,w,z,Y){const ie=C.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,z,Y,w.data);else{ie.sort((_e,De)=>_e.start-De.start);let xe=0;for(let _e=1;_e<ie.length;_e++){const De=ie[xe],ue=ie[_e],We=De.start+De.count,Oe=A(ue.start,w.width,4),Xe=A(De.start,w.width,4);ue.start<=We+1&&Oe===Xe&&A(ue.start+ue.count-1,w.width,4)===Oe?De.count=Math.max(De.count,ue.start+ue.count-De.start):(++xe,ie[xe]=ue)}ie.length=xe+1;const ye=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let _e=0,De=ie.length;_e<De;_e++){const ue=ie[_e],We=Math.floor(ue.start/4),Oe=Math.ceil(ue.count/4),Xe=We%w.width,$e=Math.floor(We/w.width),G=Oe;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(n.TEXTURE_2D,0,Xe,$e,G,1,z,Y,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ye),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function O(C,w,z){let Y=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=n.TEXTURE_3D);const ie=qe(C,w),xe=w.source;t.bindTexture(Y,C.__webglTexture,n.TEXTURE0+z);const ye=i.get(xe);if(xe.version!==ye.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+z),!(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)){const oe=Je.getPrimaries(Je.workingColorSpace),de=w.colorSpace===""?null:Je.getPrimaries(w.colorSpace),Ee=w.colorSpace===""||oe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let q=p(w.image,!1,r.maxTextureSize);q=it(w,q);const ve=s.convert(w.format,w.colorSpace),_e=s.convert(w.type);let De=_(w.internalFormat,ve,_e,w.normalized,w.colorSpace,w.isVideoTexture);ke(Y,w);let ue;const We=w.mipmaps,Oe=w.isVideoTexture!==!0,Xe=ye.__version===void 0||ie===!0,$e=xe.dataReady,G=M(w,q);if(w.isDepthTexture)De=b(w.format===1027,w.type),Xe&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,De,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,De,q.width,q.height,0,ve,_e,null));else if(w.isDataTexture)if(We.length>0){Oe&&Xe&&t.texStorage2D(n.TEXTURE_2D,G,De,We[0].width,We[0].height);for(let oe=0,de=We.length;oe<de;oe++)ue=We[oe],Oe?$e&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue.width,ue.height,ve,_e,ue.data):t.texImage2D(n.TEXTURE_2D,oe,De,ue.width,ue.height,0,ve,_e,ue.data);w.generateMipmaps=!1}else Oe?(Xe&&t.texStorage2D(n.TEXTURE_2D,G,De,q.width,q.height),$e&&U(w,q,ve,_e)):t.texImage2D(n.TEXTURE_2D,0,De,q.width,q.height,0,ve,_e,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Oe&&Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,G,De,We[0].width,We[0].height,q.depth);for(let oe=0,de=We.length;oe<de;oe++)if(ue=We[oe],w.format!==1023)if(ve!==null)if(Oe){if($e)if(w.layerUpdates.size>0){const Ee=Ko(ue.width,ue.height,w.format,w.type);for(const Re of w.layerUpdates){const he=ue.data.subarray(Re*Ee/ue.data.BYTES_PER_ELEMENT,(Re+1)*Ee/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Re,ue.width,ue.height,1,ve,he)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ue.width,ue.height,q.depth,ve,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,De,ue.width,ue.height,q.depth,0,ue.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?$e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ue.width,ue.height,q.depth,ve,_e,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,De,ue.width,ue.height,q.depth,0,ve,_e,ue.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Oe&&Xe&&t.texStorage2D(n.TEXTURE_2D,G,De,We[0].width,We[0].height);for(let oe=0,de=We.length;oe<de;oe++)ue=We[oe],w.format!==1023?ve!==null?Oe?$e&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ue.width,ue.height,ve,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,De,ue.width,ue.height,0,ue.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?$e&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue.width,ue.height,ve,_e,ue.data):t.texImage2D(n.TEXTURE_2D,oe,De,ue.width,ue.height,0,ve,_e,ue.data)}else if(w.isDataArrayTexture)if(Oe){if(Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,G,De,q.width,q.height,q.depth),$e)if(w.layerUpdates.size>0){const oe=Ko(q.width,q.height,w.format,w.type);for(const de of w.layerUpdates){const Ee=q.data.subarray(de*oe/q.data.BYTES_PER_ELEMENT,(de+1)*oe/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,q.width,q.height,1,ve,_e,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ve,_e,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,q.width,q.height,q.depth,0,ve,_e,q.data);else if(w.isData3DTexture)Oe?(Xe&&t.texStorage3D(n.TEXTURE_3D,G,De,q.width,q.height,q.depth),$e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ve,_e,q.data)):t.texImage3D(n.TEXTURE_3D,0,De,q.width,q.height,q.depth,0,ve,_e,q.data);else if(w.isFramebufferTexture){if(Xe)if(Oe)t.texStorage2D(n.TEXTURE_2D,G,De,q.width,q.height);else{let oe=q.width,de=q.height;for(let Ee=0;Ee<G;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,De,oe,de,0,ve,_e,null),oe>>=1,de>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),q.parentNode!==oe){oe.appendChild(q),h.add(w),oe.onpaint=de=>{const Ee=de.changedElements;for(const Re of h)Ee.includes(Re.image)&&(Re.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,q);else{const de=n.RGBA,Ee=n.RGBA,Re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,de,Ee,Re,q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(We.length>0){if(Oe&&Xe){const oe=Ge(We[0]);t.texStorage2D(n.TEXTURE_2D,G,De,oe.width,oe.height)}for(let oe=0,de=We.length;oe<de;oe++)ue=We[oe],Oe?$e&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ve,_e,ue):t.texImage2D(n.TEXTURE_2D,oe,De,ve,_e,ue);w.generateMipmaps=!1}else if(Oe){if(Xe){const oe=Ge(q);t.texStorage2D(n.TEXTURE_2D,G,De,oe.width,oe.height)}$e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,_e,q)}else t.texImage2D(n.TEXTURE_2D,0,De,ve,_e,q);m(w)&&y(Y),ye.__version=xe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function $(C,w,z){if(w.image.length!==6)return;const Y=qe(C,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);const xe=i.get(ie);if(ie.version!==xe.__version||Y===!0){t.activeTexture(n.TEXTURE0+z);const ye=Je.getPrimaries(Je.workingColorSpace),q=w.colorSpace===""?null:Je.getPrimaries(w.colorSpace),ve=w.colorSpace===""||ye===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const _e=w.isCompressedTexture||w.image[0].isCompressedTexture,De=w.image[0]&&w.image[0].isDataTexture,ue=[];for(let he=0;he<6;he++)!_e&&!De?ue[he]=p(w.image[he],!0,r.maxCubemapSize):ue[he]=De?w.image[he].image:w.image[he],ue[he]=it(w,ue[he]);const We=ue[0],Oe=s.convert(w.format,w.colorSpace),Xe=s.convert(w.type),$e=_(w.internalFormat,Oe,Xe,w.normalized,w.colorSpace),G=w.isVideoTexture!==!0,oe=xe.__version===void 0||Y===!0,de=ie.dataReady;let Ee=M(w,We);ke(n.TEXTURE_CUBE_MAP,w);let Re;if(_e){G&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,$e,We.width,We.height);for(let he=0;he<6;he++){Re=ue[he].mipmaps;for(let ze=0;ze<Re.length;ze++){const Te=Re[ze];w.format!==1023?Oe!==null?G?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,0,0,Te.width,Te.height,Oe,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,$e,Te.width,Te.height,0,Te.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,0,0,Te.width,Te.height,Oe,Xe,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,$e,Te.width,Te.height,0,Oe,Xe,Te.data)}}}else{if(Re=w.mipmaps,G&&oe){Re.length>0&&Ee++;const he=Ge(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,$e,he.width,he.height)}for(let he=0;he<6;he++)if(De){G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ue[he].width,ue[he].height,Oe,Xe,ue[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,$e,ue[he].width,ue[he].height,0,Oe,Xe,ue[he].data);for(let ze=0;ze<Re.length;ze++){const Te=Re[ze].image[he].image;G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,0,0,Te.width,Te.height,Oe,Xe,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,$e,Te.width,Te.height,0,Oe,Xe,Te.data)}}else{G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Oe,Xe,ue[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,$e,Oe,Xe,ue[he]);for(let ze=0;ze<Re.length;ze++){const Te=Re[ze];G?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,0,0,Oe,Xe,Te.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,$e,Oe,Xe,Te.image[he])}}}m(w)&&y(n.TEXTURE_CUBE_MAP),xe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function K(C,w,z,Y,ie,xe){const ye=s.convert(z.format,z.colorSpace),q=s.convert(z.type),ve=_(z.internalFormat,ye,q,z.normalized,z.colorSpace),_e=i.get(w),De=i.get(z);if(De.__renderTarget=w,!_e.__hasExternalTextures){const ue=Math.max(1,w.width>>xe),We=Math.max(1,w.height>>xe);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,xe,ve,ue,We,w.depth,0,ye,q,null):t.texImage2D(ie,xe,ve,ue,We,0,ye,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),we(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ie,De.__webglTexture,0,Ce(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ie,De.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function W(C,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){const Y=w.depthTexture,ie=Y&&Y.isDepthTexture?Y.type:null,xe=b(w.stencilBuffer,ie),ye=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(w),xe,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(w),xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,C)}else{const Y=w.textures;for(let ie=0;ie<Y.length;ie++){const xe=Y[ie],ye=s.convert(xe.format,xe.colorSpace),q=s.convert(xe.type),ve=_(xe.internalFormat,ye,q,xe.normalized,xe.colorSpace);we(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(w),ve,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(w),ve,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ve,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(C,w,z){const Y=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(w.depthTexture);if(ie.__renderTarget=w,(!ie.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,w.depthTexture.addEventListener("dispose",S)),ie.__webglTexture===void 0){ie.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ke(n.TEXTURE_CUBE_MAP,w.depthTexture);const _e=s.convert(w.depthTexture.format),De=s.convert(w.depthTexture.type);let ue;w.depthTexture.format===1026?ue=n.DEPTH_COMPONENT24:w.depthTexture.format===1027&&(ue=n.DEPTH24_STENCIL8);for(let We=0;We<6;We++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,ue,w.width,w.height,0,_e,De,null)}}else re(w.depthTexture,0);const xe=ie.__webglTexture,ye=Ce(w),q=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ve=w.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===1026)we(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,q,xe,0,ye):n.framebufferTexture2D(n.FRAMEBUFFER,ve,q,xe,0);else if(w.depthTexture.format===1027)we(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,q,xe,0,ye):n.framebufferTexture2D(n.FRAMEBUFFER,ve,q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(C){const w=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",ie)};Y.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=Y}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let Y=0;Y<6;Y++)j(w.__webglFramebuffer[Y],C,Y);else{const Y=C.texture.mipmaps;Y&&Y.length>0?j(w.__webglFramebuffer[0],C,0):j(w.__webglFramebuffer,C,0)}else if(z){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=n.createRenderbuffer(),W(w.__webglDepthbuffer[Y],C,!1);else{const ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,xe)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),W(w.__webglDepthbuffer,C,!1);else{const ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,xe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(C,w,z){const Y=i.get(C);w!==void 0&&K(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&te(C)}function ge(C){const w=C.texture,z=i.get(C),Y=i.get(w);C.addEventListener("dispose",x);const ie=C.textures,xe=C.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=w.version,a.memory.textures++),xe){z.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[q]=[];for(let ve=0;ve<w.mipmaps.length;ve++)z.__webglFramebuffer[q][ve]=n.createFramebuffer()}else z.__webglFramebuffer[q]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)z.__webglFramebuffer[q]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ye)for(let q=0,ve=ie.length;q<ve;q++){const _e=i.get(ie[q]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&we(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let q=0;q<ie.length;q++){const ve=ie[q];z.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[q]);const _e=s.convert(ve.format,ve.colorSpace),De=s.convert(ve.type),ue=_(ve.internalFormat,_e,De,ve.normalized,ve.colorSpace,C.isXRRenderTarget===!0),We=Ce(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,ue,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,z.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),W(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),ke(n.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)K(z.__webglFramebuffer[q][ve],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve);else K(z.__webglFramebuffer[q],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(w)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let q=0,ve=ie.length;q<ve;q++){const _e=ie[q],De=i.get(_e);let ue=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,De.__webglTexture),ke(ue,_e),K(z.__webglFramebuffer,C,_e,n.COLOR_ATTACHMENT0+q,ue,0),m(_e)&&y(ue)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,Y.__webglTexture),ke(q,w),w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)K(z.__webglFramebuffer[ve],C,w,n.COLOR_ATTACHMENT0,q,ve);else K(z.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,q,0);m(w)&&y(q),t.unbindTexture()}C.depthBuffer&&te(C)}function le(C){const w=C.textures;for(let z=0,Y=w.length;z<Y;z++){const ie=w[z];if(m(ie)){const xe=E(C),ye=i.get(ie).__webglTexture;t.bindTexture(xe,ye),y(xe),t.unbindTexture()}}}const ce=[],fe=[];function pe(C){if(C.samples>0){if(we(C)===!1){const w=C.textures,z=C.width,Y=C.height;let ie=n.COLOR_BUFFER_BIT;const xe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(C),q=w.length>1;if(q)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const ve=C.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);const De=i.get(w[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,z,Y,0,0,z,Y,ie,n.NEAREST),l===!0&&(ce.length=0,fe.length=0,ce.push(n.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ce.push(xe),fe.push(xe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);const De=i.get(w[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ce(C){return Math.min(r.maxSamples,C.samples)}function we(C){const w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function F(C){const w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function it(C,w){const z=C.colorSpace,Y=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Dn&&z!==""&&(Je.getTransfer(z)===at?(Y!==1023||ie!==1009)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",z)),w}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=I,this.getTextureUnits=D,this.setTextureUnits=k,this.setTexture2D=re,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=ae,this.rebindTextures=se,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=K,this.useMultisampledRTT=we,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ym(n,e){function t(i,r=""){let s;const a=Je.getTransfer(r);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===36196||i===37492)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===37496)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return s.COMPRESSED_R11_EAC;if(i===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return s.COMPRESSED_RG11_EAC;if(i===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===37808)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===36492)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zm=`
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

}`;class Jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new si({vertexShader:Km,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new _s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qm extends ki{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new Jm,m={},y=t.getContextAttributes();let E=null,_=null;const b=[],M=[],S=new Qe;let x=null,T=null;const P=new Wt;P.viewport=new rt;const N=new Wt;N.viewport=new rt;const L=[P,N],I=new au;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let U=b[A];return U===void 0&&(U=new Ls,b[A]=U),U.getTargetRaySpace()},this.getControllerGrip=function(A){let U=b[A];return U===void 0&&(U=new Ls,b[A]=U),U.getGripSpace()},this.getHand=function(A){let U=b[A];return U===void 0&&(U=new Ls,b[A]=U),U.getHandSpace()};function X(A){const U=M.indexOf(A.inputSource);if(U===-1)return;const O=b[U];O!==void 0&&(O.update(A.inputSource,A.frame,c||a),O.dispatchEvent({type:A.type,data:A.inputSource}))}function B(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",re);for(let A=0;A<b.length;A++){const U=M[A];U!==null&&(M[A]=null,b[A].disconnect(U))}D=null,k=null,p.reset();for(const A in m)delete m[A];if(e.setRenderTarget(E),f=null,d=null,h=null,r=null,_=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(S.width,S.height,!1),T!==null){const A=T.camera;A.fov=T.fov,A.zoom=T.zoom,A.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){s=A,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){o=A,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(A){if(r=A,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",B),r.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,O=null,$=null;y.depth&&($=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,U=y.stencil?1027:1026,O=y.stencil?1020:1014);const K={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(K),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new $t(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Vn(d.textureWidth,d.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const U={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,U),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new $t(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),qe.setContext(r),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(A){for(let U=0;U<A.removed.length;U++){const O=A.removed[U],$=M.indexOf(O);$>=0&&(M[$]=null,b[$].disconnect(O))}for(let U=0;U<A.added.length;U++){const O=A.added[U];let $=M.indexOf(O);if($===-1){for(let W=0;W<b.length;W++)if(W>=M.length){M.push(O),$=W;break}else if(M[W]===null){M[W]=O,$=W;break}if($===-1)break}const K=b[$];K&&K.connect(O)}}const V=new ee,Q=new ee;function ae(A,U,O){V.setFromMatrixPosition(U.matrixWorld),Q.setFromMatrixPosition(O.matrixWorld);const $=V.distanceTo(Q),K=U.projectionMatrix.elements,W=O.projectionMatrix.elements,j=K[14]/(K[10]-1),te=K[14]/(K[10]+1),se=(K[9]+1)/K[5],ge=(K[9]-1)/K[5],le=(K[8]-1)/K[0],ce=(W[8]+1)/W[0],fe=j*le,pe=j*ce,Ce=$/(-le+ce),we=Ce*-le;if(U.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(we),A.translateZ(Ce),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),K[10]===-1)A.projectionMatrix.copy(U.projectionMatrix),A.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const F=j+Ce,it=te+Ce,Ge=fe-we,C=pe+($-we),w=se*te/it*F,z=ge*te/it*F;A.projectionMatrix.makePerspective(Ge,C,w,z,F,it),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function Le(A,U){U===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(U.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(r===null)return;let U=A.near,O=A.far;p.texture!==null&&(p.depthNear>0&&(U=p.depthNear),p.depthFar>0&&(O=p.depthFar)),I.near=N.near=P.near=U,I.far=N.far=P.far=O,(D!==I.near||k!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,k=I.far),I.layers.mask=A.layers.mask|6,P.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;const $=A.parent,K=I.cameras;Le(I,$);for(let W=0;W<K.length;W++)Le(K[W],$);K.length===2?ae(I,P,N):I.projectionMatrix.copy(P.projectionMatrix),T===null&&A.isPerspectiveCamera&&(T={camera:A,fov:A.fov,zoom:A.zoom}),Se(A,I,$)};function Se(A,U,O){O===null?A.matrix.copy(U.matrixWorld):(A.matrix.copy(O.matrixWorld),A.matrix.invert(),A.matrix.multiply(U.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(U.projectionMatrix),A.projectionMatrixInverse.copy(U.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=bs*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(A){l=A,d!==null&&(d.fixedFoveation=A),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=A)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(A){return m[A]};let Be=null;function ke(A,U){if(u=U.getViewerPose(c||a),g=U,u!==null){const O=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let $=!1;O.length!==I.cameras.length&&(I.cameras.length=0,$=!0);for(let W=0;W<O.length;W++){const j=O[W];let te=null;if(f!==null)te=f.getViewport(j);else{const ge=h.getViewSubImage(d,j);te=ge.viewport,W===0&&(e.setRenderTargetTextures(_,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(_))}let se=L[W];se===void 0&&(se=new Wt,se.layers.enable(W),se.viewport=new rt,L[W]=se),se.matrix.fromArray(j.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(j.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(te.x,te.y,te.width,te.height),W===0&&(I.matrix.copy(se.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),$===!0&&I.cameras.push(se)}const K=r.enabledFeatures;if(K&&K.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const W=h.getDepthInformation(O[0]);W&&W.isValid&&W.texture&&p.init(W,r.renderState)}if(K&&K.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let W=0;W<O.length;W++){const j=O[W].camera;if(j){let te=m[j];te||(te=new Vo,m[j]=te);const se=h.getCameraImage(j);te.sourceTexture=se}}}}for(let O=0;O<b.length;O++){const $=M[O],K=b[O];$!==null&&K!==void 0&&K.update($,U,c||a)}Be&&Be(A,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),g=null}const qe=new Zo;qe.setAnimationLoop(ke),this.setAnimationLoop=function(A){Be=A},this.dispose=function(){}}}const eg=new gt,Tl=new je;Tl.set(-1,0,0,0,1,0,0,0,1);function tg(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Xo(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===1&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===1&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),E=y.envMap,_=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tl),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ig(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){const M=b.program;i.uniformBlockBinding(_,M)}function c(_,b){let M=r[_.id];M===void 0&&(p(_),M=u(_),r[_.id]=M,_.addEventListener("dispose",y));const S=b.program;i.updateUBOMapping(_,S);const x=e.render.frame;s[_.id]!==x&&(d(_),s[_.id]=x)}function u(_){const b=h();_.__bindingPointIndex=b;const M=n.createBuffer(),S=_.__size,x=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const b=r[_.id],M=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let x=0,T=M.length;x<T;x++){const P=M[x];if(Array.isArray(P))for(let N=0,L=P.length;N<L;N++)f(P[N],x,N,S);else f(P,x,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,M,S){if(v(_,b,M,S)===!0){const x=_.__offset,T=_.value;if(Array.isArray(T)){let P=0;for(let N=0;N<T.length;N++){const L=T[N],I=m(L);g(L,_.__data,P),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(P+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,_.__data)}}function g(_,b,M){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,M)}function v(_,b,M,S){const x=_.value,T=b+"_"+M;if(S[T]===void 0)return typeof x=="number"||typeof x=="boolean"?S[T]=x:ArrayBuffer.isView(x)?S[T]=x.slice():S[T]=x.clone(),!0;{const P=S[T];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return S[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function p(_){const b=_.uniforms;let M=0;const S=16;for(let T=0,P=b.length;T<P;T++){const N=Array.isArray(b[T])?b[T]:[b[T]];for(let L=0,I=N.length;L<I;L++){const D=N[L],k=Array.isArray(D.value)?D.value:[D.value];for(let X=0,B=k.length;X<B;X++){const re=k[X],V=m(re),Q=M%S,ae=Q%V.boundary,Le=Q+ae;M+=ae,Le!==0&&S-Le<V.storage&&(M+=S-Le),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=V.storage}}}const x=M%S;return x>0&&(M+=S-x),_.__size=M,_.__cache={},this}function m(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",_),b}function y(_){const b=_.target;b.removeEventListener("dispose",y);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function E(){for(const _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:c,dispose:E}}const ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let li=null;function rg(){return li===null&&(li=new No(ng,16,16,1030,1016),li.name="DFG_LUT",li.minFilter=1006,li.magFilter=1006,li.wrapS=1001,li.wrapT=1001,li.generateMipmaps=!1,li.needsUpdate=!0),li}class sg{constructor(e={}){const{canvas:t=Sh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=1009}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const v=f,p=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),y=new Uint32Array(4),E=new Int32Array(4),_=new ee;let b=null,M=null;const S=[],x=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let N=!1,L=null,I=null,D=null,k=null;this._outputColorSpace=Gt;let X=0,B=0,re=null,V=-1,Q=null;const ae=new rt,Le=new rt;let Se=null;const Be=new tt(0);let ke=0,qe=t.width,A=t.height,U=1,O=null,$=null;const K=new rt(0,0,qe,A),W=new rt(0,0,qe,A);let j=!1;const te=new Io;let se=!1,ge=!1;const le=new gt,ce=new ee,fe=new rt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ce=!1;function we(){return re===null?U:1}let F=i;function it(R,H){return t.getContext(R,H)}let Ge,C,w,z,Y,ie,xe,ye,q,ve,_e,De,ue,We,Oe,Xe,$e,G,oe,de,Ee,Re,he;try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r186"),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",jt,!1),F===null){const H="webgl2";if(F=it(H,R),F===null)throw it(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(R){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",jt,!1),nt("WebGLRenderer: "+R.message),R}function ze(){Ge=new rf(F),Ge.init(),Ee=new Ym(F,Ge),C=new jp(F,Ge,e,Ee),w=new jm(F,Ge),C.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),I=F.createFramebuffer(),D=F.createFramebuffer(),k=F.createFramebuffer(),z=new of(F),Y=new Um,ie=new $m(F,Ge,w,Y,C,Ee,z),xe=new nf(P),ye=new lu(F),Re=new Xp(F,ye),q=new sf(F,ye,z,Re),ve=new cf(F,q,ye,Re,z),G=new lf(F,C,ie),Oe=new $p(Y),_e=new Dm(P,xe,Ge,C,Re,Oe),De=new tg(P,Y),ue=new Im,We=new Hm(Ge),$e=new Wp(P,xe,w,ve,g,l),Xe=new qm(P,ve,C),he=new ig(F,z,C,w),oe=new qp(F,Ge,z),de=new af(F,Ge,z),z.programs=_e.programs,P.capabilities=C,P.extensions=Ge,P.properties=Y,P.renderLists=ue,P.shadowMap=Xe,P.state=w,P.info=z}v!==1009&&(T=new uf(v,t.width,t.height,o,r,s));const Te=new Qm(P,F);this.xr=Te,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=Ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(qe,A,!1))},this.getSize=function(R){return R.set(qe,A)},this.setSize=function(R,H,ne=!0){if(Te.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=R,A=H,t.width=Math.floor(R*U),t.height=Math.floor(H*U),ne===!0&&(t.style.width=R+"px",t.style.height=H+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(qe*U,A*U).floor()},this.setDrawingBufferSize=function(R,H,ne){qe=R,A=H,U=ne,t.width=Math.floor(R*ne),t.height=Math.floor(H*ne),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(v===1009){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ae)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,H,ne,J){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,H,ne,J),w.viewport(ae.copy(K).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(W)},this.setScissor=function(R,H,ne,J){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,H,ne,J),w.scissor(Le.copy(W).multiplyScalar(U).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(R){w.setScissorTest(j=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,ne=!0){let J=0;if(R){let Z=!1;if(re!==null){const me=re.texture.format;Z=p.has(me)}if(Z){const me=re.texture.type,be=m.has(me),Ae=$e.getClearColor(),Pe=$e.getClearAlpha(),He=Ae.r,Ke=Ae.g,et=Ae.b;be?(y[0]=He,y[1]=Ke,y[2]=et,y[3]=Pe,F.clearBufferuiv(F.COLOR,0,y)):(E[0]=He,E[1]=Ke,E[2]=et,E[3]=Pe,F.clearBufferiv(F.COLOR,0,E))}else J|=F.COLOR_BUFFER_BIT}H&&(J|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",jt,!1),$e.dispose(),ue.dispose(),We.dispose(),Y.dispose(),xe.dispose(),ve.dispose(),Re.dispose(),he.dispose(),_e.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",eo),Te.removeEventListener("sessionend",to),Ni.stop()};function yt(R){R.preventDefault(),ho("WebGLRenderer: Context Lost."),N=!0}function st(){ho("WebGLRenderer: Context Restored."),N=!1;const R=z.autoReset,H=Xe.enabled,ne=Xe.autoUpdate,J=Xe.needsUpdate,Z=Xe.type;ze(),z.autoReset=R,Xe.enabled=H,Xe.autoUpdate=ne,Xe.needsUpdate=J,Xe.type=Z}function jt(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ni(R){const H=R.target;H.removeEventListener("dispose",ni),gh(H)}function gh(R){vh(R),Y.remove(R)}function vh(R){const H=Y.get(R).programs;H!==void 0&&(H.forEach(function(ne){_e.releaseProgram(ne)}),R.isShaderMaterial&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,ne,J,Z,me){H===null&&(H=pe);const be=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ae=yh(R,H,ne,J,Z);w.setMaterial(J,be);let Pe=ne.index,He=1;if(J.wireframe===!0){if(Pe=q.getWireframeAttribute(ne),Pe===void 0)return;He=2}const Ke=ne.drawRange,et=ne.attributes.position;let Ie=Ke.start*He,ot=(Ke.start+Ke.count)*He;me!==null&&(Ie=Math.max(Ie,me.start*He),ot=Math.min(ot,(me.start+me.count)*He)),Pe!==null?(Ie=Math.max(Ie,0),ot=Math.min(ot,Pe.count)):et!=null&&(Ie=Math.max(Ie,0),ot=Math.min(ot,et.count));const xt=ot-Ie;if(xt<0||xt===1/0)return;Re.setup(Z,J,Ae,ne,Pe);let ut,dt=oe;if(Pe!==null&&(ut=ye.get(Pe),dt=de,dt.setIndex(ut)),Z.isMesh)J.wireframe===!0?(w.setLineWidth(J.wireframeLinewidth*we()),dt.setMode(F.LINES)):dt.setMode(F.TRIANGLES);else if(Z.isLine){let ft=J.linewidth;ft===void 0&&(ft=1),w.setLineWidth(ft*we()),Z.isLineSegments?dt.setMode(F.LINES):Z.isLineLoop?dt.setMode(F.LINE_LOOP):dt.setMode(F.LINE_STRIP)}else Z.isPoints?dt.setMode(F.POINTS):Z.isSprite&&dt.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const ft=Z._multiDrawStarts,Ue=Z._multiDrawCounts,Ct=Z._multiDrawCount,Ii=Pe?ye.get(Pe).bytesPerElement:1,Ht=Y.get(J).currentProgram.getUniforms();for(let ri=0;ri<Ct;ri++)Ht.setValue(F,"_gl_DrawID",ri),dt.render(ft[ri]/Ii,Ue[ri])}else if(Z.isInstancedMesh)dt.renderInstances(Ie,xt,Z.count);else if(ne.isInstancedBufferGeometry){const ft=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ue=Math.min(ne.instanceCount,ft);dt.renderInstances(Ie,xt,Ue)}else dt.render(Ie,xt)};function Qa(R,H,ne,J){L!==null&&R.isNodeMaterial&&L.setObject(J,R),se===!0&&Oe.setState(R,ne,!1),R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,sr(R,H,J),R.side=0,R.needsUpdate=!0,sr(R,H,J),R.side=2):sr(R,H,J)}this.compile=function(R,H,ne=null){ne===null&&(ne=R),L!==null&&L.renderStart(R,H,ne),M=We.get(ne),M.init(H),x.push(M),ne.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),R!==ne&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),ge=this.localClippingEnabled,se=Oe.init(this.clippingPlanes,ge),se===!0&&Oe.setGlobalState(this.clippingPlanes,H),L!==null&&Xe.render(M.state.shadowsArray,ne,H);const J=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const me=Z.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){const Ae=me[be];Qa(Ae,ne,H,Z),J.add(Ae)}else Qa(me,ne,H,Z),J.add(me)}),M=x.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(R,H,ne=null){const J=this.compile(R,H,ne);return new Promise(Z=>{function me(){if(J.forEach(function(be){const Ae=Y.get(be).currentProgram;(Ae===void 0||Ae.isReady())&&J.delete(be)}),J.size===0){Z(R);return}setTimeout(me,10)}Ge.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ys=null;function xh(R){ys&&ys(R)}function eo(){Ni.stop()}function to(){Ni.start()}const Ni=new Zo;Ni.setAnimationLoop(xh),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){ys=R,Te.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},Te.addEventListener("sessionstart",eo),Te.addEventListener("sessionend",to),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(R,H);const ne=Te.enabled===!0&&Te.isPresenting===!0,J=T!==null&&(re===null||ne)&&T.begin(P,re);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(H),H=Te.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,H,re),M=We.get(R,x.length),M.init(H),M.state.textureUnits=ie.getTextureUnits(),x.push(M),le.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),te.setFromProjectionMatrix(le,2e3,H.reversedDepth),ge=this.localClippingEnabled,se=Oe.init(this.clippingPlanes,ge),b=ue.get(R,S.length),b.init(),S.push(b),Te.enabled===!0&&Te.isPresenting===!0){const me=P.xr.getDepthSensingMesh();me!==null&&Ms(me,H,-1/0,P.sortObjects)}Ms(R,H,0,P.sortObjects),b.finish(),L!==null&&L.updateLights(M.state.lightsArray),P.sortObjects===!0&&b.sort(O,$),Ce=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Ce&&$e.addToRenderList(b,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),se===!0&&Oe.beginShadows();const Z=M.state.shadowsArray;if(Xe.render(Z,R,H),se===!0&&Oe.endShadows(),(J&&T.hasRenderPass())===!1){const me=b.opaque,be=b.transmissive;if(M.setupLights(),H.isArrayCamera){const Ae=H.cameras;if(be.length>0)for(let Pe=0,He=Ae.length;Pe<He;Pe++){const Ke=Ae[Pe];no(me,be,R,Ke)}Ce&&$e.render(R);for(let Pe=0,He=Ae.length;Pe<He;Pe++){const Ke=Ae[Pe];io(b,R,Ke,Ke.viewport)}}else be.length>0&&no(me,be,R,H),Ce&&$e.render(R),io(b,R,H)}re!==null&&B===0&&(ie.updateMultisampleRenderTarget(re),ie.updateRenderTargetMipmap(re)),J&&T.end(P),R.isScene===!0&&R.onAfterRender(P,R,H),Re.resetDefaultState(),V=-1,Q=null,x.pop(),x.length>0?(M=x[x.length-1],ie.setTextureUnits(M.state.textureUnits),se===!0&&Oe.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?b=S[S.length-1]:b=null,L!==null&&L.renderEnd()};function Ms(R,H,ne,J){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLightProbeGrid)M.pushLightProbeGrid(R);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(te)){J&&fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(le);const me=ve.update(R),be=R.material;be.visible&&b.push(R,me,be,ne,fe.z,null,H)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(te))){const me=ve.update(R),be=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),fe.copy(R.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),fe.copy(me.boundingSphere.center)),fe.applyMatrix4(R.matrixWorld).applyMatrix4(le)),Array.isArray(be)){const Ae=me.groups;for(let Pe=0,He=Ae.length;Pe<He;Pe++){const Ke=Ae[Pe],et=be[Ke.materialIndex];et&&et.visible&&b.push(R,me,et,ne,fe.z,Ke,H)}}else be.visible&&b.push(R,me,be,ne,fe.z,null,H)}}const Z=R.children;for(let me=0,be=Z.length;me<be;me++)Ms(Z[me],H,ne,J)}function io(R,H,ne,J){const{opaque:Z,transmissive:me,transparent:be}=R;M.setupLightsView(ne),se===!0&&Oe.setGlobalState(P.clippingPlanes,ne),J&&w.viewport(ae.copy(J)),Z.length>0&&rr(Z,H,ne),me.length>0&&rr(me,H,ne),be.length>0&&rr(be,H,ne),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function no(R,H,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){const et=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new $t(1,1,{generateMipmaps:!0,type:et?1016:1009,minFilter:1008,samples:Math.max(4,C.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const Z=M.state.transmissionRenderTarget[J.id],me=J.viewport||ae;Z.setSize(me.z*P.transmissionResolutionScale,me.w*P.transmissionResolutionScale);const be=P.getRenderTarget(),Ae=P.getActiveCubeFace(),Pe=P.getActiveMipmapLevel();P.setRenderTarget(Z),P.getClearColor(Be),ke=P.getClearAlpha(),ke<1&&P.setClearColor(16777215,.5),P.clear(),Ce&&$e.render(ne);const He=P.toneMapping;P.toneMapping=0;const Ke=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),se===!0&&Oe.setGlobalState(P.clippingPlanes,J),rr(R,ne,J),ie.updateMultisampleRenderTarget(Z),ie.updateRenderTargetMipmap(Z),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ie=0,ot=H.length;Ie<ot;Ie++){const xt=H[Ie],{object:ut,geometry:dt,material:ft,group:Ue}=xt;if(ft.side===2&&ut.layers.test(J.layers)){const Ct=ft.side;ft.side=1,ft.needsUpdate=!0,ro(ut,ne,J,dt,ft,Ue),ft.side=Ct,ft.needsUpdate=!0,et=!0}}et===!0&&(ie.updateMultisampleRenderTarget(Z),ie.updateRenderTargetMipmap(Z))}P.setRenderTarget(be,Ae,Pe),P.setClearColor(Be,ke),Ke!==void 0&&(J.viewport=Ke),P.toneMapping=He}function rr(R,H,ne){const J=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,me=R.length;Z<me;Z++){const be=R[Z],{object:Ae,geometry:Pe,group:He}=be;let Ke=be.material;Ke.allowOverride===!0&&J!==null&&(Ke=J),Ae.layers.test(ne.layers)&&ro(Ae,H,ne,Pe,Ke,He)}}function ro(R,H,ne,J,Z,me){L!==null&&Z.isNodeMaterial&&L.setObject(R,Z),R.onBeforeRender(P,H,ne,J,Z,me),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(P,H,ne,J,R,me),Z.transparent===!0&&Z.side===2&&Z.forceSinglePass===!1?(Z.side=1,Z.needsUpdate=!0,P.renderBufferDirect(ne,H,J,Z,R,me),Z.side=0,Z.needsUpdate=!0,P.renderBufferDirect(ne,H,J,Z,R,me),Z.side=2):P.renderBufferDirect(ne,H,J,Z,R,me),R.onAfterRender(P,H,ne,J,Z,me)}function sr(R,H,ne){H.isScene!==!0&&(H=pe);const J=Y.get(R),Z=M.state.lights,me=M.state.shadowsArray,be=Z.state.version,Ae=_e.getParameters(R,Z.state,me,H,ne,M.state.lightProbeGridArray),Pe=_e.getProgramCacheKey(Ae);let He=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,J.fog=H.fog;const Ke=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=xe.get(R.envMap||J.environment,Ke),J.envMapRotation=J.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,He===void 0&&(R.addEventListener("dispose",ni),He=new Map,J.programs=He);let et=He.get(Pe);if(et!==void 0){if(J.currentProgram===et&&J.lightsStateVersion===be)return ao(R,Ae),et}else Ae.uniforms=_e.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,ne,Ae),R.onBeforeCompile(Ae,P),et=_e.acquireProgram(Ae,Pe),He.set(Pe,et),J.uniforms=Ae.uniforms;const Ie=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=Oe.uniform),ao(R,Ae),J.needsLights=wh(R),J.lightsStateVersion=be,J.needsLights&&(Ie.ambientLightColor.value=Z.state.ambient,Ie.lightProbe.value=Z.state.probe,Ie.sunLights.value=Z.state.sun,Ie.sunLightShadows.value=Z.state.sunShadow,Ie.directionalLights.value=Z.state.directional,Ie.directionalLightShadows.value=Z.state.directionalShadow,Ie.spotLights.value=Z.state.spot,Ie.spotLightShadows.value=Z.state.spotShadow,Ie.rectAreaLights.value=Z.state.rectArea,Ie.ltc_1.value=Z.state.rectAreaLTC1,Ie.ltc_2.value=Z.state.rectAreaLTC2,Ie.pointLights.value=Z.state.point,Ie.pointLightShadows.value=Z.state.pointShadow,Ie.hemisphereLights.value=Z.state.hemi,Ie.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ie.sunShadowCascade.value=Z.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Z.state.spotLightMatrix,Ie.spotLightMap.value=Z.state.spotLightMap,Ie.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.lightProbeGrid=M.state.lightProbeGridArray.length>0,J.currentProgram=et,J.uniformsList=null,et}function so(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Ir.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function ao(R,H){const ne=Y.get(R);ne.outputColorSpace=H.outputColorSpace,ne.batching=H.batching,ne.batchingColor=H.batchingColor,ne.instancing=H.instancing,ne.instancingColor=H.instancingColor,ne.instancingMorph=H.instancingMorph,ne.skinning=H.skinning,ne.morphTargets=H.morphTargets,ne.morphNormals=H.morphNormals,ne.morphColors=H.morphColors,ne.morphTargetsCount=H.morphTargetsCount,ne.numClippingPlanes=H.numClippingPlanes,ne.numIntersection=H.numClipIntersection,ne.vertexAlphas=H.vertexAlphas,ne.vertexTangents=H.vertexTangents,ne.toneMapping=H.toneMapping}function _h(R,H){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;_.setFromMatrixPosition(H.matrixWorld);for(let ne=0,J=R.length;ne<J;ne++){const Z=R[ne];if(Z.texture!==null&&Z.boundingBox.containsPoint(_))return Z}return null}function yh(R,H,ne,J,Z){H.isScene!==!0&&(H=pe),ie.resetTextureUnits();const me=H.fog,be=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?H.environment:null,Ae=re===null?P.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Je.workingColorSpace,Pe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,He=xe.get(J.envMap||be,Pe),Ke=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,et=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ie=!!ne.morphAttributes.position,ot=!!ne.morphAttributes.normal,xt=!!ne.morphAttributes.color;let ut=0;J.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ut=P.toneMapping);const dt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ft=dt!==void 0?dt.length:0,Ue=Y.get(J),Ct=M.state.lights;if(se===!0&&(ge===!0||R!==Q)){const ct=R===Q&&J.id===V;Oe.setState(J,R,ct)}let Ii=!1;J.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Ct.state.version||Ue.outputColorSpace!==Ae||Z.isBatchedMesh&&Ue.batching===!1||!Z.isBatchedMesh&&Ue.batching===!0||Z.isBatchedMesh&&Ue.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ue.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ue.instancing===!1||!Z.isInstancedMesh&&Ue.instancing===!0||Z.isSkinnedMesh&&Ue.skinning===!1||!Z.isSkinnedMesh&&Ue.skinning===!0||Z.isInstancedMesh&&Ue.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ue.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ue.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ue.instancingMorph===!1&&Z.morphTexture!==null||Ue.envMap!==He||J.fog===!0&&Ue.fog!==me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Oe.numPlanes||Ue.numIntersection!==Oe.numIntersection)||Ue.vertexAlphas!==Ke||Ue.vertexTangents!==et||Ue.morphTargets!==Ie||Ue.morphNormals!==ot||Ue.morphColors!==xt||Ue.toneMapping!==ut||Ue.morphTargetsCount!==ft||!!Ue.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Ii=!0):(Ii=!0,Ue.__version=J.version);let Ht=Ue.currentProgram;Ii===!0&&(Ht=sr(J,H,Z),L&&J.isNodeMaterial&&L.onUpdateProgram(J,Ht,Ue));let ri=!1,bi=!1,Ji=!1;const lt=Ht.getUniforms(),vt=Ue.uniforms;if(w.useProgram(Ht.program)&&(ri=!0,bi=!0,Ji=!0),J.id!==V&&(V=J.id,bi=!0),Ue.needsLights){const ct=_h(M.state.lightProbeGridArray,Z);Ue.lightProbeGrid!==ct&&(Ue.lightProbeGrid=ct,bi=!0)}if(ri||Q!==R){w.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",R.projectionMatrix),lt.setValue(F,"viewMatrix",R.matrixWorldInverse);const ct=lt.map.cameraPosition;ct!==void 0&&ct.setValue(F,ce.setFromMatrixPosition(R.matrixWorld)),C.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&lt.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,bi=!0,Ji=!0)}if(Ue.needsLights&&(Ct.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",Ct.state.sunShadowMap,ie),Ct.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",Ct.state.directionalShadowMap,ie),Ct.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",Ct.state.spotShadowMap,ie),Ct.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",Ct.state.pointShadowMap,ie)),Z.isSkinnedMesh){lt.setOptional(F,Z,"bindMatrix"),lt.setOptional(F,Z,"bindMatrixInverse");const ct=Z.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),lt.setValue(F,"boneTexture",ct.boneTexture,ie))}Z.isBatchedMesh&&(lt.setOptional(F,Z,"batchingTexture"),lt.setValue(F,"batchingTexture",Z._matricesTexture,ie),lt.setOptional(F,Z,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",Z._indirectTexture,ie),lt.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",Z._colorsTexture,ie));const Si=ne.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&G.update(Z,ne,Ht),(bi||Ue.receiveShadow!==Z.receiveShadow)&&(Ue.receiveShadow=Z.receiveShadow,lt.setValue(F,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&H.environment!==null&&(vt.envMapIntensity.value=H.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=rg()),bi){if(lt.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ue.needsLights&&Mh(vt,Ji),me&&J.fog===!0&&De.refreshFogUniforms(vt,me),De.refreshMaterialUniforms(vt,J,U,A,M.state.transmissionRenderTarget[R.id]),Ue.needsLights&&Ue.lightProbeGrid){const ct=Ue.lightProbeGrid;vt.probesSH.value=ct.texture,vt.probesMin.value.copy(ct.boundingBox.min),vt.probesMax.value.copy(ct.boundingBox.max),vt.probesResolution.value.copy(ct.resolution)}Ir.upload(F,so(Ue),vt,ie)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ir.upload(F,so(Ue),vt,ie),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&lt.setValue(F,"center",Z.center),lt.setValue(F,"modelViewMatrix",Z.modelViewMatrix),lt.setValue(F,"normalMatrix",Z.normalMatrix),lt.setValue(F,"modelMatrix",Z.matrixWorld),J.uniformsGroups!==void 0){const ct=J.uniformsGroups;for(let Ln=0,Qi=ct.length;Ln<Qi;Ln++){const lo=ct[Ln];he.update(lo,Ht),he.bind(lo,Ht)}}return Ht}function Mh(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function wh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(R,H,ne){const J=Y.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Y.get(R.texture).__webglTexture=H,Y.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const ne=Y.get(R);ne.__webglFramebuffer=H,ne.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,ne=0){re=R,X=H,B=ne;let J=null,Z=!1,me=!1;if(R){const be=Y.get(R);if(be.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(F.FRAMEBUFFER,be.__webglFramebuffer),ae.copy(R.viewport),Le.copy(R.scissor),Se=R.scissorTest,w.viewport(ae),w.scissor(Le),w.setScissorTest(Se),V=-1;return}else if(be.__webglFramebuffer===void 0)ie.setupRenderTarget(R);else if(be.__hasExternalTextures)ie.rebindTextures(R,Y.get(R.texture).__webglTexture,Y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const He=R.depthTexture;if(be.__boundDepthTexture!==He){if(He!==null&&Y.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(R)}}const Ae=R.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(me=!0);const Pe=Y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Pe[H])?J=Pe[H][ne]:J=Pe[H],Z=!0):R.samples>0&&ie.useMultisampledRTT(R)===!1?J=Y.get(R).__webglMultisampledFramebuffer:Array.isArray(Pe)?J=Pe[ne]:J=Pe,ae.copy(R.viewport),Le.copy(R.scissor),Se=R.scissorTest}else ae.copy(K).multiplyScalar(U).floor(),Le.copy(W).multiplyScalar(U).floor(),Se=j;if(ne!==0&&(J=I),w.bindFramebuffer(F.FRAMEBUFFER,J)&&w.drawBuffers(R,J),w.viewport(ae),w.scissor(Le),w.setScissorTest(Se),Z){const be=Y.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,ne)}else if(me){const be=H;for(let Ae=0;Ae<R.textures.length;Ae++){const Pe=Y.get(R.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Pe.__webglTexture,ne,be)}}else if(R!==null&&ne!==0){const be=Y.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,ne)}V=-1};function oo(R){const H=Y.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=C.textureFormatReadable(R.format),H.__typeReadable=C.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,ne,J,Z,me,be,Ae=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){w.bindFramebuffer(F.FRAMEBUFFER,Pe);try{const He=R.textures[Ae],Ke=He.format,et=He.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae);const Ie=oo(He);if(Ie.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-J&&ne>=0&&ne<=R.height-Z&&F.readPixels(H,ne,J,Z,Ee.convert(Ke),Ee.convert(et),me)}finally{const He=re!==null?Y.get(re).__webglFramebuffer:null;w.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,H,ne,J,Z,me,be,Ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe)if(H>=0&&H<=R.width-J&&ne>=0&&ne<=R.height-Z){w.bindFramebuffer(F.FRAMEBUFFER,Pe);const He=R.textures[Ae],Ke=He.format,et=He.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae);const Ie=oo(He);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ot),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(H,ne,J,Z,Ee.convert(Ke),Ee.convert(et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const xt=re!==null?Y.get(re).__webglFramebuffer:null;w.bindFramebuffer(F.FRAMEBUFFER,xt);const ut=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Eh(F,ut,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ot),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ot),F.deleteSync(ut),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,ne=0){const J=Math.pow(2,-ne),Z=Math.floor(R.image.width*J),me=Math.floor(R.image.height*J),be=H!==null?H.x:0,Ae=H!==null?H.y:0;ie.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,ne,0,0,be,Ae,Z,me),w.unbindTexture()},this.copyTextureToTexture=function(R,H,ne=null,J=null,Z=0,me=0){let be,Ae,Pe,He,Ke,et,Ie,ot,xt;const ut=R.isCompressedTexture?R.mipmaps[me]:R.image;if(ne!==null)be=ne.max.x-ne.min.x,Ae=ne.max.y-ne.min.y,Pe=ne.isBox3?ne.max.z-ne.min.z:1,He=ne.min.x,Ke=ne.min.y,et=ne.isBox3?ne.min.z:0;else{const vt=Math.pow(2,-Z);be=Math.floor(ut.width*vt),Ae=Math.floor(ut.height*vt),R.isDataArrayTexture?Pe=ut.depth:R.isData3DTexture?Pe=Math.floor(ut.depth*vt):Pe=1,He=0,Ke=0,et=0}J!==null?(Ie=J.x,ot=J.y,xt=J.z):(Ie=0,ot=0,xt=0);const dt=Ee.convert(H.format),ft=Ee.convert(H.type);let Ue;H.isData3DTexture?(ie.setTexture3D(H,0),Ue=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ie.setTexture2DArray(H,0),Ue=F.TEXTURE_2D_ARRAY):(ie.setTexture2D(H,0),Ue=F.TEXTURE_2D),w.activeTexture(F.TEXTURE0),w.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),w.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),w.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);const Ct=w.getParameter(F.UNPACK_ROW_LENGTH),Ii=w.getParameter(F.UNPACK_IMAGE_HEIGHT),Ht=w.getParameter(F.UNPACK_SKIP_PIXELS),ri=w.getParameter(F.UNPACK_SKIP_ROWS),bi=w.getParameter(F.UNPACK_SKIP_IMAGES);w.pixelStorei(F.UNPACK_ROW_LENGTH,ut.width),w.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut.height),w.pixelStorei(F.UNPACK_SKIP_PIXELS,He),w.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),w.pixelStorei(F.UNPACK_SKIP_IMAGES,et);const Ji=R.isDataArrayTexture||R.isData3DTexture,lt=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const vt=Y.get(R),Si=Y.get(H),ct=Y.get(vt.__renderTarget),Ln=Y.get(Si.__renderTarget);w.bindFramebuffer(F.READ_FRAMEBUFFER,ct.__webglFramebuffer),w.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Qi=0;Qi<Pe;Qi++)Ji&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(R).__webglTexture,Z,et+Qi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(H).__webglTexture,me,xt+Qi)),F.blitFramebuffer(He,Ke,be,Ae,Ie,ot,be,Ae,F.DEPTH_BUFFER_BIT,F.NEAREST);w.bindFramebuffer(F.READ_FRAMEBUFFER,null),w.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Y.has(R)){const vt=Y.get(R),Si=Y.get(H);w.bindFramebuffer(F.READ_FRAMEBUFFER,D),w.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let ct=0;ct<Pe;ct++)Ji?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,Z,et+ct):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,Z),lt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Si.__webglTexture,me,xt+ct):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Si.__webglTexture,me),Z!==0?F.blitFramebuffer(He,Ke,be,Ae,Ie,ot,be,Ae,F.COLOR_BUFFER_BIT,F.NEAREST):lt?F.copyTexSubImage3D(Ue,me,Ie,ot,xt+ct,He,Ke,be,Ae):F.copyTexSubImage2D(Ue,me,Ie,ot,He,Ke,be,Ae);w.bindFramebuffer(F.READ_FRAMEBUFFER,null),w.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else lt?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Ue,me,Ie,ot,xt,be,Ae,Pe,dt,ft,ut.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Ue,me,Ie,ot,xt,be,Ae,Pe,dt,ut.data):F.texSubImage3D(Ue,me,Ie,ot,xt,be,Ae,Pe,dt,ft,ut):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,me,Ie,ot,be,Ae,dt,ft,ut.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,me,Ie,ot,ut.width,ut.height,dt,ut.data):F.texSubImage2D(F.TEXTURE_2D,me,Ie,ot,be,Ae,dt,ft,ut);w.pixelStorei(F.UNPACK_ROW_LENGTH,Ct),w.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ii),w.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),w.pixelStorei(F.UNPACK_SKIP_ROWS,ri),w.pixelStorei(F.UNPACK_SKIP_IMAGES,bi),me===0&&H.generateMipmaps&&F.generateMipmap(Ue),w.unbindTexture()},this.initRenderTarget=function(R){Y.get(R).__webglFramebuffer===void 0&&ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),w.unbindTexture()},this.resetState=function(){X=0,B=0,re=null,w.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const Ft=n=>n?.currentCSSZoom||1;function Ne(n,e){const t=n.ownerDocument.defaultView.getComputedStyle(n,e),i=Ft(n);if(i===1||n.ownerSVGElement)return t;const r=s=>s.includes("px")?s.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(a,o)=>`${parseFloat(o)*i}px`):s;return new Proxy(t,{get:(s,a)=>{const o=Reflect.get(s,a,s);return typeof o=="string"?r(o):a==="getPropertyValue"?l=>r(s.getPropertyValue(l)):typeof o=="function"?o.bind(s):o}})}const ta=14,Al=n=>n.ownerDocument.defaultView;function jn(n){const{transform:e,translate:t}=Al(n).getComputedStyle(n),i=Ft(n),r={x:0,y:0};if(e&&e!=="none"){const s=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!s)return null;const a=s[2].split(",").map(Number),[o,l,c,u,h,d]=s[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(o-1)>.001||Math.abs(u-1)>.001||Math.abs(l)>.001||Math.abs(c)>.001)return null;[r.x,r.y]=[h*i,d*i]}if(t&&t!=="none"){const{offsetWidth:s=0,offsetHeight:a=0}=n,[o,l="0"]=t.split(" "),c=(u,h)=>i*(parseFloat(u)||0)*(u.endsWith("%")?h/100:1);r.x+=c(o,s),r.y+=c(l,a)}return r}const Li=new Map,ia=new WeakMap,Rl=500;function ag(n){const{transform:e,translate:t,opacity:i,filter:r,scale:s}=n.style??{},a=`${e} ${t}`,o=`${i} ${r} ${s}`,l=performance.now(),c=ia.get(n);if(c?.at===a&&c.look===o)return!1;if(!c||l-c.since>Rl||c.look!==o)return Li.delete(n),ia.set(n,{at:a,look:o,since:l,times:1,looked:c&&c.look!==o?l:c?.looked??0}),!1;if(Object.assign(c,{at:a,since:l,times:c.times+1}),c.times<4||l-c.looked<600)return!1;const u=!Li.has(n);return Li.set(n,l),u}const og=n=>Li.has(n)||(ia.get(n)?.times??0)>1;function lg(){let n=!1;for(const[e,t]of Li)performance.now()-t<Rl&&e.isConnected||(Li.delete(e),n=!0);return n}const Vi=({playState:n,timeline:e})=>n==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),Cl=n=>Dl(n)||cg(n),cg=({element:n,slides:e})=>!!e&&n.isConnected&&(Li.has(n)||n.getAnimations().some(Vi));function hg(n){const e=new Set,t=new Set,i=new Map;for(const r of n.getAnimations?.()??[]){const s=r.effect;if(!Vi(r)||!s?.target||s.pseudoElement||Wi.has(s.target))continue;const a=s.getKeyframes();if("transitionProperty"in r){for(const[h,d]of Object.entries(a[a.length-1]??{}))/color$|^boxShadow$/i.test(h)&&i.set(s.target,{...i.get(s.target),[h]:String(d)});const u=parseFloat(String(a[a.length-1]?.opacity??""));(u<.02||u>.98)&&i.set(s.target,{...i.get(s.target),opacity:String(u)})}const o=a.some(u=>"transform"in u||"translate"in u),l=!a.some(u=>"scale"in u||"rotate"in u||/scale|rotate|skew/.test(String(u.transform??""))),c=s.getComputedTiming().iterations===1/0;o&&l&&(c||"transitionProperty"in r)?e.add(s.target):c&&t.add(s.target)}for(const r of Li.keys())r.ownerDocument===n&&!Wi.has(r)&&e.add(r);return{slides:e,idle:t,ends:i}}function na(n,e){if(e.transform==="none"&&e.translate==="none")return null;const t=Al(n);let i=n.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const r=i.getBoundingClientRect();if(r.width<160||r.height<60||r.height>t.innerHeight*.95&&r.width>t.innerWidth*.95)return null;const s=l=>l.width>r.width*.8&&l.width<r.width*1.1&&l.height<r.height*1.1,a=l=>{const[c,u]=[Math.max(...l.map(h=>h.right))-Math.min(...l.map(h=>h.left)),Math.max(...l.map(h=>h.bottom))-Math.min(...l.map(h=>h.top))];return c>r.width*1.7||u>r.height*1.7&&l.every(h=>h.height>r.height*.8)},o=l=>[...l.children].filter(c=>c.getClientRects().length&&c.getBoundingClientRect().height>20);for(const[l,c]of[[n,!0],[n.parentElement,!1]]){const u=o(l);if(u.length<2||u.length>(c?24:8)||!c&&!u.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const h=u.map(d=>d.getBoundingClientRect());if(h.every(s)&&a(h))return{window:i,slides:u}}return null}const xi=n=>n.some(e=>e.mover)?n.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):n;function ra(n){if(!n.mover)return n;const{box:e,ride:t}=n.mover;if(t){const a=oa(n,n.mover),[o,l]=[Math.max(e.x,a.x),Math.max(e.y,a.y)];return{x:o,y:l,w:Math.max(0,Math.min(e.x+e.w,a.x+a.w)-o),h:Math.max(0,Math.min(e.y+e.h,a.y+a.h)-l)}}const i=jn(n.mover.element)??{x:0,y:0},[r,s]=[Math.max(e.x,n.x+i.x),Math.max(e.y,n.y+i.y)];return{x:r,y:s,w:Math.max(0,Math.min(e.x+e.w,n.x+i.x+n.w)-r),h:Math.max(0,Math.min(e.y+e.h,n.y+i.y+n.h)-s)}}const ug=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,dg=48,pg=24,fg=4e3,kr=new WeakSet,sa=new WeakSet,ci=new Set,Pl=3,Fr=n=>n.ownerDocument.defaultView,Mn=n=>Fr(n).getComputedStyle(n),Br=n=>!!n&&ug.test(`${n.getAttribute("class")??""} ${n.getAttribute("aria-roledescription")??""} ${n.getAttribute("data-slot")??""} ${n.tagName}`),zr=n=>[...n.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function mg(n){return sa.has(n)||kr.has(n)?!1:(sa.add(n),!0)}function gg(n){const e=n.parentElement;if(!e||ci.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=n.getBoundingClientRect();if(t.width<200||t.height<120||t.height>Fr(n).innerHeight*1.1)return!1;const i=[...e.children].filter(r=>{const s=r.getBoundingClientRect();return Math.abs(s.left-t.left)<40&&Math.abs(s.top-t.top)<40&&Math.abs(s.width-t.width)<24&&Math.abs(s.height-t.height)<24});for(const r of ci)r.isConnected||ci.delete(r);return i.length<2||i.length<zr(e).length||ci.size>=Pl||!i.every(r=>r.querySelector("img,video,picture")||r.matches("img,video,picture")||r.textContent.trim())||e.querySelector("iframe,canvas")?!1:(ci.add(e),!0)}function vg(n){const e=n.childElementCount;if(e<2||e>12||ci.size>=Pl)return!1;const t=zr(n);if(t.length<2||t.some(a=>a.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>Fr(n).innerHeight*1.1||!t.every(a=>{const o=a.getBoundingClientRect();return Math.abs(o.left-i.left)<2&&Math.abs(o.top-i.top)<2&&Math.abs(o.width-i.width)<2&&Math.abs(o.height-i.height)<2}))return!1;const r=t.map(a=>parseFloat(Mn(a).opacity));if(r.filter(a=>a>.98).length!==1||r.filter(a=>a<.02).length!==t.length-1)return!1;const s=t.map(a=>a.matches("img,video,picture")||!!a.querySelector("img,video,picture"));return s.some(a=>a!==s[0])||!s[0]&&!t.every(a=>a.textContent.trim())||n.querySelector("iframe,canvas")?!1:(ci.add(n),!0)}function Ll(n){for(let e=n;e;e=e.parentElement)if(kr.has(e)||ci.has(e))return!0;return!1}function xg(n,e,t){if(ci.has(n)||vg(n)){const y=zr(n);if(y.length>1)return{window:n,row:n,slides:y,down:!1,native:!1,alone:!0}}const[i,r]=[e.overflowX,e.overflowY].map(y=>y!=="visible");if(!i&&!r||n.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:s,clientHeight:a,scrollWidth:o,scrollHeight:l}=n;if(s<120||a<40)return null;const c=n.getBoundingClientRect(),u=Fr(n);if(c.height>u.innerHeight*1.2)return null;const h=/auto|scroll/.test(e.overflowX)&&o>s+8,d=!h&&/auto|scroll/.test(e.overflowY)&&l>a+8&&sa.has(n),f=h||d,g=f||kr.has(n),[v,p]=[c.width,c.height];let m=n;for(let y=0;y<6;y++){const E=zr(m),_=E.filter(X=>Mn(X).position!=="absolute"),b=_.length?_:E;if(!b.length)return null;const M=b.map(X=>X.getBoundingClientRect()),[S,x]=[Math.min(...M.map(X=>X.left)),Math.max(...M.map(X=>X.right))],[T,P]=[Math.min(...M.map(X=>X.top)),Math.max(...M.map(X=>X.bottom))],N=M.filter(X=>Math.min(X.bottom,M[0].bottom)-Math.max(X.top,M[0].top)>Math.min(X.height,M[0].height)*.5).length>b.length*.8,L=M.filter(X=>Math.abs(X.left-M[0].left)<24).length>b.length*.8,I=b.length>1&&N&&i&&x-S>v+8,D=b.length>1&&!I&&L&&r&&P-T>p+8;if((I||D)&&(!f||I===h)){if(b.length>dg||M.some(V=>V.width<40||V.height<24))return null;const X=M.every(V=>I?V.width>v*.8:V.height>p*.8);if(!g){if(m.getAnimations().some(Be=>Be.effect?.getComputedTiming().iterations===1/0)||X||D&&!X)return null;const V=[m,...b],Q=V.some(Be=>t.has(Be)),ae=Q&&V.some(Be=>Be.getAnimations().length);if(Q&&!ae)return null;const Le=V.some(Be=>{const ke=jn(Be);return!ke||Math.abs(ke.x)+Math.abs(ke.y)>1}),Se=Br(n)||Br(m)||Br(n.parentElement)||Br(n.closest("[aria-roledescription]"))||/transform/.test(Mn(m).willChange);if(!ae&&!Le&&!Se)return null}if(n.querySelector("iframe")||na(m,Mn(m)))return null;const B=b.map(V=>{const Q=Mn(V);return`${Q.transform} ${Q.translate} ${Q.scale} ${Q.rotate} ${Q.opacity}`}),re=!f&&b.length<=pg&&B.some(V=>V!==B[0]);return kr.add(n),{window:n,row:m,slides:b,down:!I,native:f,alone:re}}const[k]=[...b].sort((X,B)=>B.scrollWidth*B.scrollHeight-X.scrollWidth*X.scrollHeight);if(b.length>1&&k.getBoundingClientRect().height<(P-T)*.7)return null;m=k}return null}function _g(n){if(jn(n))return()=>{};const{style:e}=n,t=n.getAttribute("style");for(const[i,r]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,r,"important");return()=>{t===null?n.removeAttribute("style"):n.setAttribute("style",t),e.setProperty("transition","none","important"),n.getBoundingClientRect(),t===null?n.removeAttribute("style"):n.setAttribute("style",t)}}function yg({window:n,native:e,down:t,slides:i},r){const[s,a]=[n.getBoundingClientRect(),r.getBoundingClientRect()],o={x:a.left-s.left,y:a.top-s.top};if(ci.has(n))return o;if(!e)return t?{x:o.x,y:0}:{x:0,y:o.y};const l=Ft(n);return{x:o.x+n.scrollLeft*l,y:o.y+n.scrollTop*l}}const Mg={x:0,y:0,sx:1,sy:1,alpha:1};function aa(n){const{ride:e}=n;if(!e)return{...Mg,...n.element.isConnected&&jn(n.element)};const t=performance.now(),{live:i,window:r,ref:s,rest:a,size:o}=e;if(t-i.at<3||!s.isConnected)return i;const[l,c]=[r.getBoundingClientRect(),s.getBoundingClientRect()];if(i.at=t,!c.width||!c.height)return i.alpha=0,i;const u={x:c.left-l.left-a.x,y:c.top-l.top-a.y,sx:1,sy:1,alpha:1};if(e.alone){const[h,d]=[c.width/o.w,c.height/o.h];Math.abs(h-1)>.004&&(u.sx=h),Math.abs(d-1)>.004&&(u.sy=d);const{opacity:f,visibility:g}=Mn(s);u.alpha=g==="visible"?parseFloat(f):0}return(Math.abs(u.x-i.x)+Math.abs(u.y-i.y)>.2||Math.abs(u.alpha-i.alpha)>.01||Math.abs(u.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,u)}const Dl=({ride:n})=>!!n&&performance.now()-n.moved<170&&performance.now()-n.began<fg;function oa({x:n,y:e,w:t,h:i},r){const s=aa(r),a=r.ride?.slides[0]??{x:0,y:0};return{x:a.x+(n-a.x)*s.sx+s.x,y:a.y+(e-a.y)*s.sy+s.y,w:t*s.sx,h:i*s.sy}}const la=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function Ul(n){let e=n;for(;e.on?.ride;)e=e.on;return e}function wg(n,e){const t=oa(Ul(n),e),{box:i}=e,[r,s]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:a,alpha:o}=aa(e);return la(.6,.95,Math.max(0,r)*Math.max(0,s)/(t.w*t.h||1))*la(.9,.995,a)*la(.6,.98,o)}const Nl=(n,e)=>{const t=e.on?.top??0;return t+(n.top-t)*wg(n,e)},At=new Map,Il=new WeakMap,ca=new WeakSet,bg=8,Ol=260,kl=2e4;let ha=0;const Hr=n=>ha=Math.max(ha,performance.now()+n),Fl=(n,e)=>n.width>=4&&n.height>=4&&n.height<=420&&n.width*n.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Sg(n){const e=n.ownerDocument.defaultView;let t=(n.closest("svg")?.parentElement??n).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||ca.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!Fl(i,e))return null;for(let r=t.parentElement;r&&!r.matches("body,html,main,header,nav,section,article,footer,li,a,button");r=r.parentElement){const s=r.getBoundingClientRect(),{backgroundColor:a,borderTopWidth:o,boxShadow:l}=e.getComputedStyle(r);if(!Fl(s,e)||s.height>i.height*1.25+8||l!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(a))break;[t,i]=[r,s]}return t}const Gr=n=>{for(let e=n;e&&At.size;e=e.parentElement)if(At.has(e))return e;return null},Eg=n=>At.has(n);function Tg(n,e){if(!n?.isConnected)return null;const t=performance.now(),i=Gr(n);if(i){const l=At.get(i),{width:c,height:u}=i.getBoundingClientRect();return Math.abs(c-l.w)<1.5&&Math.abs(u-l.h)<1.5?(t-l.last>Ol&&l.bursts++,Object.assign(l,{dirty:!0,last:t}),"known"):(At.delete(i),ca.add(i),"found")}if(t<ha)return null;const r=Sg(n);if(!r)return null;const{width:s,height:a}=r.getBoundingClientRect(),o=Il.get(r);if(!o)return Il.set(r,{since:t,last:t,bursts:1,w:s,h:a}),null;if(Math.abs(o.w-s)>1.5||Math.abs(o.h-a)>1.5)return o.bursts>1&&ca.add(r),Object.assign(o,{w:s,h:a,last:t}),null;if(t-o.last>Ol&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<2&&!(t-o.since>200&&e(r)))return null;if(At.size>=bg){const[l]=[...At].sort((c,u)=>c[1].last-u[1].last)[0];if(t-At.get(l).last<kl/2)return null;At.delete(l)}for(const l of At.keys())r.contains(l)&&At.delete(l);return At.set(r,{dirty:!0,w:s,h:a,last:t,bursts:o.bursts}),"found"}function Ag(){for(const[n,{last:e,bursts:t}]of At)(!n.isConnected||t<3&&performance.now()-e>kl)&&At.delete(n)}function Rg(n){const e=At.get(n),t=!e||e.dirty;return e&&(e.dirty=!1),t||n.getAnimations({subtree:!0}).some(Vi)}const Bl=n=>{const e=At.get(n);e&&(e.dirty=!0)},$n=64,Cg=130,Pg=650,zl=4e3,Hl=900,Lg=.25,Wi=new Set,Vr=new Set,Dg=.01,Gl=["transform","translate","scale","rotate","opacity","filter"],Ug=/^(transform|translate|scale|rotate|opacity)$/,Vl=n=>Gl.some(e=>n.getPropertyValue(e)),Ng=({style:n})=>`${n.transform}|${n.translate}|${n.scale}|${n.opacity}`;class Ig{constructor(e,t,i){this.host=e,this.top=t,this.quiet=i,this.texture.minFilter=this.texture.magFilter=1003,this.texture.generateMipmaps=!1}host;top;quiet;all=[];awake=0;latest=0;looked=0;shown=0;usual=16;seen=new WeakMap;habits=new WeakSet;texture=new No(new Float32Array($n*4*4),$n,4,1023,1015);uniforms={uActs:{value:this.texture},uActing:{value:0}};playing=[];wake(e=1500){this.awake=Math.max(this.awake,performance.now()+e),e>1e3&&(this.latest=this.awake+4e3)}get busy(){return this.playing.length>0}get leaves(){return this.playing.some(e=>e.leaving&&e.element.isConnected)}get large(){return this.all.some(({rest:e,shots:t})=>{const i=e??t[0];return(i.r-i.l)*(i.b-i.top)>innerWidth*innerHeight*.2})}note(e){if(this.quiet||!(e instanceof HTMLElement))return;const t=performance.now(),i=Ng(e),r=this.seen.get(e);if(r?.key===i)return;const s=r&&t-r.at<220?r.times+1:0,a=(r?.alone??0)+(s===1&&t>this.awake?1:0);this.seen.set(e,{key:i,at:t,times:s,alone:a}),a>1&&this.habits.add(e),s>0&&t<this.awake&&this.add(e)}enter(e){const t=performance.now();if(!(this.quiet||t>this.awake)){this.awake=Math.max(this.awake,Math.min(this.latest,t+1200));for(const i of e)if(!(!(i instanceof HTMLElement)||i===this.host||!i.isConnected))for(const r of[i,...i.querySelectorAll("[style]")]){if(!(r instanceof HTMLElement)||!Vl(r.style))continue;const{opacity:s,transform:a,translate:o}=getComputedStyle(r),l=a!=="none"||o!=="none";(parseFloat(s)<.6||l&&(r.style.willChange||Og(r)))&&this.add(r)}}}add(e){if(this.all.length>=$n||Wi.has(e)||this.habits.has(e)||!this.fits(e))return;const t={element:e,shots:[],last:ua(),rest:null,room:null,clip:null,late:!1,delay:0,doubt:null,doubts:0,leaving:!1,done:!1,stays:!1,fresh:!0},i=this.shot(e);i&&(t.shots.push(i),this.all.push(t),Wi.add(e),this.found.push(t))}found=[];fits(e){if(e.closest('[aria-hidden="true"]')||this.host.contains(e)||e===document.body||e===document.documentElement||Ll(e)||Gr(e))return!1;const{width:t,height:i,top:r,bottom:s}=e.getBoundingClientRect();if(t*i<40||s<-innerHeight||r>innerHeight*4)return!1;const a=Ne(e);if(a.display==="inline"||a.display==="contents"||na(e,a))return!1;for(let o=e;o&&o!==document.body;o=o.parentElement){const{position:l,overflowX:c}=o===e?a:getComputedStyle(o);if(l==="fixed"||l==="sticky"||o!==e&&c!=="visible"&&o.clientWidth<innerWidth*.95&&e.scrollWidth>o.clientWidth*1.3)return!1}return!0}shot(e){if(!e.isConnected)return null;const t=e.getBoundingClientRect();if(!t.width&&!t.height)return null;const i=this.top();let r=1;for(let s=e;s&&s!==document.body;s=s.parentElement){const{opacity:a}=getComputedStyle(s);a!=="1"&&(r*=parseFloat(a))}return{t:ua(),l:t.left,r:t.right,top:t.top+i,b:t.bottom+i,alpha:r}}follow(e){const t=this.looked;if(this.looked=e,e<this.awake)for(const i of document.getAnimations()){const{target:r,pseudoElement:s}=i.effect??{};if(!(r instanceof HTMLElement)||s||Wi.has(r)||!Vi(i))continue;const{iterations:a,endTime:o}=i.effect.getComputedTiming();a===1/0||Number(o)>zl||Number(o)<60||i.effect.getKeyframes().some(l=>Object.keys(l).some(c=>Ug.test(c)))&&this.add(r)}for(const i of this.all){const r=i.shots[i.shots.length-1],s=this.shot(i.element);if(!s){i.leaving=!0;continue}const a=s.alpha-r.alpha,o=i.shots.length>1?r.alpha-i.shots[i.shots.length-2].alpha:0;if(Math.abs(a)>.3&&a*o<0&&(i.doubt||i.last>t-1)&&!(i.doubts>3&&e-i.doubt.t>300)){i.doubts++,i.doubt??=s;continue}i.doubt=null,i.doubts=0,Math.abs(s.l-r.l)+Math.abs(s.r-r.r)+Math.abs(s.top-r.top)+Math.abs(s.b-r.b)>.05||Math.abs(s.alpha-r.alpha)>.002?(t-r.t>40&&i.shots.length>1&&i.shots.push({...r,t}),i.shots.push(s),i.last=e,i.done=i.stays=!1,i.fresh||(s.alpha<r.alpha?i.leaving||=s.alpha<i.shots[0].alpha*.6:i.leaving&&s.alpha>r.alpha+.01&&this.found.push(Object.assign(i,{leaving:!1,done:!1,stays:!1,fresh:!0,shots:[r,s],rest:null})))):i.shots.length===1&&(r.t=e),i.shots.length>400&&i.shots.splice(1,100)}}at(e,t){const{shots:i,rest:r,element:s}=e,a=i[i.length-1],o=t-e.delay;if(i.length>1&&o<a.t){let c=i.length-1;for(;c>0&&i[c-1].t>o;)c--;const[u,h]=[i[Math.max(0,c-1)],i[c]];return u===h||h.t-u.t<.1?h:kg(u,h,Math.max(0,Math.min(1,(o-u.t)/(h.t-u.t))))}if(e.leaving)return a;const l=Fg(a,r);return l&&i.length>1&&t-e.last>Cg?null:(t-Math.max(...this.all.map(c=>c.last))<Pg||s.isConnected&&s.getAnimations().some(Vi))&&t-i[0].t<zl+e.delay?a:(l||this.habits.add(s),e.stays=!l,null)}show(e,t,i){const{playing:r}=this,s=this.texture.image.data;let a=!1;const o=e-this.shown,l=Math.max(0,o-Math.max(34,this.usual*1.6));if(o<400&&(this.usual+=(o-this.usual)*.15),this.shown=e,!l)for(const c of r)c.late&&c.shots.length>2&&(c.delay=Math.max(0,c.delay-o*Lg));if(l&&l<1e3)for(const c of r)c.late&&!c.done&&(c.delay=Math.min(Hl,c.delay+l)),c.last=Math.min(e,c.last+l);return r.forEach((c,u)=>{const h=c.rest,d=c.done?null:this.at(c,e);d||(c.done=!0);const f=(m,...y)=>s.set(y,(m*$n+u)*4),g=d??(c.stays?c.shots[c.shots.length-1]:h),v=c.room;f(0,v.x,v.y,v.x+v.w,v.y+v.h),f(1,(g.l+g.r-h.l-h.r)/2,(g.top+g.b-h.top-h.b)/2,(g.r-g.l)/Math.max(.01,h.r-h.l),(g.b-g.top)/Math.max(.01,h.b-h.top));const{clip:p}=c;p?f(2,p.x-t,p.y+i,p.x+p.w-t,p.y+p.h+i):f(2,-1e6,-1e6,1e6,1e6),f(3,h.alpha>.01?Math.min(1,g.alpha/h.alpha):g.alpha,(h.l+h.r)/2-t,(h.top+h.b)/2+i,0)}),r.length&&r.every(c=>c.done||c.leaving&&(!c.element.isConnected||e-c.last>400))&&(a=!0),this.uniforms.uActing.value=r.length,this.texture.needsUpdate=r.length>0,a}play(e,t){const i=ua();for(const r of e)r.fresh=!1,r.delay=t?Math.min(Hl,Math.max(0,i-r.shots[0].t)):0,r.late=t;this.playing=[...this.playing.filter(r=>!e.includes(r)),...e].sort((r,s)=>r.element.compareDocumentPosition(s.element)&Node.DOCUMENT_POSITION_PRECEDING?1:-1).slice(0,$n),this.found=this.found.filter(r=>!e.includes(r))}clear(e=this.all){const t=new Set(e);for(const{element:i}of t)Wi.delete(i),Vr.delete(i);this.all=this.all.filter(i=>!t.has(i)),this.found=this.found.filter(i=>!t.has(i)),this.playing=this.playing.filter(i=>!t.has(i)),this.playing.length||(this.uniforms.uActing.value=0)}rested(e,t=null){if(!this.all.length)return e();const i=!!t,r=t?this.all.filter(a=>t.some(o=>a.element.contains(o.element))):this.all,s=[];if(!t){Vr.clear();for(const{element:a,leaving:o}of this.all)o&&Vr.add(a)}for(const{element:a}of r){if(!a.isConnected)continue;const o=a.getAnimations().filter(h=>{const d=h.effect?.getComputedTiming();return d&&d.iterations!==1/0&&Vi(h)});for(const h of o){const d=h.currentTime;h.currentTime=i?0:Number(h.effect.getComputedTiming().endTime)-Dg,s.push(()=>h.currentTime=d)}if(o.some(h=>"transitionProperty"in h)||!Vl(a.style))continue;const l=a.getAttribute("style"),{style:c}=a,u=[["transition","none"]];for(const h of Gl)c.getPropertyValue(h)&&u.push([h,h==="opacity"?"1":"none"]);for(const[h,d]of u)c.setProperty(h,d,"important");s.push(()=>{const h=()=>l===null?a.removeAttribute("style"):a.setAttribute("style",l);h(),c.setProperty("transition","none","important"),a.getBoundingClientRect(),h()})}try{const a=e();for(const o of t??this.all)o.rest||(o.rest=this.shot(o.element),o.clip=this.clipOf(o.element));return a}finally{for(const a of s)a()}}clipOf(e){let t=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){const{overflowX:r,overflowY:s}=getComputedStyle(i);if(r==="visible"&&s==="visible")continue;const a=i.getBoundingClientRect();if(a.width>innerWidth*.97)continue;const o=t??{l:-1e6,t:-1e6,r:1e6,b:1e6},l=this.top();r!=="visible"&&([o.l,o.r]=[Math.max(o.l,a.left),Math.min(o.r,a.right)]),s!=="visible"&&([o.t,o.b]=[Math.max(o.t,a.top+l),Math.min(o.b,a.bottom+l)]),t=o}return t&&{x:t.l,y:t.t,w:t.r-t.l,h:t.b-t.t}}dispose(){this.clear(),this.texture.dispose()}}const Og=n=>{const{left:e,right:t}=n.getBoundingClientRect();return e>=innerWidth*.98||t<=innerWidth*.02},ua=()=>Number(document.timeline.currentTime??performance.now()),kg=(n,e,t)=>({t:n.t+(e.t-n.t)*t,l:n.l+(e.l-n.l)*t,r:n.r+(e.r-n.r)*t,top:n.top+(e.top-n.top)*t,b:n.b+(e.b-n.b)*t,alpha:n.alpha+(e.alpha-n.alpha)*t}),Fg=(n,e)=>Math.abs(n.l-e.l)+Math.abs(n.r-e.r)+Math.abs(n.top-e.top)+Math.abs(n.b-e.b)<1.5&&Math.abs(n.alpha-e.alpha)<.02,Yn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Xt=(n,e,t)=>{const i=Yn((n-e)/(t-e));return i*i*(3-2*i)},Bg=([n,e,t])=>n+e+t>1.5,Wl=(n,e)=>{const t=n.x+(e.x-n.x)*.5;return{a:{x:t,y:n.y},b:{x:t,y:e.y}}},zg=(n,e,t)=>{const{a:i,b:r}=Wl(n,e),s=(a,o,l,c)=>(1-t)**3*a+3*(1-t)**2*t*o+3*(1-t)*t*t*l+t**3*c;return{x:s(n.x,i.x,r.x,e.x),y:s(n.y,i.y,r.y,e.y)}};class Hg{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];hush=0;leave(){this.hush=performance.now()+700,this.picked=-1}ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:r,open:s}=e,a=Math.min(2,window.devicePixelRatio||1),[o,l]=[Math.round(r.width*a),Math.round(r.height*a)];(t.width!==o||t.height!==l)&&(t.width=o,t.height=l),i.setTransform(a,0,0,a,0,0),i.clearRect(0,0,r.width,r.height);const c=Xt(s,.55,1);c<=0||(this.measures(e,c),this.passed=[],this.wires(e,c),this.areas=[],r.width>=1024&&this.notes(e,c),this.parts.progress&&this.progress(e,c),this.parts.rulers&&this.rulers(e,c))}fade(e,t){return Xt(e,-10,t*.08)*(1-Xt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:r,track:s},a){const{g:o}=this,l=e.width/2+e.gutter,c=t.project(l+25,s.y-i);this.head=c.y;const u=!this.areas.some(g=>g.note.side>0&&c.y>g.y-14&&c.y<g.y+g.h+14),h=c.x<r.width-44;this.readout+=((u&&h?1:0)-this.readout)*.16,this.inset+=((h?0:1)-this.inset)*.16,o.font=`500 ${Yn(12.5*c.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const d=.95*a*Xt(c.y,-10,24)*(1-Xt(c.y,r.height*.95,r.height)),f=`${Math.round(s.done*100)}%`;for(const[g,v,p]of[[this.readout,"left",c.x],[this.inset,"right",t.project(l-22,s.y-i).x]]){if(g<.01)continue;o.textAlign=v;const m=v==="right"&&Bg(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${m},${d*g})`,o.fillText(f,p,c.y)}}rulers({scan:e,path:t,scroll:i,view:r},s){const{g:a}=this,o=e.width/2+e.gutter;a.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let c=l;c<=Math.min(e.height,i+t.bottom);c+=500)for(const u of[-1,1]){const h=t.project(u*(o+25),c-i);if(this.areas.some(v=>v.note.side===u&&h.y>v.y-12&&h.y<v.y+v.h+12)||u>0&&Math.abs(h.y-this.head)<20)continue;a.font=`${Yn(11.5*h.scale,8,15)}px ${this.mono}`;const d=a.measureText(String(c)).width+4;if(u<0?h.x<d:h.x>r.width-d)continue;const f=this.dots,g=u<0?this.free(`${c}`,h.x-d,h.y-7,d,14)*(f.length&&h.x-d<f[0].x+12&&h.y>f[0].y-16&&h.y<f[f.length-1].y+16?0:1):1;a.textAlign=u<0?"right":"left",a.fillStyle=`rgba(255,255,255,${.5*g*s*this.fade(h.y,r.height)})`,a.fillText(String(c),h.x,h.y)}}measures({labels:e,path:t,scroll:i,view:r,things:s},a){const{g:o}=this;o.textBaseline="middle";for(const l of e){const c=s.shown[l.thing]??1,u=l.y-i;if(u<t.top-100||u>t.bottom+100)continue;const h=t.project(l.x,u,l.h),d=this.fade(h.y,r.height)*(1-Xt(u,t.bottom*.45,t.bottom*.8));d<=.01||h.x<56||h.x>r.width-56||(o.font=`${Yn(12*h.scale,8.5,14)}px ${this.mono}`,o.textAlign=l.align<0?"right":l.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*a*d*c*c})`,o.fillText(l.text,h.x,h.y))}}wires({scan:e,path:t,scroll:i,ahead:r,view:s,track:a,things:o,acting:l},c){const{g:u,dots:h}=this,d=e.sections[0]?.y??0,f=d+(i-r+t.current-d)*Xt(a.done,0,.07),g=f+Math.max(0,e.height-f)*Xt(a.done,.8,1);let v=0;if(e.sections.forEach((M,S)=>{M.y<=g&&(v=S)}),e.sections[this.picked]&&(v=this.picked),v!==this.active&&(this.active=v,this.onActive(v)),o.wire=[],!h.length)return;l&&this.hush&&(this.hush=Math.max(this.hush,performance.now()+60));const p=this.hush>performance.now();p||(this.hush=0),e.sections.forEach((M,S)=>{this.strength[S]=(this.strength[S]??0)+((S===v&&!p?1:0)-(this.strength[S]??0))*(p?.3:.12)});const m=-(e.width/2+e.gutter),y=performance.now(),E=1-Math.exp(-Math.min(50,y-this.last)/110);this.last=y;const _=e.sections.map(M=>({targets:this.settled(M,y,E)})).flatMap(({targets:M},S)=>M.map(x=>({target:x,i:S}))).flatMap(({target:M,i:S})=>{const x=h[S],T=this.strength[S];if(!x||T<.01)return[];const P=M.y-i;if(P<t.top||P>t.bottom)return[];const N=t.project(M.x,P,M.h),L=M.x-m>170?t.project(m,P,M.h):N,I=T*c*Xt(N.y,-10,50)*(1-Xt(N.y,s.height*.8,s.height*.95))*Xt(L.x-x.x,16,60);return I<=.01?[]:[{dot:x,rim:L,p:N,alpha:I,lit:T,pale:M.pale}]});for(const{dot:M,rim:S,alpha:x,lit:T}of _){if(x<.05)continue;const P=Array.from({length:33},(N,L)=>zg(M,S,L/32));this.passed.push(...P),T>.4&&o.wire.push(...P)}const b=[{ink:"255,255,255"}];if(_.some(M=>M.pale)){const M=new Path2D,[S,x]=[t.top,t.bottom];for(let P=0;P<=40;P++){const N=t.project(m,S+(x-S)*P/40);M.lineTo(N.x,N.y)}M.lineTo(s.width,s.height*2),M.lineTo(s.width,-s.height);const T=new Path2D(M);T.rect(-s.width,-s.height*4,s.width*4,s.height*12),b[0].area=T,b.push({ink:"20,20,24",area:M,pale:!0},{ink:"255,255,255",area:M,pale:!1})}for(const{ink:M,area:S,pale:x}of b){u.save(),S&&u.clip(S,"evenodd"),u.lineWidth=1;for(const{dot:T,rim:P,p:N,alpha:L,lit:I,pale:D}of _){if(x!==void 0&&x!==D)continue;const{a:k,b:X}=Wl(T,P);u.strokeStyle=`rgba(${M},${.55*L})`;const B=Math.hypot(N.x-T.x,N.y-T.y)*1.3;u.setLineDash(I>.985?[]:[B*I,B*2]),u.beginPath(),u.moveTo(T.x,T.y),u.bezierCurveTo(k.x,k.y,X.x,X.y,P.x,P.y),u.lineTo(N.x,N.y),u.stroke(),u.setLineDash([]),u.fillStyle=`rgba(${M},${L})`,u.beginPath(),u.arc(N.x,N.y,2.2*I,0,6.2832),u.fill()}u.restore()}}settled({name:e,targets:t},i,r){const s=this.ends.get(e);if(!t.length&&s&&i-s.since<900)return s.at;const a=s?.at.length===t.length,o=t.map((l,c)=>{const u=a?s.at[c]:void 0;if(!u||Math.abs(u.y-l.y)>700)return{...l};const h=(d,f)=>Math.abs(f-d)<.3?f:d+(f-d)*r;return{x:h(u.x,l.x),y:h(u.y,l.y),h:h(u.h,l.h),pale:l.pale}});return this.ends.set(e,{at:o,since:i}),o}free(e,t,i,r,s){const a=this.passed.some(c=>c.x>t-8&&c.x<t+r+8&&c.y>i-6&&c.y<i+s+6),o=this.room.get(e)??(a?0:1),l=o+((a?0:1)-o)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:r,hit:s},a){const{g:o}=this,l=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const c of e.notes){const u=c.y-i;if(u<t.top||u>t.bottom)continue;const h=t.project(c.x,u,c.h),{side:d}=c,f=Yn(17*h.scale,11,21),g=20*h.scale,v=h.y-g,p=t.project(d*l,u).x+d*22*h.scale;o.font=`500 ${f}px ${this.sans}`;const m=o.measureText(c.text).width,y=d<0?p-m-200:r.width-24-p-m,E=a*this.fade(h.y,r.height)*Xt(y,-6,14)*(d<0?this.free(`${c.text} ${c.y}`,p-m,v-f*1.7,m,f*1.7+4):1);if(E<=.01)continue;const _=s.link===c.link?1:0,b=o.createLinearGradient(p,0,p+d*(m+40),0);b.addColorStop(0,`rgba(3,3,4,${.92*E})`),b.addColorStop(.75,`rgba(3,3,4,${.92*E})`),b.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=b,o.fillRect(d<0?p-m-40:p,v-f*1.7,m+40,f*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*_)*E})`,o.lineWidth=1,o.beginPath(),o.moveTo(h.x,h.y),o.lineTo(h.x+d*g,v),o.lineTo(p+d*(m+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${E})`,o.beginPath(),o.arc(h.x,h.y,2,0,6.2832),o.fill(),o.textAlign=d<0?"right":"left",o.fillText(c.text,p,v-f*.45),this.areas.push({note:c,x:d<0?p-m:p,y:v-f*1.7,w:m,h:f*2.1})}}}const wn=new WeakMap,Xi=new WeakSet,da=new WeakMap,Gg=9e3,Vg=n=>performance.now()-(da.get(n)??-1e6)<Gg,Wg=n=>[n,...n.children].some(e=>Xi.has(e)),Xg=n=>{const e=pa.get(n);return wn.get(n)??(e&&Kn(n)?e:n)},qg=420,jg=6e3,$g=[90,700,1600,3200];let _i=null;function Kn(n){_i??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),_i.clearRect(0,0,24,24);try{return _i.drawImage(n,0,0,24,24),_i.getImageData(0,0,24,24).data.every((e,t)=>t%4!==3||e===0)}catch{return!1}}const pa=new WeakMap;function Yg(n,e){const t=n.width*n.height;if(!t||wn.has(n)||Xi.has(n))return n;const i=pa.get(n);if(!e)return i&&Kn(n)?i:n;if(t>4e6||Kn(n))return n;const r=i&&i.width===n.width&&i.height===n.height?i:Object.assign(document.createElement("canvas"),{width:n.width,height:n.height}),s=r.getContext("2d");return s.clearRect(0,0,r.width,r.height),s.drawImage(n,0,0),pa.set(n,r),n}const Xl=new WeakMap;function Kg(n,e){if(!n.width||!n.height||!n.isConnected)return!1;_i??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),_i.clearRect(0,0,24,24);let t;try{_i.drawImage(n,0,0,24,24),{data:t}=_i.getImageData(0,0,24,24)}catch{return _i=null,!1}if(t.every((s,a)=>a%4!==3||s===0))return!1;const i=String.fromCharCode(...t);if(Xl.get(n)===i&&!e)return!1;Xl.set(n,i);const r=wn.get(n)??(Xi.has(n)||da.has(n)?document.createElement("canvas"):null);if(r){(r.width!==n.width||r.height!==n.height)&&([r.width,r.height]=[n.width,n.height]);const s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.drawImage(n,0,0),wn.set(n,r)}return!0}function Zg(n,e){return Promise.all([...new Set(n)].map(t=>{if(t?.tagName!=="CANVAS"||wn.has(t)||Xi.has(t)||Vg(t))return;Xi.add(t);const i=t;return!i.width||!i.height||!Kn(i)?void Xi.delete(t):new Promise(r=>{const s=i.ownerDocument.defaultView;let a=!1;const o=[i,i.parentElement].filter(p=>p!==null),l=o.map(p=>p.getAttribute("style")),c=()=>o.forEach((p,m)=>l[m]===null?p.removeAttribute("style"):p.setAttribute("style",l[m])),u=()=>{a||(a=!0,Xi.delete(i),f.disconnect(),c(),r())};let h=!0;const d=()=>{if(a||Kn(i))return;const p=document.createElement("canvas");[p.width,p.height]=[i.width,i.height],p.getContext("2d").drawImage(i,0,0),wn.set(i,p),h||e(i),u()},f=new s.ResizeObserver(()=>{d(),s.requestAnimationFrame(d)});o.forEach(p=>f.observe(p));const g=()=>{a||s.requestAnimationFrame(()=>{d(),setTimeout(g)})};g();const v=()=>{if(!a){s.dispatchEvent(new s.Event("resize"));for(const p of o)p!==i&&(p.style.width=`${p.getBoundingClientRect().width-1}px`);setTimeout(()=>!a&&c(),90)}};for(const p of $g)setTimeout(v,p);setTimeout(()=>{h=!1,r()},qg),setTimeout(()=>{a||da.set(i,performance.now()),u()},jg)})}))}const Wr=new WeakMap,ql=(n,e)=>{const[t,i]=[n.x+n.w/2,n.y+n.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},Xr=(n,e)=>Math.abs(n.w-e.w)<8&&Math.abs(n.h-e.h)<8,Jg=(n,e)=>{const[t,i]=[Math.max(n.y,...n.clips.map(a=>a.y)),Math.max(n.x,...n.clips.map(a=>a.x))],[r,s]=[Math.min(n.y+n.h,...n.clips.map(a=>a.y+a.h)),Math.min(n.x+n.w,...n.clips.map(a=>a.x+a.w))];return r-t>e.h*1.6||s-i>e.w*1.6},Qg=(n,e)=>{const t=n.mover?.element??n.element;return!t||e.contains(t)||t.contains(e)},e0=(n,e)=>ql(n,e)&&!Jg(n,e)&&!Xr(n,e)&&n.clips.every(t=>t.x<n.x+n.w&&t.x+t.w>n.x&&t.y<Math.min(n.y+n.h,e.y+e.h)&&t.y+t.h>Math.max(n.y,e.y));function jl(n,e,t){if(!e&&!t)return n;const i=s=>({...s,x:s.x+e,y:s.y+t}),r={...i(n),clips:n.clips.map(i),masks:n.masks?.map(i)};return r.kind==="text"&&(r.over&&=i(r.over),r.baseline+=t,r.lines=r.lines.map(s=>({...s,y:s.y+t}))),r}function t0(n){const e=n.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=m=>{for(;m;m=m.on)if(m===t)return!0;return!1},r=n.ops.filter(m=>e0(m,t)&&Qg(m,t.element)),s=n.solids.filter(m=>m!==t&&i(m)),a=n.cuts.filter(m=>i(m.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:r.flatMap(m=>m.mover?.again?m.mover.ops:m.mover?[]:[m]),solids:s,cuts:a,bare:0}),l=Wr.get(t.element),c=performance.now(),u=r.reduce((m,y)=>m+(y.mover?y.mover.ops.length:1),0)+s.length+a.length;if(u&&(!l||!Xr(l,t)||u>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){Wr.set(t.element,o());continue}if(!l||!Xr(l,t))continue;const h=t.element.getBoundingClientRect();if(!(h.bottom>0&&h.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(c-(l.bare||=c)>1200){u?Wr.set(t.element,o()):Wr.delete(t.element);continue}if(u){const[m,y,E]=[new Set(r),new Set(s),new Set(a)];n.ops=n.ops.filter(_=>!m.has(_)),n.solids=n.solids.filter(_=>!y.has(_)),n.cuts=n.cuts.filter(_=>!E.has(_))}const[d,f]=[t.x-l.x,t.y-l.y],g=new Map;for(const m of l.solids)g.set(m,{...m,x:m.x+d,y:m.y+f,cy:m.cy+f,link:t.link});for(const m of g.values())m&&(m.on=g.get(m.on)??t);let v=-1;n.ops.forEach((m,y)=>{ql(m,t)&&Xr(m,t)&&(v=y)});const p=new Map(l.ops.map(m=>[m,jl(m,d,f)]));n.ops.splice(v+1||n.ops.length,0,...p.values()),n.solids.push(...g.values()),n.cuts.push(...l.cuts.map(m=>({...m,op:p.get(m.op)??jl(m.op,d,f),cy:m.cy+f,link:t.link,on:g.get(m.on)??t})))}}const $l=({ops:n,solids:e})=>n.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(r=>t.x>=r.x-1&&t.y>=r.y-1&&t.x+t.w<=r.x+r.w+1&&t.y+t.h<=r.y+r.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(r=>r.top))}]}),qr=new WeakMap,jr=new WeakSet,i0=n=>qr.get(n),n0=n=>jr.has(n),r0=(n,{w:e,h:t})=>n.ownerDocument===document&&"showPopover"in n&&!n.hasAttribute("popover")&&e>=160&&t>=90,s0=n=>1-(1-n)**3,Yl=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Kl=n=>1-Yl(-.05,.17,n)*(1+(.78-1)*Yl(.72,1.05,n)),a0=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${Kl(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,o0=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${(1-Kl(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function Zl(n,e,t,[i,r,s,a]){const[o,l,c,u]=[r.x-s.x,a.x-s.x,r.y-s.y,a.y-s.y],[h,d]=[i.x-r.x+s.x-a.x,i.y-r.y+s.y-a.y],f=o*u-l*c||1e-9,g=(h*u-l*d)/f,v=(o*d-h*c)/f,[p,m,y]=[(r.x-i.x+g*r.x)/n,(r.y-i.y+g*r.y)/n,g/n],[E,_,b]=[(a.x-i.x+v*a.x)/t,(a.y-i.y+v*a.y)/t,v/t];return`matrix3d(${[p,m,0,y,E,_,0,b,0,0,1,0,i.x-E*e,i.y-_*e,0,1-b*e].map(M=>M.toFixed(9)).join(",")})`}class l0{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(jr.has(e.target)||qr.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>qr.has(i))}set(e,t,i){const{style:r}=e.frame,s=e.ours.get(t);s?s.mine=i:e.ours.set(t,{value:r.getPropertyValue(t),priority:r.getPropertyPriority(t),mine:i}),r.setProperty(t,i,"important"),e.ours.get(t).mine=r.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[r,s]=[e.offsetWidth,e.offsetHeight],a=document.createElement("div");for(const u of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])a.style.setProperty(u,i.getPropertyValue(u));Object.assign(a.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${r}px`,height:`${s}px`,maxWidth:"100%",pointerEvents:"none"}),a.setAttribute("aria-hidden","true");const o=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(u=>[u,i.getPropertyValue(u)]),l={frame:e,place:a,box:t,w:r,h:s,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};qr.set(a,e),jr.add(e);for(const[u,h]of o)h&&this.set(l,u,h);const c={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${r}px`,height:`${s}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[u,h]of Object.entries(c))this.set(l,u,h);e.after(a),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:r,ours:s,watch:a}=e;a.disconnect(),r.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[o,{value:l,priority:c,mine:u}]of s)t.style.getPropertyValue(o)!==u||!t.style.getPropertyPriority(o)||(l?t.style.setProperty(o,l,c):t.style.removeProperty(o));i.remove(),jr.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:r,seen:s}]of this.panes)if(!(s<.5||r.length<4)&&r.every((a,o)=>(r[(o+1)%4].x-a.x)*(t-a.y)-(r[(o+1)%4].y-a.y)*(e-a.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const r=this.fit(i,t);i.h*r>t.height-88&&this.set(i,"height",`${(t.height-88)/r}px`)}fit({w:e,h:t},i){const r=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(r,(i.height-150)/t),i.width<768?r:Math.min(r,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:r,view:s},a){const o=performance.now(),l=Math.min(50,o-this.last);if(this.last=o,!a.length&&!this.panes.size)return;const c=new Map(a.map(u=>[u.frame,u]));for(const u of[...this.panes.values()])(!u.frame.isConnected||!u.place.isConnected||!c.has(u.frame))&&(this.front===u&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(u));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[u,{box:h,h:d}]of c){r===1&&!this.panes.has(u)&&u.isConnected&&this.lift(u,h);const f=this.panes.get(u);if(!f)continue;f.box=h;const g=this.front===f,v=Math.max(h.y,i+t.top-60),p=Math.min(h.y+h.h,i+t.bottom+60),m=p-v>8,y=g||m&&r>.98?1:0;if(f.seen=this.reduced?y:y>f.seen?Math.min(1,f.seen+l/260):r<1?Math.max(0,f.seen-l/120):y,this.set(f,"opacity",f.seen.toFixed(3)),this.set(f,"visibility",f.seen>0?"visible":"hidden"),f.veil.style.visibility=f.seen>0&&!g?"visible":"hidden",!m&&!g)continue;const[E,_]=m?[v,p]:[h.y,h.y+h.h],b=(T,P)=>t.project(T-e.width/2,P-i,d);let M=[b(h.x,E),b(h.x+h.w,E),b(h.x+h.w,_),b(h.x,_)];const[S,x]=[(E-h.y)/h.h*f.h,(_-E)/h.h*f.h];if(g){const T=this.fit(f,s),[P,N]=[(s.width-f.w*T)/2,Math.max(72,(s.height-f.h*T)/2+22)],L=[[0,S],[f.w,S],[f.w,S+x],[0,S+x]],I=s0(this.near);M=M.map((D,k)=>({x:D.x+(P+L[k][0]*T-D.x)*I,y:D.y+(N+L[k][1]*T-D.y)*I}))}f.quad=M,this.set(f,"transform",Zl(f.w,S,x,M)),f.veil.style.clipPath=`polygon(${M.map(T=>`${T.x.toFixed(1)}px ${T.y.toFixed(1)}px`).join(",")})`,f.veil.style.opacity=f.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const $r=new Map,Yr=new Set;function fa(n){if(!$r.has(n)){$r.set(n,null);const e=c0(n).then(t=>{$r.set(n,t)},()=>{});Yr.add(e),e.finally(()=>Yr.delete(e))}return $r.get(n)}async function Jl(n){return Yr.size?(await Promise.race([Promise.all(Yr),new Promise(e=>setTimeout(e,n))]),!0):!1}async function c0(n){const e=await fetch(n,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,r)=>{const s=new FileReader;s.onload=()=>i(s.result),s.onerror=r,s.readAsDataURL(t)})}const h0="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class u0{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:r,by:s}of e.raise??[])for(const a of i.querySelectorAll(r))this.raised.set(a,s);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),r=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",s=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",a=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!r&&!(s&&i>=15||a)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,r,s){if(e.matches(h0)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!r.filled&&!r.lined&&!r.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const a=this.guess(e,t,i,r,s);if(!a||s&&Math.abs(s.w-i.w)<6&&Math.abs(s.h-i.h)<6)return null;let o=0;for(let l=s;l;l=l.on)o++;return o>2?null:[a[0],a[1]*this.k]}guess(e,t,i,{filled:r,lined:s,shadow:a},o){const{w:l,h:c}=i,u=r||s||a,h=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(c>640||h||l<10||c<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||c<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,c)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?u?["field",3]:null:!u||t.display==="inline"?null:d&&c<=84&&l<=460?["button",c<26?3:5]:c<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(f=>f.nodeType===3&&f.data.trim().length>2)?null:["tag",3]:l<=96&&c<=96?Math.abs(l-c)<16?["tile",4]:null:l>=90&&c>=40?l/c>24?null:["card",o?4:6]:null}stands(e,t,i,r){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(r?3:4.5)*this.k}}const hi=[0,0,0,0],Kr="dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]",d0="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",p0='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',ma="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",ht=n=>!n||n==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(n);function Qt(n){const e=[];let t=0,i=0,r="";for(let s=0;s<n.length;s++){const a=n[s];a==="\\"?s++:r?r=a===r?"":r:a==='"'||a==="'"?r=a:a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(n.slice(i,s).trim()),i=s+1)}return e.push(n.slice(i).trim()),e}const Zr=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,Jr=n=>/^url\((["']?)(.*)\1\)$/s.exec(n)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function Ql(n,e){const t=n&&(n.on?Fe.doc.querySelector(n.on):Fe.doc.documentElement);if(!n||!t)return e();const i={cls:t.getAttribute("class"),attr:n.attribute&&t.getAttribute(n.attribute[0])},r=new CSSStyleSheet;r.replaceSync("*,*::before,*::after{transition:none!important}"),Fe.doc.adoptedStyleSheets=[...Fe.doc.adoptedStyleSheets,r],n.remove&&t.classList.remove(...n.remove.split(/\s+/)),n.add&&t.classList.add(...n.add.split(/\s+/)),n.attribute&&t.setAttribute(...n.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),n.attribute&&(i.attr==null?t.removeAttribute(n.attribute[0]):t.setAttribute(n.attribute[0],i.attr)),Ne(t).color,Fe.doc.adoptedStyleSheets=Fe.doc.adoptedStyleSheets.filter(s=>s!==r)}}const yi={at:null};function f0(n,e,t){const i=Math.min(...n.map(h=>h.reach.from)),r=Math.max(...n.map(h=>h.reach.to)),s=n.some(h=>h.anchor()),a=Math.abs(i+r-e)/2,o=!s&&a<e*.12?e/2:(i+r)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:s?Math.round(o-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,r-o)+40)*2)),c=Math.round(s?o-l/2:Math.min(e-l,Math.max(0,o-l/2)));if(s||yi.at?.view!==e)return{left:c,width:l};if(!s&&a<e*.12){const h=Math.max(l/2,e/2-yi.at.left,yi.at.left+yi.at.width-e/2);return{left:Math.round(e/2-h),width:Math.round(h*2)}}const u=Math.min(c,yi.at.left);return{left:u,width:Math.max(c+l,yi.at.left+yi.at.width)-u}}function m0(n,e){const t=[],i=new Map;Ag();for(const f of n){er(f.doc);const{dark:g}=f.settings,v=hg(f.doc),p=Ql(g,()=>{const m=f.first?x0(f.scroller):null,y=g0(f.scroller).filter(_=>_!==m?.hung),E=sc(y,m,f.scroller);try{const _=new Ja(f,e,v);return i.set(_,y),_.lane=m,_.collect()?_:null}finally{E()}});if(p)t.push(p);else if(f.first)return null}const r=n[0].scroller.width,{left:s,width:a}=f0(t,r,n[0].settings.width);let o=0;const l=t.map(f=>{er(f.source.doc);const g=sc(i.get(f),f.lane,f.source.scroller);try{const v=f.finish(a,s,o);return o=v.to,v}finally{g()}}),c=f=>l.flatMap(g=>g[f]),u=[];for(const f of l){const g=u.length;u.push(...f.links);const v=f.ops.flatMap(({mover:p})=>p?.ride?[...p.ride.solids,...p.ride.cuts]:[]);for(const p of[...f.solids,...f.cuts,...f.notes,...v])p.link>=0&&(p.link+=g)}const h={ops:c("ops"),solids:c("solids"),cuts:c("cuts")};t0(h);let d=c("sections");for(;d.length>16;)d=d.filter((f,g)=>g%3!==2);return{left:s+t[0].anchor(),width:a,height:o,gutter:r>=768?24:8,parts:l.map(({from:f,to:g,background:v,doc:p,shift:m})=>({from:f,to:g,background:v,doc:p,shift:m})),background:l[0].background,ground:l[0].ground,...h,links:u,sections:d,notes:c("notes"),find:f=>{for(const g of l){const v=g.find(f);if(v)return v}return null},remarks:c("remarks")}}let ga=[];function g0(n){ga=[];const e=n.top<1;return[...n.root.querySelectorAll("*")].filter(t=>{const i=Ne(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")&&!(v0(t,n)&&ga.push(t))})}function v0(n,e){const t=n.getBoundingClientRect();if(t.height<e.view*.7||t.width<e.width*.6)return!1;const i=n.parentElement.getBoundingClientRect().height;return i<t.height+e.view*1.2?!1:[...n.parentElement.children].filter(r=>r!==n&&!/absolute|fixed/.test(Ne(r).position)).reduce((r,s)=>r+s.getBoundingClientRect().height,t.height)<i*.6}const va=new Set,Zn=new WeakMap;let ec=0;const Jn=new Set;let xa=null;const tc=new WeakMap,ic=72;function x0(n){const{width:e,view:t}=n;if(n.inner)return null;const{documentElement:i,body:r}=n.root.ownerDocument,s=n.most<t*.3&&i.scrollWidth>e*1.8&&![i,r].some(o=>/hidden|clip/.test(Ne(o).overflowX));if(!s&&n.most<t*1.2)return null;const a=tc.get(n.root);if(a&&a.hung.isConnected&&a.panels.every(o=>o.isConnected))return a;for(const o of s?[r]:n.root.querySelectorAll("*")){const{position:l}=Ne(o);if(!s&&l!=="fixed"&&l!=="sticky")continue;const c=[...o.querySelectorAll("div,section,article,li,a,main,figure")].flatMap(_=>{const b=_.getBoundingClientRect();return b.width<e*.3||b.height<t*(s?.15:.4)||b.width>e*1.02||b.height>t*1.02||Sn(_)?[]:[{one:_,box:b,left:Math.round(b.left)}]}),u=(_,b)=>Math.abs(_.width-b.width)<=b.width*.1&&Math.abs(_.height-b.height)<=b.height*.1&&Math.abs(_.top-b.top)<=4,h=_=>new Set(c.filter(({box:b})=>u(b,_)).map(({left:b})=>b)).size;let[d,f]=[null,0];for(const{box:_}of c.slice(0,40))h(_)>f&&([d,f]=[_,h(_)]);if(!d||f<3)continue;const g=c.filter(({box:_})=>u(_,d)),v=new Map;for(const{one:_,left:b}of g)!v.has(b)&&!g.some(M=>M.left!==b&&_.contains(M.one))&&v.set(b,_);const p=[...v].sort(([_],[b])=>_-b).map(([,_])=>_);if(p.length<3)continue;const m=p.slice(1).map((_,b)=>_.getBoundingClientRect().left-p[b].getBoundingClientRect().left);if(m.some(_=>_<d.width*.9||_>d.width*1.6)||Math.max(...m)*p.length<e*1.8)continue;const y=(n.root.textContent??"").length-(o.textContent??"").length;if(l==="fixed"&&y>(o.textContent??"").length+400||l==="sticky"&&(o.parentElement?.getBoundingClientRect().height??0)<n.height*.7)continue;const E={hung:o,panels:p,to:0};return tc.set(n.root,E),E}return null}function _0(n,e){const t=[],i=n.panels[0].getBoundingClientRect().width/(n.panels[0].offsetWidth*Ft(n.panels[0])||1),r=n.panels[0].offsetWidth*Ft(n.panels[0])<=e.width*1.02,s=r?1:i||1;if(r&&Math.abs(i-1)>.002&&i>.05){const l=n.hung.getAttribute("style");n.hung.style.setProperty("scale",String(1/i),"important"),t.push(()=>l===null?n.hung.removeAttribute("style"):n.hung.setAttribute("style",l))}const a=n.panels[0].getBoundingClientRect();let o=Math.max(ic,Math.min(a.top,160));return n.panels.forEach(l=>{const c=l.getAttribute("style");l.style.setProperty("translate","none","important");const u=l.getBoundingClientRect(),h=Math.max(0,...[...l.children].map(d=>d.getBoundingClientRect()).filter(d=>d.width).map(d=>u.top-d.top));o+=h,l.style.setProperty("translate",`${((e.width-u.width)/2-u.left)/s}px ${(o-e.top-u.top)/s}px`,"important"),o+=u.height+ic,t.push(()=>c===null?l.removeAttribute("style"):l.setAttribute("style",c))}),n.to=o,()=>t.forEach(l=>l())}function y0(n){const e=[];for(const t of n){va.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{va.clear(),e.forEach(t=>t())}}const nc=new WeakMap;function M0(n){const e=Qn.get(n.root.ownerDocument);if(!e?.isConnected)return null;const t=[e,...e.querySelectorAll("*")].slice(0,600);if(n.top<8)return void nc.set(e,new Map(t.map(a=>[a,a.getAttribute("style")])));const i=nc.get(e);if(!i)return null;const r=(a,o)=>o===null?a.removeAttribute("style"):a.setAttribute("style",o),s=t.flatMap(a=>{const o=a.getAttribute("style");return i.has(a)&&i.get(a)!==o?[[a,o]]:[]});for(const[a]of s)r(a,i.get(a));return()=>s.forEach(([a,o])=>r(a,o))}function rc(n){for(const e of Jn)e.isConnected||Jn.delete(e);for(const e of new Set([...Jn,...n.root.querySelectorAll('[style*="opacity"]')])){const{top:t,bottom:i,height:r}=e.getBoundingClientRect();r>4&&i>0&&t<n.view&&parseFloat(getComputedStyle(e).opacity)>=.95&&Zn.set(e,++ec)}}function sc(n,e,t){const i=y0(n),r=e&&_0(e,t),s=M0(t);return xa=e,()=>{xa=null,s?.(),r?.(),i()}}const ac=new WeakSet,qi=new WeakMap;class ei{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((r,s)=>[r,s]).sort((r,s)=>r[0].z-s[0].z||r[1]-s[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const w0=6,Qr={most:110,kept:84,titleMost:52,titleKept:36},oc=new WeakMap;function lc(n){const e=n.root.ownerDocument,t=oc.get(e);if(t!==void 0&&(!t||t.isConnected))return t;let i=null;if(!n.inner&&n.most>200){const r=o=>o.matches("script,style,template,noscript")?0:o.childElementCount?[...o.children].reduce((l,c)=>l+r(c),0):o.textContent.trim().length,s=r(e.body);let a=[...e.body.children];for(let o=0;o<6&&s>80&&!i&&a.length;o++)a=a.filter(l=>r(l)>s*.7),i=a.find(l=>{const{width:c,height:u,top:h}=l.getBoundingClientRect();return Ne(l).position==="fixed"&&c>n.width*.95&&u>n.view*.9&&Math.abs(h)<8&&!l.matches(Kr)})??null,a=a.flatMap(l=>[...l.children]);i&&![...i.querySelectorAll("*")].slice(0,800).some(o=>o.getBoundingClientRect().top>n.view*1.2)&&(i=null)}return oc.set(e,i),i}const Qn=new WeakMap;class Ja{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new u0(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new ei(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,r=null){if(this.mover||i.turn||this.movers>=ta||t.position==="fixed")return!1;const s=jn(e),a=e.getBoundingClientRect();if(!s||a.width<24||a.height<8)return!1;const o=(t.position==="absolute"?i.held:i.clips).filter(v=>!v.turn),[l,c]=[Math.max(-1e4,...o.map(v=>v.x)),Math.max(-1e4,...o.map(v=>v.y))],u={x:l,y:c,w:Math.min(1e6,...o.map(v=>v.x+v.w))-l,h:Math.min(1e6,...o.map(v=>v.y+v.h))-c};if(u.w<8||u.h<8)return!1;const h={element:e,box:u,masks:i.masks,ops:[],on:i.solid};r&&(h.slides=r.slides,this.paged.push(h),this.plates.has(r.window)||this.plates.set(r.window,this.plate(r.slides,u,i)),h.on=this.plates.get(r.window)??i.solid);const d=new ei(0);if(this.mover=h,this.slid=s,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},h.ops=d.flat([]).filter(v=>v.alpha>.02),this.tidy(h.ops),!h.ops.length)return!0;if(u.h>this.scroller.view*1.6){const[v,p]=[Math.min(...h.ops.map(y=>y.y)),Math.max(...h.ops.map(y=>y.y+y.h))],m=Math.max(u.y,v+s.y-160);[u.h,u.y]=[Math.min(u.y+u.h,p+s.y+160)-m,m]}this.movers++;const f=parseInt(t.zIndex),g=new ei(Number.isNaN(f)?0:f);return(g.z<0?i.context.under:i.context.over).push(g),g.flow.push({...this.common(u,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:hi,mover:h}),!0}tidy(e){const t=r=>Math.round(r*64)/64,i=new Set;for(const r of e)for(const s of[r,...r.clips,...r.masks??[],...r.kind==="text"?[...r.lines,r.over]:[]])if(!(!s||i.has(s))){i.add(s);for(const a of["x","y","w","h","baseline"])typeof s[a]=="number"&&(s[a]=t(s[a]))}}rows=new Map;alone=null;ride(e,t,i,r){const s=i.clips.filter(p=>!p.turn),a=this.boxOf(r.window.getBoundingClientRect()),[o,l]=[Math.max(a.x,...s.map(p=>p.x)),Math.max(a.y,...s.map(p=>p.y))],c={x:o,y:l,w:Math.min(a.x+a.w,...s.map(p=>p.x+p.w))-o,h:Math.min(a.y+a.h,...s.map(p=>p.y+p.h))-l};if(this.mover||i.turn||this.movers>=ta||c.w<40||c.h<24)return!1;this.movers++;const{window:u,slides:h,alone:d}=r,f=this.slot(h,c),g=(p,m,y)=>{const E=d?_g(p):()=>{},[_,b]=[u.getBoundingClientRect(),p.getBoundingClientRect()],M=yg(r,p),S=new ei(0),x={element:d?p:e,box:{...c},masks:i.masks,ops:[],on:i.solid,slides:m};this.mover=x,this.slid={x:b.left-_.left-M.x,y:b.top-_.top-M.y},x.ride={window:u,ref:p,rest:M,alone:d,size:{w:b.width,h:b.height},slides:m.map(I=>this.boxOf(I.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[T,P,N]=[this.solids.length,this.cuts.length,this.links.length];y({...i,clips:[],held:[],masks:void 0,context:S,layer:S}),this.mover=null,this.slid={x:0,y:0},E();for(const I of[...this.solids.slice(T),...this.cuts.slice(P)])I.ride=x;x.ops=S.flat([]).filter(I=>I.alpha>.02);const L=new Set([...x.ride.slides,...this.solids.slice(T),...this.links.slice(N)]);for(const I of L)for(const D of["x","y","w","h"])I[D]=Math.round(I[D]*64)/64;return this.tidy(x.ops),x.ops.length?(this.paged.push({...x,element:e,slides:h,box:d?f:x.ride.slides[0]}),x):null},v=p=>{p&&i.layer.flow.push({...this.common(p.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:hi,mover:p})};if(!d)v(g(h[0],h,p=>this.inside(e,t,p)));else{const p=h.map(m=>({mover:g(m,[m],y=>{this.alone=m,this.walk(m,y),this.alone=null}),z:parseInt(Ne(m).zIndex)||0}));for(const{mover:m}of p.sort((y,E)=>y.z-E.z))v(m)}return!0}slot(e,t){const i=e.map(c=>{const u=this.boxOf(c.getBoundingClientRect()),[h,d]=[Math.max(u.x,t.x),Math.max(u.y,t.y)],f={x:h,y:d,w:Math.max(0,Math.min(u.x+u.w,t.x+t.w)-h),h:Math.max(0,Math.min(u.y+u.h,t.y+t.h)-d)};return{seen:f,much:f.w*f.h*parseFloat(Ne(c).opacity)}}),r=Math.max(...i.map(c=>c.much)),{x:s,y:a,w:o,h:l}=i.find(c=>c.much>r*.9).seen;return{x:Math.round(s),y:Math.round(a),w:o,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const r=e[0].getBoundingClientRect(),s=f=>{for(let g=f;g;){const[v,p]=[g.getBoundingClientRect(),Ne(g)];if(v.width<r.width*.85||v.height<t.h*.8)return null;const m=this.surface(p,i.behind);if(m.filled||m.lined||m.shadow)return g;const y=[...g.children].filter(E=>E.getClientRects().length);g=y.length===1?y[0]:void 0}return null},a=e.map(s);if(!a[0])return null;const o=f=>{if(!f)return"";const g=Ne(f),{width:v,height:p}=f.getBoundingClientRect();return[Math.round(v),Math.round(p),g.backgroundColor,g.backgroundImage,g.border,g.borderRadius,g.boxShadow,g.opacity].join("|")};if(a.some(f=>o(f)!==o(a[0])))return null;const[l,c]=[Ne(a[0]),a[0].getBoundingClientRect()],u={x:t.x+c.left-r.left,y:t.y+c.top-r.top,w:c.width,h:c.height},[h,d]=[{...i},ts(l,u)];this.raise(a[0],l,u,d,h,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,u,d,h,a[0]);for(const f of a)this.faces.add(f);return h.solid===i.solid?null:h.solid}lies(e){const t=this.boxOf(e.getBoundingClientRect());this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(a=>a.element.contains(e)),r=i?.slides.find(a=>a.contains(e));if(!i||!r)return t;const s=this.boxOf(r.getBoundingClientRect());return i.ride?.alone&&s.w&&([t.w,t.h]=[t.w/s.w*i.box.w,t.h/s.h*i.box.h]),{...t,x:i.box.x+t.x-s.x,y:i.box.y+t.y-s.y}}beats(e){if(this.mover||this.movers>=w0||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=ta||t.position==="fixed")return!1;const r=this.boxOf(e.getBoundingClientRect());if(r.w<2||r.h<2)return!1;const s=Math.min(40,10+r.h*.5),a=[...t.position==="absolute"?i.held:i.clips].filter(E=>!E.turn),[o,l]=[Math.max(r.x-s,...a.map(E=>E.x)),Math.max(r.y-s,...a.map(E=>E.y))],c={x:o,y:l,w:Math.min(r.x+r.w+s,...a.map(E=>E.x+E.w))-o,h:Math.min(r.y+r.h+s,...a.map(E=>E.y+E.h))-l};if(c.w<4||c.h<4)return!1;const{source:u,pictures:h,moving:d}=this,f={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let g=null;const v={element:e,box:c,at:{...r},masks:i.masks,ops:[],on:i.solid,again:()=>(er(u.doc),g??=new Ja(u,h,d),Ql(u.settings.dark,()=>g.part(e,f)))},p=new ei(0);this.mover=v,this.place(e,t,{...r},{...i,clips:[],held:[],masks:void 0,context:p,layer:p},{...i,context:p,layer:p},t.position!=="static",!1),this.mover=null,v.ops=p.flat([]),this.movers++;const m=parseInt(t.zIndex),y=new ei(Number.isNaN(m)?0:m);return(y.z<0?i.context.under:i.context.over).push(y),y.flow.push({...this.common(c,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:hi,mover:v}),!0}drawing(e,t){if(!this.drawn)return pc(e,t);const i=`${Ne(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,r=this.drawn.get(e);if(r?.as===i)return r.src;const s=pc(e,t);return this.drawn.set(e,{as:i,src:s}),s}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=Ne(e),r=this.boxOf(e.getBoundingClientRect()),s=new ei(0);return this.mover={element:e,box:r,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...r},{...t,context:s,layer:s},{...t,context:s,layer:s},i.position!=="static",!1),{ops:s.flat([]).filter(a=>a.alpha>.004),x:r.x,y:r.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const r of this.raw)r.kind!=="fill"||r.paint.includes("gradient(")||r.masks||r.alpha<1||r.turn||r.w<t*.97||r.h<i*.92||r.clips.some(s=>s.h<i*.92)||(this.background=ji(r.paint,this.background));return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==Fe.doc.body;i=i.parentElement)for(const r of i.parentElement.children){const s=r.getBoundingClientRect();r===i||s.height<8||s.top>=60||(s.height<180&&s.width>200?(this.offset.y=this.tucked(r,s),this.walk(r,e),this.offset.y=0):s.height>this.scroller.view*.9&&this.behind(r,s,e))}this.offset.y=t}behind(e,t,i){const{scroller:r}=this,s=t.width>120&&t.width<r.width*.4,a=t.width>r.width*.97;if(!s&&!(a&&!e.matches(Kr)&&this.free()))return;const o=new ei(a?-1:0);(a?i.context.under:i.context.over).push(o),this.pinned=!0;const l=this.solids.length;this.walk(e,{...i,context:o,layer:o}),this.pinned=!1;for(const u of[...o.flat([]),...this.solids.slice(l)])this.outside.add(u);if(a){const u=Math.round(r.view*.3),h=o.flat([]).at(-1),d=Lt(this.background).map(f=>Math.round(f*255)).join(" ");h&&o.over.push(Object.assign(new ei(1e9),{flow:[{...h,kind:"fill",x:0,y:r.view-u,w:r.width,h:u+1,clips:[],masks:void 0,alpha:1,turn:null,filter:"",blend:"",r:hi,mover:void 0,paint:`linear-gradient(rgb(${d} / 0), rgb(${d}))`}]}))}const c=!/fixed|absolute/.test(Ne(e).position);if(s&&c)for(const u of o.flat([]))u.kind==="fill"&&u.h>r.view*.9&&u.x<t.left+2&&u.w>t.width-2&&(u.h=Math.max(u.h,r.height))}held=[];outside=new Set;free(){const{scroller:e}=this;return!this.page.flat([]).some(t=>t.alpha>.2&&t.y<e.view*.6&&t.y+t.h>100&&t.w>40&&t.h>8&&t.kind!=="shadow"&&!(t.kind==="fill"&&(ht(t.paint)||/gradient\(.*[, /]0\)/.test(t.paint))))}lane=null;banner=[];row=new Set;bar(e,t){const i=this.raw.filter(h=>h.kind!=="shadow"&&h.alpha>.1&&h.y>=t&&h.y+h.h<t+130&&h.w<this.scroller.width*.5).filter(h=>h.kind==="text"||h.kind==="image"||h.kind==="ring"),r=[i.filter(h=>h.x<8),i.filter(h=>h.x+h.w>e-8)].map((h,d)=>{if(!h.some(p=>d?p.x+p.w>e+2:p.x<-2))return null;const f=new Set(h);for(const p of f)for(const m of i)Math.max(p.x-m.x-m.w,m.x-p.x-p.w)<48&&m.y<p.y+p.h&&m.y+m.h>p.y&&f.add(m);const g=[...f],v={x:Math.min(...g.map(p=>p.x)),y:Math.min(...g.map(p=>p.y)),w:0,h:0};return v.w=Math.max(...g.map(p=>p.x+p.w))-v.x,v.h=Math.max(...g.map(p=>p.y+p.h))-v.y,{box:v,by:d?e-28-v.x-v.w:28-v.x,group:f}}),[s,a]=r;if(!s&&!a)return;const o=i.filter(h=>!s?.group.has(h)&&!a?.group.has(h)&&h.x<e&&h.x+h.w>0),l=r.filter(h=>h!==null),[c,u]=[s?28+s.box.w+20:0,a?e-28-a.box.w-20:e];if(!(c>u||o.some(h=>l.some(({box:d})=>h.y<d.y+d.h&&h.y+h.h>d.y)&&(h.x<c-20||h.x+h.w>u+20))))for(const{box:h,by:d}of l){const f=new Set,g=v=>v.x>h.x-26&&v.x+v.w<h.x+h.w+26&&v.y>h.y-26&&v.y+v.h<h.y+h.h+26;this.each(this.raw,v=>{g(v)&&f.add(v)},v=>v);for(const v of f)v.x+=d}}finish(e,t,i){const{settings:r,scroller:s,scope:a,source:o}=this,l=this.boxOf(a.getBoundingClientRect());let c=Math.round(a===s.root?this.lane?.to??s.height:l.y+l.h),u=o.first||a===s.root?0:l.y;const h=o.first&&!o.last&&s.most<4;if(!o.first||!o.last){const _=this.raw.filter(S=>S.alpha>.1&&(S.kind==="text"||S.kind==="ring"||S.kind==="image"&&S.h<s.view*.9)),[b,M]=[Math.min(..._.map(S=>S.y)),Math.max(..._.map(S=>S.y+S.h))];(!o.first||h)&&Number.isFinite(b)&&(u=Math.max(u,b-72)),Number.isFinite(M)&&(c=Math.min(c,Math.round(M+(o.last?48:72))))}const d=i-Math.round(u);this.shift(this.raw,Math.round(t+this.anchor()),d);const f=o.first&&!h?c+d:this.fold(i,c+d);for(const _ of this.banner){if(_.w<=e)continue;const b=(e-24)/_.w;Object.assign(_,{x:12,w:_.w*b,h:_.h*b})}o.first&&s.width>=768&&this.bar(e,i);const[g,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],p=this.raw.filter(_=>s.width>=768&&_.kind!=="fill"&&_.w<220&&_.h<220&&!this.row.has(_)&&(_.x+_.w<=g+1||_.x>=v-1)),m=new Set(p.filter(_=>_.x<-2||_.x+_.w>e+2)),y=[...m];for(const _ of m)for(const b of p)Math.max(_.x-b.x-b.w,b.x-_.x-_.w)<30&&Math.max(_.y-b.y-b.h,b.y-_.y-_.h)<24&&m.add(b);if(m.size>y.length*2)for(const _ of[...m])y.includes(_)||m.delete(_);const E=this.raw.filter(_=>_.x<e&&_.x+_.w>0&&_.y<f&&_.y+_.h>i&&!m.has(_));if(this.cuts=this.cuts.filter(_=>!m.has(_.op)),!o.first||!o.last){const _={x:-10,y:i,w:e+20,h:f-i,r:hi,turn:null};for(const b of E)(b.y<i||b.y+b.h>f)&&(b.clips=[...b.clips,_])}return this.under(),this.level(e,i,f),{from:i,to:f,shift:d,doc:o.doc,background:this.background,ground:Lt(this.background),ops:E,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(a,e,i,f),notes:r.names===!1?[]:this.notes(a,e),find:_=>{const b=o.doc.querySelector(_),M=b&&this.boxOf(b.getBoundingClientRect());return M&&M.w>0?M:null},remarks:this.remarks}}ground(e){for(let i=e;i;i=i.parentElement){const r=Ne(i).backgroundColor;if(!ht(r))return r}const t=Ne(Fe.doc.body).backgroundColor;return ht(t)?Ne(Fe.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen||this.staged)return{from:0,to:e};let t=[];for(const p of this.raw){if(p.alpha<.25||p.w>e*.9||p.y+p.h<=0||p.kind!=="text"&&p.kind!=="image"&&p.kind!=="ring"&&!p.mover)continue;let[m,y]=[p.x,p.x+p.w];for(const _ of p.clips)[m,y]=[Math.max(m,_.x),Math.min(y,_.x+_.w)];if(y-m<2)continue;const E=p.kind==="ring"||p.clips.some(_=>this.frames.has(_))?0:Math.min(p.h,400)*(y-m);t.push({from:m,to:y,y:p.y,much:E,text:p.kind==="text",op:p,off:p.h>24&&(p.mover?.ride?p.mover.ride.slides.some(_=>_.x+_.w>e+8):!p.mover&&p.x+p.w>e+8)&&y>e-2})}if(!t.length)return{from:0,to:e};if(this.scroller.most<4&&this.source.last&&this.raw.some(p=>(p.kind==="image"||p.mover)&&p.alpha>.4&&p.w>e*.6&&p.h>this.scroller.view*.6))return{from:0,to:e};const i=t.filter(p=>p.op.alpha>.4&&p.op.h>6);if(this.scroller.most<4&&this.source.last&&i.some(p=>p.from<e*.12)&&i.some(p=>p.to>e*.88))return{from:0,to:e};const r=(p,m)=>{let y=0;const E=p.reduce((b,M)=>b+M.much,0),_=[...p].sort((b,M)=>m(b)-m(M));return m(_.find(b=>(y+=b.much)>E*.02)??_[0])},s=t.filter(p=>p.off);if(s.length){const p=b=>s.some(M=>b.y+b.op.h>M.y-4&&b.y<M.y+M.op.h+4),m=t.filter(b=>!p(b)),y=m.filter(b=>b.text&&b.from<Math.min(...s.map(M=>M.from))-110),[E,_]=y.length?[r(y,b=>b.from),-r(y,b=>-b.to)]:[0,e];if(y.length>3&&Math.abs(E+_-e)/2<e*.1){const b=M=>(M.from>_||M.to<E)&&s.some(S=>M.y>S.y&&M.y<S.y+S.op.h+260);this.row=new Set(t.filter(M=>p(M)||b(M)).map(M=>M.op)),t=m.filter(M=>!b(M))}}const a=t.filter(p=>p.text),o=a.length?-r(a,p=>-p.to)-r(a,p=>p.from):e;this.banner=this.raw.filter(p=>p.kind==="image"&&p.y>this.scroller.height-this.scroller.view&&p.w>o*1.35&&Math.abs(p.x+p.w/2-e/2)<20);for(const p of this.banner){const m=t.findIndex(y=>!y.text&&y.y===p.y&&y.to-y.from>o);m>=0&&t.splice(m,1)}let[l,c]=[r(t,p=>p.from),-r(t,p=>-p.to)];const u=[];let h=null;for(const p of[...t].sort((m,y)=>m.y-y.y||m.from-y.from))p.text?h&&Math.abs(p.y-h.y)<2&&p.from>=h.to-4&&p.from-h.to<h.h*.6?h.to=Math.max(h.to,p.to):u.push(h={from:p.from,to:p.to,y:p.y,h:p.op.h}):u.push(p);for(let p=0;p<3;p++)for(const m of u)m.from<l&&m.to>l+20&&(l=m.from),m.to>c&&m.from<c-20&&(c=m.to);const[d,f]=[l,c],g=p=>p<160||p>this.scroller.height-160?e*.06:4;for(const p of t)p.from<l&&p.from>d-g(p.y)&&(l=p.from),p.to>c&&p.to<f+g(p.y)&&(c=p.to);for(const p of this.raw)p.kind!=="fill"||p.alpha<.5||p.w<160||p.h<160||p.w>e*.5||p.x>=l&&p.x+p.w<=c||p.paint.includes("gradient(")||ji(p.paint,this.background)===ji(this.background,this.background)||t.filter(m=>m.text&&m.from>=p.x&&m.to<=p.x+p.w&&m.y>=p.y&&m.y<=p.y+p.h).length>3&&([l,c]=[Math.min(l,p.x),Math.max(c,p.x+p.w)]);c-l<e*.98&&this.banner.push(...this.raw.filter(p=>p.kind==="image"&&!!p.live&&!this.banner.includes(p)&&p.live.tagName==="CANVAS"&&p.w>e*.95&&p.h<this.scroller.view*.9&&p.y+p.h>this.scroller.height-160&&!a.some(m=>m.y>p.y&&m.y<p.y+p.h)));const v=this.anchor();return{from:Math.max(0,l)-v,to:Math.min(e,c)-v}}stays(e){return e===this.scroller.root||e===lc(this.scroller)?!0:!this.source.first||this.scroller.most>=4&&!this.staged?!1:this.source.last&&this.onScreen?!0:!e.matches(Kr)&&!e.querySelector(`:scope>:is(${Kr})`)}get onScreen(){return this.wholly()}get staged(){return this.scene??=(()=>{const{scroller:e}=this;if(e.inner||e.most<e.view||!this.source.last)return!1;const t=Fe.doc.createTreeWalker(this.scope,1,r=>Ne(r).position==="fixed"||Ne(r).display==="none"?2:1);let i=0;for(let r=t.nextNode(),s=0;r;r=t.nextNode()){if((r.matches("img,video,canvas,svg,iframe")||[...r.childNodes].some(a=>a.nodeType===3&&a.data.trim()))&&!r.matches("script,style,noscript,template")){const{width:a,height:o}=r.getBoundingClientRect();if(a>4&&o>4&&++i>4)return!1}if(++s>4e3)return!1}return[...this.scope.querySelectorAll("*")].some(r=>{if(Ne(r).position!=="fixed")return!1;const{width:s,height:a}=r.getBoundingClientRect();return s>e.width*.9&&a>e.view*.9&&!!r.textContent.trim()})})()}scene;wholly(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(Ne(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,r=>{r.x-=t,r.y+=i},r=>r+i),this.left=t,this.offset.y+=i}each(e,t,i){const r=new Set,s=a=>{!a||r.has(a)||(r.add(a),t(a))};for(const a of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(s(a),a.mover&&(s(a.mover.box),s(a.mover.at??null),a.mover.masks?.forEach(s),a.mover.ride?.slides.forEach(s)),a.clips.forEach(s),a.masks?.forEach(s),a.kind==="text"){s(a.over),a.baseline=i(a.baseline);for(const o of a.lines)o.y=i(o.y)}this.solids.forEach(s),this.links.forEach(s);for(const{box:a}of this.paged)s(a);for(const a of this.cuts)s(a.op),a.cy=a.op.y+a.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(l=>l.lift>=3).map(l=>l.op)),r=this.raw.filter(l=>l.alpha>.1&&l.y<t&&l.y+l.h>e&&(l.kind==="text"||l.h<this.scroller.view*.5||l.kind==="image"&&l.w<this.scroller.width*.9)).map(l=>({top:l.y,bottom:l.y+l.h,title:i.has(l)})).sort((l,c)=>l.top-c.top),s=[];let a=e,o=!1;for(const l of r){const[c,u]=o?[Qr.titleMost,Qr.titleKept]:[Qr.most,Qr.kept];l.top-a>c&&s.push({at:a+u/2,by:l.top-a-u}),l.bottom>a&&([a,o]=[l.bottom,l.title])}return s.length?(this.folded=l=>s.reduce((c,{at:u,by:h})=>c-Math.min(h,Math.max(0,l-u)),l),this.each(this.raw,l=>{const c=this.folded(l.y);l.h=this.folded(l.y+l.h)-c,l.y=c},this.folded),this.folded(t)):t}folded=e=>e;under(){const e=new Map(this.raw.map((a,o)=>[a,o])),t=this.raw.filter(a=>a.kind==="fill"&&!a.mover&&a.w*a.h>4e3&&a.alpha>.9&&!a.turn&&b0(a.paint));if(!t.length)return;const i=(a,o,l,c)=>t.some(u=>{if(e.get(u)<=o||c&&(!u.element||c.contains(u.element)))return!1;let[h,d,f,g]=[u.x,u.y,u.x+u.w,u.y+u.h];for(const m of u.clips)[h,d,f,g]=[Math.max(h,m.x),Math.max(d,m.y),Math.min(f,m.x+m.w),Math.min(g,m.y+m.h)];const v=Math.min(f,a.x+a.w)-Math.max(h,a.x),p=Math.min(g,a.y+a.h)-Math.max(d,a.y);return v>0&&p>0&&v*p>a.w*a.h*l});this.cuts=this.cuts.filter(a=>a.ride||!i(a.op,e.get(a.op)??1/0,.4));const r=new Map;this.raw.forEach((a,o)=>a.element&&!r.has(a.element)&&r.set(a.element,o));const s=new Map(this.solids.map(a=>[a,null]));for(const a of r.keys()){const o=this.solidOf.get(a);o&&s.get(o)===null&&s.set(o,a)}this.solids=this.solids.filter(a=>{const o=s.get(a);return a.ride||!o||!i(a,r.get(o),.85,o)})}level(e,t,i){const r=h=>!!h.ride||h.x>=-1&&h.x+h.w<=e+1&&h.y>=t-1&&h.y+h.h<=i+1;this.links=this.links.map(h=>h.y+h.h>t&&h.y<i?h:{...h,w:0,h:0});const s=Math.min(1.3,Math.max(1,e/820)),a=this.solids.filter(h=>h.kind==="cell"),[o,l]=[Math.min(...a.map(h=>h.lift)),Math.max(...a.map(h=>h.lift))];for(const h of this.solids)h.kind==="cell"&&(h.lift=l-o<.02?0:this.pieces.cell((h.lift-o)/(l-o),h.w)),h.lift*=s;for(const h of this.cuts)h.lift*=s;this.solids=this.solids.filter(h=>h.lift>.3&&r(h));const c=new Set(this.solids),u=h=>{for(;h&&!c.has(h);)h=h.on;return h};for(const h of this.solids){const d=h.on=u(h.on);h.base=d?.top??0,h.top=Math.round((h.base+h.lift)*4)/4,h.cy=d?.cy??h.y+h.h/2,h.delay=d?.delay??h.x/e*.8}this.cuts=this.cuts.filter(h=>h.ride||r(h.op));for(const h of this.cuts)h.on=u(h.on),h.on?Object.assign(h,{cy:h.on.cy,delay:h.on.delay}):h.delay=h.op.x/e*1.1;for(const h of[...this.solids,...this.cuts]){if(!h.ride)continue;const{box:d,ride:f}=h.ride;h.cy=h.ride.on?.cy??d.y+d.h/2,h.delay=h.ride.on?.delay??Math.min(.5,h.delay),"op"in h?f.cuts.push(h):f.solids.push(h)}this.solids=this.solids.filter(h=>!h.ride),this.cuts=this.cuts.filter(h=>!h.ride)}styleOf(e){const t=Ne(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(r,s)=>{if(typeof s=="string"&&s in i)return i[s];if(s==="webkitTextFillColor"&&i.color&&r.webkitTextFillColor===r.color)return i.color;const a=Reflect.get(r,s,r);return typeof a=="function"?a.bind(r):a}}):t}walk(e,t){if(n0(e)||Vr.has(e)||e.matches(d0)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const r=this.mover?null:na(e,i),s=qi.has(e)&&e.matches("header,nav,:has(header,nav)");if((r||this.moving.slides.has(e)&&!s)&&!this.rows.has(e)&&this.slide(e,i,t,r)||(Eg(e)||this.beats(e))&&this.patch(e,i,t))return;const a={...t};(this.moving.idle.has(e)||Sn(e)&&[...this.moving.idle,...this.moving.slides].some(f=>e.contains(f)))&&(a.idle=!0);const o=e.getBoundingClientRect(),l=this.boxOf(o),{position:c}=i;if((c==="sticky"||va.has(e))&&o.height<160&&o.width>200&&!e.childElementCount&&!e.textContent.trim())return;const u=c!=="static",h=c==="absolute"||c==="fixed";u&&c!=="fixed"&&this.scroller.top<8&&o.top<60&&o.bottom>4&&o.height<180&&o.width>this.scroller.width*.6&&qi.set(e,o.top);const d=c==="relative"&&i.transform!=="none"&&qi.has(e)?qi.get(e)-o.top-this.scroller.top:0;if(d>4&&d<=o.height+4){const f=this.offset.y;this.offset.y+=d,this.place(e,i,this.boxOf(o),a,t,u,h),this.offset.y=f;return}if(c==="fixed"&&xa?.hung!==e&&!this.stays(e)){if(this.pinned)return this.place(e,i,l,a,t,u,h);if(this.opens(e,o)){const p=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(o),a,t,u,h),this.pinned=!1,this.offset.y=p;return}const f=o.top+this.tucked(e,o),g=o.width>=16&&o.height>=16&&o.height<=120&&i.pointerEvents!=="none"&&(e.matches("a,button,img,svg")||!!e.querySelector("a,button"))&&o.left>=0&&o.right<=this.scroller.width;if(e.matches(uc)||e.childElementCount<3&&e.querySelector(`:scope>:is(${uc})`)){if(o.width<8||o.height>this.scroller.view*.9)return;const p=this.offset.y;[...Fe.doc.querySelectorAll("[aria-expanded=true]")].some(m=>{for(let y=m;y;y=y.parentElement)if(Ne(y).position==="fixed")return!0;return!1})&&(this.offset.y=0),this.place(e,i,this.boxOf(o),a,t,u,h),this.offset.y=p;return}if(f>60||o.height>180&&!ac.has(e)||o.width<200&&!g||i.visibility==="hidden"||!this.source.first)return;ac.add(e),this.held.push(e);const v=this.offset.y;this.offset.y=this.tucked(e,o),l.y=o.top+this.offset.y,this.place(e,i,l,a,t,u,h),this.offset.y=v;return}this.place(e,i,l,a,t,u,h)}opening(){if(!this.source.first||this.staged)return null;const{scroller:e}=this,t=Fe.doc;if(e.top<8&&!Qn.get(t)){let r=null;for(let a=this.scope.querySelector("h1");a&&a!==t.body;a=a.parentElement)Ne(a).position==="fixed"&&(r=a);const s=r?.getBoundingClientRect();r&&s&&s.height>e.view*.6&&s.width>e.width*.9&&Math.abs(s.top)<8&&!r.closest("dialog,[role=dialog],[aria-modal]")&&!r.contains(this.scroller.root)&&Ne(r).visibility==="visible"&&parseFloat(Ne(r).opacity)>.5&&Qn.set(t,r)}const i=Qn.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening();return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():!1}tucked(e,t){return this.scroller.top<8&&(t.bottom>4||!qi.has(e))&&qi.set(e,t.top),Math.max(0,(qi.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let r=e;r.tagName!=="MAIN";r=r.parentElement){if(r.nextElementSibling&&r.closest("main"))return!1;if(!r.parentElement)break}return!0}place(e,t,i,r,s,a,o){r.element=e;let l=parseFloat(!this.mover&&this.moving.ends.get(e)?.opacity||t.opacity);const c=l<.98&&(Qn.get(Fe.doc)===e||this.arriving(e,t,l,o));if((c||e===this.alone||this.lasting(e,l))&&(l=1),l<.02)return void(Jn.size<400&&Jn.add(e));if(o&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(o&&t.clip.startsWith("rect(")){const[S,x,T,P]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(T-S<=1||x-P<=1)return}r.alpha*=l;const u=hc(t);u&&(r.turn=r.turn?es(r.turn,u):u);const h=c?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;h!=="none"&&(r.filter=`${r.filter} ${h}`.trim()),t.mixBlendMode!=="normal"&&(e.childElementCount&&!Sn(e)&&!r.group?[r.group,r.blend]=[{blend:t.mixBlendMode},""]:r.blend=t.mixBlendMode),o&&(r.clips=r.held);const d=parseInt(t.zIndex),f=a||/flex|grid/.test(e.parentElement?Ne(e.parentElement).display:""),g=f&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||E0(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(a||g){const S=new ei(f&&!Number.isNaN(d)?d:0);(S.z<0?s.context.under:s.context.over).push(S),r.layer=S,g&&(r.context=S)}t.textDecorationLine!=="none"&&t.textDecorationLine?r.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(r.deco=null);const v=r.turn?this.sizeOf(e,t,i,r.turn):i,p=t.visibility==="visible",m=ts(t,v),y=this.linkOf(e,t,i,p);y>=0&&(r.link=y);const E=c||v.w<=0||v.h<=0?[]:this.masksOf(t,v,m,r.turn);E.length&&(r.masks=[...r.masks??[],...E]);const _=this.surface(t,r.behind);if(p&&i.w>2&&i.h>2&&!r.turn&&this.raise(e,t,i,m,r,_),ht(t.backgroundColor)||(r.behind=ji(t.backgroundColor,r.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(r.clips=[...r.clips,{...v,r:hi,turn:r.turn,path:t.clipPath}]),p&&v.w>0&&v.h>0&&e!==Fe.doc.documentElement&&!this.faces.has(e)){const S=e===Fe.doc.body&&!g?this.page.own:r.layer.own.length||!(a||g)?r.layer.flow:r.layer.own,x=t.display==="inline"&&!r.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(T=>T.width>.5):[];if(x.length>1)for(const[T,P]of x.entries()){const[N,L]=[T===0,T===x.length-1],I=m.map((D,k)=>(k===0||k===3?N:L)?D:0);this.paintBox(S,t,this.boxOf(P),I,r,e)}else this.paintBox(S,t,v,m,r,e)}if(!this.mover&&!r.turn&&e!==this.scroller.root){const S=xg(e,t,this.moving.slides);S&&this.rows.set(S.row,S)}const b=e===this.scroller.root||e===lc(this.scroller)?null:this.clipOf(t,v,m,r.turn);if(b&&(r.clips=[...r.clips,b]),(a||u)&&(r.held=r.clips),p&&this.replaced(e,t,v,m,r))return;const M=this.rows.get(e);M&&this.ride(e,t,r,M)||this.inside(e,t,r)}inWindow(e){const{top:t,bottom:i,height:r}=e.getBoundingClientRect(),{view:s}=this.scroller;return Math.min(i,s)-Math.max(t,0)>Math.min(r,s)*.3}lasting(e,t){if(this.inWindow(e))return t>=.95?Zn.set(e,++ec):Zn.delete(e),!1;const i=Zn.get(e);if(t>=.95||!i)return!1;const r=e.getBoundingClientRect();return![...e.parentElement?.children??[]].some(s=>{if(s===e||(Zn.get(s)??0)<i)return!1;const a=s.getBoundingClientRect();return Math.min(a.right,r.right)-Math.max(a.left,r.left)>r.width*.5&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>r.height*.5})}arriving(e,t,i,r){if(this.settings.reveal&&e.matches(this.settings.reveal)||mt(e,"IMG")||mt(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const s=e.style?.opacity;if(r&&this.waits(e)||r&&this.covers(e))return!1;if(s)return t.pointerEvents!=="none"||!r;if(r||this.doubled(e))return!1;const a=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s",{width:o,height:l}=e.getBoundingClientRect(),c=l>200&&o>this.scroller.width*.4;return i<.05&&(a||c)}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName)return!1;const r=i.getBoundingClientRect();return Math.abs(r.left-t.left)+Math.abs(r.top-t.top)+Math.abs(r.width-t.width)+Math.abs(r.height-t.height)<8&&parseFloat(Ne(i).opacity)>.9&&Ne(i).visibility==="visible"})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const r=i.getBoundingClientRect();return r.width>40&&t.left<r.left+8&&t.right>r.right-8&&t.bottom>r.bottom-8&&t.top<r.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const r=Ne(i);if(r.position!=="absolute"||parseFloat(r.opacity)<.3||r.visibility!=="visible"||i.textContent!==e.textContent)return!1;const s=i.getBoundingClientRect();return s.width>=t.width*.9&&s.height>=t.height*.9})}framed(e,t,i,r){let s=null;try{s=e.contentDocument}catch{}if(!s?.defaultView||!s.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const[a,o,l]=[Fe.doc,this.slid,r.layer.flow.length],c=e.getBoundingClientRect(),[u,h]=[c.left+e.clientLeft,c.top+e.clientTop];this.framing=!0,er(s),this.slid={x:o.x-u,y:o.y-h};try{const d=Ne(s.body),f={...t,r:i,turn:null};this.frames.add(f);const g=[...r.clips,f],v={...r,clips:g,held:g,title:0};for(const p of[Ne(s.documentElement).backgroundColor,d.backgroundColor])ht(p)||(r.layer.flow.push({...this.common(t,r),kind:"fill",paint:p,r:i}),v.behind=ji(p,v.behind));this.inside(s.body,d,v)}finally{this.slid=o,this.framing=!1,er(a)}return r.layer.flow.length>l||r.layer.over.length>0}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const r=e.tagName==="DETAILS"&&!e.open,s=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const a=mt(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(s??e).childNodes;for(const o of a)r&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,...t.group&&{group:t.group},idle:t.idle,element:t.element}}sizeOf(e,t,i,r){const s="offsetWidth"in e;let a=s?e.offsetWidth*Ft(e):parseFloat(t.width),o=s?e.offsetHeight*Ft(e):parseFloat(t.height);return(!a||!o)&&([a,o]=[i.w/(Math.hypot(r[0],r[1])||1),i.h/(Math.hypot(r[2],r[3])||1)]),{x:i.x+(i.w-a)/2,y:i.y+(i.h-o)/2,w:a,h:o}}linkOf(e,t,i,r){if(!e.matches(ma)||t.pointerEvents==="none"||!r)return-1;let s=i;for(const a of e.querySelectorAll(":scope > span")){if(Ne(a).position!=="absolute")continue;const o=this.boxOf(a.getBoundingClientRect());o.w*o.h>s.w*s.h&&(s=o)}for(const a of["::before","::after"]){const o=Ne(e,a);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const l=_a(e),c=l&&this.boxOf(l.getBoundingClientRect());c&&c.w*c.h>s.w*s.h&&(s=c)}}return s.w<2||s.h<2?-1:this.links.push({x:s.x,y:s.y,w:s.w,h:s.h,element:e,field:e.matches(p0),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:r}=this.links[t.link];if(r||t.solid?.link===t.link)return 0;const[s,a]=[this.links[t.link],t.solid];return a&&s.w*s.h>a.w*a.h*.8?(a.link<0&&(a.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!ht(e.backgroundColor)&&cc(e.backgroundColor,t)>.008||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),r=["Top","Right","Bottom","Left"].filter(a=>parseFloat(e[`border${a}Width`])>0&&e[`border${a}Style`]!=="none"&&!ht(e[`border${a}Color`])).length,s=e.boxShadow!=="none"&&Qt(e.boxShadow).some(a=>!ht(Zr.exec(a)?.[0]??"")&&S0(a));return{filled:i,lined:r===4,shadow:s}}raise(e,t,i,r,s,a){if(this.mover&&(!this.mover.ride||this.mover.masks))return;const o=this.pieces.title(e,t);if(o&&s.solid?.kind!=="button"&&(s.title=o),a.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,A0(i,t),t.backgroundColor,s.alpha,s);const l=this.pieces.kind(e,t,i,a,s.solid);if(!l||!this.whole(i,s)||/blur/.test(s.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(ma)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(s.layer.z<0||/absolute|fixed/.test(t.position)))return;const[c,u]=l,h=E=>!E.childElementCount&&!E.textContent?.trim()&&!E.matches(ma);if(c==="tile"&&!this.pieces.asked(e)&&h(e)&&[...e.parentElement?.children??[]].filter(h).length>5||c==="image"&&this.seeThrough(e,a.filled)||c==="image"&&s.solid&&Math.abs(s.solid.y-i.y)<7&&Math.abs(s.solid.h-i.h)<14)return;const d=!a.lined&&!a.shadow&&ht(t.backgroundColor),f=c!=="image"&&d?Jr(Qt(t.backgroundImage)[0]):null;if(f&&this.pictures.seeThrough(this.address(f)))return;const g=f?this.address(f):c==="image"&&mt(e,"IMG")&&!a.lined&&!a.shadow?this.address(this.sourceOf(e)):"",v=mt(e,"VIDEO")&&!a.lined&&!a.shadow?this.pictures.filmGround(e):g&&this.pictures.ground(g);if(v&&Lt(s.behind).every((E,_)=>Math.abs(E-v[_])<.035)||c==="card"&&!a.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||c==="card"&&!a.filled&&!a.shadow&&Math.max(...r)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const p=s.clips.filter(E=>!E.path&&!E.turn&&Math.abs(E.x-i.x)<6&&Math.abs(E.y-i.y)<6&&Math.abs(E.w-i.w)<12&&Math.abs(E.h-i.h)<12).map(E=>Math.max(...E.r)),m=Math.min(Math.max(...r,...p),i.w/2,i.h/2),y={...i,r:m,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:c,link:s.link,on:s.solid,element:e};this.solids.push(y),this.solidOf.set(e,y),s.solid=y}ruled(e,t){if(ht(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Lt(t.backgroundColor,"#fff").some((r,s)=>Math.abs(r-Lt(this.background,"#fff")[s])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(r=>{const s=r?.getBoundingClientRect();if(!s?.width)return!1;const a=Math.max(s.left-i.right,i.left-s.right,s.top-i.bottom,i.top-s.bottom);return a>-1.5&&a<2.5})}whole(e,t){if(t.masks)return!1;let[i,r,s,a]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,r,s,a]=[Math.max(i,o.x),Math.max(r,o.y),Math.min(s,o.x+o.w),Math.min(a,o.y+o.h)]);return Math.max(0,s-i)*Math.max(0,a-r)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:Sn(e)?!0:mt(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):mt(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,r){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const s=h=>parseFloat(e[`border${h}Width`])||0,[a,o,l,c]=[s("Top"),s("Right"),s("Bottom"),s("Left")],u={x:t.x+c,y:t.y+a,w:t.w-c-o,h:t.h-a-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(u,{y:u.y-1e4,h:u.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(u,{x:u.x-1e4,w:u.w+2e4}),{...u,r:i.map(h=>Math.max(0,h-Math.max(a,c))),turn:r}}paintBox(e,t,i,r,s,a){const o=this.common(i,s),l=t.boxShadow==="none"?[]:Qt(t.boxShadow).reverse(),c=(h,d)=>{if(h.includes("inset")!==d)return;const f=Zr.exec(h)?.[0]??"",[g=0,v=0,p=0,m=0]=(h.replace(f,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);ht(f)||!g&&!v&&!p&&!m||e.push({...o,kind:"shadow",color:f,r,dx:g,dy:v,blur:p,spread:m,inset:d})};if(l.forEach(h=>c(h,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const h=Qt(t.backgroundImage)[0];h.includes("gradient(")?s.ink={paint:h,box:{...i}}:ht(t.backgroundColor)||(s.ink={paint:t.backgroundColor,box:{...i}})}else{if(!ht(t.backgroundColor)){const h=t,[d,f,g,v]=["Top","Right","Bottom","Left"].map(m=>/^(padding|content)-box$/.test(t.backgroundClip)&&ht(h[`border${m}Color`])&&parseFloat(h[`border${m}Width`])||0),p=d||f||g||v?{x:i.x+v,y:i.y+d,w:Math.max(0,i.w-v-f),h:Math.max(0,i.h-d-g)}:i;e.push({...o,...p,kind:"fill",paint:t.backgroundColor,r:p===i?r:r.map(m=>Math.max(0,m-Math.max(d,v)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,r,o,a)}l.forEach(h=>c(h,!0)),this.borders(e,t,o,r);const u=parseFloat(t.outlineWidth);if(u&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!ht(t.outlineColor)){const h=u+(parseFloat(t.outlineOffset)||0);e.push({...o,...T0(i,h),kind:"ring",color:t.outlineColor,r:r.map(d=>d?d+h:0),width:u})}}masksOf(e,t,i,r){const s=e,a=Qt(e.maskImage||s.webkitMaskImage||"none").filter(h=>h!=="none");if(!a.length)return[];const o={...t,r:i,turn:r},l=(h,d)=>{const f=Qt(h);return f[d%f.length]},c=`${e.maskComposite} ${s.webkitMaskComposite}`;if(a.length>1&&/exclude|subtract|xor/.test(c)){const h=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(s[`padding${d}`])||0)+(parseFloat(s[`border${d}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:h("Top"),r:h("Right"),b:h("Bottom"),l:h("Left")}}]}const u=a.flatMap((h,d)=>{const f={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},g=Jr(h);return g?[{...o,src:this.address(g),fit:f}]:h.includes("gradient(")?[{...o,paint:h,fit:f}]:[]});return/intersect|source-in/.test(c)?u:u.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Fe.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Fe.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,r,s,a){const o=Qt(t.backgroundImage),l=(c,u)=>{const h=Qt(c);return h[u%h.length]};for(let c=o.length-1;c>=0;c--){const u=o[c];if(u==="none")continue;const h={size:l(t.backgroundSize,c),position:l(t.backgroundPosition,c),repeat:l(t.backgroundRepeat,c)},d=l(t.backgroundBlendMode,c),f=d==="normal"?s:{...s,blend:d};l(t.backgroundAttachment,c)==="fixed"&&h.size==="auto"&&(h.size="cover");const g=Jr(u);g?e.push({...f,kind:"image",src:this.address(g),fit:h,r}):u.includes("gradient(")?e.push({...f,kind:"fill",paint:u,r,fit:h}):a&&!this.remarks.includes(`background ${u.slice(0,24)}`)&&this.remarks.push(`background ${u.slice(0,24)}`)}}borders(e,t,i,r){const s=l=>{const[c,u]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:u==="none"||u==="hidden"||ht(c)?0:parseFloat(t[`border${l}Width`]),color:c,style:u}},a=[s("Top"),s("Right"),s("Bottom"),s("Left")],[o]=a;if(a.every(l=>l.width===o.width&&l.color===o.color&&l.style===o.style)&&o.width&&(o.style==="solid"||r.some(l=>l>0)))e.push({...i,kind:"ring",color:o.color,r,width:o.width});else if(a.some(l=>l.width)){const l=c=>parseFloat(t.getPropertyValue(`border-${c}-width`))||0;e.push({...i,kind:"sides",sides:a,...r.some(c=>c>0)&&{round:{r,by:[l("top"),l("right"),l("bottom"),l("left")]}}})}}replaced(e,t,i,r,s){const a=s.layer.flow,o=()=>{const h=p=>parseFloat(t.getPropertyValue(p))||0,[d,f,g,v]=["top","right","bottom","left"].map(p=>h(`border-${p}-width`)+h(`padding-${p}`));return{x:i.x+v,y:i.y+d,w:i.w-v-f,h:i.h-d-g}},l=h=>{a.push(h),this.pieces.stands(e,t,i,s.solid)&&s.alpha>.5&&!s.turn&&this.cut(h,this.pieces.stands(e,t,i,s.solid),s)},c={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(mt(e,"IMG")){const h=this.sourceOf(e),d=o();if(!h||d.w<1||d.h<1)return!0;const f={...this.common(d,s),kind:"image",src:this.address(h),fit:c,r};return this.solidOf.has(e)||!this.pictures.seeThrough(f.src)?a.push(f):l(f),!0}if(Sn(e)){const h=this.cells(e,s),d=o();return d.w>0&&d.h>0&&(h?f=>a.push(f):l)({...this.common(d,s),kind:"image",src:this.drawing(e,d),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:hi}),!0}if(mt(e,"CANVAS")||mt(e,"VIDEO")){const h=mt(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",d={...this.common(o(),s),kind:"image",src:h?this.address(h):"",fit:c,r};return h||(d.live=mt(e,"CANVAS")?Yg(e,this.inWindow(e)):e),a.push(d),!0}const u=i0(e);if(u||mt(e,"IFRAME")){if(!u&&this.framed(e,o(),r,s))return!0;const h=u??e,d=!!u||!s.turn&&s.alpha>.5&&r0(h,i);return a.push({...this.common(d?i:o(),s),kind:"fill",paint:d?"transparent":"rgba(127, 127, 127, 0.18)",r,...d&&{pane:h}}),this.remarks.push(`iframe ${h.src.slice(0,80)}`),!0}return mt(e,"INPUT")||mt(e,"TEXTAREA")||mt(e,"SELECT")?(this.field(e,t,o(),s),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const r=i[Math.floor(i.length/2)].getBoundingClientRect();if(r.width<3||r.width>26||Math.abs(r.width-r.height)>3)return!1;for(const s of i){const a=Ne(s),o=this.boxOf(s.getBoundingClientRect());Math.abs(o.w-r.width)>1||Math.abs(o.h-r.height)>1||this.cell(s,o,a.fill,parseFloat(a.fillOpacity)*parseFloat(a.opacity),t)}return!0}cell(e,t,i,r,s){if(this.mover||s.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const a=cc(i,s.behind)*r;this.solids.push({...t,r:0,lift:a,top:a,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:s.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const r=a=>Lt(a,i.behind).reduce((o,l)=>o+l,0),s=e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&r(e.paint)<r(i.behind));this.cuts.push({op:e,lift:t,low:s,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,r){if(mt(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const b=e.type==="radio",M=b?[50,50,50,50]:[2,2,2,2],S=this.common(i,r);if(e.type==="range")r.layer.flow.push({...S,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const x=(e.type==="checkbox"||b)&&e.checked;r.layer.flow.push({...S,kind:"fill",paint:x?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:M}),r.layer.flow.push({...S,kind:"ring",color:x?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:M,width:1})}return}const s=mt(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,a=!s&&!mt(e,"SELECT"),o=mt(e,"INPUT")&&e.type==="password",l=a?e.placeholder:o?"\u2022".repeat(s.length):s;if(!l)return;const c=bn(l,a?Ne(e,"::placeholder").textTransform:t.textTransform),u=a?Ne(e,"::placeholder").letterSpacing:t.letterSpacing,h=a?Ne(e,"::placeholder").color:t.color,d=a&&parseFloat(Ne(e,"::placeholder").opacity)||1,f=is(t),g=ns(f),v=mt(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),p=ti(c,f,u),m=parseFloat(t.lineHeight)||g.ascent+g.descent,y=mt(e,"TEXTAREA")?i.y+m/2:i.y+i.h/2,E=v||t.textAlign==="center"?i.x+(i.w-p)/2:i.x,_={...i,r:hi,turn:r.turn};r.layer.flow.push({...this.common({x:E,y:y-m/2,w:p,h:m},r),alpha:r.alpha*d,clips:[...r.clips,_],kind:"text",text:c,font:f,paint:h,over:null,spacing:u==="normal"?"0px":u,baseline:y+(g.ascent-g.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const r=t.listStyleType;if(r==="none"||t.visibility!=="visible")return;const s=/^disclosure-(open|closed)$/.exec(r)?.[1],a=Fe.doc.createRange();a.selectNodeContents(e);const o=a.getClientRects()[0];if(!o)return;const l=t.listStylePosition==="inside",c=Ne(e,"::marker"),u=is(c.fontSize?c:t),h=ns(u),d=this.boxOf(e.getBoundingClientRect()),f=[...e.parentElement?.children??[]].filter(x=>x.tagName==="LI").indexOf(e),g=e.parentElement?.start??1,v=e.value||g+f,p=String.fromCharCode(97+(v-1)%26),m=s?s==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${p}.`,"upper-alpha":`${p.toUpperCase()}.`}[r]??(/^["']/.test(r)?r.slice(1,-1):`${v}.`),y=parseFloat(t.fontSize),E=m==="\u2022"||m==="\u25E6"||m==="\u25AA",_=parseFloat(t.lineHeight)||h.ascent+h.descent,b=E?y*.36:ti(m,u),M=this.boxOf(o).y,S=l?this.boxOf(o).x-b-y*(s?.12:.3):d.x-b-y*.3;if(E){const x=h.ascent*2/3,T=(x+1)/4,P=l?this.boxOf(o).x-T*2-8:d.x-x-8,[N,L]=[P+T,M+(o.height-h.ascent-h.descent)/2+(h.ascent-x)*1.5+T];i.layer.flow.push({...this.common({x:N-T,y:L-T,w:T*2,h:T*2},i),kind:"fill",paint:c.color||t.color,r:m==="\u25AA"?hi:[T,T,T,T]});return}i.layer.flow.push({...this.common({x:S,y:M,w:b,h:o.height},i),kind:"text",text:m,font:u,paint:c.color||t.color,over:null,spacing:"0px",baseline:M+(Math.min(_,o.height)-h.ascent-h.descent)/2+h.ascent,lines:[],rtl:!1})}pseudo(e,t,i,r){const s=Ne(e,t),{content:a}=s;if(a==="none"||a==="normal"||s.display==="none"||s.visibility!=="visible")return;let o=parseFloat(s.opacity);if(o<.02)return;const l=[...a.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(B=>B[1].replace(/\\(.)/g,"$1")).join(""),c=Jr(a.split(" / ")[0]),u=is(s),h=ns(u),d=hc(s),f={...r,alpha:r.alpha*o};s.filter!=="none"&&(f.filter=`${f.filter} ${s.filter}`.trim()),s.mixBlendMode!=="normal"&&(f.blend=s.mixBlendMode);const g=B=>parseFloat(B)||0,v={t:g(s.paddingTop)+g(s.borderTopWidth),r:g(s.paddingRight)+g(s.borderRightWidth),b:g(s.paddingBottom)+g(s.borderBottomWidth),l:g(s.paddingLeft)+g(s.borderLeftWidth)},p=parseFloat(s.lineHeight)||h.ascent+h.descent,m=s.boxSizing==="border-box";let y=g(s.width)+(m?0:v.l+v.r),E=g(s.height)+(m?0:v.t+v.b);(s.width==="auto"||s.display==="inline")&&(y=(l?ti(l,u,s.letterSpacing):0)+v.l+v.r),(s.height==="auto"||s.display==="inline")&&(E=(l?p:0)+v.t+v.b);let _,b;const M=s.position==="absolute"||s.position==="fixed";if(M){if(s.position==="fixed")return;const B=_a(e)??Fe.doc.documentElement,re=this.boxOf(B.getBoundingClientRect()),V=Ne(B),Q={x:re.x+g(V.borderLeftWidth),y:re.y+g(V.borderTopWidth)};if(B===Fe.doc.documentElement&&Object.assign(Q,{x:-this.left,y:0}),_=Q.x+g(s.left)+g(s.marginLeft),b=Q.y+g(s.top)+g(s.marginTop),r.turn&&B!==Fe.doc.documentElement){const{offsetWidth:ae=re.w,offsetHeight:Le=re.h}=B,[Se,Be]=[_-re.x+y/2-ae/2,b-re.y+E/2-Le/2],[ke,qe,A,U]=r.turn;_=re.x+re.w/2+ke*Se+A*Be-y/2,b=re.y+re.h/2+qe*Se+U*Be-E/2}}else{const B=this.boxOf(e.getBoundingClientRect()),re={x:B.x+g(i.borderLeftWidth)+g(i.paddingLeft),y:B.y+g(i.borderTopWidth)+g(i.paddingTop)},V={x:B.x+B.w-g(i.borderRightWidth)-g(i.paddingRight),y:B.y+B.h-g(i.borderBottomWidth)-g(i.paddingBottom)},Q=i.display.includes("flex")||i.display.includes("grid"),ae=s.display.startsWith("inline")||Q,Le=Fe.doc.createRange();Le.selectNodeContents(e);const Se=[...Le.getClientRects()].filter($=>$.width>0),Be=t==="::before"?Se[0]:Se.at(-1),ke=Be&&this.boxOf(Be),[qe,A,U,O]=[g(s.marginLeft),g(s.marginRight),g(s.marginTop),g(s.marginBottom)];if(ae&&!(Q&&i.flexDirection.startsWith("column"))){const $=Q?g(i.columnGap):0;ke?_=t==="::before"?ke.x-y-A-$:ke.x+ke.w+qe+$:_=i.textAlign==="center"||Q&&i.justifyContent==="center"?re.x+(V.x-re.x-y)/2:re.x+qe,b=(ke&&!Q?ke.y+ke.h/2:(re.y+V.y)/2)-E/2+(U-O)/2}else _=re.x+qe,b=t==="::before"?re.y+U:V.y-E-O}const S=/matrix(3d)?\(([^)]+)\)/.exec(s.transform);if(S){const B=S[2].split(",").map(Number),[re,V]=S[1]?[B[12],B[13]]:[B[4],B[5]],[Q,ae]=s.transformOrigin.split(" ").map(parseFloat),Le=d??[1,0,0,1],[Se,Be]=[y/2-Q,E/2-ae];_+=re+Q+Le[0]*Se+Le[2]*Be-y/2,b+=V+ae+Le[1]*Se+Le[3]*Be-E/2}if(s.translate&&s.translate!=="none"){const[B,re="0"]=s.translate.split(" "),V=(Q,ae)=>g(Q)*(Q.endsWith("%")?ae/100:1);_+=V(B,y),b+=V(re,E)}d&&(f.turn=f.turn?es(f.turn,d):d);const x={x:_,y:b,w:y,h:E};if(y<=0||E<=0)return;const T=parseInt(s.zIndex),P=M||s.position==="relative"?new ei(Number.isNaN(T)?0:T):null;P&&(P.z<0?r.context.under:r.context.over).push(P),M&&(f.clips=_a(e)===e?r.clips:r.held);const N=P?P.flow:r.layer.flow,L=this.masksOf(s,x,ts(s,x),f.turn);if(L.length&&(f.masks=[...f.masks??[],...L]),this.paintBox(N,s,x,ts(s,x),f,null),c&&N.push({...this.common(x,f),kind:"image",src:this.address(c),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:hi}),!l.trim())return;const I=b+v.t+(E-v.t-v.b)/2,D=ti(l,u,s.letterSpacing),k=y-v.l-v.r,X=_+v.l+(s.textAlign==="center"||/flex|grid/.test(s.display)&&s.justifyContent==="center"?(k-D)/2:0);N.push({...this.common({x:X,y:I-p/2,w:D,h:p},f),kind:"text",text:bn(l,s.textTransform),font:u,paint:ya(s),over:null,spacing:s.letterSpacing==="normal"?"0px":s.letterSpacing,baseline:I+(h.ascent-h.descent)/2,lines:[],rtl:!1})}text(e,t,i,r){const{data:s}=e;if(!s.trim()||i.fontSize==="0px")return;const a=is(i),o=ns(a),l=Fe.doc.createRange(),c=i.letterSpacing==="normal"?"0px":i.letterSpacing,u=r.ink&&ht(ya(i))?r.ink:null,h=u?.paint??ya(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:f}=i,g=parseFloat(d)>0&&!ht(f)?{color:f,width:parseFloat(d)}:void 0;if(ht(h)&&!g)return;const v=parseFloat(i.fontSize),p=i.direction==="rtl",m=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*Ft(t)-(parseFloat(i.paddingRight)||0):1/0;let y=t;for(let x=0;x<3&&y&&!(parseInt(Ne(y).webkitLineClamp)>0);x++)y=y.parentElement;const E=y&&parseInt(Ne(y).webkitLineClamp)>0&&y.scrollHeight>y.clientHeight+2?y.getBoundingClientRect():null,_=(x,T,P)=>{if(r.turn||x.length>24||x.length<2||!/\d/.test(x)||bn(x,i.textTransform)!==x||Math.abs(ti(x,a,c)-P)<Math.max(.6,P*.01))return;const N=[];let L=0;for(const I of x){l.setStart(e,T),l.setEnd(e,T+=I.length);const D=l.getBoundingClientRect();N.length||(L=D.left),N.push(D.left-L+(/\d/.test(I)?(D.width-ti(I,a))/2:0))}return N},b=r.title||r.link<0||v<9?0:this.worded(t,r);let M=null;const S=(x,T,P)=>{const N=this.boxOf(T);let L=N;if(r.turn){const X=ti(bn(x,i.textTransform),a,c),B=o.ascent+o.descent;L={x:N.x+(N.w-X)/2,y:N.y+(N.h-B)/2,w:X,h:B}}const I=L.y+(L.h-o.ascent-o.descent)/2+o.ascent;if(L.x+L.w>m){const X=m-L.x;for(;x&&ti(`${x}\u2026`,a,c)>X;)x=x.slice(0,-1);x+="\u2026",P=void 0,L={...L,w:ti(x,a,c)}}const D={...this.common(L,r),kind:"text",text:bn(x,i.textTransform),font:a,paint:h,over:u?.box??null,stroke:g,spacing:c,baseline:I,...P&&{places:P},lines:R0(r.deco??i,I,v),rtl:p};if(M?.lines.length&&D.lines.length&&Math.abs(M.baseline-I)<1&&L.x>M.x)for(const X of M.lines)X.w=L.x-M.x;M=D,r.layer.flow.push(D);const k=r.title||b;return k&&!r.turn&&!ht(h)&&r.alpha>.4&&this.cut(D,k,r),L.x+L.w<m};for(const x of s.matchAll(/\S+/gu)){l.setStart(e,x.index),l.setEnd(e,x.index+x[0].length);const T=l.getClientRects();if(!T.length)continue;if(E&&T[0].top>E.bottom-3){const I=M;if(!I)break;const D=this.boxOf(E).x+E.width-I.x;let{text:k}=I;for(;k&&ti(`${k}\u2026`,a,c)>D;)k=k.slice(0,-1);Object.assign(I,{text:`${k}\u2026`,w:ti(`${k}\u2026`,a,c),places:void 0});break}if(T.length===1){const[I]=T;if(I.width>0&&!S(x[0],I,_(x[0],x.index,I.width)))break;continue}let P="",N=null,L=x.index;for(const I of x[0]){l.setStart(e,L),l.setEnd(e,L+=I.length);const D=l.getClientRects()[0];if(!D)continue;N&&Math.abs(D.top-N.top)>2&&(S(P,N),P="",N=null),P+=I;const k=N??D;N=new DOMRect(Math.min(k.left,D.left),k.top,Math.max(k.right,D.right)-Math.min(k.left,D.left),k.height)}P&&N&&S(P,N)}}sections(e,t,i,r){const{settings:s}=this;let a=[];const o=A=>{const{y:U}=this.lies(A),O=ga.find($=>$!==A&&$.contains(A));return O?U-this.lies(O).y+this.lies(O.parentElement).y:U},l=A=>{if(!/\p{L}/u.test(A))return"";const U=A.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"").replace(/^[-–—•·|/\\]+\s+|\s+[-–—•·|/\\]+$/g,"").replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu,"$1").trim();if(U.length<=18)return U;const O=U.slice(0,18);return`${(O.lastIndexOf(" ")>7?O.slice(0,O.lastIndexOf(" ")):O).replace(/[\s.,;:…]+$/,"")}\u2026`};if(this.lane&&!s.sections){const A=O=>{const $=[...O.children].find(K=>Bt(K).trim());return $&&!Sn($)?A($):Bt(O)},U=O=>{const $=O.querySelector("h1,h2,h3,h4"),K=[...O.children].find(W=>W.getBoundingClientRect().height<40&&Bt(W).trim());return l(O.getAttribute("aria-label")??(K&&Bt(K))??($&&Mi($))??A(O))};return this.lane.panels.map((O,$)=>({name:U(O)||($?"":"Top"),y:o(O)-30,at:O})).filter(O=>O.name).map(({name:O,y:$,at:K},W,j)=>{const te=this.lies(K),se={x:te.x-t/2,y:te.y+Math.min(te.h/2,150),h:this.solidOf.get(K)?.top??0,pale:Lt(this.background).reduce((le,ce)=>le+ce,0)>1.5},ge=j[W+1]?.y??r;return{name:O,x:0,y:W?$:i,w:t,h:ge-(W?$:i),targets:[se]}})}s.sections&&(a=s.sections.flatMap(({name:A,at:U})=>{const O=Fe.doc.querySelector(U);return O||this.remarks.push(`section "${A}": nothing matches ${U}`),O?[{name:A,y:o(O),at:O}]:[]}));const c=A=>{const U=Ne(A);return A.getBoundingClientRect().height<A.offsetHeight*Ft(A)*.75?!1:A.getClientRects().length&&U.visibility==="visible"&&A.getBoundingClientRect().height>8&&A.getBoundingClientRect().width>4&&!A.closest("nav,footer,dialog,aside")},u=A=>{const U=A.closest('a,button,[role="button"]')??A.querySelector('a,button,[role="button"]');return!U||U.getBoundingClientRect().height>72||Bt(U).trim()!==Bt(A).trim()?!1:[U,...U.querySelectorAll("*")].some(O=>{const[$,K]=[U.getBoundingClientRect(),O.getBoundingClientRect()];if(K.width<$.width*.9||K.height<$.height*.9)return!1;const W=Ne(O);return!ht(W.backgroundColor)||W.backgroundImage!=="none"||W.boxShadow!=="none"||parseFloat(W.borderTopWidth)>0&&parseFloat(W.borderLeftWidth)>0})},h=A=>{const U=[...Fe.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(U.some(A))return U;const O=[...Fe.doc.querySelectorAll('a[href*="#"]')].filter($=>$.getClientRects().length&&$.getBoundingClientRect().height<72&&A($)&&Bt($).trim());for(const $ of O)for(let K=$.parentElement;K&&K!==Fe.doc.body;K=K.parentElement){const W=O.filter(j=>K.contains(j));if(!(new Set(W.map(A)).size<3)){if(W.reduce((j,te)=>j+Bt(te).trim().length,0)>Bt(K).trim().length*.7)return W;break}}return U},d=(A,U)=>{const[O,$]=[A.getBoundingClientRect(),U.getBoundingClientRect()];return O.top>$.top-8&&O.bottom<$.bottom+8&&(O.right<=$.left+4||O.left>=$.right-4)},f=A=>{const U=parseFloat(Ne(A).fontSize);return U<22&&A.getBoundingClientRect().height>U*2.2&&Bt(A).trim().length>60};let g=[...e.querySelectorAll("h1,h2")].filter(A=>c(A)&&!u(A)&&!f(A));g=g.filter(A=>{const U=A.getBoundingClientRect();return!g.some(O=>{if(O===A||O.getBoundingClientRect().left>U.left-60||O.getBoundingClientRect().top>U.top+8)return!1;let $=O;for(;$.parentElement&&!$.parentElement.contains(A);)$=$.parentElement;const K=$.getBoundingClientRect();return $!==O&&K.right<=U.left+4&&K.bottom>U.bottom+this.scroller.view*.6&&K.width>U.width*1.2})});const v=A=>{for(let U=A.parentElement,O=0;U&&U!==e&&O<6;U=U.parentElement,O++){const $=U.getAttribute("class"),K=[...U.parentElement?.children??[]].filter(te=>te.tagName===U.tagName&&te.getAttribute("class")===$&&te.querySelector(A.tagName));if(K.length<2)continue;const W=U.getBoundingClientRect();if(A.closest("article,li,a,figure")&&K.some(te=>te!==U&&Math.abs(te.getBoundingClientRect().top-W.top)<8&&W.width>0))return!0;const j=Ne(U);return K.length>2&&[j.borderLeftWidth,j.borderTopWidth,j.borderBottomWidth].every(te=>parseFloat(te)>0)&&!ht(j.borderLeftColor)&&W.height<this.scroller.view*.6}return!1},p=A=>{if(A.matches("h1"))return!1;const U=[...A.parentElement?.children??[]].find($=>$.matches("h1")&&$.getClientRects().length),O=U?A.getBoundingClientRect().top-U.getBoundingClientRect().bottom:-1;return!!U&&O>-8&&O<60};g.filter(A=>!v(A)).length>1&&(g=g.filter(A=>!v(A))),g=g.filter(A=>!p(A));const m=[...e.querySelectorAll("h3,h4,h5,h6")].filter(A=>c(A)&&!u(A)),y=A=>{const U=A.length<3,O=j=>j.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim()||null,$=j=>{let te=j.parentElement;for(;te?.parentElement&&te.childElementCount===1;)te=te.parentElement;return te},K=new Set(A.flatMap(({at:j})=>(j?.closest("section")?$(j.closest("section")):null)??[]));let W=[...e.querySelectorAll("section,[id]")].flatMap(j=>{const te=j.getBoundingClientRect();if(te.height<100||te.width<200||g.some(we=>j.contains(we))||j.closest("nav,footer,aside,dialog,header")||!j.matches("section")&&te.height<240)return[];const se=[...j.querySelectorAll("*")].filter(we=>[...we.childNodes].some(F=>F.nodeType===3&&F.data.trim())).map(we=>({at:we,box:we.getBoundingClientRect()})).filter(({at:we,box:F})=>F.height>6&&F.width>6&&F.left<this.scroller.width&&Ne(we).visibility==="visible"),ge=Math.min(...se.map(we=>we.box.top)),le=se.filter(we=>we.box.top<ge+40).sort((we,F)=>we.box.left-F.box.left)[0];if(!le||ge>te.top+140)return[];const ce=le.at.closest("a,button,li,label,[role=tab]");for(let we=le.at;we&&we!==j&&we.getBoundingClientRect().height<48;we=we.parentElement)O(we)&&(le.at=we);for(;le.at.parentElement!==j&&j.contains(le.at.parentElement)&&le.at.parentElement.getBoundingClientRect().height<48&&(O(le.at.parentElement)||Bt(le.at.parentElement).trim().length<=30);)le.at=le.at.parentElement;const fe=O(le.at)??Mi(le.at),[pe,Ce]=[fe.trim(),l(fe)];return!Ce||pe.length>30||le.box.height>48||le.box.left>Math.min(...se.map(we=>we.box.left))+60||ce&&j.contains(ce)&&!(ce.matches("a")&&j.matches("section"))?[]:[{name:Ce,y:o(j)-24,at:j}]});return W=W.filter((j,te)=>!W.some((se,ge)=>ge<te&&(Math.abs(se.y-j.y)<90||se.name===j.name&&se.at.contains(j.at)))&&!A.some(se=>Math.abs(se.y-j.y)<90)),new Set(W.map(j=>j.name)).size<W.length?[]:W.length>2&&(U||W.length>=A.length-1)?W:W.filter(j=>j.at.matches("section")&&K.has($(j.at)))};if(!s.sections){const A=new Set,U=W=>W.pathname===Fe.doc.location.pathname&&W.hash.length>1?Fe.doc.getElementById(decodeURIComponent(W.hash.slice(1))):null;for(const W of h(U)){const j=U(W);if(!j||A.has(j)||!e.contains(j)||!j.getClientRects().length||j.getBoundingClientRect().height<4&&!j.textContent.trim()&&![...g,...e.querySelectorAll("h3,h4,section,article")].some(le=>le.getClientRects().length&&o(le)>o(j)-8&&o(le)<o(j)+240))continue;A.add(j);const te=j.contains(e)||j.getBoundingClientRect().height>this.scroller.height*.8,se=te&&e.querySelector("h1"),ge=te?se&&Bt(se).trim().length<=18&&l(Mi(se))||"Top":l(Mi(W));ge&&a.push({name:ge,y:o(j),at:j})}if(a.length>=3){const W=new Set([...A].map(j=>(j.matches("h1,h2")?j:j.querySelector("h1,h2"))?.tagName));for(const j of g){const te=o(j)-24,se=l(Mi(j));se&&W.has(j.tagName)&&![...A].some(ge=>ge.contains(j)||j.contains(ge)||d(j,ge))&&!a.some(ge=>Math.abs(ge.y-te)<90)&&a.push({name:se,y:te,at:j})}}else{a=g.map(se=>({name:l(Mi(se)),y:o(se)-24,at:se})).filter(se=>se.name),a.length<3&&a.push(...y(a));let W=[];const j=se=>se.length?se[se.length-1].y-se[0].y+1:0,te=[];for(const se of a.length>2?[]:["H3","H4","H5","H6"]){const ge=m.filter(ce=>ce.tagName===se),le=[];for(const ce of ge.sort((fe,pe)=>o(fe)-o(pe))){const fe=l(Mi(ce));fe&&(!le.length||o(ce)-24-le[le.length-1].y>60)&&le.push({name:fe,y:o(ce)-24,at:ce})}!le.length||ge.length/le.length>2||new Set(le.map(ce=>ce.name)).size<le.length||(a.length+te.length<3&&te.push(...le.filter(ce=>parseFloat(Ne(ce.at).fontSize)>=19&&!te.some(fe=>Math.abs(fe.y-ce.y)<90))),j(le)>j(W)*1.3&&(W=le))}a.push(...(te.length?te:W).filter(se=>!a.some(ge=>Math.abs(ge.y-se.y)<90)))}const O=a.flatMap(({at:W})=>W?[W.matches("h1,h2,h3,h4,h5,h6")?W:W.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter(W=>W!==null&&!W.matches("h1"));if(O.length){const W=(ce,fe)=>{const[pe,Ce]=[ce.getBoundingClientRect(),fe.getBoundingClientRect()];return Math.abs(o(ce)-o(fe))<90&&(pe.right<=Ce.left+4||pe.left>=Ce.right-4)},j=ce=>parseFloat(Ne(ce).fontSize)*Ft(ce),te=O.map(j).sort((ce,fe)=>ce-fe)[Math.floor(O.length/2)],se=[...g,...m].filter(ce=>!O.includes(ce)&&!ce.matches("h1")&&j(ce)>=Math.max(20,te*.72)&&!ce.closest("li,a,button,figure,table")&&!v(ce)&&!g.some(fe=>fe.matches("h1")&&W(fe,ce))).sort((ce,fe)=>o(ce)-o(fe)),ge=se.filter(ce=>!se.some(fe=>fe!==ce&&Math.abs(o(fe)-o(ce))<60)),le=[...a.map(ce=>ce.y+24),...ge.map(o),r].sort((ce,fe)=>ce-fe);for(const ce of ge){const fe=o(ce),pe=l(Mi(ce)),Ce=le.find(it=>it>fe+1)??r;if(!pe||Ce-fe<260||a.some(it=>Math.abs(it.y+24-fe)<200))continue;const we=O.filter(it=>o(it)<fe).sort((it,Ge)=>o(Ge)-o(it))[0];let F=we??null;for(;F?.parentElement&&!O.some(it=>it!==we&&F.parentElement.contains(it));)F=F.parentElement;F?.contains(ce)&&j(ce)<te*.95||a.push({name:pe,y:fe-24,at:ce})}}{const W=a.length<3,j=a.flatMap(({at:te})=>te?[te.closest("section")??te]:[]);for(const te of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const se=te.getBoundingClientRect(),ge=te.getAttribute("aria-labelledby"),le=l(te.getAttribute("aria-label")??(ge&&Fe.doc.getElementById(ge.split(" ")[0])?.textContent)??"");if(!le||se.height<60||se.width<200||Ne(te).visibility!=="visible"||g.some(fe=>te.contains(fe))||!W&&(se.height<160||j.some(fe=>fe.contains(te)||te.contains(fe))||te.closest("nav,footer,aside,dialog,[role=dialog]")||!j.some(fe=>fe.matches("section")&&(fe.parentElement===te.parentElement||fe.parentElement===te.parentElement?.parentElement)))||te.querySelector("section[aria-label],section[aria-labelledby]"))continue;const ce=o(te)-24;a.some(fe=>Math.abs(fe.y-ce)<90)||a.push({name:le,y:ce,at:te})}}a.length>=3&&a.push(...y(a)),a.sort((W,j)=>W.y-j.y),a=a.filter((W,j)=>j===0||W.y-a[j-1].y>(a[j-1].at?.matches("h1")?90:60)),a=a.filter(W=>W.y>=i-40&&W.y<r);const $=W=>(a[W+1]?.y??r)-a[W].y,K=new Map;if(a.forEach((W,j)=>{const te=K.get(W.name);(te===void 0||a[te].y-i<this.scroller.view&&$(j)>$(te)*1.5)&&K.set(W.name,j)}),a=a.filter((W,j)=>K.get(W.name)===j),this.staged?a=[{name:e.querySelector("h1")&&l(Mi(e.querySelector("h1")))||"Top",y:i}]:this.source.name&&!(this.source.first&&this.source.last)?a=[{name:this.source.name,y:i}]:(!a.length||a[0].y-i>500||a[0].y-i>100&&!a[0].at?.matches("h1")&&!a[0].at?.querySelector("h1"))&&a.unshift({name:this.source.name??"Top",y:i}),a.length>16){const W=(a.length-1)/15;a=Array.from({length:16},(j,te)=>a[Math.round(te*W)])}}const E=a[0]?.at;if(!s.sections&&E?.matches("h1")&&!a.some(A=>A.name==="Top")){const A=Fe.doc.createRange();([...E.querySelectorAll("svg,img")].some(U=>{const O=U.getBoundingClientRect(),$=Fe.doc.createTreeWalker(E,4);for(;$.nextNode();){const K=$.currentNode;if(!/^\p{Ll}/u.test(K.data))continue;A.setStart(K,0),A.setEnd(K,1);const W=A.getBoundingClientRect();if(Math.abs(W.left-O.right)<4&&W.top<O.bottom&&W.bottom>O.top)return!0}return!1})||/^\p{Ll}\S*\s+\S+[\s…]/u.test(a[0].name))&&(a[0].name="Top")}a.sort((A,U)=>A.y-U.y);const _=A=>!this.outside.has(A)&&A.clips.every(U=>A.y+A.h/2>U.y&&A.y+A.h/2<U.y+U.h&&A.x+A.w>U.x&&A.x<U.x+U.w),b=[...this.raw,...this.cuts.map(A=>A.op)].filter(A=>A.kind==="text"&&A.alpha>.2&&_(A)),M=new Map(this.cuts.map(A=>[A.op,A.lift])),S=(A,U)=>A.x+A.w>U.x-2&&A.x<U.x+U.w+2&&A.y+A.h/2>U.y&&A.y+A.h/2<U.y+U.h,x=A=>A.reduce((U,O)=>!U||O.y+O.h/2<U.y||O.x<U.x&&O.y<U.y+U.h/2?O:U,null),T=[...b.map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:M.get(A)??0,solid:!1})),...this.raw.filter(A=>A.kind!=="text"&&A.kind!=="shadow"&&A.alpha>.2&&_(A)&&A.w>3&&A.h>3&&Math.max(A.w,A.h)<(A.kind==="image"?240:48)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:0,solid:!1})),...this.cuts.filter(A=>A.op.kind==="image"&&!A.on&&!this.outside.has(A.op)&&(A.op.w>=48||A.op.h>=48)).map(({op:A,lift:U})=>({x:A.x,y:A.y,w:A.w,h:A.h,top:U,solid:!0})),...this.solids.filter(A=>!A.on&&!this.outside.has(A)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:A.top,solid:!0})),...this.raw.filter(A=>A.kind==="fill"&&A.pane&&_(A)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:0,solid:!0}))],P=new Map([...new Map(this.paged.map(A=>[Object.values(A.box).join(),A.box])).values()].map(A=>{const U=this.solids.find($=>!$.on&&$.x<A.x+8&&$.y<A.y+8&&$.x+$.w>A.x+A.w-8&&$.y+$.h>A.y+A.h-8),O=U&&T.find($=>$.solid&&$.x===U.x&&$.y===U.y&&$.w===U.w)||{x:A.x,y:A.y,w:A.w,h:A.h,top:U?.top??0,solid:!0};return T.includes(O)||T.push(O),[O,A]})),N=(A,U)=>{const O=(j,te)=>Lt(j,te).reduce((se,ge)=>se+ge,0)>1.5;let $=this.background,K=!1;for(const j of this.raw)j.kind!=="fill"&&j.kind!=="image"||j.alpha<.6||j.turn||j.w<60||j.h<30||j.x>A||j.x+j.w<A||j.y>U||j.y+j.h<U||j.clips.some(te=>A<te.x||A>te.x+te.w||U<te.y||U>te.y+te.h)||(j.kind==="image"?K=!0:j.paint.includes("gradient(")?[$,K]=[ji(Zr.exec(j.paint)?.[0]??$,$),!1]:[$,K]=[ji(j.paint,$),K&&Lt(j.paint,"#000").join()!==Lt(j.paint,"#fff").join()]);if(!K)return O($,"#fff");const W=b.reduce((j,te)=>Math.abs(te.y+te.h/2-U)<60&&te.x>A-20&&(!j||te.x<j.x)?te:j,null);return W?.kind==="text"&&!W.paint.includes("gradient(")?!O(W.paint,$):O($,"#fff")},L=A=>{const U=A.y+Math.min(A.h/2,150);let O=A;for(const $ of T)$.x<O.x-1&&$.y+2<U&&$.y+$.h-2>U&&(O=$);return{x:O.x-(O.solid?0:10)-t/2,y:U,h:O.top/(O.solid?1:2),pale:N(O.x-14,U)}},I=A=>A.reduce((U,O)=>!U||O.x<U.x?O:U,null),D=(A,U)=>A.x+A.w/2>U.x-4&&A.x+A.w/2<U.x+U.w+4&&A.y+A.h/2>U.y&&A.y+A.h/2<U.y+U.h,k=(A,U=[])=>{const O=T.filter(j=>D(j,A)&&!U.some(te=>D(j,te))),$=O.reduce((j,te)=>!j||te.y+te.h/2<j.y?te:j,null);if(!$)return null;const K=I(O.filter(j=>j.y<$.y+$.h&&j.y+j.h>$.y)),W=O.find(j=>P.has(j))??I(O.filter(j=>j.solid));return W&&P.has(W)?L(W):L(W&&W.x<K.x-6?W:K)},X=A=>this.lies(A),B=A=>!A.getClientRects().length&&Ne(A).display==="contents",re=A=>{const U=[...A.children];return U.filter(B).length>2?U.flatMap(O=>B(O)?[...O.children]:[O]):U},V=(A,U,O)=>{const $=new Map,K=new Set,W=re(A);for(const le of W){if(le.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||A.matches("pre,code")||!le.getClientRects().length)continue;const ce=X(le);if(ce.h<12||ce.w<60||ce.y<U||ce.y+ce.h>O+30)continue;const fe=`${le.tagName} ${A.matches("ul,ol,dl")?"":le.getAttribute("class")??""}`;if(!T.some(pe=>D(pe,ce))){ce.h>80&&le.textContent.trim()&&K.add(fe);continue}$.set(fe,[...$.get(fe)??[],ce])}const j=W.filter(le=>le.getClientRects().length),te=j[0]?.querySelector("h2,h3,h4,h5,h6")?.tagName;if(j.length>2&&$.size>1&&te&&Ne(A).display.includes("grid")&&j.every(le=>le.tagName===j[0].tagName&&le.querySelectorAll(te).length===1)){const le=[...$.values()].flat();$.clear(),$.set("",le)}const se=[...$].filter(([,le])=>le.length===1);for(const[le,[ce]]of se){const fe=se.find(([pe,[Ce]])=>pe!==le&&$.has(pe)&&pe.split(" ")[0]===le.split(" ")[0]&&Math.abs(Ce.x-ce.x)<6&&Math.abs(Ce.w-ce.w)<6&&Math.abs(Ce.h-ce.h)<ce.h*.3);fe&&($.get(fe[0]).push(...$.get(le)),$.delete(le))}const ge=[];for(const[le,ce]of $){const fe=[];for(const pe of ce.sort((Ce,we)=>Ce.y-we.y||Ce.x-we.x)){const Ce=fe[fe.length-1];Ce&&pe.y<Ce.y+Ce.h-4?pe.x<Ce.x&&(fe[fe.length-1]=pe):fe.push(pe)}(fe.length>1||K.has(le)&&fe[0].h>80)&&Math.max(...fe.map(pe=>pe.x))-Math.min(...fe.map(pe=>pe.x))<40&&ge.push(fe)}return ge.length?ge:W.flatMap(le=>{if(le.matches("nav,footer,dialog,aside,svg,pre")||!le.getClientRects().length&&!B(le))return[];if(B(le))return V(le,U,O);const ce=X(le);return ce.y+ce.h<U||ce.y>O?[]:V(le,U,O)})},Q=A=>!g.some(U=>o(U)>o(A)-90&&o(U)<o(A)+200&&!d(U,A)),ae=(A,U,O)=>{const $=X(A);let K=A;for(;K.parentElement&&K.parentElement!==e&&e.contains(K.parentElement)&&X(K.parentElement).x>$.x-40;)K=K.parentElement;const W=X(K);if(K===A||W.x<t*.16||Math.min(O,W.y+W.h)-$.y<(O-U)*.5)return null;const j=T.filter(pe=>pe.x+pe.w<W.x+4&&pe.y<O&&pe.y+pe.h>U),te=this.raw.some(pe=>pe.kind==="image"&&pe.alpha>.5&&pe.w>200&&pe.h>160&&pe.x+pe.w<W.x+40&&pe.y<O-60&&pe.y+pe.h>$.y+60);if(!te&&!j.some(pe=>pe.w>60||pe.solid))return null;const se=$.y+$.h-2,ge=pe=>Math.abs(pe[0].x-$.x)<t*.2,le=[...new Set([...K.querySelectorAll("p")].map(pe=>pe.parentElement))].map(pe=>re(pe).filter(Ce=>Ce.matches("p")).map(X).filter(Ce=>Ce.h>12&&Ce.h<90&&Ce.y>se&&Ce.y+Ce.h<O)).filter(pe=>te&&pe.length>2),ce=[...V(K,se,O).filter(ge),...le.filter(ge)].sort((pe,Ce)=>Ce.length-pe.length)[0];if(!ce){const pe=T.filter(we=>we.y>=se&&we.y+we.h<=O&&D(we,W)).sort((we,F)=>we.y-F.y||we.x-F.x)[0];if(!pe)return null;const Ce=pe.y+Math.min(pe.h/2,150);return{to:[{x:pe.x-(pe.solid?0:10)-t/2,y:Ce,h:pe.top/(pe.solid?1:2),pale:N(pe.x-14,Ce)}],x:W.x,points:!1}}const fe=ce.flatMap(pe=>{const Ce=T.filter(Ge=>D(Ge,pe)),we=I(Ce.filter(Ge=>Ge.solid&&Ge.h>pe.h*.4))??I(Ce);if(!we)return[];const F=we.y+Math.min(we.h/2,150),it=Ge=>!j.some(C=>C.h<60&&C.y-5<Ge&&C.y+C.h+5>Ge);for(let Ge=0;Ge<Math.max(we.h,pe.h);Ge+=3)for(const C of[F+Ge,F-Ge]){const w=I(Ce.filter(z=>z.y<C&&z.y+z.h>C));if(C>pe.y&&C<pe.y+pe.h&&w&&it(C))return[{x:w.x-(w.solid?0:10)-t/2,y:C,h:w.top/(w.solid?1:2),pale:N(w.x-14,C)}]}return[]});return fe.length?{to:rs(fe),x:W.x,points:le.includes(ce)}:null},Le=(A,U)=>{const O=this.solids.filter(se=>se.kind!=="image"&&se.element!==A&&se.element.contains(A)&&se.w<t*.6&&se.h>90&&se.y+se.h<=U+30).sort((se,ge)=>se.w*se.h-ge.w*ge.h)[0];if(!O)return null;let $=O.element;for(;$&&$!==e&&Ne($).position!=="absolute";)$=$.parentElement;const K=T.filter(se=>se.x<O.x-8&&se.y+se.h>O.y&&se.y<O.y+O.h);if(!$||$===e||!K.length)return null;const W=O.y+Math.min(O.h/2,150),j=se=>Math.min(20,...K.map(ge=>Math.max(ge.y-se,se-ge.y-ge.h)));let te=W;for(let se=0;se<O.h/2-12;se+=3)for(const ge of[W+se,W-se])ge>O.y+12&&ge<O.y+O.h-12&&j(ge)>j(te)+2&&(te=ge);return[{x:O.x-t/2,y:te,h:O.top,pale:N(O.x-14,te)}]},Se=[...new Set([...this.held,...Fe.doc.querySelectorAll("nav,header,[role=navigation]")])].flatMap(A=>{if(!A.isConnected||A.ownerDocument!==Fe.doc||!A.getClientRects().length||A.querySelector("h1"))return[];const U=X(A);return U.y<120&&U.h<160?[U]:[]}),Be=(A,U,O,$)=>{const K=ke(A,U,O,$),W=$?null:A&&(A.matches("h1,h2,h3,h4,h5,h6")?A:A.querySelector("h1,h2,h3,h4,h5,h6")),j=W&&Le(W,O);if(j)return j;const te=W&&ae(W,U,O);return te&&(te.points||K.some(se=>se.x+t/2<te.x-20))?te.to:K},ke=(A,U,O,$)=>{const K=A&&(A.matches("h1,h2,h3,h4,h5,h6")?A:A.querySelector("h1,h2,h3,h4,h5,h6")),W=g.filter(C=>o(C)>U-30&&o(C)<O).sort((C,w)=>o(C)-o(w)),j=K?[K]:A&&!A.contains(e)&&Q(A)?[]:[W.find(C=>C.matches("h1")),...W].filter(C=>C!==void 0);let te=null,se=null;for(const C of j)if(te=x(b.filter(w=>S(w,X(C)))),te){se=C;break}if($&&te&&se?.matches("h1")&&(a.length>1||O-U<this.scroller.view*2))return[L({...te,top:M.get(te)??0,solid:!1})];const ge=te?te.y+te.h:U,le=V(e,ge-2,O),ce=Math.max(1,Math.max(...T.filter(C=>C.y>=ge-2&&C.y+C.h<=O).map(C=>C.y+C.h),ge)-ge);for(const C of[...le]){const[w,z]=[C[0],C[C.length-1]];le.some(Y=>Y!==C&&Y.every(ie=>ie.w<t*.3&&ie.h<130)&&w.w>Y[0].w*1.5&&Y[0].x+Math.max(...Y.map(ie=>ie.w))<=w.x+8&&Y[0].y<z.y+z.h&&Y[Y.length-1].y+Y[Y.length-1].h>w.y)&&le.splice(le.indexOf(C),1)}const fe=C=>C[C.length-1].y+C[C.length-1].h-C[0].y,pe=Math.min(...T.filter(C=>C.y>=ge-2&&C.y+C.h<=O).map(C=>C.x)),Ce=C=>C.x+t/2<pe+t*.2,we=le.filter(C=>fe(C)>ce*.2).flatMap(C=>{const w=C.flatMap(z=>k(z)??[]);return w.filter(Ce).length>1?w.filter(z=>Ce(z)||z.x+t/2<pe+t*.35):w.filter(Ce)}),F=K||!A||!Q(A)?null:le.filter(C=>fe(C)>ce*.2).map(C=>C.flatMap(w=>{const z=T.some(Y=>Y.solid&&Y.h>120&&D(Y,w))?k(w):null;return z&&z.x+t/2>w.x-20?[z]:[]})).find(C=>C.length>2&&C.length>we.length);if(F)return rs(F);if(!we.length&&te){const C=le.filter(w=>w.length>2&&fe(w)>ce*.3&&Math.abs(w[0].x-te.x)<t*.06).flat().flatMap(w=>{const z=k(w);return z&&z.x+t/2>w.x-20?[z]:[]});if(C.length>2)return rs(C)}if(!we.length){const C=this.raw.find(w=>w.kind==="image"&&w.w>t*.4&&w.h>120&&w.x<t*.2&&w.y>=ge-2&&w.y+w.h<=O+30);if(C)return[{x:C.x-4-t/2,y:C.y+C.h/2,h:0,pale:N(C.x-14,C.y+C.h/2)}]}if(we.length){const C=le.filter(w=>fe(w)>ce*.2).flat();for(const w of this.raw){if(w.kind!=="image"||w.w<t*.35||w.w>t*.9||w.x<2||w.h<200||w.alpha<.5||w.x>pe+t*.2||w.y<ge-2||w.y+w.h>O+30)continue;const z=T.some(ie=>ie.x<w.x-2&&ie.y<w.y+w.h&&ie.y+ie.h>w.y)||we.some(ie=>ie.y>w.y-12&&ie.y<w.y+w.h+12),Y=w.y+Math.min(w.h/2,150);!z&&!C.some(ie=>D(w,ie))&&we.push({x:w.x-4-t/2,y:Y,h:0,pale:N(w.x-14,Y)})}}const it=we.length?null:T.filter(C=>C.solid&&C.w>t*.15&&C.h>90&&C.y>=ge-2&&C.y+C.h<=O+30).sort((C,w)=>C.y-w.y||C.x-w.x)[0],Ge=we.length?we:[it?L(it):k({x:0,y:ge-2,w:t,h:O-ge},Se.filter(C=>C.y+C.h>ge))??k({x:0,y:ge-2,w:t,h:O-ge})].filter(C=>C!==null);if($&&te&&se?.matches("h1")&&Ge.length>40)return[L({...te,top:M.get(te)??0,solid:!1})];if(!Ge.length){const C=this.raw.filter(w=>(w.kind==="image"||w.mover)&&w.alpha>.2&&w.y>=ge-30&&w.y+w.h<=O+60&&w.x<t*.6&&w.w*w.h>6e3).sort((w,z)=>z.w*z.h-w.w*w.h)[0];if(C){const[w,z]=[Math.max(0,C.x,...C.clips.filter(Y=>!Y.turn).map(Y=>Y.x)),C.y+Math.min(C.h/2,150)];return[{x:w-4-t/2,y:z,h:0,pale:N(w-14,z)}]}if(te)return[L({...te,top:M.get(te)??0,solid:!1})]}return rs(Ge)},qe=[...e.querySelectorAll("footer")].filter(A=>A.getClientRects().length&&!A.closest("article,li,blockquote")&&o(A)+A.getBoundingClientRect().height>r-300).map(o).sort((A,U)=>U-A)[0]??r;return a.map(({name:A,y:U,at:O},$)=>{const K=$===0?i:Math.max(i,U),W=a[$+1]?.y??r,j=$===a.length-1&&qe>K+120&&qe<W&&!(O&&O.closest("footer"))?qe-4:W;return{name:A,x:0,y:K,w:t,h:W-K,targets:Be(O,K,j,this.source.first&&$===0)}})}notes(e,t){const{names:i}=this.settings,r=[],s=(a,o,l,c)=>{const u=(o??"").replace(/\s+/g," ").trim();if(!u||u.length>28||r.length>=40)return;const h=a.x+a.w/2<t/2-20?-1:1,d=h<0?a.x:a.x+a.w;(h<0?d>t*.2:d<t*.8)||r.some(f=>f.side===h&&Math.abs(f.y-a.y)<40)||r.push({text:u,x:d-t/2,y:a.y,h:c,side:h,link:l})};if(i){for(const a of e.querySelectorAll(i.at)){const o=this.solidOf.get(a),l=o&&this.solids.includes(o)?o:null,c=this.links.findIndex(u=>a.contains(u.element)||u.element.contains(a));s(l??this.boxOf(a.getBoundingClientRect()),(a.querySelector(i.name)??a).textContent,c,l?.top??0)}return r}for(const a of this.solids){if(a.kind!=="image"||a.w<140||a.w>t*.62)continue;let o=a.element.parentElement;for(let u=0;u<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");u++)o=o.parentElement;const l=o?.querySelectorAll("h2,h3,h4,h5,h6");if(!o||l?.length!==1)continue;const c=l[0].textContent;this.solids.filter(u=>u!==a&&u.kind==="image"&&!u.on&&o.contains(u.element)&&u.w>a.w*.6).length>1||s(a,c,a.link>=0?a.link:this.links.findIndex(u=>o.contains(u.element)),a.top)}return r.filter(a=>r.every(o=>o===a||o.text!==a.text))}}const b0=n=>!/gradient\(|url\(/.test(n)&&!ht(n)&&Lt(n,"#000").every((e,t)=>Math.abs(e-Lt(n,"#fff")[t])<.06),ji=(n,e)=>`rgb(${Lt(n,e).map(t=>Math.round(t*255)).join(", ")})`;function Bt(n){const e=Fe.doc.createTreeWalker(n,4),t=Fe.doc.createRange();let i="",r=null;for(;e.nextNode();){const s=e.currentNode;if(!s.data.trim()){i+=" ";continue}t.selectNodeContents(s);const a=t.getBoundingClientRect();r&&(a.left-r.right>2||a.top>=r.bottom-2||a.left<r.right-4&&a.top>r.top+r.height*.4)&&(i+=" "),i+=s.data,r=a}return i}const Mi=n=>bn(Bt(n),Ne(n).textTransform==="capitalize"?"capitalize":"none");function S0(n){const[,,e=0,t=0]=n.replace(Zr,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function cc(n,e){const[t,i]=[Lt(n,e),Lt(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const E0=n=>n.position==="fixed"||n.position==="sticky"||/transform|opacity/.test(n.willChange)||n.perspective!=="none",T0=(n,e)=>({x:n.x-e,y:n.y-e,w:n.w+e*2,h:n.h+e*2}),es=(n,e)=>[n[0]*e[0]+n[2]*e[1],n[1]*e[0]+n[3]*e[1],n[0]*e[2]+n[2]*e[3],n[1]*e[2]+n[3]*e[3]];function hc(n){let e=[1,0,0,1];if(n.rotate&&n.rotate!=="none"){const i=parseFloat(n.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(n.scale&&n.scale!=="none"){const[i,r=i]=n.scale.split(" ").map(Number);e=es(e,[i,0,0,r])}const t=/matrix(3d)?\(([^)]+)\)/.exec(n.transform);if(t){const i=t[2].split(",").map(Number);e=es(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function A0(n,e){const t=ht(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:n.x+t,y:n.y+t,w:n.w-t*2,h:n.h-t*2}:n}function ts(n,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const c=n[l],u=parseFloat(c)||0;return c.includes("%")?u/100*Math.min(e.w,e.h):u}),[i,r,s,a]=t,o=Math.min(1,e.w/(i+r||1),e.w/(s+a||1),e.h/(i+a||1),e.h/(r+s||1));return t.map(l=>l*o)}function _a(n){for(let e=n;e;e=e.parentElement){const t=Ne(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const is=n=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[n.fontStretch]??"",t=n.fontVariantCaps==="small-caps"?"small-caps ":"";return`${n.fontStyle} ${t}${n.fontWeight} ${e} ${n.fontSize} ${n.fontFamily}`},ya=n=>n.webkitTextFillColor||n.color,bn=(n,e)=>e==="uppercase"?n.toUpperCase():e==="lowercase"?n.toLowerCase():e==="capitalize"?n.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,r)=>i+r.toUpperCase()):n;function R0(n,e,t){const i=n.textDecorationLine;if(i==="none"||!i)return[];const r=parseFloat(n.textDecorationThickness)||Math.max(1,t/16),s=parseFloat(n.textUnderlineOffset)||t*.12,a=[],o=n.textDecorationColor||n.color;return ht(o)?[]:(i.includes("underline")&&a.push({y:e+s,h:r,color:o}),i.includes("line-through")&&a.push({y:e-t*.28,h:r,color:o}),a)}const Ma=new WeakMap;let Fe;function er(n){let e=Ma.get(n);if(!e){const t=n.createElement("canvas");t.width=t.height=1,e={doc:n,win:n.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Ma.set(n,e)}Fe=e}const C0=n=>Ma.get(n)?.metrics.clear(),uc="[role=menu],[role=listbox],[data-radix-popper-content-wrapper]",mt=(n,e)=>n.tagName===e,Sn=n=>n.tagName==="svg";function ns(n){let e=Fe.metrics.get(n);if(!e){Fe.g.font=n;const t=Fe.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Fe.metrics.set(n,e)}return e}function ti(n,e,t="0px"){const{g:i}=Fe;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:r}=i.measureText(n);return"letterSpacing"in i&&(i.letterSpacing="0px"),r}const dc=new Map;function Lt(n,e="#fff"){const t=`${n} ${e}`,i=dc.get(t);if(i)return i;const{g:r}=Fe;r.fillStyle=e,r.fillRect(0,0,1,1),r.fillStyle=n,r.fillRect(0,0,1,1);const{data:s}=r.getImageData(0,0,1,1),a=[s[0]/255,s[1]/255,s[2]/255];return dc.set(t,a),a}const P0=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],L0={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function D0(n){const e=Ne(n),t=o=>o.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=Qt(e.fontFamily).map(t),r=[...n.textContent??""].map(o=>o.codePointAt(0));if(!r.length)return[];const s=[],a=(o,l)=>{for(const c of o){if("cssRules"in c&&a(c.cssRules,l),c.constructor.name!=="CSSFontFaceRule"||s.length>3)continue;const u=c.style,h=m=>u.getPropertyValue(m);if(!i.includes(t(h("font-family")))||/italic|oblique/.test(h("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(h("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),f=Number(e.fontWeight);if(d.length>1?f<d[0]||f>d[1]:f!==d[0])continue;const g=h("unicode-range").split(",").flatMap(m=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(m)?.slice(1).map(y=>y&&parseInt(y,16))??[]);if(g.length&&!r.some(m=>g.some((y,E)=>E%2===0&&m>=y&&m<=(g[E+1]??y))))continue;const v=/url\((["']?)(.*?)\1\)/.exec(h("src"))?.[2],p=v&&(v.startsWith("data:")?v:fa(new URL(v,l).href));p&&s.push(`@font-face{font-family:${h("font-family")};font-style:${h("font-style")||"normal"};font-weight:${h("font-weight")||"400"};src:url(${p})}`)}};for(const o of Fe.doc.styleSheets)try{a(o.cssRules,o.href??Fe.doc.baseURI)}catch{}return s}function U0(n){if(!wa.has(n)){const e=fa(n);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));wa.set(n,new DOMParser().parseFromString(t,"image/svg+xml"))}return wa.get(n)}const wa=new Map;function pc(n,e){const t=n.cloneNode(!0),i=[n,...n.querySelectorAll("*")],r=[t,...t.querySelectorAll("*")];i.forEach((u,h)=>{const d=Fe.win.getComputedStyle(u),f=u.closest("defs,symbol")&&u.parentElement?Fe.win.getComputedStyle(u.parentElement):null,g=u.parentElement&&Fe.win.getComputedStyle(u.parentElement),v=h>0&&d.display==="none",p=v?[]:P0;r[h].removeAttribute("class"),r[h].setAttribute("style",p.map(m=>[m,d.getPropertyValue(m)]).filter(([m,y])=>y&&!(f&&/^(fill|stroke)/.test(m)&&f.getPropertyValue(m)===y&&!u.hasAttribute(m))&&(L0[m]!==y||h>0&&/^(fill|stroke)/.test(m)&&g?.getPropertyValue(m)!==y)&&!(h===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(m))&&!(m.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(m)&&!/^t(ext|span)$/i.test(u.tagName))&&!(m.startsWith("stop")&&u.tagName!=="stop")).map(([m,y])=>`${m}:${y.replace(/url\("[^"#]*#/g,'url("#')}`).join(";")),v&&/^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(u.tagName)&&r[h].setAttribute("style","display:none")}),i.forEach((u,h)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(u.tagName))return;const d=u.parentElement,f=u.getAttribute("attributeName")??"",g=d?.[f]?.animVal,v=r[i.indexOf(d)];g&&typeof g.value=="number"&&v?.setAttribute(f,String(g.value)),r[h].remove()});const s=document.createElementNS("http://www.w3.org/2000/svg","defs"),a=new Set,o=u=>{for(const h of u.querySelectorAll("use")){const[d,f]=(h.getAttribute("href")??h.getAttribute("xlink:href")??"").split("#");if(!f)continue;const g=d?U0(new URL(d,Fe.doc.baseURI).href):null;if(d&&h.setAttribute("href",`#${f}`),a.has(f)||t.querySelector(`[id="${CSS.escape(f)}"]`))continue;const v=(d&&new URL(d,Fe.doc.baseURI).pathname!==Fe.doc.location.pathname?g:Fe.doc)?.getElementById(f);if(!v)continue;a.add(f);const p=v.cloneNode(!0);s.append(p),o(p)}};o(t);for(const u of t.querySelectorAll("image")){const h=u.getAttribute("href")??u.getAttribute("xlink:href")??"";if(!h||h.startsWith("data:"))continue;const d=fa(new URL(h,Fe.doc.baseURI).href);d&&u.setAttribute("href",d)}s.childNodes.length&&t.prepend(s);const l=[...n.querySelectorAll("text,tspan")].flatMap(u=>D0(u));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/Ft(n)} ${e.h/Ft(n)}`);const c=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*c)),t.setAttribute("height",String(e.h*c)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=Ne(n).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function rs(n){const e=(r,s)=>r.filter((a,o)=>o===0||a.y-r[o-1].y>s),t=e(n.sort((r,s)=>r.y-s.y),8),i=t.slice(1).map((r,s)=>r.y-t[s].y).sort((r,s)=>r-s);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}class ba{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement,this.look(t.scroller)}doc;root;inner;win;page;look(e){const{doc:t}=this,i=(e?t.querySelector(e):null)??this.find();this.inner=!!i&&i!==t.documentElement&&i!==t.body,this.root=this.inner?i:t.body}renew(e){const{root:t}=this;return(this.inner?t.isConnected&&t.scrollHeight>t.clientHeight+4:this.page.scrollHeight>this.page.clientHeight+40)?!1:(this.look(e),this.root!==t)}find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let r=null;for(const s of t.body.querySelectorAll("*"))s.scrollHeight<s.clientHeight+40||s.clientHeight<i.innerHeight*.6||s.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(s).overflowY)&&(!r||s.scrollHeight>r.scrollHeight)&&(r=s);return r}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function fc(n,e){const t=[...n.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),En(e)])}}const En=n=>new Promise(e=>setTimeout(e,n));function N0(n,e){const{innerWidth:t,innerHeight:i}=n.defaultView;let r=0;for(const s of(e&&n.querySelector(e)||n.body).querySelectorAll("*")){const a=s.scrollHeight-s.clientHeight;a<=r||s.clientWidth<t*.4||s.clientHeight<i*.3||/auto|scroll/.test(n.defaultView.getComputedStyle(s).overflowY)&&(r=a)}return r}class I0{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:r}=this.settings,s=await Promise.all(e.map(async a=>{const{at:o,name:l,open:c,settings:u={}}=typeof a=="string"?{at:a}:a,h=document.createElement("iframe");h.setAttribute("scrolling","no"),h.setAttribute("aria-hidden","true"),h.tabIndex=-1,h.dataset.curved3dPage="",h.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const d=new Promise(v=>h.addEventListener("load",v,{once:!0}));h.src=o,this.host.append(h),await Promise.race([d,En(9e3)]);const f=h.contentDocument;if(!f?.body?.childElementCount)return this.missing.push(o),h.remove(),null;if(await Promise.race([f.fonts.ready,En(1500)]),await Promise.all([En(350),fc(f,2500)]),c){const v=f.querySelector(c);v?v.click():this.missing.push(`${o} ${c}`),await En(1400)}let g=0;for(let v=0;v<3;v++){const p=N0(f,u.content);if(p<8||g>6e3)break;g+=p,h.style.height=`${window.innerHeight+g}px`,await En(500)}return{frame:h,more:g,name:l??(f.querySelector("h1")?.textContent?.trim()||f.title),settings:{dark:t,width:i,picture:r,...u}}}));this.joined=s.filter(a=>a!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:r}=this,s=[{doc:document,scroller:e,settings:i,first:!0,last:!r.length,name:i.name}];return r.forEach(({frame:a,name:o,settings:l},c)=>{const u=a.contentDocument;s.push({doc:u,scroller:new ba(u,l),settings:l,first:!1,last:c===r.length-1,name:o})}),m0(s,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const mc=["top","right","bottom","left","width","height","margin-top","margin-right","margin-bottom","margin-left","padding-top","padding-right","padding-bottom","padding-left","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","overflow-x","overflow-y","color","background-color"],gc="[role=dialog],[role=alertdialog],[aria-modal=true]",O0=[[.5,.5],[.12,.5],[.88,.5],[.5,.12],[.5,.88]];class k0{constructor(e){this.host=e}host;up=new Map;before=new Map;timers=[];beat=0;get open(){return this.up.size>0}own=e=>e.attributeName==="style"&&this.up.has(e.target);expect(){"showPopover"in this.host&&(this.open||(this.before=this.over()),this.timers.forEach(clearTimeout),this.timers=[20,90,200,400,800,1500].map(e=>window.setTimeout(this.look,e)))}over(){const e=new Set,t=[];for(const[r,s]of O0){let a=-1;for(const o of document.elementsFromPoint(innerWidth*r,innerHeight*s).reverse()){if(o===this.host||o===document.body||o===document.documentElement)continue;let l=null,c=!1;for(let h=o;h&&h!==document.body;h=h.parentElement){if(!(h instanceof HTMLElement)||getComputedStyle(h).position!=="fixed")continue;l=h;const{width:d,height:f}=h.getBoundingClientRect();c||=d>innerWidth*.7&&f>innerHeight*.7}if(!l||l.hasAttribute("data-curved-3d-ignore"))continue;(c||l.matches(gc)||l.querySelector(gc))&&e.add(l);const u=t.indexOf(l);u>=0?a=Math.max(a,u):t.splice(++a,0,l)}}const i=t.filter(r=>{const{opacity:s,visibility:a}=getComputedStyle(r);return a==="visible"&&parseFloat(s)>.004});return new Map(i.map(r=>[r,e.has(r)]))}look=()=>{const e=this.over();for(const i of[...this.up.keys()])(!i.isConnected||!e.has(i)||this.before.has(i)&&!e.get(i))&&this.lower(i);const t=[...e].filter(([i,r])=>!this.before.has(i)||r&&!this.before.get(i));if(this.open||t.some(([,i])=>i))for(const[i]of t)this.up.has(i)||this.lift(i);this.open&&!this.beat&&(this.beat=window.setInterval(this.look,120)),this.open||this.rest()};rest(){clearInterval(this.beat),this.beat=0}lift(e){if(e.hasAttribute("popover")||e.matches(":modal"))return;const t=getComputedStyle(e),i=mc.map(s=>t.getPropertyValue(s));e.setAttribute("popover","manual");try{e.showPopover()}catch{e.removeAttribute("popover");return}const r=[];for(const[s,a]of mc.entries())t.getPropertyValue(a)===i[s]||e.style.getPropertyValue(a)||(e.style.setProperty(a,s<6?"auto":i[s],"important"),r.push(a));this.up.set(e,r)}lower(e){for(const t of this.up.get(e)??[])e.style.removeProperty(t);e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),this.up.delete(e)}dispose(){this.timers.forEach(clearTimeout),this.rest();for(const e of[...this.up.keys()])this.lower(e)}}const Sa="data-curved-hover",F0=450;class B0{constructor(e){this.changed=e}changed;sheet=null;known=new WeakMap;menu=null;going=0;over(e){if(this.menu){if(e&&this.menu.item.contains(e)){clearTimeout(this.going),this.going=0;return}this.going||(this.going=window.setTimeout(()=>this.leave(),F0))}if(!e||e.ownerDocument!==document)return;const t=this.menuOf(e);t&&this.enter(t,e)}menuOf(e){const t=this.known.get(e);if(t!==void 0)return t?.item.isConnected?t:null;let i=null;const r=[e];for(let s=e.parentElement,a=0;s&&a<4&&!i&&!/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(s.tagName)&&(r.push(s),!(s.getBoundingClientRect().height>120));s=s.parentElement,a++)for(const o of s.children){if(!(o instanceof HTMLElement)||o.contains(e)||!o.querySelector("a,button"))continue;const{position:l,display:c,visibility:u,opacity:h}=getComputedStyle(o);(c==="none"||u==="hidden"||parseFloat(h)<.05)&&(l==="absolute"||l==="fixed")&&(i={item:s,drop:o,chain:[...r]})}return this.known.set(e,i),i}enter(e,t){this.menu&&this.leave(),this.rules();const i=()=>{const{display:s,visibility:a,opacity:o}=getComputedStyle(e.drop);return`${s} ${a} ${o} ${e.drop.getAnimations().length}`},r=i();for(const s of e.chain)s.setAttribute(Sa,"");if(vc(e,t,!0),this.menu=e,i()!==r)return this.changed();window.setTimeout(()=>{if(this.menu===e){if(i()!==r)return this.changed();this.known.set(t,null),this.leave(!1)}},90)}leave(e=!0){clearTimeout(this.going),this.going=0;const{menu:t}=this;if(t){this.menu=null;for(const i of t.chain)i.removeAttribute(Sa);vc(t,t.chain[0],!1),e&&this.changed()}}rules(){if(this.sheet)return;const e=i=>{const{cssText:r}=i;if(!z0.test(r))return"";const s=i.cssRules;return s?.length&&!("selectorText"in i)?`${r.slice(0,r.indexOf("{")+1)}${[...s].map(e).join(`
`)}}`:r.replace(H0,`[${Sa}]`)};this.sheet=new CSSStyleSheet;let t="";for(const i of[...document.styleSheets,...document.adoptedStyleSheets])try{const r=[...i.cssRules].map(e).join(`
`);t+=i.media.length?`@media ${i.media.mediaText}{${r}}`:r}catch{}this.sheet.replaceSync(t),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}dispose(){this.leave(!1),this.sheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.sheet))}}const z0=/(?<!\\):hover\b/,H0=/(?<!\\):hover\b/g;function vc({item:n},e,t){const i=e.getBoundingClientRect(),r={bubbles:!0,cancelable:!0,composed:!0,view:window,clientX:i.x+i.width/2,clientY:i.y+i.height/2,relatedTarget:t?null:document.body},s={...r,pointerId:1,pointerType:"mouse",isPrimary:!0};if(t){e.dispatchEvent(new PointerEvent("pointerover",s)),n.dispatchEvent(new PointerEvent("pointerenter",{...s,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseover",r)),n.dispatchEvent(new MouseEvent("mouseenter",{...r,bubbles:!1}));return}e.dispatchEvent(new PointerEvent("pointerout",s)),n.dispatchEvent(new PointerEvent("pointerleave",{...s,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseout",r)),n.dispatchEvent(new MouseEvent("mouseleave",{...r,bubbles:!1}))}const xc=33,G0=300,_c=4,Ea=8,V0=24e6,Ta=()=>window.ImageDecoder;class W0{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>V0)throw new Error;const r=this.decoder=new(Ta())({data:i,type:"image/gif"});if(await Promise.all([r.tracks.ready,r.completed]),this.count=r.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:r}=this;r.width!==i.displayWidth&&([r.width,r.height]=[i.displayWidth,i.displayHeight]);const s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.drawImage(i,0,0);const a=(i.duration??0)/1e3;this.due=performance.now()+(a>10?a:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class X0{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.group||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||os(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!Ta()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),r=[];for(const s of e.filter(a=>a.next<=t).sort((a,o)=>a.next-o.next)){if(performance.now()-i>_c)break;const{op:a}=s;if(!a.live){let l=this.reels.get(a.src);l||this.reels.set(a.src,l=new W0(a.src)),l.dead?s.next=1/0:l.turn(t)&&(s.time=t,s.paint({...a,src:"",live:l.canvas}),s.next=t+s.cost*Ea);continue}if(a.live.tagName==="CANVAS"){r.push(s);continue}const o=a.live;s.next=t+Math.max(xc,s.cost*Ea),!(o.readyState<2||s.ready&&o.currentTime===s.time)&&(s.time=o.currentTime,s.paint(a))}!r.length||this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const s=performance.now();for(const a of r){if(performance.now()-s>_c)break;const o=performance.now(),l=Kg(a.op.live,!a.ready);a.rest=l?0:a.rest+1,a.next=o+(a.rest>6?G0:Math.max(xc,a.cost*Ea)),l&&a.paint(a.op)}})))}}async function Aa(n,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=n;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function q0(n){try{const e=await fetch(n,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await Aa(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function j0(n){const e=Ta();if(!e)return null;try{const t=await fetch(n,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const r=i.tracks.selectedTrack?.frameCount??1,{image:s}=await i.decode({frameIndex:Math.floor((r-1)*.6)}),a=Object.assign(document.createElement("canvas"),{width:s.displayWidth,height:s.displayHeight});a.getContext("2d").drawImage(s,0,0),s.close(),i.close();const o=await new Promise(l=>a.toBlob(l));return o&&await Aa(URL.createObjectURL(o),!1)}catch{return null}}const yc=new WeakMap,[$0,Y0]=[6e6,3200];async function K0(n,e){const{naturalWidth:t,naturalHeight:i}=e;if(t*i<$0||!/^(https?|blob):/.test(n))return;const r=Math.min(1,Y0/Math.max(t,i));try{const s=await fetch(n,{mode:"cors",credentials:"omit",cache:"force-cache"});s.ok&&yc.set(e,await createImageBitmap(await s.blob(),{resizeWidth:Math.round(t*r),resizeHeight:Math.round(i*r),resizeQuality:"high"}))}catch{}}const Ra=n=>yc.get(n)??n;class Z0{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const r=Zg(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const s=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&s.add(l.src);for(const c of l.masks??[])c.src&&!this.found.has(c.src)&&s.add(c.src)}if(!s.size)return void await r;let a=!0;const o=Promise.all([...s].map(l=>{let c=this.coming.get(l);return c||this.coming.set(l,c=this.fetch(l)),c.then(()=>{a||i(l)})}));await Promise.race([o,new Promise(l=>setTimeout(l,t))]),a=!1,await r}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await j0(e):null)??await Aa(e,t)??(t?await q0(e):null);if(i&&await sv(e,i)&&Tc.add(i),i&&await K0(i.src,i),this.found.set(e,i),i)return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const r=(this.tries.get(e)??0)+1;this.tries.set(e,r),r<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(r-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let r=null;try{i.drawImage(e,0,0,24,24);const[s,...a]=[[1,1],[22,1],[1,22],[22,22]].map(([o,l])=>[...i.getImageData(o,l,1,1).data]);a.every(o=>o.every((l,c)=>Math.abs(l-s[c])<8))&&(r=[s[0]/255,s[1]/255,s[2]/255])}catch{}return this.films.set(e,r),r}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const r=24,s=document.createElement("canvas");s.width=s.height=r;const a=s.getContext("2d",{willReadFrequently:!0});let o=!1;try{a.drawImage(Ra(i),0,0,r,r);const{data:l}=a.getImageData(0,0,r,r),c=(h,d)=>l[(d*r+h)*4+3]<128,u=[0,r-1].flatMap(h=>[0,r-1].map(d=>[...l.slice((h*r+d)*4,(h*r+d)*4+4)]));u.every(h=>h[3]>250&&h.every((d,f)=>Math.abs(d-u[0][f])<5))&&this.grounds.set(e,[u[0][0]/255,u[0][1]/255,u[0][2]/255]),o=[c(1,1),c(r-2,1),c(1,r-2),c(r-2,r-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const Mc=/drop-shadow\((?:[^()]|\([^()]*\))*\)/g,ss=n=>{const e=/blur\(([\d.]+)px\)/.exec(n.filter),t=e?Number(e[1])*3:0,i=n.turn?Math.max(n.w,n.h):0;return(n.filter.includes("drop-shadow")?[...n.filter.matchAll(Mc)].reduce((r,[s])=>Math.max(r,[...s.matchAll(/(-?[\d.]+)px/g)].reduce((a,[,o])=>a+Math.abs(Number(o))*1.5,0)),0):0)+t+i+(n.kind==="shadow"?n.blur*1.5+Math.abs(n.spread)+Math.max(Math.abs(n.dx),Math.abs(n.dy)):0)},Di=(n,e)=>{const t=ss(n);return n.x-t>e.x+e.w||n.x+n.w+t<e.x||n.y-t>e.y+e.h||n.y+n.h+t<e.y?!1:!n.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||n.x-t>=i.x+i.w||n.x+n.w+t<=i.x||n.y-t>=i.y+i.h||n.y+n.h+t<=i.y))};function as(n,e,t,i,r,s){n.width=Math.round(e.w*t),n.height=Math.round(e.h*t);const a=n.getContext("2d",{alpha:!1});a.fillStyle=r,a.fillRect(0,0,n.width,n.height),a.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),a.translate(-e.x,-e.y),$i(a),Ca(a,i.filter(o=>Di(o,e)),t,s)}function Ca(n,e,t,i){for(let r=0;r<e.length;r++){const{group:s}=e[r];if(!s){Tn(n,e[r],t,i);continue}const a=Object.assign(document.createElement("canvas"),{width:n.canvas.width,height:n.canvas.height}).getContext("2d");for($i(a),a.setTransform(n.getTransform());e[r]?.group===s;r++)Tn(a,e[r],t,i);r--,n.save(),n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation=Pa(s.blend),n.drawImage(a.canvas,0,0),n.restore()}}const Pa=n=>n==="plus-lighter"?"lighter":n;function $i(n){n.imageSmoothingQuality="high",n.textBaseline="alphabetic"}function J0(n,e,t,i){const r=n.getTransform(),s=ss(e)+1,[a,o]=[Math.max(0,Math.floor(r.a*(e.x-s)+r.e)),Math.max(0,Math.floor(r.d*(e.y-s)+r.f))],l=Math.min(n.canvas.width,Math.ceil(r.a*(e.x+e.w+s)+r.e))-a,c=Math.min(n.canvas.height,Math.ceil(r.d*(e.y+e.h+s)+r.f))-o;if(l<=0||c<=0)return;const u=()=>{const d=Object.assign(document.createElement("canvas"),{width:l,height:c}).getContext("2d");return $i(d),d.setTransform(r.a,0,0,r.d,r.e-a,r.f-o),d},h=u();Tn(h,{...e,masks:void 0,blend:""},t,i);for(const d of e.masks){const f=u();d.turn&&La(f,d,d.turn),f.beginPath(),zt(f,d,d.r);const{hole:g}=d;if(g){const v={x:d.x+g.l,y:d.y+g.t,w:d.w-g.l-g.r,h:d.h-g.t-g.b};zt(f,v,d.r.map(p=>Math.max(0,p-g.t))),f.fill("evenodd")}else{f.clip();const v=d.src?i.get(d.src):null;if(d.src&&!v)return;try{Da(f,d,v?Ec(v,d):null,d.fit,t,(p,m)=>v?p.drawImage(Ra(v),m.x,m.y,m.w,m.h):bc(p,d.paint,m,m))}catch{continue}}h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in",h.drawImage(f.canvas,0,0)}n.save(),n.setTransform(1,0,0,1,0,0),e.blend&&(n.globalCompositeOperation=Pa(e.blend)),n.drawImage(h.canvas,a,o),n.restore()}function Q0(n,e,t,i){const r=n.getTransform(),s=Number(/blur\(([\d.]+)px\)/.exec(e.filter)?.[1]??0),a=s&&!e.filter.includes("drop-shadow")?1/Math.max(1,Math.min(8,s*t/6)):1,o=ss(e)+2,l=[Math.max(-o*r.a,r.a*(e.x-o)+r.e),Math.max(-o*r.d,r.d*(e.y-o)+r.f)].map(Math.floor),c=[Math.min(n.canvas.width+o*r.a,r.a*(e.x+e.w+o)+r.e),Math.min(n.canvas.height+o*r.d,r.d*(e.y+e.h+o)+r.f)].map(Math.ceil),[u,h]=[c[0]-l[0],c[1]-l[1]];if(u<=0||h<=0)return;const d=()=>{const v=Object.assign(document.createElement("canvas"),{width:Math.ceil(u*a),height:Math.ceil(h*a)}).getContext("2d");return $i(v),v},f=d();f.setTransform(r.a*a,0,0,r.d*a,(r.e-l[0])*a,(r.f-l[1])*a),e.turn&&La(f,e,e.turn),Sc(f,e,t*a,i);const g=d();g.filter=e.filter.replace(/(-?[\d.]+)px/g,(v,p)=>`${Number(p)*t*a}px`),g.drawImage(f.canvas,0,0),n.setTransform(1,0,0,1,0,0),n.drawImage(g.canvas,l[0],l[1],g.canvas.width/a,g.canvas.height/a)}function Tn(n,e,t,i){if(e.masks?.length)return J0(n,e,t,i);n.save();try{for(const r of e.clips){const s=ss(e);!r.path&&!r.turn&&r.r.every(a=>!a)&&e.x-s>=r.x-.5&&e.y-s>=r.y-.5&&e.x+e.w+s<=r.x+r.w+.5&&e.y+e.h+s<=r.y+r.h+.5||n.clip(ev(r))}n.globalAlpha=e.alpha,e.blend&&(n.globalCompositeOperation=Pa(e.blend)),e.filter&&"filter"in n?Q0(n,e,t,i):(e.turn&&La(n,e,e.turn),Sc(n,e,t,i))}catch{}n.restore()}function La(n,e,[t,i,r,s]){const[a,o]=[e.x+e.w/2,e.y+e.h/2];n.transform(t,i,r,s,a-t*a-r*o,o-i*a-s*o)}function zt(n,{x:e,y:t,w:i,h:r},s){s.every(a=>a<=0)?n.rect(e,t,i,r):n.roundRect(e,t,Math.max(0,i),Math.max(0,r),s.map(a=>Math.max(0,a)))}function ev(n){const e=new Path2D;if(n.path?tv(e,n):zt(e,n,n.r),!n.turn)return e;const[t,i,r,s]=n.turn,[a,o]=[n.x+n.w/2,n.y+n.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,r,s,a-t*a-r*o,o-i*a-s*o])),l}const St=(n,e)=>{let t=0,i=!1;for(const[,r,s,a]of n.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=a==="%"?Number(s)/100*e:Number(s);t+=r.startsWith("-")?-o:o,i=!0}return i?t:e/2};function tv(n,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")Qt(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((r,s)=>{const[a,o]=ui(r),l=[e.x+St(a,e.w),e.y+St(o,e.h)];s?n.lineTo(...l):n.moveTo(...l)}),n.closePath();else if(t==="circle"||t==="ellipse"){const[r,s="50% 50%"]=i.split(/\s*at\s*/),[a,o="50%"]=ui(s),[l,c]=[e.x+St(a,e.w),e.y+St(o,e.h)],[u,h=u]=ui(r),d=Math.min(l-e.x,e.x+e.w-l,c-e.y,e.y+e.h-c),f=(v,p)=>!v||/closest|farthest/.test(v)?d:St(v,p),g=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;n.ellipse(l,c,f(u,g||e.w),f(h,g||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[r,s]=i.split(/\s*round\s*/),[a,o=a,l=a,c=o]=ui(r),u={x:e.x+St(c,e.w),y:e.y+St(a,e.h),w:0,h:0};u.w=e.x+e.w-St(o,e.w)-u.x,u.h=e.y+e.h-St(l,e.h)-u.y;const h=s?Math.min(St(ui(s)[0],Math.min(e.w,e.h)),u.w/2,u.h/2):0;zt(n,u,[h,h,h,h])}else t==="path"?n.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):n.rect(e.x,e.y,e.w,e.h)}function ui(n){const e=[];let t=0,i="";for(const r of n.trim())r==="("&&t++,r===")"&&t--,/\s/.test(r)&&!t?(i&&e.push(i),i=""):i+=r;return i&&e.push(i),e}function iv(n,e,t){let[i,r]=[n.w,n.h];const s=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(s){const h=t.size==="cover"?Math.max(n.w/e.w,n.h/e.h):Math.min(n.w/e.w,n.h/e.h);[i,r]=[e.w*h,e.h*h]}}else{const[h,d="auto"]=ui(t.size||"auto"),[f,g]=[h==="auto",d==="auto"];i=f?e?.w??n.w:St(h,n.w),r=g?e?.h??n.h:St(d,n.h),f&&!g&&s&&(i=r*s),g&&!f&&s&&(r=i/s)}const a=(h,d,f)=>{const g={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[h]??h;let v=0;for(const[,p,m,y]of g.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const E=y==="%"?Number(m)/100*(d-f):Number(m);v+=p.startsWith("-")?-E:E}return v},[o,l="center"]=ui(t.position||"0% 0%"),[c,u=c]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:n.x+a(o,n.w,i),y:n.y+a(l,n.h,r),w:i,h:r,rx:c!=="no-repeat",ry:u!=="no-repeat"}}function Da(n,e,t,i,r,s){const a=iv(e,t,i);if(a.w<.5||a.h<.5)return;if(a.x<=e.x+.5&&a.y<=e.y+.5&&a.x+a.w>=e.x+e.w-.5&&a.y+a.h>=e.y+e.h-.5||!a.rx&&!a.ry)return s(n,a);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(a.w*r))),o.height=Math.max(1,Math.min(4096,Math.round(a.h*r)));const l=o.getContext("2d");$i(l),l.scale(o.width/a.w,o.height/a.h),s(l,{x:0,y:0,w:a.w,h:a.h});const c=n.createPattern(o,a.rx&&a.ry?"repeat":a.rx?"repeat-x":"repeat-y");c.setTransform(new DOMMatrix([a.w/o.width,0,0,a.h/o.height,a.x,a.y])),n.fillStyle=c,n.fillRect(e.x,e.y,e.w,e.h)}function wc(n,e,{x:t,y:i,w:r,h:s}){const[,a,o,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const c=Qt(l),u=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let h="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(c[0])||!u.test(c[0]))&&(h=c.shift()),h=h.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,f;if(o==="linear"){let E=Math.PI;const _=/(-?[\d.]+)(deg|turn|rad)/.exec(h);if(_)E=Number(_[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[_[2]];else if(h.startsWith("to ")){const[T,P,N,L]=["right","left","top","bottom"].map(X=>h.includes(X)),I=T||P,D=N||L,k=I&&D?Math.atan2(s,r):0;I&&D?E=N?T?k:-k:T?Math.PI-k:Math.PI+k:E=T?Math.PI/2:P?-Math.PI/2:N?0:Math.PI}const[b,M]=[Math.sin(E),-Math.cos(E)];f=Math.abs(r*b)+Math.abs(s*M)||1;const[S,x]=[t+r/2,i+s/2];d=T=>n.createLinearGradient(S-b*f/2,x-M*f/2,S+b*f*(T-.5),x+M*f*(T-.5))}else{const[E,_="50% 50%"]=h.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),b=P=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[P]??P,[M,S="50%"]=ui(_).map(b),[x,T]=[t+St(M,r),i+St(S,s)];if(o==="conic"){const P=/from (-?[\d.]+)(deg|turn|rad)/.exec(h),N=P?Number(P[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[P[2]]:0;f=360,d=()=>n.createConicGradient(N-Math.PI/2,x,T)}else{const[P,N,L,I]=[x-t,t+r-x,T-i,i+s-T].map(Math.abs),D=/circle/.test(E)||/^[\d.]+px$/.test(E.trim())&&!/ellipse/.test(E);let[k,X]=[0,0];const B=E.includes("closest")?Math.min:Math.max;if(/side/.test(E))[k,X]=D?[B(P,N,L,I),B(P,N,L,I)]:[B(P,N),B(L,I)];else if(/\d/.test(E)){const[V,Q=V]=ui(E.replace(/circle|ellipse/,""));[k,X]=[St(V,r),St(Q,D?r:s)]}else{const[V,Q]=[B(P,N),B(L,I)];[k,X]=D?[Math.hypot(V,Q),Math.hypot(V,Q)]:[V*Math.SQRT2,Q*Math.SQRT2]}f=k||1;const re=X/(k||1);d=V=>Object.assign(n.createRadialGradient(x,T,0,x,T,Math.max(.01,f*V)),{squash:{cy:T,by:re}})}}const g=[];for(const E of c){const _=ui(E),b=_.filter(S=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(S)).map(S=>{const x=/(-?[\d.]+)(turn|rad)/.exec(S);return x?Number(x[1])*(x[2]==="turn"?1:1/(Math.PI*2)):St(S.replace("deg","px"),f)/f}),M=_.find(S=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(S));if(M){b.length||g.push({color:M,at:null});for(const S of b)g.push({color:M,at:S})}}if(!g.length)return"transparent";g[0].at??=0,g[g.length-1].at??=1;let v=-1/0;for(const E of g)E.at!==null&&(v=E.at=Math.max(E.at,v));for(let E=1;E<g.length;E++){if(g[E].at!==null)continue;let _=E;for(;g[_].at===null;)_++;const[b,M]=[g[E-1].at,g[_].at];for(let S=E;S<_;S++)g[S].at=b+(M-b)*(S-E+1)/(_-E+1)}let p=g;if(a){const E=p[p.length-1].at-p[0].at;if(E>5e-4){const _=p;p=[];for(let b=Math.floor(-_[0].at/E)-1;b*E<=1+E&&p.length<3e3;b++)for(const M of _)p.push({color:M.color,at:M.at+b*E});p=p.filter((b,M)=>(p[M+1]?.at??1)>=0&&(p[M-1]?.at??0)<=1)}}const m=o==="conic"?1:Math.max(1,p[p.length-1].at),y=d(m);return p.forEach((E,_)=>{let{color:b}=E;if(ht(b)){const M=p[_-1]&&!ht(p[_-1].color)?p[_-1]:p.slice(_+1).find(S=>!ht(S.color));b=M?nv(M.color):"rgba(0,0,0,0)"}y.addColorStop(Math.min(1,Math.max(0,E.at/m)),b)}),y}const nv=n=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(n);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${n} r g b / 0)`};function bc(n,e,t,i){const r=wc(n,e,t),s=r.squash;if(n.fillStyle=r,!s||Math.abs(s.by-1)<.001)return n.fillRect(i.x,i.y,i.w,i.h);const{cy:a,by:o}=s;o<5e-4||(n.save(),n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip(),n.transform(1,0,0,o,0,a-o*a),n.fillRect(i.x,a+(i.y-a)/o,i.w,i.h/o),n.restore())}function rv(n,e){if(n.turn||n.kind!=="fill"&&n.kind!=="image"||n.w<24||n.h<24||n.r.some(s=>s>0))return n;const t=s=>Math.round(s*e)/e,[i,r]=[t(n.x),t(n.y)];return{...n,x:i,y:r,w:t(n.x+n.w)-i,h:t(n.y+n.h)-r}}function Sc(n,e,t,i){const r=rv(e,t),{x:s,y:a,w:o,h:l}=r;switch(r.kind){case"fill":return r.paint.includes("gradient(")?(n.beginPath(),zt(n,r,r.r),n.clip(),Da(n,r,null,r.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(c,u)=>bc(c,r.paint,u,u))):(n.fillStyle=r.paint,n.beginPath(),zt(n,r,r.r),n.fill());case"shadow":{const{spread:c,inset:u}=r,h=r.blur*2+Math.abs(r.dx)+Math.abs(r.dy)+Math.abs(c)+40,d=Math.ceil(r.w+h*4);n.shadowColor=r.color,n.shadowBlur=r.blur*t;const f=n.getTransform();n.shadowOffsetX=f.a*(r.dx+d)+f.c*r.dy,n.shadowOffsetY=f.b*(r.dx+d)+f.d*r.dy,n.fillStyle="#000";const g=new Path2D,v=x=>r.blur?x:Math.round(x*t)/t,[p,m]=[v(r.x),v(r.y)],[y,E]=[v(r.x+r.w)-p,v(r.y+r.h)-m];zt(g,{x:p,y:m,w:y,h:E},r.r);const _=new Path2D,b=u?-c:c,M={x:p-b-d,y:m-b,w:y+b*2,h:E+b*2};if(M.w<=0||M.h<=0)return;const S=r.r.map(x=>x>0?Math.max(0,x+b):0);return u?(n.clip(g),_.rect(M.x-h,M.y-h,M.w+h*2,M.h+h*2),zt(_,M,S),n.fill(_,"evenodd")):(g.rect(p-h,m-h,y+h*2,E+h*2),n.clip(g,"evenodd"),zt(_,M,S),n.fill(_))}case"ring":{const c=new Path2D;zt(c,r,r.r);const u=r.width;return o>u*2&&l>u*2&&zt(c,{x:s+u,y:a+u,w:o-u*2,h:l-u*2},r.r.map(h=>Math.max(0,h-u))),n.fillStyle=r.color,n.fill(c,"evenodd")}case"sides":{const[c,u,h,d]=r.sides.map(p=>p.width),[f,g]=[s+o,a+l],v=[[[s,a],[f,a],[f-u,a+c],[s+d,a+c]],[[f,a],[f,g],[f-u,g-h],[f-u,a+c]],[[f,g],[s,g],[s+d,g-h],[f-u,g-h]],[[s,g],[s,a],[s+d,a+c],[s+d,g-h]]];r.sides.forEach((p,m)=>{if(p.width){if(p.style==="dashed"||p.style==="dotted"){const y=p.width/2,E=[[s,a+y,f,a+y],[f-y,a,f-y,g],[s,g-y,f,g-y],[s+y,a,s+y,g]][m];return n.strokeStyle=p.color,n.lineWidth=p.width,n.lineCap=p.style==="dotted"&&p.width>1.5?"round":"butt",n.setLineDash(p.style==="dotted"?p.width>1.5?[.01,p.width*2]:[p.width,p.width]:[Math.max(3,p.width*2),Math.max(3,p.width*2)]),n.beginPath(),n.moveTo(E[0],E[1]),n.lineTo(E[2],E[3]),n.stroke()}if(n.fillStyle=p.color,n.beginPath(),r.round){const[y,E,_,b]=r.round.by,M=Math.min(o,l)/2,S=(re,V)=>re||V?[M*re/Math.max(re,V),M*V/Math.max(re,V)]:[M,M],[x,T,P,N]=[S(b,y),S(E,y),S(E,_),S(b,_)],L=[[s,a,s+x[0],a+x[1]],[f,a,f-T[0],a+T[1]],[f,g,f-P[0],g-P[1]],[s,g,s+N[0],g-N[1]]],[I,D]=[L[m],L[(m+1)%4]],k=new Path2D;zt(k,r,r.round.r);const X=r.round.r.map((re,V)=>({x:Math.max(0,re-[b,E,E,b][V]),y:Math.max(0,re-[y,y,_,_][V])}));o>b+E&&l>y+_&&k.roundRect(s+b,a+y,o-b-E,l-y-_,X);const B=new Path2D;return B.moveTo(I[0],I[1]),B.lineTo(D[0],D[1]),B.lineTo(D[2],D[3]),B.lineTo(I[2],I[3]),B.closePath(),n.save(),n.clip(B),n.fill(k,"evenodd"),n.restore()}v[m].forEach(([y,E],_)=>_?n.lineTo(y,E):n.moveTo(y,E)),n.fill()}});return}case"image":{const c=r.live?Xg(r.live):i.get(r.src);if(!c||r.live&&!os(r.live))return;n.beginPath(),zt(n,r,r.r),n.clip();const u=r.live?{w:r.live.videoWidth||r.live.width,h:r.live.videoHeight||r.live.height}:Ec(c,r);return Da(n,r,u,r.fit,t,(h,d)=>h.drawImage(r.live?c:Ra(c),d.x,d.y,d.w,d.h))}case"text":{if(n.font=r.font,"letterSpacing"in n&&(n.letterSpacing=r.spacing),n.direction=r.rtl?"rtl":"ltr",n.textAlign="left",n.fillStyle=r.over?wc(n,r.paint,r.over):r.paint,r.stroke&&(n.strokeStyle=r.stroke.color,n.lineWidth=r.stroke.width,n.lineJoin="miter",n.miterLimit=4,n.strokeText(r.text,s,r.baseline)),r.places)[...r.text].forEach((c,u)=>n.fillText(c,s+r.places[u],r.baseline));else if("letterSpacing"in n||r.spacing==="0px")n.fillText(r.text,s,r.baseline);else{let c=s;for(const u of r.text)n.fillText(u,c,r.baseline),c+=n.measureText(u).width+parseFloat(r.spacing)}for(const c of r.lines)n.fillStyle=c.color,n.fillRect(s,c.y,c.w??o,c.h)}}}const Ec=(n,e)=>{const{naturalWidth:t,naturalHeight:i}=n;if(!t)return{w:e.w,h:e.h};const r=Tc.has(n)?Math.min(e.w/t,e.h/i):1;return{w:t*r,h:i*r}},Tc=new WeakSet;async function sv(n,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(n))return!1;const[t,...i]=n.startsWith("data:")?n.split(","):[];let r=null;try{r=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(n).then(a=>a.ok?a.text():null)}catch{r=t?i.join(","):null}const s=r&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(r)?.[0];return!!s&&/\sviewBox\s*=/.test(s)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(s)}const av=n=>Ua.get(n)===!1||ov(n);function ov(n){const{currentSrc:e,crossOrigin:t}=n;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const Ua=new WeakMap;function os(n){let e=Ua.get(n);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(n,0,0,1,1);const[,,,r]=i.getImageData(0,0,1,1).data;if("readyState"in n&&!r)return!1;e=!0}catch{e=!1}Ua.set(n,e)}return e}function Ac(n,{items:e,w:t,h:i},r,s){n.width=Math.ceil(t*r),n.height=Math.ceil(i*r);const a=n.getContext("2d");$i(a);for(const{cut:o,x:l,y:c,pad:u}of e){const{op:h}=o;a.setTransform(n.width/t,0,0,n.height/i,0,0),a.beginPath(),a.save(),a.rect(l,c,h.w+u*2,h.h+u*2),a.clip(),a.translate(l+u-h.x,c+u-h.y),Tn(a,{...h,filter:h.filter.replace(Mc,"").trim(),clips:h.clips.filter(d=>!!d.path)},r,s),a.restore()}}const lv=9,cv=40,Rc=(n,e,t=0)=>n.x<e.x+e.w+t&&n.x+n.w+t>e.x&&n.y<e.y+e.h+t&&n.y+n.h+t>e.y,Na=(n,e)=>{const[t,i]=[Math.max(n.x,e.x),Math.max(n.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(n.x+n.w,e.x+e.w)-t),h:Math.max(0,Math.min(n.y+n.h,e.y+e.h)-i)}},hv=(n,e)=>{const[t,i]=[Math.min(n.x,e.x),Math.min(n.y,e.y)];return{x:t,y:i,w:Math.max(n.x+n.w,e.x+e.w)-t,h:Math.max(n.y+n.h,e.y+e.h)-i}};function Cc({x:n,y:e,w:t,h:i},r){const s=Math.min(t,i)/2,[a,o,l,c]=r.map(h=>Math.min(h,s)),u=h=>+h.toFixed(1);return`M${u(n+a)} ${u(e)}H${u(n+t-o)}A${u(o)} ${u(o)} 0 0 1 ${u(n+t)} ${u(e+o)}V${u(e+i-l)}A${u(l)} ${u(l)} 0 0 1 ${u(n+t-l)} ${u(e+i)}H${u(n+c)}A${u(c)} ${u(c)} 0 0 1 ${u(n)} ${u(e+i-c)}V${u(e+a)}A${u(a)} ${u(a)} 0 0 1 ${u(n+a)} ${u(e)}Z`}function uv(n,e){if(n.kind!=="image"||n.w<24||n.h<24||n.alpha<.5||n.turn||n.blend||n.group||n.masks)return!1;const{live:t}=n;if(!t)return/^https?:/.test(n.src)&&e.has(n.src)&&!e.get(n.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!os(i)&&av(i)}function dv({ops:n,solids:e,cuts:t},i){const r=[];return n.forEach((s,a)=>{if(r.length>=cv||!uv(s,i))return;const o=s.clips.reduce((y,E)=>E.turn?y:Na(y,E),s);if(o.w<24||o.h<24)return;const l=e.filter(y=>o.x>=y.x-2&&o.y>=y.y-2&&o.x+o.w<=y.x+y.w+2&&o.y+o.h<=y.y+y.h+2),c=Math.max(0,...l.map(y=>y.top)),u=[s.r,...s.clips.filter(y=>Math.abs(y.x-o.x)+Math.abs(y.y-o.y)+Math.abs(y.w-o.w)+Math.abs(y.h-o.h)<8).map(y=>y.r),...l.filter(y=>Math.abs(y.w-o.w)+Math.abs(y.h-o.h)<12).map(y=>typeof y.r=="number"?[y.r,y.r,y.r,y.r]:y.r)],h=[0,1,2,3].map(y=>Math.max(...u.map(E=>E[y]))),d=y=>Rc(y,o)&&y.w*y.h<o.w*o.h*.5,f=y=>y.kind==="fill"&&y.w>o.w*.9&&(y.paint.includes("gradient(")||!y.paint.startsWith("rgb(")),g=[...n.slice(a+1).filter(y=>y.kind!=="shadow"&&y.alpha>.1&&!y.mover&&d(y)&&!f(y)).map(y=>y.clips.reduce((E,_)=>_.turn?E:Na(E,_),y)).filter(y=>y.w>1&&y.h>1),...e.filter(y=>y.top>c+.1&&d(y)),...t.filter(y=>d(y.op)).map(y=>y.op)],v=[];for(const y of g){let E=Na({x:y.x-5,y:y.y-3,w:y.w+10,h:y.h+6},o);for(let _=0;_<v.length;_++)Rc(v[_],E,2)&&(E=hv(E,v[_]),v.splice(_,1),_=-1);E.w>0&&E.h>0&&v.push(E)}if(v.reduce((y,E)=>y+E.w*E.h,0)>o.w*o.h*.6)return;const p=y=>({...y,x:y.x-s.x,y:y.y-s.y}),m=[Cc(p(o),h),...v.map(y=>{const E=e.some(_=>Math.abs(_.w-_.h)<4&&(typeof _.r=="number"?_.r:_.r[0])>_.w*.4&&Math.abs(_.x+_.w/2-y.x-y.w/2)<4&&Math.abs(_.y+_.h/2-y.y-y.h/2)<6&&y.w<_.w+14)?y.w/2:6;return Cc(p(y),[E,E,E,E])})].join("");r.push({op:s,box:o,h:c,outline:m,key:`${s.live?s.live.currentSrc:s.src} ${Math.round(s.x)} ${Math.round(s.w)} ${Math.round(s.h)}`})}),r}class pv{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=o0}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,r=document.createElement(i?"video":"img"),s=document.createElement("div"),a={frame:s,own:r,twin:e,seen:0,ready:!1},{size:o,position:l}=t.fit;if(r.style.objectFit=/cover|contain/.exec(o)?.[0]??(o.startsWith("100%")?"fill":"none"),r.style.objectPosition=l,i){const c=r;Object.assign(c,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),c.addEventListener("loadeddata",()=>a.ready=!0)}else r.addEventListener("load",()=>a.ready=!0),r.src=t.src;return s.append(r),this.room.append(s),a}draw({scan:e,path:t,scroll:i,open:r}){const s=performance.now(),a=Math.min(50,s-this.last);if(this.last=s,e!==this.of||s-this.looked>700){this.of=e,this.looked=s,this.twins=r>.98?dv(e,this.pictures):this.twins;const l=new Set(this.twins.map(c=>c.key));for(const[c,u]of this.prints)l.has(c)||this.drop(c,u)}let o=0;for(const l of this.twins){const{op:c,box:u,h,key:d}=l,f=u.y+u.h>i+t.top&&u.y<i+t.bottom;let g=this.prints.get(d);const v=!!c.live;if(v&&f&&o++,!f||v&&o>lv){g&&(g.frame.style.visibility="hidden",g.seen=0,v&&g.own.pause());continue}g||this.prints.set(d,g=this.make(l));const{style:p}=g.frame;(g.twin.outline!==l.outline||!p.clipPath)&&(p.width=`${c.w}px`,p.height=`${c.h}px`,p.clipPath=`path(evenodd, "${l.outline}")`),g.twin=l;const m=g.own;v&&!this.still&&m.paused&&m.play().catch(()=>{}),g.seen=g.ready&&r>.98?Math.min(1,g.seen+a/260):r<1?Math.max(0,g.seen-a/120):g.seen,p.opacity=(g.seen*c.alpha).toFixed(3),p.visibility=g.seen>0?"visible":"hidden";const[y,E]=[Math.max(c.y,i+t.top-60),Math.min(c.y+c.h,i+t.bottom+60)],_=(b,M)=>t.project(b-e.width/2,M-i,h);p.transform=Zl(c.w,y-c.y,E-y,[_(c.x,y),_(c.x+c.w,y),_(c.x+c.w,E),_(c.x,E)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const Ia=32,fv=n=>-10-n,Pc=8,mv=.15,gv=34,vv=.17,xv=220;function _v(...n){const e=[];for(const{position:t,seeds:i,spins:r}of n)for(let s=0;s*3<t.length;s++){const a=-10-i[s*3+2];if(a<0)continue;const o=e[a]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,c,u]=[t[s*3],t[s*3+1],t[s*3+2]],[h,d,f,g]=[r[s*4],r[s*4+1],r[s*4+2],r[s*4+3]],v=g>5e5,p=g!==0&&!v,m=p?Math.hypot(l-h,c-d):0,[y,E]=p?[h,d]:[l,c];o.x0=Math.min(o.x0,y-m),o.x1=Math.max(o.x1,y+m),o.y0=Math.min(o.y0,E-m),o.y1=Math.max(o.y1,E+m),o.h=Math.max(o.h,u+(v?Math.max(0,f):0))}return e}const yv=(n,e)=>Math.max(n.x0-e.x1,e.x0-n.x1,n.y0-e.y1,e.y0-n.y1),ls=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Mv=240,cs=10;class wv{shown=new Float32Array(Ia).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Ia),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,r){const s=(e.y1-e.y0)/2,a={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const c of[e.x0,e.x1])for(const u of[t-s,t+s])for(const h of[0,e.h]){const d=i.project(c,u,h);a.x0=Math.min(a.x0,d.x),a.x1=Math.max(a.x1,d.x),a.y0=Math.min(a.y0,d.y),a.y1=Math.max(a.y1,d.y)}const o=Math.min(a.x0,r.width-a.x1);let l=ls(0,r.height*vv,a.y1);for(const c of this.taken){const u=c.y1-c.y0>100?r.height*mv:gv;l=Math.min(l,ls(Pc,Pc+u,yv(a,c)))}return l*=r.width>=1024?ls(-30,4,o):ls(-2,10,o),{box:a,free:l}}plan(e,t,i){const{yaw:r,pitch:s}=e;e.yaw=e.pitch=0,e.bend(1);const a=e.top-300;this.stays=this.bounds.map(o=>{const l=[];for(let u=a;u<=e.bottom+300;u+=cs){const h=this.at(o,u,e,t);l.push(h.box.y1>0&&h.box.y0<t.height?h.free:0)}let c=[0,0];for(let u=0;u<l.length;u++){let h=u;for(;l[h]>.3;)h++;h-u>c[1]-c[0]&&(c=[u,h]),u=h}if((c[1]-c[0])*cs<Mv)return[0,0];for(;c[0]>0&&l[c[0]]>0&&l[c[0]-1]<=l[c[0]];)c[0]--;for(;c[1]<l.length-1&&l[c[1]]>0&&l[c[1]+1]<=l[c[1]];)c[1]++;return[a+c[0]*cs,a+c[1]*cs]}),Object.assign(e,{yaw:r,pitch:s}),e.bend(i)}update(e,t,i,r,s){this.stays.length!==this.bounds.length&&this.plan(e,i,r);const a=this.fresh?1:1-Math.exp(-s/xv);this.fresh=!1,this.bounds.forEach((o,l)=>{const c=(o.y0+o.y1)/2-t,[u,h]=this.stays[l];if(c<=u||c>=h){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:f}=this.at(o,c,e,i);this.boxes[l]=d;const g=this.wire.some(v=>v.x>d.x0-10&&v.x<d.x1+10&&v.y>d.y0-10&&v.y<d.y1+10);this.shown[l]=Math.min(f,this.shown[l]+((g?0:f)-this.shown[l])*a)})}}function Oa(n,e){return n.setAttribute("act",new pt(new Float32Array(n.attributes.position.count).fill(-1),1)),n.userData.runs=e,n}function bv(n,e){const t=n.attributes.act;t.array.fill(-1);for(const{of:i,from:r,to:s}of n.userData.runs)t.array.fill(e(i),r,s);t.needsUpdate=!0}class Lc{position=[];uv=[];shade=[];seed=[];runs=[];vertex(e,t,i,r,s,a,o,l){this.position.push(e,t,i),this.uv.push(r,s),this.shade.push(a,o),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new Dt;return e.setAttribute("position",new pt(new Float32Array(this.position),3)),e.setAttribute("uv",new pt(new Float32Array(this.uv),2)),e.setAttribute("shade",new pt(new Float32Array(this.shade),2)),e.setAttribute("seed",new pt(new Float32Array(this.seed),3)),Oa(e,this.runs)}}class Dc{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;runs=[];thing(e,t){this.seed=[e,t,fv(this.things++)]}segment(e,t,i=1){const r=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let s=0;s<r;s++)for(const a of[s/r,(s+1)/r])this.position.push(e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let r=0;r+1<e.length;r++)this.segment(e[r],e[r+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Dt;return e.setAttribute("position",new pt(new Float32Array(this.position),3)),e.setAttribute("alpha",new pt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new pt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new pt(new Float32Array(this.spins),4)),Oa(e,this.runs)}}const Sv=(n,e)=>.44+.2*e-.18*n;function Ev(n,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let a=0;a<=i&&i;a++){const o=a/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const r=n.h-2*e,s=Math.max(1,Math.ceil(r/20));if(r>.01)for(let a=1;a<=s;a++)t.push({y:e+r*a/s,inset:0});for(let a=1;a<=i;a++){const o=a/i*(Math.PI/2);t.push({y:n.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function Uc(n,e,t,i,r){const s=[t.cy,t.delay,r],a=[s[0],s[1],-1],o=Ev(t,t.r),[l,c]=[n.position.length/3,e.position.length/3],u=t.x-i,h=u+t.w,{top:d,base:f}=t,g=t.x+t.w/2,v=t.y+t.h/2,p=[...o.map(({y:E,inset:_})=>[h-_,t.y+E]),...o.toReversed().map(({y:E,inset:_})=>[u+_,t.y+E])];for(let E=0;E+1<o.length;E++){const _=o[E],b=o[E+1],M=[[u+_.inset,t.y+_.y],[u+b.inset,t.y+b.y],[h-b.inset,t.y+b.y],[h-_.inset,t.y+_.y]];for(const S of[0,1,2,0,2,3])n.vertex(M[S][0],M[S][1],d,M[S][0],M[S][1],1,1,s)}for(let E=0;E<p.length;E++){const[_,b]=p[E],[M,S]=p[(E+1)%p.length],x=Math.hypot(M-_,S-b);if(x<.01)continue;const T=Sv((S-b)/x,-(M-_)/x),P=I=>I+Math.sign(g-i-I)*Math.min(3,Math.abs(g-i-I)),N=I=>I+Math.sign(v-I)*Math.min(3,Math.abs(v-I)),L=[[_,b,d],[_,b,f],[M,S,f],[M,S,d]];for(const I of[0,1,2,0,2,3]){const[D,k,X]=L[I];n.vertex(D,k,X,P(D),N(k),T*(X===f?.72:1),1,X===f?a:s)}}e.seed=s;const m=t.top-t.base>5,y=(E,_)=>e.path(p.map(([b,M])=>[b,M,E]),!0,_);if(y(d,m?.42:.3),m){e.seed=a,y(f,.2),e.seed=s;for(const E of[u+t.r*.3,h-t.r*.3])e.segment([E,t.y+t.h-t.r*.3,f],[E,t.y+t.h-t.r*.3,d],.3)}n.runs.push({of:t,from:l,to:n.position.length/3}),e.runs.push({of:t,from:c,to:e.position.length/3})}const ka=9,Tv=.16;function Nc(n,e){const t=n.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*Tv)+2:2})).sort((o,l)=>l.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,l)=>o+(l.cut.op.w+l.pad*2)*(l.cut.op.h+l.pad*2),0))*1.3));let[r,s,a]=[1,1,0];for(const o of t){const[l,c]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];r+l+1>i&&r>1&&([r,s,a]=[1,s+a+1,0]),[o.x,o.y]=[r,s],r+=l+1,a=Math.max(a,c)}return{items:t,w:Math.ceil(i),h:Math.ceil(s+a+1)}}function Ic(n,e,t,i){const r=[],s=[],a=[],o=[],l=[],c=[];for(let h=-1;h<ka;h++){const d=h<0?-1:(h+1)/ka;for(const{cut:f,x:g,y:v,pad:p}of n.items){const{op:m}=f,y=f.low;if(f.lift<2.6&&!y&&h>=0&&h%3!==2||y&&h>=0&&h<ka-1)continue;const[E,_]=[m.x-p-e,m.x+m.w+p-e],b=m.h+p*2,M=Math.max(1,Math.ceil(b/22)),S=f.on?.top??0,x=t(f),T=s.length/3;for(let P=0;P<M;P++){const[N,L]=[b*P/M,b*(P+1)/M];for(const[I,D]of[[0,N],[0,L],[1,L],[0,N],[1,L],[1,N]])s.push(I?_:E,m.y-p+D,f.lift),a.push((g+(I?m.w+p*2:0))/n.w,(v+D)/n.h),o.push(f.cy,f.delay,x),l.push(S,y?h<0?-2:2:d),i&&r.push(...i(f))}c.push({of:m,from:T,to:s.length/3})}}const u=new Dt;return u.setAttribute("position",new pt(new Float32Array(s),3)),u.setAttribute("uv",new pt(new Float32Array(a),2)),u.setAttribute("seed",new pt(new Float32Array(o),3)),u.setAttribute("slab",new pt(new Float32Array(l),2)),i&&u.setAttribute("span",new pt(new Float32Array(r),4)),Oa(u,c)}const qt=121,An=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Fa=n=>n*n*(3-2*n);class Av{table=new Float32Array(qt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(qt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,r=i*(1-1/t.near),s=i*(1-1/t.far),a=_=>t.lean*(1-Fa(An(_)));let o=0;const l=400;for(let _=0;_<l;_++)o+=Math.sin(a((_+.5)/l))/l;const c=(r-s)/o;let u=-e.height/2*(1-r/i),h=r;const d=c/l,f=e.height*(.5-t.anchor);let g=-1,v=-1;for(let _=0;_<l*3&&v<0;_++){const b=a((_+.5)/l);u+=Math.cos(b)*d,h-=Math.sin(b)*d;const M=u*i/(i-h);g<0&&M>=f&&(g=(_+1)*d,this.rest={y:u,z:h}),M>=e.height/2&&(v=(_+1)*d)}v<0&&(v=l*3*d),this.bottom=g,this.top=g-v;const p=Math.min(this.top-160,-e.height*.7),m=Math.max(this.bottom+320,e.height*.7);this.start=p,this.step=(m-p)/(qt-1);for(let _=0;_<qt;_++)this.lean[_]=a((g-(p+_*this.step))/c);this.bend(1);const{yaw:y,pitch:E}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:y,pitch:E}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:r}=this,s=i*(qt-1),a=h=>{const d=h*i/s;return this.lean[h]*Fa(An(e*1.35-d*.35))},o=Fa(An(e)),l=Math.round(-r/i),c=l*i+r,u=a(l);t[l*3]=this.rest.y*o-Math.cos(u)*c,t[l*3+1]=this.rest.z*o+Math.sin(u)*c,t[l*3+2]=u;for(const h of[1,-1])for(let d=l+h;d>=0&&d<qt;d+=h){const f=a(d),g=(f+t[(d-h)*3+2])/2;t[d*3]=t[(d-h)*3]-Math.cos(g)*i*h,t[d*3+1]=t[(d-h)*3+1]+Math.sin(g)*i*h,t[d*3+2]=f}}project(e,t,i=0){const r=(t-this.start)/this.step,s=Math.min(qt-2,Math.max(0,Math.floor(r))),a=r-s,o=this.table,l=o[s*3+2]+(o[s*3+5]-o[s*3+2])*An(a),c=o[s*3]+(o[s*3+3]-o[s*3])*a+Math.sin(l)*i;let u=o[s*3+1]+(o[s*3+4]-o[s*3+1])*a+Math.cos(l)*i;const h=e*Math.cos(this.yaw)+u*Math.sin(this.yaw);u=-e*Math.sin(this.yaw)+u*Math.cos(this.yaw);const d=c*Math.cos(this.pitch)-u*Math.sin(this.pitch);u=c*Math.sin(this.pitch)+u*Math.cos(this.pitch);const f=this.distance,g=f/Math.max(1,f-u);return{x:this.view.width/2+h*g,y:this.view.height/2-d*g,scale:g}}unproject(e,t,i=0){let r=0,s=0;for(let a=0;a<3;a++){let o=this.start,l=this.start+this.step*(qt-1);for(let h=0;h<24;h++)s=(o+l)/2,this.project(r,s,i).y<t?o=s:l=s;const c=this.project(0,s,i),u=(this.project(100,s,i).x-c.x)/100;r=(e-c.x)/(u||1)}return{x:r,s}}}function Oc(n,e){const t=n.width>=768,i=t?Math.min(1.75,Math.max(.74,n.width*.86/e)):1.12;return{lean:(t?69+5*An((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*An((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Ba=6,Ui=`
  #define HOVER 2.2
  #define HOVERS ${Ba}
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
`,Rn=`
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
`,za=`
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
`,Ha=`
  flat in float vAct;
  in vec2 vNow;
  in float vThere;
`,Ga=`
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
`,Va=`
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
`,Rv=`
  uniform float uTime;
  uniform float uThings[${Ia}];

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
`,hs=`${Ui}${Ga}${za}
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
`,Yi=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,kc=`
  // Light from above and behind: it pools where the sheet turns up towards it.
  vec3 lit(vec3 page, float lean, float pale) {
    float light = exp(-pow((lean - 0.52) / 0.36, 2.0));
    vec3 there = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    return mix(page, mix(there, page * (0.9 + 0.09 * light), pale), uOpen);
  }
`,us=`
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
  ${Yi}${kc}${Va}${Rn}${Ha}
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
`,Wa=`${Ui}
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
`,Xa=`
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
  ${Yi}${kc}${Rn}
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
`,Fc=`${Ui}${Ga}${za}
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
`,Bc=`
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
  ${Yi}${Va}${Rn}${Ha}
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
`,zc=`${Ui}${Rv}${Ga}${za}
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
`,Hc=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Yi}${Va}${Rn}${Ha}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,ds=12,Cv=26,Pv=`${Ui}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,Lv=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${ds}];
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
    for (int i = 0; i < ${ds}; i++) {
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
`,Gc=`${Ui}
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
`,Vc=`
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
  ${Yi}${Rn}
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
`,Dv=`${Ui}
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
`,Uv=`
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
  ${Yi}${Rn}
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
`,Nv=`${Ui}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,Iv=`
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
  ${Yi}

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
`,Cn=Math.PI*2,Ki=(n,e)=>Array.from({length:n},(t,i)=>e(i));class Ov{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,r=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,r),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const r=this.size;return[this.at[0]+e*r*this.mirror,this.at[1]+t*r,i*r]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(r=>this.to(r)),t,i)}box(e,t,i,r,s,a,o=.5){const l=h=>[[e-r/2,t-s/2,h],[e+r/2,t-s/2,h],[e+r/2,t+s/2,h],[e-r/2,t+s/2,h]],[c,u]=[l(i),l(i+a)];this.poly(c,!0,o*.7),this.poly(u,!0,o),c.forEach((h,d)=>this.line(h,u[d],o))}circle(e,t,i,r,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*r,t+Math.sin(l/s*6.28318)*r,i]),!0,a)}disc(e,t,i,r,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*r,t,i+Math.sin(l/s*6.28318)*r]),!0,a)}label(e,t,i,r,s=0){const[a,o,l]=this.to([t,i,r]);this.labels.push({text:e,x:a,y:o,h:l,align:s*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,r,s){this.still(),this.line([t,i,r],[t,i,s],.35);for(const a of[r,s])this.line([t-4,i,a],[t+4,i,a],.35);this.label(e,t+8,i,(r+s)/2,1)}}function kv(n,e,t=5){return n.flatMap(([i,r],s)=>{const[a,o]=n[(s+n.length-1)%n.length],[l,c]=n[(s+1)%n.length],u=Math.hypot(a-i,o-r),h=Math.hypot(l-i,c-r),d=Math.min(e,u/2)/u,f=Math.min(e,h/2)/h;return Ki(t+1,g=>{const v=g/t,p=1-v;return[i+(a-i)*d*p*p+(l-i)*f*v*v,r+(o-r)*d*p*p+(c-r)*f*v*v]})})}const Fv=(n,e)=>Ki(n,t=>[Math.cos((t+.5)/n*Cn)*e,Math.sin((t+.5)/n*Cn)*e]);function Wc(n){const e=(i,r,s)=>{for(let a=0;a<r;a++){const o=a/r*6.28318+.3;n.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,s,18,.55)}};n.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),n.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(r,s)=>{const a=-.9+s/15*1.8;return[Math.cos(a)*i,0,74+Math.sin(a)*i]});n.poly([...t(76),...t(84).reverse()],!0,.55),n.line([0,0,0],[0,0,10],.5),n.circle(0,0,0,26,24,.4)}function Xc(n){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?n.box(i,0,22+t*15,12,12,12,.6):n.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}n.box(0,0,0,200,40,6,.45),n.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])n.line([e,6,78],[e,6,86],.4)}function qc(n){n.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,r]=[Math.cos(t),Math.sin(t)],s=76-e*5;for(let a=0;a<6;a++){const o=kv(Fv(4,s*(1-a*.15)),24*(1-a*.12),7);n.poly(o.map(([l,c])=>[l*i-c*r,l*r+c*i,10+e*27]),!0,a?.34-a*.035:.9)}}}function jc(n,e,t){for(let i=0;i<4;i++)n.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const r=i/12*6.28318;n.line([e+Math.cos(r)*30,t+Math.sin(r)*30,0],[e+Math.cos(r)*30,t+Math.sin(r)*30,72],.22)}}function $c(n){n.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,r=Math.sqrt(1-i*i),s=t*2.39996,a=[Math.cos(s)*r,Math.sin(s)*r,i],o=c=>[a[0]*c,a[1]*c,98+a[2]*c],l=62+7*Math.sin(t*1.7);n.line(o(30),o(l),.2),n.line(o(l),o(l+3.5),1)}n.poly(Ki(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function Bv(n,e,t,i){n.seed=[-9999,0,-1];const r=-1400,s=e.height+1400;for(const a of[-1,1]){for(let o=0;o<=e.height;o+=50){const l=o%500===0?13:o%100===0?7:4;n.segment([a*(t+5),o,0],[a*(t+5+l),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,l)=>{let c=r+l*170;for(;c<s;){const u=520+(c*7+l*131)%460;n.segment([a*(t+o),c,0],[a*(t+o),Math.min(s,c+u),0],.15-l*.025),c+=u+180+c*3%160}});for(let o=r;o<s;o+=100)n.segment([a*(t+34),o,0],[a*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function Yc(n){n.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;n.poly(Ki(56,i=>{const r=i/56*Cn;return[Math.cos(r)*70,Math.sin(r)*70*Math.cos(t),82+Math.sin(r)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function Kc(n){n.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;n.poly(Ki(46,i=>{const r=(i/45-.5)*150,s=Math.exp(-((r/40)**2))*(46+30*Math.sin(r/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(r/7+e);return[r,t,12+Math.max(0,s)]}),!1,e===15?.95:.3+.02*e)}}function zv(n,e,t){const i="http://www.w3.org/2000/svg";let r=[];const s=document.createElementNS(i,"svg");if(s.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const g=document.createElementNS(i,"path");g.setAttribute("d",e),s.append(g),document.body.append(s),r=[g]}else{const g=t.querySelector(e);r=[...(g?.closest("svg")??g?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const a=[];for(const g of r.slice(0,24)){const v=g.getTotalLength();if(!v)continue;const p=Math.min(260,Math.max(24,Math.round(v/2))),m=v/p;let y=[];for(let E=0;E<=p;E++){const _=g.getPointAtLength(E*m),b=y[y.length-1];b&&Math.hypot(_.x-b[0],_.y-b[1])>m*1.6&&(a.push(y),y=[]),y.push([_.x,_.y])}a.push(y)}s.remove();const o=a.flat();if(!o.length)return;const[l,c]=[Math.min(...o.map(g=>g[0])),Math.max(...o.map(g=>g[0]))],[u,h]=[Math.min(...o.map(g=>g[1])),Math.max(...o.map(g=>g[1]))],d=112/Math.max(c-l,h-u,.001);n.swaying(.5,66);const f=11;for(let g=0;g<f;g++){const v=(g/(f-1)-.5)*40,p=g===0||g===f-1?.85:.26;for(const m of a)m.length>2&&n.poly(m.map(([y,E])=>[(y-(l+c)/2)*d,v,(h-E)*d+14]),!0,p)}}function Zc(n){n.turning(.3,40);const e=72,t=(i,r)=>{const s=i/e*Cn*1.6+r*Math.PI;return[Math.cos(s)*34,Math.sin(s)*34,8+i/e*158]};for(const i of[0,1])n.poly(Ki(e+1,r=>t(r,i)),!1,.9);for(let i=2;i<e;i+=4)n.line(t(i,0),t(i,1),.3)}function Jc(n){n.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Cn;n.poly(Ki(150,i=>{const r=i/150*Cn,s=46+18*Math.cos(3*r)+7*Math.cos(t);return[Math.cos(2*r)*s,Math.sin(2*r)*s,62+30*Math.sin(3*r)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Qc=n=>{jc(n,-30,0),jc(n,44,-26)},Hv={layers:qc,burst:$c,blossom:Wc,pixels:Xc,rings:Yc,wave:Kc,drums:Qc,helix:Zc,knot:Jc};function Gv(n,e,t,i){const r=e.width/2+e.gutter,s=r+(t?74:190);n.spin=[0,0,0,0],Bv(n,e,r,t);const a=new Ov(n,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:u,at:h,side:d,from:f},g)=>{const v=e.find(h);if(!v)return void e.remarks.push(`shape "${u}": nothing matches ${h}`);const p=d==="left"||!d&&g%2===0?-1:1;a.place(p*s,v.y+Math.min(v.h/2,260),p,p>0?.3:0),u==="logo"?zv(a,f??"header svg",document):Hv[u]?.(a)}),a.labels;const o=[qc,Wc,Yc,Qc,Jc],l=[$c,Kc,Zc,Xc],c=(u,h,d,f)=>{const g=e.height-160-d,v=Math.min(u.length,Math.floor(g/f)+1),p=Math.max(f,g/Math.max(1,u.length-.5));for(let m=0;m<v;m++){let y=d+m*p;for(;e.notes.some(E=>E.side===h&&y>E.y-90&&y<E.y+210)&&y<e.height;)y+=30;if(m&&y>e.height-100)break;a.place(h*s,y,h,h>0?.3:0),u[m](a)}};return c(o,1,460,t?900:720),c(l,-1,900,t?1100:860),a.labels}const eh=1500,Vv=800,wi=6,ps=2,th=2,Wv=4,Xv=60,qv=40,jv=14e5;let ih=0;const nh=new WeakMap,tr=n=>nh.get(n)??(nh.set(n,++ih),ih),$v=n=>!!n.blend||!!n.group;class Yv{constructor(e,t,i,r){this.renderer=e,this.pictures=t,this.view=i,this.quiet=r,this.films=new X0(t)}renderer;pictures;view;quiet;all=[];films;density=ps;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:r}=this.view();for(const s of xi(e.ops.filter(a=>!a.mover?.again)))t.size>=qv||s.w*s.h>i*r*1.5||!this.films.moves(s)||s.live&&!os(s.live)||t.set(s,{bare:!this.films.solid(s)});return t}build(e,t,i,r,s){const a=new Map(this.all.map(u=>[u.key,u]));this.all=[];const o=e.width/2,l=new Set(e.solids),c=new Set(e.cuts.map(u=>u.op));e.ops.forEach((u,h)=>{const{mover:d}=u,f=(b,M)=>e.ops.slice(h+1).filter(S=>!S.mover&&!r.has(S)&&!$v(S)&&S.alpha>.02&&!c.has(S)&&Di(S,b)&&!e.solids.some(x=>x!==M&&x.top>(M?.top??0)&&S.x>=x.x-1&&S.y>=x.y-1&&S.x+S.w<=x.x+x.w+1&&S.y+S.h<=x.y+x.h+1));if(!d){if(!r.has(u))return;const b=lh(u),M=s.get(u)??e.solids.reduce((T,P)=>P.top>(T?.top??0)&&oh(P,b)?P:T,null),S=this.film(a,u,null,M,t,o,e.width),x=S?f(S,M):[];x.length&&this.add(a,null,M,S,x,void 0,t,o,i);return}let g=d.on;for(;g&&!l.has(g);)g=g.on;const v=Math.max(0,d.box.x),p={...d.box,x:v,w:Math.min(e.width,d.box.x+d.box.w)-v};if(p.w<th||p.h<th)return;const{ride:m}=d;m&&(m.cuts=m.cuts.filter(b=>!r.has(b.op)));const y=new Set(m?.cuts.filter(b=>b.op.kind==="text").map(b=>b.op));if(this.add(a,d,g,p,d.ops.filter(b=>!r.get(b)?.bare&&!y.has(b)),d.masks,t,o,i),d.ops.forEach((b,M)=>{if(!r.has(b))return;const S=m?.solids.reduce((T,P)=>P.top>(T?.top??0)&&oh(P,lh(b))?P:T,null)??null,x=this.film(a,b,d,S??g,t,o,e.width,S)?d.ops.slice(M+1).filter(T=>!r.has(T)&&!y.has(T)&&T.alpha>.02&&Di(T,b)):[];x.length&&this.add(a,null,S??g,p,x,d.masks,t,o,i,d,S)}),m&&e.ops.slice(h+1).some(b=>b.mover?.ride?.window===m.window))return;const E=f(p,g),_=m?e.ops.reduce((b,{mover:M})=>(M?.ride?.window===m.window?M.ride.solids:[]).reduce((S,x)=>x.top>(S?.top??0)?x:S,b),null):null;E.length&&this.add(a,null,_?{..._,link:-1}:g,p,E,void 0,t,o,i)});for(const u of a.values())this.drop(u);return this.all.flatMap(u=>u.chunks.flatMap(h=>[h.mesh,...h.up]))}add(e,t,i,r,s,a,o,l,c,u=t,h=null){if(!s.length)return;const d=t?.again,f=u&&!d?{x:Math.min(...s.map(x=>x.x)),y:Math.min(...s.map(x=>x.y)),r:Math.max(...s.map(x=>x.x+x.w)),b:Math.max(...s.map(x=>x.y+x.h))}:{x:r.x,y:r.y,r:r.x+r.w,b:r.y+r.h};u&&!d&&([f.r,f.b]=[Math.min(f.r,f.x+14e3),Math.min(f.b,f.y+6e3)]);const g=t?.ride,v=`${g?`rides ${tr(u.element)} ${g.solids.length} ${g.cuts.length}`:t?"on":u?`along ${tr(u.element)}`:"over"} ${Object.values(r)} ${JSON.stringify(a??0)} ${d?`part ${tr(t.element)}`:c(s)}`,p=e.get(v);e.delete(v);const m={key:v,mover:t,rides:u,film:null,foot:h,box:r,ops:s,chunks:[],fade:p?.fade??null,stale:p?.stale??!1,next:p?.next??0,news:p?.news??0};p&&(p.fade=null),!m.fade&&a?.length&&(m.fade=this.fade(r,a));const y={...o,uBox:{value:new rt(r.x-l,r.y,r.w,r.h)},uStand:{value:new rt(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...rh(u,l),uFade:{value:m.fade},uFaded:{value:m.fade?1:0},uActOf:{value:-1},uNear:{value:t?3e-5:4e-5}},[E,_]=d?[1,1]:[Math.max(1,Math.ceil((f.r-f.x)/eh)),Math.max(1,Math.ceil((f.b-f.y)/eh))],[b,M]=[(f.r-f.x)/E,(f.b-f.y)/_],S=g?Kv(g.slides,f):Array.from({length:_*E},(x,T)=>({x:f.x+T%E*b,y:f.y+Math.floor(T/E)*M,w:b,h:M}));for(const[x,T]of S.entries()){const P=g?`${Object.values(T)} ${this.density} ${c(s.filter(B=>Di(B,sh(T))))} ${c(g.cuts.map(B=>B.op).filter(B=>Di(B,T)))}`:"",N=p?.chunks[x]??(g?[...e.values()].flatMap(B=>B.rides?.ride?.window===g.window?B.chunks:[]).find(B=>B.key===P&&B.map):void 0),L=N?.map??null,I=N?.cuts??null;N&&(N.map=N.cuts=null);const D=new mn({glslVersion:Oi,vertexShader:Gc,fragmentShader:Vc,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...y,uMap:{value:L},uArea:{value:new rt(T.x-l,T.y,T.w,T.h)},uPad:{value:wi}}}),k=new Nt(ch(r,l),D);k.frustumCulled=!1,k.renderOrder=3.5+Math.min(.4,this.all.length*.002);const X={key:P,area:T,map:L,mesh:k,up:[],packed:null,cuts:I};g&&this.raise(X,t,l,S),m.chunks.push(X)}this.all.push(m)}film(e,t,i,r,s,a,o,l=null){const c=(M,S)=>{const[x,T]=[Math.max(M.x,S.x),Math.max(M.y,S.y)];return{x,y:T,w:Math.min(M.x+M.w,S.x+S.w)-x,h:Math.min(M.y+M.h,S.y+S.h)-T}},u=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(M=>!M.turn).reduce(c,{x:t.x,y:t.y,w:t.w,h:t.h}),h=c(i?i.box:u,{x:0,y:-1e6,w:o,h:2e6});if(u.w<8||u.h<8||h.w<8||h.h<8)return null;const d=`plays ${t.live?`film ${tr(t.live)}`:t.src} ${i?tr(i.element):""} ${Object.values(u)} ${Object.values(h)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${r?r.top:0}`,f=e.get(d);e.delete(d);const g=f?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};g.op=t;const v=i?.masks,p={key:d,mover:null,rides:i,film:g,foot:l,box:h,ops:[t],chunks:[],fade:f?.fade??null,stale:!1,next:0,news:0};f&&(f.fade=null),!p.fade&&v?.length&&(p.fade=this.fade(h,v));const m=f?.chunks[0].map??null;f&&(f.chunks[0].map=null);const y=new mn({glslVersion:Oi,vertexShader:Gc,fragmentShader:Vc,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...s,uBox:{value:new rt(h.x-a,h.y,h.w,h.h)},uStand:{value:new rt(r?.top??0,r?.cy??0,r?.delay??0,r?r.link:-1)},...rh(i,a),uFade:{value:p.fade},uFaded:{value:p.fade?1:0},uActOf:{value:-1},uNear:{value:4e-5},uMap:{value:m},uArea:{value:new rt(u.x-a,u.y,u.w,u.h)},uPad:{value:0}}}),E=new Nt(ch(h,a),y);E.frustumCulled=!1,E.renderOrder=3.5+Math.min(.4,this.all.length*.002);const _={key:"",area:u,map:m,mesh:E,up:[],packed:null,cuts:null};p.chunks.push(_);const b=Math.min(ps,Math.max(1,this.films.fine(t)),Math.sqrt(jv/(u.w*u.h)));return g.paint=M=>{const S=performance.now(),x=_.map?.image??fs(u,b),T=ms(x,u);T.clearRect(u.x,u.y,u.w,u.h),Tn(T,M,b,this.pictures),_.map?_.map.needsUpdate=!0:y.uniforms.uMap.value=_.map=this.texture(x,!0),g.ready=!0;const P=performance.now()-S;g.cost=g.cost?g.cost*.7+P*.3:Math.min(P,6)},m||(g.paint(t),t.live?.tagName==="CANVAS"&&(g.ready=!1)),this.all.push(p),h}update(e,t,i){const r=[];let s=!i,a=!1;for(const o of this.all){const{box:l,mover:c,rides:u}=o,h=Math.max(0,e-l.y-l.h,l.y-t);if(h>500){if(h>4e3&&!o.film)for(const g of o.chunks)this.empty(g);for(const g of o.chunks)ah(g,!1);continue}if(c?.again){i&&o.chunks[0].map?o.chunks[0].mesh.visible=!0:this.renew(o);continue}const d=u?.element.isConnected?aa(u):null,f=u?.ride?.slides[0]??{x:0,y:0};for(const g of o.chunks){const{area:v,mesh:p}=g,{uniforms:m}=p.material,y=m.uPlace.value;d&&(y.set(d.x,d.y,d.sx,d.sy),m.uAlpha.value=d.alpha,o.foot&&(m.uStand.value.x=Nl(o.foot,u)));const E={x:f.x+(v.x-f.x)*y.z+y.x,y:f.y+(v.y-f.y)*y.w+y.y,w:v.w*y.z,h:v.h*y.w},_=m.uAlpha.value<.004,b=S=>!(_&&!S)&&E.x<l.x+l.w+S&&E.x+E.w>l.x-S&&E.y<l.y+l.h+S&&E.y+E.h>l.y-S;if(o.film){o.stale&&o.film.time<0&&o.film.paint(o.film.op),p.visible=!!g.map&&b(0),b(0)&&!h&&r.push(o.film);continue}const M=!g.map||o.stale;M&&b(400)&&(b(0)||!a)?(a=!0,this.paint(o,g)):M&&s&&u?.slides&&(s=!1,this.paint(o,g)),ah(g,!!g.map&&b(0))}o.stale=!1}!i&&r.length&&this.films.update(r,performance.now())}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const r=performance.now();if(r<e.next||!t.element.isConnected||i.map&&(e.news>Xv||!Rg(t.element)))return;const{ops:s,x:a,y:o}=t.again();if(s.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(s,400,()=>{}).then(()=>Bl(t.element)),e.next=r+30,i.map))return Bl(t.element);const{box:l,at:c}=t,u={x:l.x-wi,y:l.y-wi,w:l.w+wi*2,h:l.h+wi*2},h=Math.min(ps,4096/u.w,4096/u.h),d=i.map?.image??fs(u,h),f=ms(d,u);f.clearRect(u.x,u.y,u.w,u.h),f.translate(c.x-a,c.y-o),Ca(f,s,h,this.pictures),i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(d,!0),i.mesh.visible=!0;const g=performance.now();e.next=Math.max(e.next,g+(g-r)*Wv-14)}assign(e){for(const{mover:t,rides:i,ops:r,chunks:s}of this.all){const a=e((t??i)?.element??r[0]?.element);for(const{mesh:o}of s)o.material.uniforms.uActOf.value=a}}late(e){for(const t of this.all)xi(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=sh(t.area),r=Math.min(e.rides?.slides?this.density:ps,4096/i.w,4096/i.h),s=fs(i,r),a=ms(s,i);if(Ca(a,e.ops.filter(l=>Di(l,i)),r,this.pictures),t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const o=document.createElement("canvas");Ac(o,t.packed,this.density,this.pictures),t.cuts=this.texture(o);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,r){const s=t.ride,{area:a,mesh:o,cuts:l}=e,c=m=>r.findIndex(y=>m.x+m.w/2<y.x+y.w&&m.y+m.h/2<y.y+y.h)===r.indexOf(a),u=s.solids.filter(c),h=s.cuts.filter(m=>c(m.op)),d=Zv(s.ground),f={...o.material.uniforms,uSolid:o.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new rt(1,0,1,0)},uCuts:{value:l}},g=m=>[m.x-i,m.y,m.x+m.w-i,m.y+m.h],v=m=>g(Ul(m)),p=(m,y,E,_,b,M={},S={},x=!1)=>{y&&m.setAttribute("span",new pt(new Float32Array(y.flat()),4));const T=new mn({glslVersion:Oi,vertexShader:E,fragmentShader:_,uniforms:{...f,...S},defines:{RIDE:""},side:2,...M}),P=x?new zo(m,T):new Nt(m,T);P.frustumCulled=!1,P.renderOrder=b,P.visible=!1,e.up.push(P)};if(u.length){const[m,y]=[new Lc,new Dc],[E,_]=[[],[]];for(const b of u){Uc(m,y,b,i,b.link);const M=v(b);for(;E.length<m.position.length/3;)E.push(M);for(;_.length<y.position.length/3;)_.push(M)}p(m.geometry(),E,hs,us,3.45),p(m.geometry(),E,hs,us,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilZPass:7682},{uShadow:{value:1}}),p(y.geometry(),_,zc,Hc,5,{transparent:!0,depthWrite:!1},{},!0)}if(h.length){e.packed=Nc(h,Math.min(2e3,3600/this.density));const m=Ic(e.packed,i,y=>y.on&&y.on.link>=0?y.on.link:y.link,y=>y.on?.ride?v(y.on):g(y.op));p(m,null,Fc,Bc,4,{transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),r=fs(e,i),s={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return Tn(ms(r,e),s,i,this.pictures),this.texture(r)}texture(e,t=!1){const i=new Go(e);return i.generateMipmaps=!0,i.minFilter=1008,i.magFilter=1006,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:r}of[t.mesh,...t.up])i.dispose(),r.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function rh(n,e){const t=n?.ride?.slides[0];return{uPlace:{value:new rt(0,0,1,1)},uOrigin:{value:new Qe(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const sh=({x:n,y:e,w:t,h:i})=>({x:n-wi,y:e-wi,w:t+wi*2,h:i+wi*2});function ah({mesh:n,up:e},t){n.visible=t;for(const i of e)i.visible=t}const oh=(n,e)=>e.x>n.x-2&&e.y>n.y-2&&e.x+e.w<n.x+n.w+2&&e.y+e.h<n.y+n.h+2;function Kv(n,e){const t=e.b-e.y>e.r-e.x&&n.length>1&&Math.abs(n[1].x-n[0].x)<24,[i,r]=t?[e.y,e.b]:[e.x,e.r],s=n.map(o=>t?[o.y,o.y+o.h]:[o.x,o.x+o.w]).sort((o,l)=>o[0]-l[0]),a=[i];return s.forEach(([,o],l)=>{const c=s[l+1],u=a[a.length-1];c&&c[0]>=o-1&&c[1]-u>Vv&&o<r&&a.push((o+c[0])/2)}),a.push(r),a.slice(1).map((o,l)=>t?{x:e.x,y:a[l],w:e.r-e.x,h:o-a[l]}:{x:a[l],y:e.y,w:o-a[l],h:e.b-e.y})}function Zv(n){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=n,e.fillRect(0,0,1,1);const[t,i,r]=[...e.getImageData(0,0,1,1).data].map(s=>s/255);return{color:new tt().setRGB(t,i,r),light:t*.3+i*.59+r*.11}}function lh(n){return n.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,r]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:r,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-r}},n)}function fs(n,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(n.w*e)),height:Math.max(1,Math.round(n.h*e))})}function ms(n,e){const t=n.getContext("2d");return $i(t),t.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),t.translate(-e.x,-e.y),t}function ch(n,e){const t=Math.max(1,Math.ceil(n.h/16)),[i,r]=[n.x-e,n.x+n.w-e],s=new Float32Array(t*18);for(let o=0;o<t;o++){const[l,c]=[n.y+n.h*o/t,n.y+n.h*(o+1)/t];s.set([i,l,0,i,c,0,r,c,0,i,l,0,r,c,0,r,l,0],o*18)}const a=new Dt;return a.setAttribute("position",new pt(s,3)),a}const qa=4,Jv=1450,Qv=1e3,ex=85,tx=170,ix=7,ja=1600,$a=15,nx=520,rx=260,Ya={link:-1,solid:null},sx=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,ax=n=>1-Math.pow(1-Math.pow(n,1.35),2.6);class ox{constructor(e,t,i,r,s,a,o){this.canvas=e,this.settings=t,this.scroller=i,this.pages=r,this.pictures=s,this.reduced=a,this.acts=o,this.renderer=new sg({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Dn,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new Yv(this.renderer,s,()=>this.view,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Qe},uHover:{value:Array.from({length:Ba},()=>new Qe(-7,0))},uScreen:{value:new Qe(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new ee},uWide:{value:0},uClean:{value:null},uCleaned:{value:0},...o.uniforms}}canvas;settings;scroller;pages;pictures;reduced;acts;scan;path;open=0;hit=Ya;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new Hh;root=new On;camera=new Wt;view={width:1,height:1};shared;labels=[];things=new wv;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";standing=[];prints=[];widened={from:0,at:-1e4};onAct=()=>{};dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),fc(document,1500)]),C0(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(xi(t.ops),ja,this.late);const i=await Jl(ja);return this.dead||((i||xi(t.ops).some(r=>r.kind==="image"&&r.src&&!r.src.startsWith("data:")&&(e.seeThrough(r.src)||e.ground(r.src))))&&(t=this.pages.read(this.scroller,e)??t),await e.load(xi(t.ops),ja,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){const i=this.acts.all.length?90:700;let r=this.read();if(await Jl(i)){if(t())return null;r=this.read()}return!r||this.dead?!1:!e&&hh(r)===this.signature?(this.scan.links=r.links,this.follow(r),this.frames=$l(r),this.scan.ops.forEach((s,a)=>s.element=r.ops[a]?.element),this.scan.solids.forEach((s,a)=>s.element=r.solids[a]?.element??s.element),this.enter(),!1):(await this.pictures.load(xi(r.ops),i,this.late),this.dead?!1:t()?null:(this.build(r),this.enter(),!0))}read(){return this.acts.rested(()=>this.pages.read(this.scroller,this.pictures))}shows(e){return this.scan.ops.some(t=>t.alpha>.02&&t.element&&e.contains(t.element))}hold(){const{left:e,width:t}=this.scan;yi.at={left:e,width:t,view:this.scroller.width}}enter(){const{acts:e}=this;e.all.length&&(e.clear(e.all.filter(t=>t.leaving||t.fresh&&(!t.rest||!this.shows(t.element)))),e.play(e.all.filter(t=>t.fresh),!0),this.act())}set(e){this.acts.rested(()=>{},e),this.acts.play(e.filter(t=>t.rest),!1),this.act()}act(){const{acts:e,scan:t}=this;for(const u of this.prints)this.root.remove(u),u.geometry.dispose(),u.material.dispose();this.prints=[];const i=t.width/2,{shift:r}=t.parts[0],s=(u,h)=>!!h&&u.element.contains(h),a=({rest:u})=>({x:u.l-t.left,y:u.top+r,w:u.r-u.l,h:u.b-u.top}),o=e.playing.filter(u=>e.playing.some(h=>{if(h===u||!h.element.contains(u.element))return!1;const d=a(u);return t.ops.some(f=>(f.kind==="fill"||f.kind==="image")&&!f.mover&&s(h,f.element)&&!s(u,f.element)&&f.x<=d.x+1&&f.y<=d.y+1&&f.x+f.w>=d.x+d.w-1&&f.y+f.h>=d.y+d.h-1)}));o.length&&e.clear(o);const{playing:l}=e,c=u=>{for(let h=l.length-1;h>=0;h--)if(s(l[h],u))return h;return-1};for(const u of this.standing)bv(u,h=>l.length?c(h.element):-1);this.strips.assign(c);for(const[u,h]of l.entries()){const d=a(h);let[f,g,v,p]=[d.x,d.y,d.x+d.w,d.y+d.h];for(const m of t.ops)m.mover||m.kind==="shadow"||c(m.element)!==u||([f,g]=[Math.min(f,Math.max(m.x-2,d.x-gs)),Math.min(g,Math.max(m.y-2,d.y-gs))],[v,p]=[Math.max(v,Math.min(m.x+m.w+2,d.x+d.w+gs)),Math.max(p,Math.min(m.y+m.h+2,d.y+d.h+gs))]);h.room={x:f-i,y:g,w:v-f,h:p-g}}for(const u of this.tiles){const h=l.filter(({room:v})=>v.y<u.to&&v.y+v.h>u.from);if(u.clean?.dispose(),u.clean=null,u.uniforms.uCleaned.value=h.length?1:0,u.uniforms.uClean.value=null,!h.length)continue;const d=u.doc.createElement("canvas"),f=u.ops.filter(v=>c(v.element)<0),g=!f.some(v=>!(v.kind==="fill"&&v.w>t.width*.9)&&h.some(({room:p})=>Di(v,{...p,x:p.x+i})));as(d,u,g?.5:this.fine(u),f,u.background,this.pictures),u.uniforms.uClean.value=u.clean=this.texture(d,!1);for(const v of h){const{x:p,y:m,w:y,h:E}=v.room,[_,b]=[Math.max(m,u.from),Math.min(m+E,u.to)],M=t.solids.reduce((T,P)=>P.top>(T?.top??0)&&!s(v,P.element)&&c(P.element)<0&&p+i>=P.x-2&&m>=P.y-2&&p+i+y<=P.x+P.w+2&&m+E<=P.y+P.h+2?P:T,null),S=new mn({glslVersion:Oi,vertexShader:Dv,fragmentShader:Uv,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...u.uniforms,uActOf:{value:l.indexOf(v)},uStand:{value:new rt(M?.top??0,M?.cy??0,M?.delay??0,M?M.link:-1)}}}),x=new Nt(dh(p,p+y,_,b),S);x.frustumCulled=!1,x.renderOrder=(M?3.2:.6)+l.indexOf(v)*.002,this.prints.push(x)}}this.prints.length&&this.root.add(...this.prints)}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},r)=>{const s=t[r]?.mover;if(!s)return;const{window:a,ref:o,rest:l,size:c,alone:u}=s.ride;i.element=s.element,Object.assign(i.ride,{window:a,ref:o,rest:l,size:c,alone:u})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=oa(t,e),{box:r}=e,[s,a]=[Math.max(i.x,r.x),Math.max(i.y,r.y)],[o,l]=[Math.min(i.x+i.w,r.x+r.w)-s,Math.min(i.y+i.h,r.y+r.h)-a];return o>4&&l>4?[{...t,x:s,y:a,w:o,h:l,top:Math.round(Nl(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}late=e=>{this.strips.late(e);for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)};build(e){const t=this.scan?.width,i={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.standing=[],this.trash=[],this.tiles=[],this.scan=e,this.signature=hh(e),this.frames=$l(e),this.resize();const{shared:r,pictures:s}=this,a=e.width/2,o=e.width+e.gutter*2;t&&t<e.width&&this.open>.9&&!this.reduced&&(this.widened={from:t,at:performance.now()});const l={...r,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},c=[],u=this.path.near,h=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*u),h/o),this.strips.density=this.density;const d=ux(e),f=({from:L,to:I},D,k)=>D+k/2>=L&&D+k/2<I,g=d.map(L=>{const I=[...e.solids,...e.cuts.map(D=>D.op)].filter(D=>f(L,D.y,D.h)&&D.h<Za);return{top:Math.min(L.from,...I.map(D=>D.y-3)),end:Math.max(L.to,...I.map(D=>D.y+D.h+3))}}),v=(L,I)=>d.some((D,k)=>f(D,L,I)&&L>=g[k].top&&L+I<=g[k].end);e.solids=e.solids.filter(L=>v(L.y,L.h));const p=new Set(e.solids);e.cuts=e.cuts.filter(L=>v(L.op.y,L.op.h)&&(!L.on||p.has(L.on)));const m=new Dc,y=new Map(i.tiles.map(L=>[L.key,L])),E=new Set(e.cuts.filter(L=>L.op.kind==="text").map(L=>L.op)),_=this.strips.pick(e),b=new Map;for(const{op:L,on:I,lift:D,cy:k,delay:X,link:B}of e.cuts)_.has(L)&&b.set(L,{...L,r:0,lift:D,base:I?.top??0,top:(I?.top??0)+D,cy:k,delay:X,link:B,kind:"image",on:I,element:document.body});e.cuts=e.cuts.filter(L=>!b.has(L.op));for(const[L,{bare:I}]of _)(I||b.has(L))&&E.add(L);for(const[L,{from:I,to:D,background:k,doc:X}]of d.entries()){const{top:B,end:re}=g[L],V={x:0,y:B-uh,w:e.width,h:re-B+uh*2},Q=e.ops.filter(K=>Di(K,V)&&!E.has(K)),ae=e.cuts.filter(K=>K.op.y+K.op.h/2>=I&&K.op.y+K.op.h/2<D),Le=hx(k,e),Se=Le[0]*.3+Le[1]*.59+Le[2]*.11>.5,Be={...l,uMap:{value:null},uCuts:{value:null},uGround:{value:new tt().setRGB(...Le)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uClean:{value:null},uCleaned:{value:0},uDark:{value:Se?.26:.5},uTile:{value:new ee(V.w,V.y,V.h)}},ke=ae.length?Nc(ae,Math.min(2e3,h/this.density)):null,qe=`${I} ${D} ${V.y} ${V.h} ${e.width} ${this.density} ${k} ${Ka(Q)} ${ae.length}`,A={...V,from:I,to:D,background:k,doc:X,ops:Q,key:qe,packed:ke,uniforms:Be,meshes:[],map:null,cuts:null,was:null,stale:!1,clean:null},U=y.get(qe);if(U&&!U.stale)[A.map,A.cuts]=[U.map,U.cuts],[U.map,U.cuts]=[null,null],this.dress(A);else if(!this.reduced&&this.open>.9&&!this.acts.all.length&&!Q.some(K=>K.mover)){const K=i.tiles.find(W=>W.map&&!W.was&&W.from===I&&W.to===D&&W.w===V.w&&W.y===V.y&&W.h===V.h&&!W.ops.some(j=>j.mover));K&&([A.was,K.map]=[K.map,null],Be.uWas.value=A.was,Be.uMix.value=0)}const O=(K,W,j,te,se,ge={})=>{const le=this.mesh(K,W,j,te,se,ge);return c.push(le),le};O(ir(a+e.gutter,I,D),Wa,Xa,Be,0);const $=new Lc;for(const K of e.solids)K.y+K.h/2>=I&&K.y+K.h/2<D&&Uc($,m,K,a,K.link);if($.position.length){const K=$.geometry();this.standing.push(K),A.meshes.push(O(K,hs,us,Be,3)),A.meshes.push(O(K,hs,us,{...Be,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilZPass:7682}))}if(ke){const K=Ic(ke,a,W=>W.on&&W.on.link>=0?W.on.link:W.link);this.standing.push(K),A.meshes.push(O(K,Fc,Bc,Be,4,{transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}))}for(const K of A.meshes)K.visible=!!A.map;this.tiles.push(A)}const[M,S]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],x=L=>({...l,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new ee(1,0,1)},uGround:{value:new tt().setRGB(...L)}});c.push(this.mesh(ir(a+e.gutter,-3200,0),Wa,Xa,x(M),0)),c.push(this.mesh(ir(a+e.gutter,e.height,e.height+3200),Wa,Xa,x(S),0));const T=L=>new ee(...L[0]*.3+L[1]*.59+L[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const L=e.sections.map(I=>I.y).slice(0,ds);for(;L.length<ds;)L.push(-9999);c.push(this.mesh(ir(Cv,-40,e.height+40),Pv,Lv,{...l,uDot:{value:T(e.ground)},uTrack:{value:this.track},uStops:{value:L},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const P=this.view.width<768;if(this.settings.stars!==!1){const L=(k,X,B,re,V)=>{const Q={value:e.width/Math.round(e.width/B)};c.push(this.mesh(ir(a,k,X),Nv,Iv,{...l,uPitch:Q,uDot:{value:T(re)},...V},.5,{transparent:!0,depthWrite:!1}))},I=Math.max(1,1.2/u);L(-3200,-4,(P?6.5:9)*I,M,{uTop:this.above,uEnd:{value:-4}});const D=e.height+6;L(D,e.height+3200,(P?5:6.5)*I,S,{uTop:this.below,uEnd:{value:D},uSince:this.arrived}),this.horizon()}c.push(...this.strips.build(e,l,Ka,_,b)),this.labels=Gv(m,e,P,this.settings.shapes),this.things.set(_v(m));const N=m.geometry();this.standing.push(N),c.push(this.mesh(N,zc,Hc,l,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...c),this.renderer.compile(this.scene,this.camera),this.root.remove(...i.objects),this.prints=this.prints.filter(L=>(L.geometry.dispose(),L.material.dispose(),!1));for(const L of i.trash)L.dispose();for(const L of i.tiles)this.strip(L),this.fade(L);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,r,s,a={},o=!1){const l=new mn({glslVersion:Oi,vertexShader:t,fragmentShader:i,uniforms:r,side:2,...a});this.trash.push(l,e);const c=o?new zo(e,l):new Nt(e,l);return c.frustumCulled=!1,c.renderOrder=s,c}edgeColor(e,t){const i=document.createElement("canvas"),r=t>0?e.width/24:Math.min(24,e.width/24),s=t>0?Math.max(0,t+1-r*1.5):0;if(as(i,{x:0,y:s,w:e.width,h:r},1/r,e.ops.filter(h=>(h.kind==="fill"||h.kind==="image"&&h.alpha>.5)&&!h.mover&&h.w>e.width*.9&&h.y<=s+1&&h.y+h.h>=s+r-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:a}=i.getContext("2d").getImageData(0,0,i.width,1),o=h=>a.reduce((d,f,g)=>g%4===h?d+f:d,0)/i.width/255,l=[o(0),o(1),o(2)],c=Math.max(...l),u=c>.12&&c<.62&&e.ops.some(h=>h.kind==="image"&&h.w>e.width*.9&&h.y<=s+1&&h.y+h.h>=s+r-1)?.2:1;return l.map(h=>h*u)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.clean?.dispose(),e.clean=e.uniforms.uClean.value=null,e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t,i=!1){const{path:r,middle:s,tiles:a}=this,[o,l]=[s+r.top,s+r.bottom],c=v=>Math.max(0,o-v.to,v.from-l),u=performance.now(),h=a.filter(v=>(!v.map||v.stale)&&c(v)<=t).sort((v,p)=>c(v)-c(p));for(const v of h)if(this.paint(v),this.painted=performance.now(),this.painted-u>e)break;const d=a.filter(v=>v.map),f=(this.view.width<768?26e6:72e6)/(this.density*this.density);let g=d.reduce((v,p)=>v+p.w*p.h,0);if(i&&!h.length){const v=a.filter(p=>!p.map||p.stale).sort((p,m)=>c(p)-c(m))[0];v&&g+v.w*v.h<f*.9&&(this.paint(v),this.painted=performance.now())}if(!(g<=f))for(const v of d.sort((p,m)=>c(m)-c(p))){if(g<=f||c(v)<300)break;g-=v.w*v.h,this.strip(v),this.dress(v)}}fine=e=>Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h);paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=this.fine(e),r=e.doc.createElement("canvas");if(as(r,e,i,e.ops,e.background,t),e.map=this.texture(r,!1),e.packed){const s=e.doc.createElement("canvas");Ac(s,e.packed,i,t),e.cuts=this.texture(s,!0)}this.dress(e)}texture(e,t){const i=new Go(e);return i.generateMipmaps=!0,i.minFilter=1008,i.magFilter=1006,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=Oc(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new Av(e,t);const{path:i,camera:r,shared:s}=this;this.widen(performance.now()),r.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,r.aspect=e.width/e.height,r.near=i.distance*.08,r.far=i.distance*6,r.position.set(0,0,i.distance),r.updateProjectionMatrix(),s.uClear.value=e.width>=1024?212/e.width*s.uScreen.value.x:0,s.uPath.value=i.table,s.uStart.value=i.start,s.uStep.value=i.step,s.uRange.value.set(i.top,i.bottom)}widen(e){const{path:t,view:i,scan:r,shared:s,widened:a}=this,o=Math.min(1,(e-a.at)/nx),l=1-(1-o)**3,c=a.from+(r.width-a.from)*l,u=o<1?c:r.width;s.uWide.value!==u/2&&(s.uWide.value=u/2,t.fit(i,Oc(i,u+r.gutter*2)),s.uPath.value=t.table,s.uStart.value=t.start,s.uStep.value=t.step,s.uRange.value.set(t.top,t.bottom),this.horizon())}frames=[];painted=0;moved=-1e4;drawn=0;out=()=>{};start(){const e=new Promise(t=>this.out=t);return this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick)),e}keepClear(e){this.things.keepClear(e)}close(){this.out(),this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:r}=this.path,s=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,s-r-12)-this.view.height/2-i)/(1-this.given/this.most)}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[r,s]=[t+this.scan.width/2,i+this.middle],a=this.scan.ops.find(({mover:o})=>o?.ride&&r>=o.box.x&&r<=o.box.x+o.box.w&&s>=o.box.y&&s<=o.box.y+o.box.h)?.mover.ride.window;return a&&a.scrollWidth>a.clientWidth+8&&/auto|scroll/.test(getComputedStyle(a).overflowX)?a:null}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e){const{left:t,top:i,right:r,bottom:s}=e.getBoundingClientRect();if(this.scan.ops.some(l=>l.mover?.slides&&e.contains(l.mover.element)))return!1;const a=this.scroller.top+this.scan.parts[0].shift,o=({x:l,y:c,w:u,h})=>l+u>t-this.scan.left&&l<r-this.scan.left&&c+h>i+a&&c<s+a;return!this.scan.cuts.some(l=>o(l.op))&&![...this.scan.solids,...this.riders()].some(l=>o(l)&&!(l.w>r-t&&l.h>s-i))}pick(e){if(this.open<.9)return Ya;const{scan:t,path:i}=this,r=t.width/2,s=c=>{const{x:u,s:h}=i.unproject(e.x,e.y,c);return{x:u+r,y:h+this.middle}},a=s(0),o=[...t.solids,...this.riders()].filter(c=>Math.abs(c.y+c.h/2-a.y)<c.h/2+60),l=[...new Set(o.map(c=>c.top))].sort((c,u)=>u-c);for(const c of l){const u=s(c),h=o.find(f=>f.top===c&&u.x>=f.x&&u.x<=f.x+f.w&&u.y>=f.y&&u.y<=f.y+f.h);if(!h)continue;const d=this.linkAt(u);return{link:d>=0?d:h.link,solid:h.link>=0?h:null}}return{link:this.linkAt(a),solid:null}}linkAt(e){let t=-1,i=1/0;if(this.scan.links.forEach((s,a)=>{const o=ra(s);o.w*o.h<i&&o.w>0&&e.x>=o.x&&e.x<=o.x+o.w&&e.y>=o.y&&e.y<=o.y+o.h&&([t,i]=[a,o.w*o.h])}),t>=0)return t;let r=ix;return this.scan.links.forEach((s,a)=>{const o=ra(s);if(o.w<=0||o.h>32||o.w>200)return;const l=Math.hypot(Math.max(o.x-e.x,0,e.x-o.x-o.w),Math.max(o.y-e.y,0,e.y-o.y-o.h));l<r&&([t,r]=[a,l])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+(this.path.lead-this.given*e)*this.open,e}get given(){return Math.min(this.path.lead,this.most*.5)}above={value:-1};below={value:1};horizon(){const{path:e,view:t,scan:i,given:r}=this;this.above.value=Math.min(-44,e.top+t.height/2+e.lead),this.below.value=Math.max(i.height+46,this.most+t.height/2+e.lead-r+e.bottom)}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now();this.acts.follow(e),this.acts.found.length&&this.onAct("new"),this.widen(t);const i=Math.min(50,e-this.last);this.last=e;const r=this.reduced?1:this.wanted?i/Jv:-i/Qv;this.drawn<qa&&++this.drawn===qa?this.out():this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+(this.drawn<qa?0:r))),this.open=this.wanted?ax(this.progress):sx(this.progress);const s=this.position(),a=this.reduced?1:1-Math.exp(-i/ex);this.scroll+=(s-this.scroll)*a,Math.abs(s-this.scroll)<.05&&(this.scroll=s);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/tx));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},c=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*c,this.lean.y+=(l.y-this.lean.y)*c,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const u=e-this.moved<140,h=lx(this.scan),d=this.progress===1&&!h&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:5,this.progress<1||h?0:this.view.height*(u?.6:1.4),d),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=u?Ya:this.pick(this.pointer)),this.hover(i);for(const m of this.tiles)m.was&&(m.uniforms.uMix.value=Math.min(1,m.uniforms.uMix.value+i/rx),m.uniforms.uMix.value===1&&this.fade(m));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:f}=this;f.uOpen.value=this.open,this.reduced||(f.uTime.value=(e-this.started)/1e3),this.open>.45&&(f.uSince.value=this.reduced?99:f.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const g=f.uTouch.value,v=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;v&&g.set(v.x,v.s+this.middle,g.z),g.z+=((v?1:0)-g.z)*c,f.uDone.value=this.done*this.scan.height,f.uScroll.value=this.middle,this.acts.playing.length&&this.acts.show(e,this.scan.left+this.scan.width/2,this.scan.parts[0].shift)&&this.onAct("done"),this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,acting:this.acts.playing.length>0&&this.acts.large,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const p=performance.now()-t;this.cost.frames++,this.cost.total+=p,this.cost.worst=Math.max(this.cost.worst,p),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Ba;t>=0&&i&&!this.hovers.some(r=>r.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const r of this.hovers){const s=r.id===t?1:0;if(this.reduced)r.amount=s;else for(let a=e/1e3;a>0;a-=.008){const o=Math.min(.008,a);r.speed+=((s-r.amount)*$a*$a-2*$a*r.speed)*o,r.amount+=r.speed*o}}this.hovers=this.hovers.filter(r=>r.id===t||r.amount>.004),this.shared.uHover.value.forEach((r,s)=>r.set(this.hovers[s]?.id??-7,this.hovers[s]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,r=document.createElement("canvas");return as(r,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,xi(t.ops).filter(s=>!s.mover),t.background,i),r.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const lx=n=>n.ops.some(e=>e.mover&&Cl(e.mover)),cx=(n,e)=>n==="mover"&&e?.again?e.at:n==="ride"||n==="live"||n==="pane"||n==="slides"||n==="element"||n==="on"?void 0:n==="turn"&&e?e.map(t=>Math.round(t*100)):e,Ka=n=>JSON.stringify(n.filter(e=>!e.idle),cx),hh=n=>`${n.width} ${n.height} ${n.links.length} ${Ka(n.ops)}`;function hx(n,e){if(n===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=n,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const gs=40,uh=24,Za=1100;function ux(n){const[e,t]=[260,620],i=[...n.solids.map(a=>[a.y-3,a.y+a.h+3]),...n.cuts.map(a=>[a.op.y-3,a.op.y+a.op.h+3])].sort((a,o)=>a[0]-o[0]),r=[];for(const[a,o]of i){const l=r[r.length-1];l&&a<=l[1]?l[1]=Math.max(l[1],o):r.push([a,o])}const s=[];for(const a of n.parts){let o=a.from;for(;o<a.to;){let l=Math.min(a.to,o+t);a.to-l<120&&(l=Math.min(a.to,o+Za));const c=l<a.to&&r.find(([u,h])=>l>u&&l<h);c&&(c[0]>=o+e?l=c[0]:c[1]<=o+Za&&(l=c[1])),l=Math.min(a.to,l),s.push({from:o,to:l,background:a.background,doc:a.doc}),o=l}}return s}const ir=(n,e,t)=>dh(-n,n,e,t);function dh(n,e,t,i){const r=Math.max(1,Math.ceil((i-t)/16)),s=new Float32Array(r*18);for(let o=0;o<r;o++){const l=t+(i-t)*o/r,c=t+(i-t)*(o+1)/r;s.set([n,l,0,n,c,0,e,c,0,n,l,0,e,c,0,e,l,0],o*18)}const a=new Dt;return a.setAttribute("position",new pt(s,3)),a}const dx=`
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
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${a0}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,ph=n=>n.kind==="text"?n.text:n.kind==="image"?n.src:n.kind,fh=420,px=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Pn=new Z0;let vs=null;const fx=()=>{const{style:n}=document.documentElement,e=["scrollbar-width","scrollbar-gutter"].map(i=>[i,n.getPropertyValue(i),n.getPropertyPriority(i)]),{overflowY:t}=getComputedStyle(document.documentElement);return window.innerWidth===document.documentElement.clientWidth&&document.documentElement.getBoundingClientRect().width>=window.innerWidth-.5?()=>{}:(t!=="hidden"&&n.setProperty("scrollbar-width","none","important"),n.setProperty("scrollbar-gutter","auto","important"),()=>{for(const[i,r,s]of e)r?n.setProperty(i,r,s):n.removeProperty(i);n.length||document.documentElement.removeAttribute("style")})},mx=()=>{let n=document.querySelector("[data-curved-3d-pages]");return n||(n=document.createElement("div"),n.dataset.curved3dPages="",n.setAttribute("data-curved-3d-ignore",""),n.inert=!0,document.body.append(n)),n},xs=n=>(vs?.of!==n&&(vs={of:n,is:new I0(n,mx())}),vs.is);async function gx(n){const e=xs(n);await e.open();const t=e.read(new ba(document,n),Pn);t&&await Pn.load(xi(t.ops),8e3,()=>{})}class vx{constructor(e){this.settings=e,this.unbar=fx();const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new ba(document,e);const i=this.host.attachShadow({mode:"open"}),r=new CSSStyleSheet;r.replaceSync(dx),i.adoptedStyleSheets=[r],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const s=o=>i.querySelector(o);this.root=s(".root"),this.track=s(".track"),this.length=s(".length"),this.list=s("ul"),this.back=s(".back"),this.back.querySelector("span").textContent=t.back,s("nav").setAttribute("aria-label",t.sections),s(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this}),this.acts=new Ig(this.host,()=>this.scroller.top,this.reduced),this.stage=new ox(this.canvas,e,this.scroller,xs(e),Pn,this.reduced,this.acts),this.overlay=new Hg(s(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new pv(s(".twins"),Pn,this.reduced),this.fronts=new k0(this.host),this.hovers=new B0(()=>{this.pressed=performance.now(),this.again(!1,!0),this.waits.push(window.setTimeout(()=>this.again(!1,!0),320))}),this.panes=new l0(i,this.back.parentElement,this.reduced),document.body.append(this.host);const a=Ft(document.body);a!==1&&this.host.style.setProperty("zoom",String(1/a))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;acts;overlay;panes;fronts;hovers;twins;scroller;abort=new AbortController;observers=[];reduced=px();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};unbar;closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:r}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted||(this.ready=!0,this.arrange(),i.scrollTop=r.top,e.onFrame=s=>{t.draw(s),this.twins.draw(s),this.panes.draw(s,e.frames),this.root.dataset.phase==="open"&&this.hovers.over(e.scan.links[s.hit.link]?.element??null),this.root.toggleAttribute("data-hot",s.hit.link>=0||!!this.over&&!!this.panes.at(this.over))},t.onActive=s=>{this.list.querySelectorAll("button").forEach((a,o)=>o===s?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))},e.onAct=s=>s==="done"?this.finish():this.begin(),e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),await e.start(),this.abort.signal.aborted||this.root.dataset.phase!=="loading")?!1:(this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.sweeps=1,this.sweep(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}sweeping=!1;sweeps=0;sweep=async()=>{const{scroller:e,track:t}=this;if(this.sweeping||this.waking||this.sweeps<1)return;const i=window.innerHeight*.85;if(e.most<40)return;this.sweeps--,this.sweeping=!0,Hr(1500);let r=e.top,s=!1;const a=performance.now(),o=()=>new Promise(l=>requestAnimationFrame(l));await o(),await o(),e.top<r-i/3&&(r=e.top);for(let l=r>i/2?0:i,c=0;c<15;l+=i,c++){const u=e.most;if(e.to(Math.min(l,u)),this.put=e.top,this.walked=performance.now(),await o(),await o(),rc(e),this.abort.signal.aborted)return;if(Math.abs(e.top-this.put)>i/3&&([r,s]=[e.top,!0]),l>=u||performance.now()-a>1200||this.went>a)break}!s&&this.root.dataset.phase==="open"&&(r=Math.min(t.scrollTop,e.most)),e.to(r),this.put=e.top,this.walked=performance.now(),await o(),this.sweeping=!1,s&&(this.jump=r,this.land())};woken=0;walked=-1e4;wake=async()=>{const{scroller:e}=this,t=performance.now();if(this.sweeping||t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,r=e.top,s=Math.min(e.most,i*14);if(s<40)return;Hr(2e3);const a=c=>{e.to(c),this.put=e.top,this.walked=performance.now()};this.waking=!0,r>i/2&&!this.gone&&(a(0),await new Promise(c=>setTimeout(c,400)));const o=c=>c.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(c=>{const{top:u,bottom:h,width:d,height:f}=c.getBoundingClientRect();return h>0&&u<window.innerHeight&&d>80&&f>60&&o(c)>3&&o(c)<200});for(const c of[!1,!0]){if(c&&l.filter(h=>!h.isConnected||o(h)<2).length<2)break;this.waking=!c;let u=c?i:Math.max(i,this.gone);for(;u<s+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.moved>t||this.pressed>t||performance.now()-t>(c?9e3:1500));u+=i)if(a(Math.min(u,s)),await new Promise(h=>requestAnimationFrame(()=>requestAnimationFrame(h))),rc(e),!!c){if(await new Promise(h=>setTimeout(h,320)),this.moved>t||this.pressed>t)break;this.stage.glance(),this.again(!1,!0)}c||(this.gone=u<s+i?u:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),a(this.moved>t?Math.min(this.track.scrollTop,e.most):r);for(const c of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0)},c))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),this.panes.dispose(),this.fronts.dispose(),this.hovers.dispose(),this.stage.dispose(),this.acts.dispose(),yi.at=null,this.host.remove(),this.unbar(),vs?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(s=>s.name);[...t.querySelectorAll(".name")].map(s=>s.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((s,a)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=s,o.querySelector("button").addEventListener("click",()=>this.goTo(a)),a===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const r=[t,this.back].map(s=>s.getBoundingClientRect()).filter(s=>s.width);e.keepClear(r.map(s=>({x0:s.left,y0:s.top,x1:s.right,y1:s.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(s=>s.getBoundingClientRect()).filter(s=>s.width).map(s=>({x:s.x+s.width/2,y:s.y+s.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;again=(e=!1,t=!1,i=0)=>{if(!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const r=performance.now(),s=r+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-r):e?140:350*2**this.busy));this.timer&&this.due<=s&&!e||(clearTimeout(this.timer),this.due=s,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&(this.coming||this.acts.busy)&&this.kept<50)return this.kept++,this.again(e,t,90);if(this.kept=0,this.sweeping)return this.again(e,t,40);if(!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const a=performance.now()-this.moved,o=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<fh;if(o()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,fh-a),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const l=this.scroller.root;this.scroller.renew(this.settings.scroller)&&(this.grown?.unobserve(l),this.grown?.observe(this.scroller.root));const c=performance.now(),u=this.stage.refresh(e,o);this.watch?.takeRecords();const h=await u;if(h===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-c,this.busy=h&&!e&&!t?Math.min(5,this.busy+1):0,h&&this.arrange(),this.land(),h&&performance.now()-this.went<5e3&&this.sweep()},s-r))};begin(){const{acts:e,stage:t}=this;if(this.sweeping)return;if(this.waking||this.root.dataset.phase!=="open")return e.clear(e.found);const i=e.found.filter(r=>t.shows(r.element));i.length&&t.set(i),e.found.length&&!e.leaves&&this.arrive()}coming=!1;async arrive(){if(this.coming)return;this.coming=!0,clearTimeout(this.timer),this.timer=0,this.changed=!1;const e=this.stage.refresh();this.watch?.takeRecords();const t=await e;this.lastRead=performance.now(),this.coming=!1,t&&this.arrange(),this.land(),performance.now()-this.went<5e3&&this.sweep()}finish(){if(this.acts.all.some(e=>e.leaving))return void this.arrive();this.acts.clear(),this.stage.act(),this.again(!1,!0)}jump=-1;land(){this.jump<0||(this.track.scrollTo({top:this.jump,behavior:"instant"}),this.jump=-1)}went=-1e4;moveOn(){if(this.address===location.href)return;const[e,t]=[new URL(this.address),location];this.address=location.href,!(e.pathname===t.pathname&&e.search===t.search)&&(this.went=performance.now(),this.busy=0,this.stage.hold(),this.acts.wake(3e3),this.overlay.leave(),this.sweeps=3,this.rewake())}settle(e){if(Ll(e)||this.stage.carries(e))return!1;const t=Tg(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"}answer(e=!1){Hr(1500),this.acts.wake(),this.pressed=performance.now(),this.waking=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),e||this.again(!1,!0);const{scan:t}=this.stage,i=new Set(t.ops.map(ph));this.waits.push(window.setTimeout(()=>{const r=this.scroller.top+this.stage.scan.parts[0].shift;(this.stage.scan===t?[]:this.stage.scan.ops.filter(s=>!s.mover&&!i.has(ph(s))&&(s.y>r+window.innerHeight||s.y+s.h<r))).length>3&&this.rewake()},1100));for(const r of e?[900,1600]:[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),r))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&Cl(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&Dl(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}kept=0;held=0;watch;grown;listen(){const{root:e,stage:t,overlay:i,track:r,scroller:s}=this,{signal:a}=this.abort;r.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,Hr(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),(this.changed||document.getAnimations().some(M=>M.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:a,passive:!0}),window.addEventListener("scroll",M=>{if(M.target!==(s.inner?s.root:document)||this.fronts.open||this.sweeping||Math.abs(s.top-this.put)<1||performance.now()-this.walked<500)return;this.put=-1;const S=performance.now(),x=Math.abs(s.top-Math.min(r.scrollTop,s.most));if(!(x<=1||S-this.hands<300)){if(this.moveOn(),S-this.went<1200){if(this.acts.leaves)return r.scrollTo({top:s.top,behavior:"instant"});this.jump=s.top,this.waits.push(window.setTimeout(()=>this.land(),1500));return}x>140&&(this.gliding=S+900),r.scrollTo({top:s.top,behavior:S<this.gliding&&!this.reduced?"smooth":"instant"})}},{signal:a,capture:!0,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const M of["wheel","touchmove"])e.addEventListener(M,o,{signal:a,passive:!0});const l=M=>({x:M.clientX,y:M.clientY});let c=null,u=0;const h=(M,S)=>{const x=c??t.scrolls(S);x&&(c||x.style.setProperty("scroll-snap-type","none"),c=x,x.scrollBy({left:M,behavior:"instant"}),clearTimeout(u),u=window.setTimeout(()=>{c=null,x.style.removeProperty("scroll-snap-type")},180))};e.addEventListener("wheel",M=>{Math.abs(M.deltaX)>Math.abs(M.deltaY)*1.2&&h(M.deltaX,l(M))},{signal:a,passive:!0});let d=null;e.addEventListener("touchstart",({touches:[M]})=>d={x:M.clientX,y:M.clientY,sideways:!1},{signal:a,passive:!0}),e.addEventListener("touchmove",({touches:[M]})=>{if(!d)return;const[S,x]=[M.clientX-d.x,M.clientY-d.y];!d.sideways&&Math.abs(S)<Math.max(8,Math.abs(x)*1.5)||(h(-S,{x:d.x,y:d.y}),d={x:M.clientX,y:M.clientY,sideways:!0})},{signal:a,passive:!0}),r.addEventListener("pointerdown",o,{signal:a});let f=0,g=0;window.addEventListener("keydown",()=>this.fronts.expect(),{signal:a,capture:!0}),window.addEventListener("keydown",M=>{const S=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(M.key)&&(M.key!==" "||S)||(o(),M.ctrlKey||M.metaKey||M.altKey||M.defaultPrevented))return;M.preventDefault();const x=r.scrollHeight-r.clientHeight,T=r.clientHeight*.875,P=M.timeStamp-g<400?f:r.scrollTop,N={ArrowUp:-40,ArrowDown:40,PageUp:-T,PageDown:T," ":M.shiftKey?-T:T,Home:-x,End:x}[M.key];f=Math.max(0,Math.min(x,P+(M.key==="Home"||M.key==="End"?N*2:N))),g=M.timeStamp,r.scrollTo({top:f,behavior:this.reduced?"instant":"smooth"})},{signal:a,capture:!0});const v=M=>M.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",M=>{if(M.pointerType!=="mouse")return;this.stirred=performance.now();const S=l(M),x=i.noteAt(S);this.over=v(M)?null:S,t.setPointer(v(M)||x?null:S),x?t.point(x.link):v(M)&&t.point(-1)},{signal:a}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:a});for(const M of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(M,S=>S.stopPropagation(),{signal:a,passive:!0});for(const M of["click","auxclick"])e.addEventListener(M,S=>{if(v(S)||M==="auxclick"&&S.button!==1)return;const x=l(S),T=M==="click"&&this.panes.at(x);if(T)return this.panes.bring(T);this.press(i.noteAt(x)?.link??t.pick(x).link,S)},{signal:a});document.addEventListener("click",()=>this.acts.wake(),{signal:a,capture:!0}),document.addEventListener("focusin",M=>{if(this.host.contains(M.target))return;t.setPointer(null);const S=t.scan.links.findIndex(T=>T.element===M.target);t.point(S);const x=t.scan.links[S]&&ra(t.scan.links[S]);x?.w&&r.scrollTo({top:x.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:a});const p=M=>{M.key!=="Escape"||M.defaultPrevented||this.fronts.open||(this.panes.inFront?this.panes.release():this.close())};this.host.addEventListener("keydown",p,{signal:a}),window.addEventListener("keydown",M=>M.target!==this.host&&p(M),{signal:a});const m=new ResizeObserver(()=>{const M=`${e.clientWidth} ${e.clientHeight} ${s.height}`;if(M===y)return;const S=!y;y=M;const x=`${e.clientWidth} ${e.clientHeight}`;!S&&x!==E&&this.panes.dispose(),E=x,xs(this.settings).resize(),S||this.again(!0)});let y="",E="";m.observe(e),m.observe(document.body),s.inner?m.observe(s.root):m.observe(document.documentElement),this.grown=m;const _=new MutationObserver(M=>{if(this.moveOn(),this.root.dataset.phase==="open"&&!this.waking)for(const x of M)this.host.contains(x.target)||this.fronts.own(x)||(x.addedNodes.length?this.acts.enter(x.addedNodes):x.attributeName==="style"&&!this.follows.has(x.target)&&this.acts.note(x.target));const S=M.filter(x=>this.panes.own(x)||this.fronts.own(x)?!1:x.attributeName!=="style"||x.target===document.documentElement?!0:this.host.contains(x.target)||Wg(x.target)||Wi.has(x.target)?!1:Gr(x.target)?!0:this.follows.has(x.target)?!1:(ag(x.target)&&this.again(!1,!0),!og(x.target))).filter(x=>{const T=x.target.nodeType===1?x.target:x.target.parentElement;return!T||this.host.contains(T)||T===document.documentElement||T===document.body?!0:!this.settle(x.type==="childList"?T.firstElementChild??T:T)});S.some(x=>!this.host.contains(x.target)&&!x.target.closest?.("[data-curved-3d-ignore]"))&&this.again(!1,performance.now()-this.went<1200&&S.some(x=>x.type==="childList"))});this.watch=_,_.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),_.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const b=window.setInterval(()=>{lg()&&this.again(!1,!0);for(const M of document.getAnimations()){const{effect:S}=M,{target:x,pseudoElement:T}=S??{};Vi(M)&&x&&!T&&!this.host.contains(x)&&S.getComputedTiming().iterations!==1/0&&this.settle(x)}},300);for(const M of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])document.body.addEventListener(M,S=>{this.host.contains(S.target)||Gr(S.target)||(this.acts.wake(200),!(S instanceof TransitionEvent&&this.follows.has(S.target)&&/transform|translate|scale|opacity/.test(S.propertyName))&&(S instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(S.propertyName)||this.again(!1,!0)))},{signal:a,passive:!0});document.body.addEventListener("scroll",M=>{const S=M.target;S.nodeType===1&&S!==s.root&&!this.host.contains(S)&&mg(S)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.body.addEventListener("transitionrun",M=>{const S=M.target;M.propertyName==="opacity"&&!this.host.contains(S)&&gg(S)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.body.addEventListener("load",M=>{const{currentSrc:S}=M.target;S&&Pn.retry(S)},{signal:a,capture:!0}),document.body.addEventListener("playing",M=>{!this.host.contains(M.target)&&!xi(t.scan.ops).some(S=>S.kind==="image"&&S.live===M.target)&&this.again(!1,!0)},{signal:a,capture:!0}),this.observers.push(m,_,{disconnect:()=>clearInterval(b)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:r,field:s}=i;if(s&&r.ownerDocument===document){this.close(),this.closed.then(()=>r.focus());return}const{ctrlKey:a,metaKey:o,shiftKey:l,altKey:c,button:u}=t;if(r.ownerDocument!==document){const d=r.closest("a[href]");if(!d)return r.click(),this.answer();const f=document.createElement("a");return f.href=d.href,f.target=d.target,f.rel=d.rel,document.body.append(f),f.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:a,metaKey:o,shiftKey:l,altKey:c,button:u})),f.remove()}this.tap(r,t);const h=r.closest("a[href]");this.answer(!!h&&h.origin===location.origin&&h.pathname!==location.pathname)}tap(e,{ctrlKey:t,metaKey:i,shiftKey:r,altKey:s,button:a}){this.fronts.expect();const o=e.getBoundingClientRect(),l={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:r,altKey:s,button:a,clientX:o.x+o.width/2,clientY:o.y+o.height/2},c={...l,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...c,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...l,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",c)),e.dispatchEvent(new MouseEvent("mouseup",l)),e.dispatchEvent(new MouseEvent("click",l))}report(){const{stage:e}=this,{scan:t,cost:i}=e,r={};for(const a of t.solids)r[a.kind]=(r[a.kind]??0)+1;const s=xs(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(a=>({name:a.name,at:Math.round(a.y),lines:a.targets.map(o=>[Math.round(o.x),Math.round(o.y)])})),raised:{...r,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...Pn.blocked]},notes:[...new Set(t.remarks),...s.map(a=>`page not opened: ${a}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{vx as View,gx as warm};
