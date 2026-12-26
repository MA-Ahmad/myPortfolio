/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Gt="srgb",Un="srgb-linear",or="linear",at="srgb",Oi="300 es";function Sc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ec(){const n=lr("canvas");return n.style.display="block",n}const ho={};function co(...n){const e="THREE."+n.shift();console.log(e,...n)}function uo(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=uo(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=uo(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function en(...n){const e=n.join(" ");e in ho||(ho[e]=!0,Xe(...n))}function Tc(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Ac={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ss=Math.PI/180,Es=180/Math.PI;function Dn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Rc(n,e){return(n%e+e)%e}function Ts(n,e,t){return(1-t)*n+t*e}function In(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class et{static{et.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],u=i[r+2],c=i[r+3],d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(c!==v||l!==d||h!==f||u!==g){let p=l*d+h*f+u*g+c*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const y=Math.acos(p),E=Math.sin(y);m=Math.sin(m*y)/E,o=Math.sin(o*y)/E,l=l*m+d*o,h=h*m+f*o,u=u*m+g*o,c=c*m+v*o}else{l=l*m+d*o,h=h*m+f*o,u=u*m+g*o,c=c*m+v*o;const y=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=y,h*=y,u*=y,c*=y}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],h=i[r+2],u=i[r+3],c=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*c+l*f-h*d,e[t+1]=l*g+u*d+h*c-o*f,e[t+2]=h*g+u*f+o*d-l*c,e[t+3]=u*g-o*c-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(r/2),c=o(s/2),d=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*c+h*f*g,this._y=h*f*c-d*u*g,this._z=h*u*g+d*f*c,this._w=h*u*c-d*f*g;break;case"YXZ":this._x=d*u*c+h*f*g,this._y=h*f*c-d*u*g,this._z=h*u*g-d*f*c,this._w=h*u*c+d*f*g;break;case"ZXY":this._x=d*u*c-h*f*g,this._y=h*f*c+d*u*g,this._z=h*u*g+d*f*c,this._w=h*u*c-d*f*g;break;case"ZYX":this._x=d*u*c-h*f*g,this._y=h*f*c+d*u*g,this._z=h*u*g-d*f*c,this._w=h*u*c+d*f*g;break;case"YZX":this._x=d*u*c+h*f*g,this._y=h*f*c+d*u*g,this._z=h*u*g-d*f*c,this._w=h*u*c-d*f*g;break;case"XZY":this._x=d*u*c-h*f*g,this._y=h*f*c-d*u*g,this._z=h*u*g+d*f*c,this._w=h*u*c+d*f*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],c=t[10],d=i+o+c;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-h)*f,this._z=(a-r)*f}else if(i>o&&i>c){const f=2*Math.sqrt(1+i-o-c);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+h)/f}else if(o>c){const f=2*Math.sqrt(1+o-i-c);this._w=(s-h)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+c-i-o);this._w=(a-r)/f,this._x=(s+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=i*u+a*o+r*h-s*l,this._y=r*u+a*l+s*o-i*h,this._z=s*u+a*h+i*l-r*o,this._w=a*u-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{static{J.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(po.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(po.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),u=2*(o*t-s*r),c=2*(s*i-a*t);return this.x=t+l*h+a*c-o*u,this.y=i+l*u+o*h-s*c,this.z=r+l*c+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return As.copy(this).projectOnVector(e),this.sub(As)}reflect(e){return this.sub(As.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const As=new J,po=new tn;class $e{static{$e.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],f=i[5],g=i[8],v=r[0],p=r[3],m=r[6],y=r[1],E=r[4],_=r[7],b=r[2],M=r[5],S=r[8];return s[0]=a*v+o*y+l*b,s[3]=a*p+o*E+l*M,s[6]=a*m+o*_+l*S,s[1]=h*v+u*y+c*b,s[4]=h*p+u*E+c*M,s[7]=h*m+u*_+c*S,s[2]=d*v+f*y+g*b,s[5]=d*p+f*E+g*M,s[8]=d*m+f*_+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-i*s*u+i*o*l+r*s*h-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=u*a-o*h,d=o*l-u*s,f=h*s-a*l,g=t*c+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=c*v,e[1]=(r*h-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(i*l-h*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return en("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rs.makeScale(e,t)),this}rotate(e){return en("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rs.makeRotation(-e)),this}translate(e,t){return en("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rs=new $e,fo=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mo=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cc(){const n={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=nn(r.r),r.g=nn(r.g),r.b=nn(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?or:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return en("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return en("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Un]:{primaries:e,whitePoint:i,transfer:or,toXYZ:fo,fromXYZ:mo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:fo,fromXYZ:mo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}const Je=Cc();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let rn;class Pc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rn===void 0&&(rn=lr("canvas")),rn.width=e.width,rn.height=e.height;const r=rn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=rn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=di(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(di(t[i]/255)*255):t[i]=di(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lc=0;class Cs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ps(r[a].image)):s.push(Ps(r[a]))}else s=Ps(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ps(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let Nc=0;const Ls=new J;class Rt extends Fi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,h=Rt.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=Dn(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ls).x}get height(){return this.source.getSize(Ls).y}get depth(){return this.source.getSize(Ls).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=300,Rt.DEFAULT_ANISOTROPY=1;class rt{static{rt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const a=e.elements,o=a[0],l=a[4],h=a[8],u=a[1],c=a[5],d=a[9],f=a[2],g=a[6],v=a[10];if(Math.abs(l-u)<.01&&Math.abs(h-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(o+c+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(o+1)/2,y=(c+1)/2,E=(v+1)/2,_=(l+u)/4,b=(h+f)/4,M=(d+g)/4;return m>y&&m>E?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=_/i,s=b/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=_/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=b/s,r=M/s),this.set(i,r,s,t),this}let p=Math.sqrt((g-d)*(g-d)+(h-f)*(h-f)+(u-l)*(u-l));return Math.abs(p)<.001&&(p=1),this.x=(g-d)/p,this.y=(h-f)/p,this.z=(u-l)/p,this.w=Math.acos((o+c+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uc extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Rt(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends Uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class go extends Rt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dc extends Rt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class gt{static{gt.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,h,u,c,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,u,c,d,f,g,v,p)}set(e,t,i,r,s,a,o,l,h,u,c,d,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/sn.setFromMatrixColumn(e,0).length(),s=1/sn.setFromMatrixColumn(e,1).length(),a=1/sn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),u=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){const d=a*u,f=a*c,g=o*u,v=o*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=f+g*h,t[5]=d-v*h,t[9]=-o*l,t[2]=v-d*h,t[6]=g+f*h,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*c,g=h*u,v=h*c;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*h,t[1]=a*c,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*c,g=h*u,v=h*c;t[0]=d-v*o,t[4]=-a*c,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*c,g=o*u,v=o*c;t[0]=l*u,t[4]=g*h-f,t[8]=d*h+v,t[1]=l*c,t[5]=v*h+d,t[9]=f*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*h,g=o*l,v=o*h;t[0]=l*u,t[4]=v-d*c,t[8]=g*c+f,t[1]=c,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=f*c+g,t[10]=d-v*c}else if(e.order==="XZY"){const d=a*l,f=a*h,g=o*l,v=o*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=d*c+v,t[5]=a*u,t[9]=f*c-g,t[2]=g*c-f,t[6]=o*u,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ic,e,Oc)}lookAt(e,t,i){const r=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Ei.crossVectors(i,Ot),Ei.lengthSq()===0&&(Math.abs(i.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Ei.crossVectors(i,Ot)),Ei.normalize(),hr.crossVectors(Ot,Ei),r[0]=Ei.x,r[4]=hr.x,r[8]=Ot.x,r[1]=Ei.y,r[5]=hr.y,r[9]=Ot.y,r[2]=Ei.z,r[6]=hr.z,r[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],E=i[7],_=i[11],b=i[15],M=r[0],S=r[4],x=r[8],T=r[12],L=r[1],U=r[5],D=r[9],F=r[13],P=r[2],I=r[6],z=r[10],k=r[14],re=r[3],j=r[7],ee=r[11],se=r[15];return s[0]=a*M+o*L+l*P+h*re,s[4]=a*S+o*U+l*I+h*j,s[8]=a*x+o*D+l*z+h*ee,s[12]=a*T+o*F+l*k+h*se,s[1]=u*M+c*L+d*P+f*re,s[5]=u*S+c*U+d*I+f*j,s[9]=u*x+c*D+d*z+f*ee,s[13]=u*T+c*F+d*k+f*se,s[2]=g*M+v*L+p*P+m*re,s[6]=g*S+v*U+p*I+m*j,s[10]=g*x+v*D+p*z+m*ee,s[14]=g*T+v*F+p*k+m*se,s[3]=y*M+E*L+_*P+b*re,s[7]=y*S+E*U+_*I+b*j,s[11]=y*x+E*D+_*z+b*ee,s[15]=y*T+E*F+_*k+b*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],c=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=l*f-h*d,E=o*f-h*c,_=o*d-l*c,b=a*f-h*u,M=a*d-l*u,S=a*c-o*u;return t*(v*y-p*E+m*_)-i*(g*y-p*b+m*M)+r*(g*E-v*b+m*S)-s*(g*_-v*M+p*S)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return t*(a*u-o*h)-i*(s*u-o*l)+r*(s*h-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*o-i*a,E=t*l-r*a,_=t*h-s*a,b=i*l-r*o,M=i*h-s*o,S=r*h-s*l,x=u*v-c*g,T=u*p-d*g,L=u*m-f*g,U=c*p-d*v,D=c*m-f*v,F=d*m-f*p,P=y*F-E*D+_*U+b*L-M*T+S*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=(o*F-l*D+h*U)*I,e[1]=(r*D-i*F-s*U)*I,e[2]=(v*S-p*M+m*b)*I,e[3]=(d*M-c*S-f*b)*I,e[4]=(l*L-a*F-h*T)*I,e[5]=(t*F-r*L+s*T)*I,e[6]=(p*_-g*S-m*E)*I,e[7]=(u*S-d*_+f*E)*I,e[8]=(a*D-o*L+h*x)*I,e[9]=(i*L-t*D-s*x)*I,e[10]=(g*M-v*_+m*y)*I,e[11]=(c*_-u*M-f*y)*I,e[12]=(o*T-a*U-l*x)*I,e[13]=(t*U-i*T+r*x)*I,e[14]=(v*E-g*b-p*y)*I,e[15]=(u*b-c*E+d*y)*I,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,u=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,u*o+i,u*l-r*a,0,h*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,u=a+a,c=o+o,d=s*h,f=s*u,g=s*c,v=a*u,p=a*c,m=o*c,y=l*h,E=l*u,_=l*c,b=i.x,M=i.y,S=i.z;return r[0]=(1-(v+m))*b,r[1]=(f+_)*b,r[2]=(g-E)*b,r[3]=0,r[4]=(f-_)*M,r[5]=(1-(d+m))*M,r[6]=(p+y)*M,r[7]=0,r[8]=(g+E)*S,r[9]=(p-y)*S,r[10]=(1-(d+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=sn.set(r[0],r[1],r[2]).length();const o=sn.set(r[4],r[5],r[6]).length(),l=sn.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Yt.copy(this);const h=1/a,u=1/o,c=1/l;return Yt.elements[0]*=h,Yt.elements[1]*=h,Yt.elements[2]*=h,Yt.elements[4]*=u,Yt.elements[5]*=u,Yt.elements[6]*=u,Yt.elements[8]*=c,Yt.elements[9]*=c,Yt.elements[10]*=c,t.setFromRotationMatrix(Yt),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=2e3,l=!1){const h=this.elements,u=2*s/(t-e),c=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===2e3)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===2001)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3,l=!1){const h=this.elements,u=2/(t-e),c=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===2e3)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===2001)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const sn=new J,Yt=new gt,Ic=new J(0,0,0),Oc=new J(1,1,1),Ei=new J,hr=new J,Ot=new J,vo=new gt,xo=new tn;class Zi{constructor(e=0,t=0,i=0,r=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],u=r[9],c=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xo.setFromEuler(this),this.setFromQuaternion(xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class _o{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fc=0;const yo=new J,an=new tn,pi=new gt,cr=new J,On=new J,kc=new J,Bc=new tn,Mo=new J(1,0,0),wo=new J(0,1,0),bo=new J(0,0,1),So={type:"added"},zc={type:"removed"},on={type:"childadded",child:null},Ns={type:"childremoved",child:null};class It extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new J,t=new Zi,i=new tn,r=new J(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new $e}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.multiply(an),this}rotateOnWorldAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.premultiply(an),this}rotateX(e){return this.rotateOnAxis(Mo,e)}rotateY(e){return this.rotateOnAxis(wo,e)}rotateZ(e){return this.rotateOnAxis(bo,e)}translateOnAxis(e,t){return yo.copy(e).applyQuaternion(this.quaternion),this.position.add(yo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mo,e)}translateY(e){return this.translateOnAxis(wo,e)}translateZ(e){return this.translateOnAxis(bo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cr.copy(e):cr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),On.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(On,cr,this.up):pi.lookAt(cr,On,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),an.setFromRotationMatrix(pi),this.quaternion.premultiply(an.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(So),on.child=e,this.dispatchEvent(on),on.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zc),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(So),on.child=e,this.dispatchEvent(on),on.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,e,kc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,Bc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const c=l[h];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),c=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const h in o){const u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new J(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Fn extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hc={type:"move"};class Us{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(h,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hc)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Eo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ds(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=Rc(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ds(a,s,e+1/3),this.g=Ds(a,s,e),this.b=Ds(a,s,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=Eo[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Je.workingToColorSpace(Tt.copy(this),e),Math.round(Qe(Tt.r*255,0,255))*65536+Math.round(Qe(Tt.g*255,0,255))*256+Math.round(Qe(Tt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Tt.copy(this),t);const i=Tt.r,r=Tt.g,s=Tt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,h;const u=(o+a)/2;if(o===a)l=0,h=0;else{const c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case i:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-i)/c+2;break;case s:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Gt){Je.workingToColorSpace(Tt.copy(this),e);const t=Tt.r,i=Tt.g,r=Tt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(ur);const i=Ts(Ti.h,ur.h,t),r=Ts(Ti.s,ur.s,t),s=Ts(Ti.l,ur.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new it;it.NAMES=Eo;class Gc extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Kt=new J,fi=new J,Is=new J,mi=new J,ln=new J,hn=new J,To=new J,Os=new J,Fs=new J,ks=new J,Bs=new rt,zs=new rt,Hs=new rt;class ii{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Kt.subVectors(r,t),fi.subVectors(i,t),Is.subVectors(e,t);const a=Kt.dot(Kt),o=Kt.dot(fi),l=Kt.dot(Is),h=fi.dot(fi),u=fi.dot(Is),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;const d=1/c,f=(h*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Bs.setScalar(0),zs.setScalar(0),Hs.setScalar(0),Bs.fromBufferAttribute(e,t),zs.fromBufferAttribute(e,i),Hs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Bs,s.x),a.addScaledVector(zs,s.y),a.addScaledVector(Hs,s.z),a}static isFrontFacing(e,t,i,r){return Kt.subVectors(i,t),fi.subVectors(e,t),Kt.cross(fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Kt.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ii.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ln.subVectors(r,i),hn.subVectors(s,i),Os.subVectors(e,i);const l=ln.dot(Os),h=hn.dot(Os);if(l<=0&&h<=0)return t.copy(i);Fs.subVectors(e,r);const u=ln.dot(Fs),c=hn.dot(Fs);if(u>=0&&c<=u)return t.copy(r);const d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(ln,a);ks.subVectors(e,s);const f=ln.dot(ks),g=hn.dot(ks);if(g>=0&&f<=g)return t.copy(s);const v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(hn,o);const p=u*g-f*c;if(p<=0&&c-u>=0&&f-g>=0)return To.subVectors(s,r),o=(c-u)/(c-u+(f-g)),t.copy(r).addScaledVector(To,o);const m=1/(p+v+d);return a=v*m,o=d*m,t.copy(i).addScaledVector(ln,a).addScaledVector(hn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kn{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(s,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dr.copy(i.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bn),pr.subVectors(this.max,Bn),cn.subVectors(e.a,Bn),un.subVectors(e.b,Bn),dn.subVectors(e.c,Bn),Ai.subVectors(un,cn),Ri.subVectors(dn,un),ki.subVectors(cn,dn);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-ki.z,ki.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,ki.z,0,-ki.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-ki.y,ki.x,0];return!Gs(t,cn,un,dn,pr)||(t=[1,0,0,0,1,0,0,0,1],!Gs(t,cn,un,dn,pr))?!1:(fr.crossVectors(Ai,Ri),t=[fr.x,fr.y,fr.z],Gs(t,cn,un,dn,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new J,new J,new J,new J,new J,new J,new J,new J],Zt=new J,dr=new kn,cn=new J,un=new J,dn=new J,Ai=new J,Ri=new J,ki=new J,Bn=new J,pr=new J,fr=new J,Bi=new J;function Gs(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Bi.fromArray(n,s);const o=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),l=e.dot(Bi),h=t.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}const _t=new J,mr=new et;let Vc=0;class pt extends Fi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=In(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Ao extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ro extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qt extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Wc=new kn,zn=new J,Vs=new J;class gr{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Wc.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zn.subVectors(e,this.center);const t=zn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zn,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zn.copy(e.center).add(Vs)),this.expandByPoint(zn.copy(e.center).sub(Vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xc=0;const Vt=new gt,Ws=new It,pn=new J,Ft=new kn,Hn=new kn,bt=new J;class Nt extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sc(e)?Ro:Ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return Ws.lookAt(e),Ws.updateMatrix(),this.applyMatrix4(Ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pn).negate(),this.translate(pn.x,pn.y,pn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Ft.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Hn.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Ft.min,Hn.min),Ft.expandByPoint(bt),bt.addVectors(Ft.max,Hn.max),Ft.expandByPoint(bt)):(Ft.expandByPoint(Hn.min),Ft.expandByPoint(Hn.max))}Ft.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)bt.fromBufferAttribute(o,h),l&&(pn.fromBufferAttribute(e,h),bt.add(pn)),r=Math.max(r,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new J,l[x]=new J;const h=new J,u=new J,c=new J,d=new et,f=new et,g=new et,v=new J,p=new J;function m(x,T,L){h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,T),c.fromBufferAttribute(i,L),d.fromBufferAttribute(s,x),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,L),u.sub(h),c.sub(h),f.sub(d),g.sub(d);const U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(c,-f.y).multiplyScalar(U),p.copy(c).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(U),o[x].add(v),o[T].add(v),o[L].add(v),l[x].add(p),l[T].add(p),l[L].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,T=y.length;x<T;++x){const L=y[x],U=L.start,D=L.count;for(let F=U,P=U+D;F<P;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const E=new J,_=new J,b=new J,M=new J;function S(x){b.fromBufferAttribute(r,x),M.copy(b);const T=o[x];E.copy(T),E.sub(b.multiplyScalar(b.dot(T))).normalize(),_.crossVectors(M,T);const L=_.dot(l[x])<0?-1:1;a.setXYZW(x,E.x,E.y,E.z,L)}for(let x=0,T=y.length;x<T;++x){const L=y[x],U=L.start,D=L.count;for(let F=U,P=U+D;F<P;F+=3)S(e.getX(F+0)),S(e.getX(F+1)),S(e.getX(F+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const r=new J,s=new J,a=new J,o=new J,l=new J,h=new J,u=new J,c=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,s),c.subVectors(r,s),u.cross(c),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),o.add(u),l.add(u),h.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),c.subVectors(r,s),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){const h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)d[g++]=h[f++]}return new pt(d,u,c)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],h=e(l,i);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let u=0,c=h.length;u<c;u++){const d=h[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){const f=h[c];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const h in r){const u=r[h];this.setAttribute(h,u.clone(t))}const s=e.morphAttributes;for(const h in s){const u=[],c=s[h];for(let d=0,f=c.length;d<f;d++)u.push(c[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,u=a.length;h<u;h++){const c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xs=new J,jc=new J,qc=new $e;class Ci{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Xs.subVectors(i,t).cross(jc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Xs),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||qc.getNormalMatrix(e),r=this.coplanarPoint(Xs).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $c=0;class Gn extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const vi=new J,js=new J,vr=new J,xr=new J;class Co{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){js.copy(e).add(t).multiplyScalar(.5),vr.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(js);const s=e.distanceTo(t)*.5,a=-this.direction.dot(vr),o=xr.dot(this.direction),l=-xr.dot(vr),h=xr.lengthSq(),u=Math.abs(1-a*a);let c,d,f,g;if(u>0)if(c=a*l-o,d=a*o-l,g=s*u,c>=0)if(d>=-g)if(d<=g){const v=1/u;c*=v,d*=v,f=c*(c+a*d+2*o)+d*(a*c+d+2*l)+h}else d=s,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;else d=-s,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;else d<=-g?(c=Math.max(0,-(-a*s+o)),d=c>0?-s:Math.min(Math.max(-s,-l),s),f=-c*c+d*(d+2*l)+h):d<=g?(c=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+h):(c=Math.max(0,-(a*s+o)),d=c>0?s:Math.min(Math.max(-s,-l),s),f=-c*c+d*(d+2*l)+h);else d=a>0?-s:s,c=Math.max(0,-(a*d+o)),f=-c*c+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(js).addScaledVector(vr,d),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);const i=vi.dot(this.direction),r=vi.dot(vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,r=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,r=(e.min.x-d.x)*h),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(o=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=i.x-a.x,y=i.y-a.y,E=i.z-a.z,_=Math.abs(l),b=Math.abs(h),M=Math.abs(u);let S,x,T,L,U,D,F,P,I,z,k,re;if(_>=b&&_>=M?(T=l,D=c,I=g,re=m,l>=0?(S=h,x=u,L=d,U=f,F=v,P=p,z=y,k=E):(S=u,x=h,L=f,U=d,F=p,P=v,z=E,k=y)):b>=M?(T=h,D=d,I=v,re=y,h>=0?(S=u,x=l,L=f,U=c,F=p,P=g,z=E,k=m):(S=l,x=u,L=c,U=f,F=g,P=p,z=m,k=E)):(T=u,D=f,I=p,re=E,u>=0?(S=l,x=h,L=c,U=d,F=g,P=v,z=m,k=y):(S=h,x=l,L=d,U=c,F=v,P=g,z=y,k=m)),T===0)return null;const j=S/T,ee=x/T,se=1/T,Ce=L-j*D,ye=U-ee*D,Ge=F-j*I,Be=P-ee*I,We=z-j*re,A=k-ee*re,N=We*Be-A*Ge,O=Ce*A-ye*We,q=Ge*ye-Be*Ce;if(r){if(N<0||O<0||q<0)return null}else if((N<0||O<0||q<0)&&(N>0||O>0||q>0))return null;const ne=N+O+q;if(ne===0)return null;const $=se*(N*D+O*I+q*re);return(ne>0?$<0:$>0)?null:this.at($/ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Po extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lo=new gt,zi=new Co,_r=new gr,No=new J,yr=new J,Mr=new J,wr=new J,qs=new J,br=new J,Uo=new J,Sr=new J;class Dt extends It{constructor(e=new Nt,t=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){br.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const u=o[l],c=s[l];u!==0&&(qs.fromBufferAttribute(c,e),a?br.addScaledVector(qs,u):br.addScaledVector(qs.sub(t),u))}t.add(br)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere),_r.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(_r.containsPoint(zi.origin)===!1&&(zi.intersectSphere(_r,No)===null||zi.origin.distanceToSquared(No)>(e.far-e.near)**2))&&(Lo.copy(s).invert(),zi.copy(e.ray).applyMatrix4(Lo),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,c=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=E;_<b;_+=3){const M=o.getX(_),S=o.getX(_+1),x=o.getX(_+2);r=Er(this,m,e,i,h,u,c,M,S,x),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=o.getX(p),E=o.getX(p+1),_=o.getX(p+2);r=Er(this,a,e,i,h,u,c,y,E,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=E;_<b;_+=3){const M=_,S=_+1,x=_+2;r=Er(this,m,e,i,h,u,c,M,S,x),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=p,E=p+1,_=p+2;r=Er(this,a,e,i,h,u,c,y,E,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Yc(n,e,t,i,r,s,a,o){let l;if(e.side===1?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Sr);return h<t.near||h>t.far?null:{distance:h,point:Sr.clone(),object:n}}function Er(n,e,t,i,r,s,a,o,l,h){n.getVertexPosition(o,yr),n.getVertexPosition(l,Mr),n.getVertexPosition(h,wr);const u=Yc(n,e,t,i,yr,Mr,wr,Uo);if(u){const c=new J;ii.getBarycoord(Uo,yr,Mr,wr,c),r&&(u.uv=ii.getInterpolatedAttribute(r,o,l,h,c,new et)),s&&(u.uv1=ii.getInterpolatedAttribute(s,o,l,h,c,new et)),a&&(u.normal=ii.getInterpolatedAttribute(a,o,l,h,c,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new J,materialIndex:0};ii.getNormal(yr,Mr,wr,d.normal),u.face=d,u.barycoord=c}return u}class Do extends Rt{constructor(e=null,t=1,i=1,r,s,a,o,l,h=1003,u=1003,c,d){super(null,a,o,l,h,u,r,s,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hi=new gr,Kc=new et(.5,.5),Tr=new J;class Io{constructor(e=new Ci,t=new Ci,i=new Ci,r=new Ci,s=new Ci,a=new Ci){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],h=s[3],u=s[4],c=s[5],d=s[6],f=s[7],g=s[8],v=s[9],p=s[10],m=s[11],y=s[12],E=s[13],_=s[14],b=s[15];if(r[0].setComponents(h-a,f-u,m-g,b-y).normalize(),r[1].setComponents(h+a,f+u,m+g,b+y).normalize(),r[2].setComponents(h+o,f+c,m+v,b+E).normalize(),r[3].setComponents(h-o,f-c,m-v,b-E).normalize(),i)r[4].setComponents(l,d,p,_).normalize(),r[5].setComponents(h-l,f-d,m-p,b-_).normalize();else if(r[4].setComponents(h-l,f-d,m-p,b-_).normalize(),t===2e3)r[5].setComponents(h+l,f+d,m+p,b+_).normalize();else if(t===2001)r[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);const t=Kc.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Tr.x=r.normal.x>0?e.max.x:e.min.x,Tr.y=r.normal.y>0?e.max.y:e.min.y,Tr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zc extends Gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ar=new J,Rr=new J,Oo=new gt,Vn=new Co,Cr=new gr,$s=new J,Fo=new J;class Qc extends It{constructor(e=new Nt,t=new Zc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ar.fromBufferAttribute(t,r-1),Rr.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ar.distanceTo(Rr);e.setAttribute("lineDistance",new Qt(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cr.copy(i.boundingSphere),Cr.applyMatrix4(r),Cr.radius+=s,e.ray.intersectsSphere(Cr)===!1)return;Oo.copy(r).invert(),Vn.copy(e.ray).applyMatrix4(Oo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=i.index,c=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f-1;g<v;g+=h){const p=u.getX(g),m=u.getX(g+1),y=Pr(this,e,Vn,l,p,m,g);y&&t.push(y)}if(this.isLineLoop){const g=u.getX(f-1),v=u.getX(d),p=Pr(this,e,Vn,l,g,v,f-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f-1;g<v;g+=h){const p=Pr(this,e,Vn,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Pr(this,e,Vn,l,f-1,d,f-1);g&&t.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Pr(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Ar.fromBufferAttribute(o,r),Rr.fromBufferAttribute(o,s),t.distanceSqToSegment(Ar,Rr,$s,Fo)>i)return;$s.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo($s);if(!(l<e.near||l>e.far))return{distance:l,point:Fo.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const ko=new J,Bo=new J;class zo extends Qc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ko.fromBufferAttribute(t,r),Bo.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ko.distanceTo(Bo);e.setAttribute("lineDistance",new Qt(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ho extends Rt{constructor(e=[],t=301,i,r,s,a,o,l,h,u){super(e,t,i,r,s,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Go extends Rt{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wn extends Rt{constructor(e,t,i=1014,r,s,a,o=1003,l=1003,h,u=1026,c=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,r,s,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jc extends Wn{constructor(e,t=1014,i=301,r,s,a=1003,o=1003,l,h=1026){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vo extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rr extends Nt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],u=[],c=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(c,2));function g(v,p,m,y,E,_,b,M,S,x,T){const L=_/S,U=b/x,D=_/2,F=b/2,P=M/2,I=S+1,z=x+1;let k=0,re=0;const j=new J;for(let ee=0;ee<z;ee++){const se=ee*U-F;for(let Ce=0;Ce<I;Ce++){const ye=Ce*L-D;j[v]=ye*y,j[p]=se*E,j[m]=P,h.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[m]=M>0?1:-1,u.push(j.x,j.y,j.z),c.push(Ce/S),c.push(1-ee/x),k+=1}}for(let ee=0;ee<x;ee++)for(let se=0;se<S;se++){const Ce=d+se+I*ee,ye=d+se+I*(ee+1),Ge=d+(se+1)+I*(ee+1),Be=d+(se+1)+I*ee;l.push(Ce,ye,Be),l.push(ye,Ge,Be),re+=6}o.addGroup(f,re,T),f+=re,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ms extends Nt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,u=l+1,c=e/o,d=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const y=m*d-a;for(let E=0;E<h;E++){const _=E*c-s;g.push(_,-y,0),v.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const E=y+h*m,_=y+h*(m+1),b=y+1+h*(m+1),M=y+1+h*m;f.push(E,_,M),f.push(_,b,M)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.widthSegments,e.heightSegments)}}function fn(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Wo(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Wo(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pt(n){const e={};for(let t=0;t<n.length;t++){const i=fn(n[t]);for(const r in i)e[r]=i[r]}return e}function Wo(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function eu(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xo(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const tu={clone:fn,merge:Pt};var iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fn(e.uniforms),this.uniformsGroups=eu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(r.value);break;case"v2":this.uniforms[i].value=new et().fromArray(r.value);break;case"v3":this.uniforms[i].value=new J().fromArray(r.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class mn extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ru extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class su extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Lr=new J,Nr=new tn,ai=new J;class jo extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lr,Nr,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Nr,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lr,Nr,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Nr,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new J,qo=new et,$o=new et;class Wt extends jo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,qo,$o),t.subVectors($o,qo)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ss*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Yo extends jo{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const gn=-90,vn=1;class au extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wt(gn,vn,e,t);r.layers=this.layers,this.add(r);const s=new Wt(gn,vn,e,t);s.layers=this.layers,this.add(s);const a=new Wt(gn,vn,e,t);a.layers=this.layers,this.add(a);const o=new Wt(gn,vn,e,t);o.layers=this.layers,this.add(o);const l=new Wt(gn,vn,e,t);l.layers=this.layers,this.add(l);const h=new Wt(gn,vn,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const h of t)this.remove(h);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ou extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class gc{static{gc.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}}function Ko(n,e,t,i){const r=lu(i);switch(t){case 1021:return n*e;case 1028:return n*e/r.components*r.byteLength;case 1029:return n*e/r.components*r.byteLength;case 1030:return n*e*2/r.components*r.byteLength;case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:return n*e*4/r.components*r.byteLength;case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lu(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}})),typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Zo(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function hu(n){const e=new WeakMap;function t(o,l){const h=o.array,u=o.usage,c=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,u),o.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function i(o,l,h){const u=l.array,c=l.updateRanges;if(n.bindBuffer(h,o),c.length===0)n.bufferSubData(h,0,u);else{c.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<c.length;f++){const g=c[d],v=c[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,c[d]=v)}c.length=d+1;for(let f=0,g=c.length;f<g;f++){const v=c[f];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:r,remove:s,update:a}}var cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uu=`#ifdef USE_ALPHAHASH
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
#endif`,du=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gu=`#ifdef USE_AOMAP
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
#endif`,vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xu=`#ifdef USE_BATCHING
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
#endif`,_u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bu=`#ifdef USE_IRIDESCENCE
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
#endif`,Su=`#ifdef USE_BUMPMAP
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
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Uu=`#define PI 3.141592653589793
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
} // validated`,Du=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ou=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Vu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Xu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ku=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zu=`#ifdef USE_GRADIENTMAP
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
}`,Qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ju=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,td=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,id=`#ifdef USE_ENVMAP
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
#endif`,nd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,od=`PhysicalMaterial material;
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
#endif`,ld=`uniform sampler2D dfgLUT;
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
}`,hd=`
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
#endif`,ud=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dd=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yd=`#if defined( USE_POINTS_UV )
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
#endif`,Md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ed=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Td=`#ifdef USE_MORPHTARGETS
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
#endif`,Ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,Dd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Id=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Od=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fd=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yd=`float getShadowMask() {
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
}`,Kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zd=`#ifdef USE_SKINNING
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
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,up=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Np=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:cu,alphahash_pars_fragment:uu,alphamap_fragment:du,alphamap_pars_fragment:pu,alphatest_fragment:fu,alphatest_pars_fragment:mu,aomap_fragment:gu,aomap_pars_fragment:vu,batching_pars_vertex:xu,batching_vertex:_u,begin_vertex:yu,beginnormal_vertex:Mu,bsdfs:wu,iridescence_fragment:bu,bumpmap_pars_fragment:Su,clipping_planes_fragment:Eu,clipping_planes_pars_fragment:Tu,clipping_planes_pars_vertex:Au,clipping_planes_vertex:Ru,color_fragment:Cu,color_pars_fragment:Pu,color_pars_vertex:Lu,color_vertex:Nu,common:Uu,cube_uv_reflection_fragment:Du,defaultnormal_vertex:Iu,displacementmap_pars_vertex:Ou,displacementmap_vertex:Fu,emissivemap_fragment:ku,emissivemap_pars_fragment:Bu,colorspace_fragment:zu,colorspace_pars_fragment:Hu,envmap_fragment:Gu,envmap_common_pars_fragment:Vu,envmap_pars_fragment:Wu,envmap_pars_vertex:Xu,envmap_physical_pars_fragment:id,envmap_vertex:ju,fog_vertex:qu,fog_pars_vertex:$u,fog_fragment:Yu,fog_pars_fragment:Ku,gradientmap_pars_fragment:Zu,lightmap_pars_fragment:Qu,lights_lambert_fragment:Ju,lights_lambert_pars_fragment:ed,lights_pars_begin:td,lights_toon_fragment:nd,lights_toon_pars_fragment:rd,lights_phong_fragment:sd,lights_phong_pars_fragment:ad,lights_physical_fragment:od,lights_physical_pars_fragment:ld,lights_fragment_begin:hd,lights_fragment_maps:cd,lights_fragment_end:ud,lightprobes_pars_fragment:dd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:fd,logdepthbuf_pars_vertex:md,logdepthbuf_vertex:gd,map_fragment:vd,map_pars_fragment:xd,map_particle_fragment:_d,map_particle_pars_fragment:yd,metalnessmap_fragment:Md,metalnessmap_pars_fragment:wd,morphinstance_vertex:bd,morphcolor_vertex:Sd,morphnormal_vertex:Ed,morphtarget_pars_vertex:Td,morphtarget_vertex:Ad,normal_fragment_begin:Rd,normal_fragment_maps:Cd,normal_pars_fragment:Pd,normal_pars_vertex:Ld,normal_vertex:Nd,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:Dd,clearcoat_normal_fragment_maps:Id,clearcoat_pars_fragment:Od,iridescence_pars_fragment:Fd,opaque_fragment:kd,packing:Bd,premultiplied_alpha_fragment:zd,project_vertex:Hd,dithering_fragment:Gd,dithering_pars_fragment:Vd,roughnessmap_fragment:Wd,roughnessmap_pars_fragment:Xd,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:qd,shadowmap_vertex:$d,shadowmask_pars_fragment:Yd,skinbase_vertex:Kd,skinning_pars_vertex:Zd,skinning_vertex:Qd,skinnormal_vertex:Jd,specularmap_fragment:ep,specularmap_pars_fragment:tp,tonemapping_fragment:ip,tonemapping_pars_fragment:np,transmission_fragment:rp,transmission_pars_fragment:sp,uv_pars_fragment:ap,uv_pars_vertex:op,uv_vertex:lp,worldpos_vertex:hp,background_vert:cp,background_frag:up,backgroundCube_vert:dp,backgroundCube_frag:pp,cube_vert:fp,cube_frag:mp,depth_vert:gp,depth_frag:vp,distance_vert:xp,distance_frag:_p,equirect_vert:yp,equirect_frag:Mp,linedashed_vert:wp,linedashed_frag:bp,meshbasic_vert:Sp,meshbasic_frag:Ep,meshlambert_vert:Tp,meshlambert_frag:Ap,meshmatcap_vert:Rp,meshmatcap_frag:Cp,meshnormal_vert:Pp,meshnormal_frag:Lp,meshphong_vert:Np,meshphong_frag:Up,meshphysical_vert:Dp,meshphysical_frag:Ip,meshtoon_vert:Op,meshtoon_frag:Fp,points_vert:kp,points_frag:Bp,shadow_vert:zp,shadow_frag:Hp,sprite_vert:Gp,sprite_frag:Vp},we={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},oi={basic:{uniforms:Pt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Pt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Pt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Pt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Pt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new it(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Pt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Pt([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Pt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Pt([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Pt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Pt([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Pt([we.common,we.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Pt([we.lights,we.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};oi.physical={uniforms:Pt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ur={r:0,b:0,g:0},Wp=new gt,Qo=new $e;Qo.set(-1,0,0,0,1,0,0,0,1);function Xp(n,e,t,i,r,s){const a=new it(0);let o=r===!0?0:1,l,h,u=null,c=0,d=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){const _=y.backgroundBlurriness>0;E=e.get(E,_)}return E}function g(y){let E=!1;const _=f(y);_===null?p(a,o):_&&_.isColor&&(p(_,1),E=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,E){const _=f(E);_&&(_.isCubeTexture||_.mapping===306)?(h===void 0&&(h=new Dt(new rr(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:fn(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Qo),h.material.toneMapped=Je.getTransfer(_.colorSpace)!==at,(u!==_||c!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,c=_.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Dt(new Ms(2,2),new si({name:"BackgroundMaterial",uniforms:fn(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||c!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,c=_.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,E){y.getRGB(Ur,Xo(n)),t.buffers.color.setClear(Ur.r,Ur.g,Ur.b,E,s)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:v,dispose:m}}function jp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(U,D,F,P,I){let z=!1;const k=c(U,P,F,D);s!==k&&(s=k,h(s.object)),z=f(U,P,F,I),z&&g(U,P,F,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(U,D,F,P),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function h(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function c(U,D,F,P){const I=P.wireframe===!0;let z=i[D.id];z===void 0&&(z={},i[D.id]=z);const k=U.isInstancedMesh===!0?U.id:0;let re=z[k];re===void 0&&(re={},z[k]=re);let j=re[F.id];j===void 0&&(j={},re[F.id]=j);let ee=j[I];return ee===void 0&&(ee=d(l()),j[I]=ee),ee}function d(U){const D=[],F=[],P=[];for(let I=0;I<t;I++)D[I]=0,F[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,D,F,P){const I=s.attributes,z=D.attributes;let k=0;const re=F.getAttributes();for(const j in re)if(re[j].location>=0){const ee=I[j];let se=z[j];if(se===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(se=U.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;k++}return s.attributesNum!==k||s.index!==P}function g(U,D,F,P){const I={},z=D.attributes;let k=0;const re=F.getAttributes();for(const j in re)if(re[j].location>=0){let ee=z[j];ee===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor));const se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),I[j]=se,k++}s.attributes=I,s.attributesNum=k,s.index=P}function v(){const U=s.newAttributes;for(let D=0,F=U.length;D<F;D++)U[D]=0}function p(U){m(U,0)}function m(U,D){const F=s.newAttributes,P=s.enabledAttributes,I=s.attributeDivisors;F[U]=1,P[U]===0&&(n.enableVertexAttribArray(U),P[U]=1),I[U]!==D&&(n.vertexAttribDivisor(U,D),I[U]=D)}function y(){const U=s.newAttributes,D=s.enabledAttributes;for(let F=0,P=D.length;F<P;F++)D[F]!==U[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function E(U,D,F,P,I,z,k){k===!0?n.vertexAttribIPointer(U,D,F,I,z):n.vertexAttribPointer(U,D,F,P,I,z)}function _(U,D,F,P){v();const I=P.attributes,z=F.getAttributes(),k=D.defaultAttributeValues;for(const re in z){const j=z[re];if(j.location>=0){let ee=I[re];if(ee===void 0&&(re==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),re==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){const se=ee.normalized,Ce=ee.itemSize,ye=e.get(ee);if(ye===void 0)continue;const Ge=ye.buffer,Be=ye.type,We=ye.bytesPerElement,A=Be===n.INT||Be===n.UNSIGNED_INT||ee.gpuType===1013;if(ee.isInterleavedBufferAttribute){const N=ee.data,O=N.stride,q=ee.offset;if(N.isInstancedInterleavedBuffer){for(let ne=0;ne<j.locationSize;ne++)m(j.location+ne,N.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ne=0;ne<j.locationSize;ne++)p(j.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let ne=0;ne<j.locationSize;ne++)E(j.location+ne,Ce/j.locationSize,Be,se,O*We,(q+Ce/j.locationSize*ne)*We,A)}else{if(ee.isInstancedBufferAttribute){for(let N=0;N<j.locationSize;N++)m(j.location+N,ee.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let N=0;N<j.locationSize;N++)p(j.location+N);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let N=0;N<j.locationSize;N++)E(j.location+N,Ce/j.locationSize,Be,se,Ce*We,Ce/j.locationSize*N*We,A)}}else if(k!==void 0){const se=k[re];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(j.location,se);break;case 3:n.vertexAttrib3fv(j.location,se);break;case 4:n.vertexAttrib4fv(j.location,se);break;default:n.vertexAttrib1fv(j.location,se)}}}}y()}function b(){T();for(const U in i){const D=i[U];for(const F in D){const P=D[F];for(const I in P){const z=P[I];for(const k in z)u(z[k].object),delete z[k];delete P[I]}}delete i[U]}}function M(U){if(i[U.id]===void 0)return;const D=i[U.id];for(const F in D){const P=D[F];for(const I in P){const z=P[I];for(const k in z)u(z[k].object),delete z[k];delete P[I]}}delete i[U.id]}function S(U){for(const D in i){const F=i[D];for(const P in F){const I=F[P];if(I[U.id]===void 0)continue;const z=I[U.id];for(const k in z)u(z[k].object),delete z[k];delete I[U.id]}}}function x(U){for(const D in i){const F=i[D],P=U.isInstancedMesh===!0?U.id:0,I=F[P];if(I!==void 0){for(const z in I){const k=I[z];for(const re in k)u(k[re].object),delete k[re];delete I[z]}delete F[P],Object.keys(F).length===0&&delete i[D]}}}function T(){L(),a=!0,s!==r&&(s=r,h(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:L,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function qp(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];t.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function $p(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==1023&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const x=S===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==1009&&S!==1015&&!x&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=l(h);u!==h&&(Xe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:_,maxSamples:b,samples:M}}function Yp(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ci,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const f=c.length!==0||d||i!==0||r;return r=d,i=c.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,d){t=u(c,d,0)},this.setState=function(c,d,f){const g=c.clippingPlanes,v=c.clipIntersection,p=c.clipShadows,m=n.get(c);if(!r||g===null||g.length===0||s&&!p)s?u(null):h();else{const y=s?0:i,E=y*4;let _=m.clippingState||null;l.value=_,_=u(g,d,E,f);for(let b=0;b!==E;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,d,f,g){const v=c!==null?c.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,_=f;E!==v;++E,_+=4)a.copy(c[E]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const xn=4,Kp=6,Zp=20,Qp=256,Xn=new Yo,Jo=new it;let Ys=null,Ks=0,Zs=0,Qs=!1;const Jp=new J,Gi=new J;class el{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Jp}=s;Ys=this._renderer.getRenderTarget(),Ks=this._renderer.getActiveCubeFace(),Zs=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ys,Ks,Zs),this._renderer.xr.enabled=Qs,e.scissorTest=!1,_n(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ys=this._renderer.getRenderTarget(),Ks=this._renderer.getActiveCubeFace(),Zs=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Un,depthBuffer:!1},r=tl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ef(s)),this._blurMaterial=nf(s,e,t),this._ggxMaterial=tf(s,e,t)}return r}_compileMaterial(e){const t=new Dt(new Nt,e);this._renderer.compile(t,Xn)}_sceneToCubeUV(e,t,i,r,s){const a=new Wt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,c=h.toneMapping;h.getClearColor(Jo),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new rr,new Po({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,f=d.material;let g=!1;const v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,g=!0):(f.color.copy(Jo),g=!0);for(let p=0;p<6;p++){const m=p%3;m===0?(a.up.set(0,o[p],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[p],s.y,s.z)):m===1?(a.up.set(0,0,o[p]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[p],s.z)):(a.up.set(0,o[p],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[p]));const y=this._cubeSize;_n(r,m*y,p>2?y:0,y,y),h.setRenderTarget(r),g&&h.render(d,a),h.render(e,a)}h.toneMapping=c,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;_n(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Xn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,h=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),c=Math.sqrt(h*h-u*u),d=h*1.25,f=c*d,{_lodMax:g}=this,v=this._sizeLods[i],p=3*v*(i>g-xn?i-g+xn:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,_n(s,p,m,3*v,2*v),r.setRenderTarget(s),r.render(o,Xn),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,_n(e,p,m,3*v,2*v),r.setRenderTarget(e),r.render(o,Xn)}_blur(e,t,i,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,a),this._blurPass(s,e,i,i,a)}_blurPass(e,t,i,r,s){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=s,h.mipInt.value=this._lodMax-i;const u=this._sizeLods[r],c=3*u*(r>this._lodMax-xn?r-this._lodMax+xn:0),d=4*(this._cubeSize-u);_n(t,c,d,3*u,2*u),a.setRenderTarget(t),a.render(l,Xn)}}function ef(n){const e=[],t=[];let i=n;const r=n-xn+1+Kp;for(let s=0;s<r;s++){const a=Math.pow(2,i);e.push(a);const o=1/(a-2),l=-o,h=1+o,u=[l,l,h,l,h,h,l,l,h,h,l,h],c=6,d=6,f=3,g=new Float32Array(f*d*c),v=new Float32Array(f*d*c);for(let m=0;m<c;m++){const y=m%3*2/3-1,E=m>2?0:-1,_=[y,E,0,y+2/3,E,0,y+2/3,E+1,0,y,E,0,y+2/3,E+1,0,y,E+1,0];g.set(_,f*d*m);for(let b=0;b<d;b++){const M=u[b*2]*2-1,S=u[b*2+1]*2-1;m===0?Gi.set(1,S,M):m===1?Gi.set(-M,1,-S):m===2?Gi.set(-M,S,1):m===3?Gi.set(-1,S,-M):m===4?Gi.set(-M,-1,S):Gi.set(M,S,-1),Gi.toArray(v,(m*d+b)*f)}}const p=new Nt;p.setAttribute("position",new pt(g,f)),p.setAttribute("outputDirection",new pt(v,f)),t.push(new Dt(p,null)),i>xn&&i--}return{lodMeshes:t,sizeLods:e}}function tl(n,e,t){const i=new $t(n,e,t);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _n(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function tf(n,e,t){return new si({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Qp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Dr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function nf(n,e,t){return new si({name:"SphericalGaussianBlur",defines:{SAMPLES:Zp,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Dr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function il(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dr(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function nl(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Dr(){return`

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
			`},r=new rr(5,5,5),s=new si({name:"CubemapFromEquirect",uniforms:fn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new Dt(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new au(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function rf(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===303||f===304)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new rl(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,g=f===303||f===304,v=f===301||f===302;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new el(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new el(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===303?d.mapping=301:f===304&&(d.mapping=302),d}function l(d){let f=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function c(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:c}}function sf(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&en("WebGLRenderer: "+i+" extension not supported."),r}}}function af(n,e,t,i){const r={},s=new WeakMap;function a(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(c,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(c){const d=c.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function h(c){const d=[],f=c.index,g=c.attributes.position;let v=0;if(g===void 0)return;if(f!==null){const y=f.array;v=f.version;for(let E=0,_=y.length;E<_;E+=3){const b=y[E+0],M=y[E+1],S=y[E+2];d.push(b,M,M,S,S,b)}}else{const y=g.array;v=g.version;for(let E=0,_=y.length/3-1;E<_;E+=3){const b=E+0,M=E+1,S=E+2;d.push(b,M,M,S,S,b)}}const p=new(g.count>=65535?Ro:Ao)(d,1);p.version=v;const m=s.get(c);m&&e.remove(m),s.set(c,p)}function u(c){const d=s.get(c);if(d){const f=c.index;f!==null&&d.version<f.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function of(n,e,t){let i;function r(c){i=c}let s,a;function o(c){s=c.type,a=c.bytesPerElement}function l(c,d){n.drawElements(i,d,s,c*a),t.update(d,i,1)}function h(c,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,c*a,f),t.update(d,i,f))}function u(c,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,c,0,f);let g=0;for(let v=0;v<f;v++)g+=d[v];t.update(g,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function lf(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hf(n,e,t){const i=new WeakMap,r=new rt;function s(a,o,l){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==c){let f=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let b=o.attributes.position.count*_,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const S=new Float32Array(b*M*4*c),x=new go(S,b,M,c);x.type=1015,x.needsUpdate=!0;const T=_*4;for(let L=0;L<c;L++){const U=m[L],D=y[L],F=E[L],P=b*M*4*L;for(let I=0;I<U.count;I++){const z=I*T;g===!0&&(r.fromBufferAttribute(U,I),S[P+z+0]=r.x,S[P+z+1]=r.y,S[P+z+2]=r.z,S[P+z+3]=0),v===!0&&(r.fromBufferAttribute(D,I),S[P+z+4]=r.x,S[P+z+5]=r.y,S[P+z+6]=r.z,S[P+z+7]=0),p===!0&&(r.fromBufferAttribute(F,I),S[P+z+8]=r.x,S[P+z+9]=r.y,S[P+z+10]=r.z,S[P+z+11]=F.itemSize===4?r.w:1)}}d={count:c,texture:x,size:new et(b,M)},i.set(o,d),o.addEventListener("dispose",f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function cf(n,e,t,i,r){let s=new WeakMap;function a(h){const u=r.render.frame,c=h.geometry,d=e.get(h,c);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==u&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(h){const u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const uf={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function df(n,e,t,i,r,s){const a=new $t(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const h=new Nt;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));const u=new mn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Dt(h,u),d=new Yo(-1,1,1,-1,0,1);let f=null,g=null,v=!1,p,m=null,y=[],E=!1;this.setSize=function(_,b){a.setSize(_,b),o!==null&&o.setSize(_,b),l!==null&&l.setSize(_,b);for(let M=0;M<y.length;M++){const S=y[M];S.setSize&&S.setSize(_,b)}},this.setEffects=function(_){y=_,E=y.length>0&&y[0].isRenderPass===!0;const b=a.width,M=a.height;y.length>0&&o===null&&(o=new $t(b,M,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new $t(b,M,{type:1016,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<y.length;S++){const x=y[S];x.setSize&&x.setSize(b,M)}},this.begin=function(_,b){if(v||_.toneMapping===0&&y.length===0)return!1;if(m=b,b!==null){const M=b.width,S=b.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return E===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=0,!0},this.hasRenderPass=function(){return E},this.end=function(_,b){_.toneMapping=p,v=!0;let M=a,S=o;for(let x=0;x<y.length;x++){const T=y[x];T.enabled!==!1&&(T.render(_,S,M,b),T.needsSwap!==!1&&(M=S,S=S===o?l:o))}if(f!==_.outputColorSpace||g!==_.toneMapping){f=_.outputColorSpace,g=_.toneMapping,u.defines={},Je.getTransfer(f)===at&&(u.defines.SRGB_TRANSFER="");const x=uf[g];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(m),_.render(c,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const sl=new Rt,Js=new Wn(1,1),al=new go,ol=new Dc,ll=new Ho,hl=[],cl=[],ul=new Float32Array(16),dl=new Float32Array(9),pl=new Float32Array(4);function yn(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=hl[r];if(s===void 0&&(s=new Float32Array(r),hl[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ir(n,e){let t=cl[e];t===void 0&&(t=new Int32Array(e),cl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pf(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ff(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function mf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function gf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function vf(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;pl.set(i),n.uniformMatrix2fv(this.addr,!1,pl),wt(t,i)}}function xf(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;dl.set(i),n.uniformMatrix3fv(this.addr,!1,dl),wt(t,i)}}function _f(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Mt(t,i))return;ul.set(i),n.uniformMatrix4fv(this.addr,!1,ul),wt(t,i)}}function yf(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Mf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function wf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function bf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function Sf(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ef(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function Tf(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function Af(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function Rf(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Js.compareFunction=t.isReversedDepthBuffer()?518:515,s=Js):s=sl,t.setTexture2D(e||s,r)}function Cf(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ol,r)}function Pf(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ll,r)}function Lf(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||al,r)}function Nf(n){switch(n){case 5126:return pf;case 35664:return ff;case 35665:return mf;case 35666:return gf;case 35674:return vf;case 35675:return xf;case 35676:return _f;case 5124:case 35670:return yf;case 35667:case 35671:return Mf;case 35668:case 35672:return wf;case 35669:case 35673:return bf;case 5125:return Sf;case 36294:return Ef;case 36295:return Tf;case 36296:return Af;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Cf;case 35680:case 36300:case 36308:case 36293:return Pf;case 36289:case 36303:case 36311:case 36292:return Lf}}function Uf(n,e){n.uniform1fv(this.addr,e)}function Df(n,e){const t=yn(e,this.size,2);n.uniform2fv(this.addr,t)}function If(n,e){const t=yn(e,this.size,3);n.uniform3fv(this.addr,t)}function Of(n,e){const t=yn(e,this.size,4);n.uniform4fv(this.addr,t)}function Ff(n,e){const t=yn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kf(n,e){const t=yn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bf(n,e){const t=yn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zf(n,e){n.uniform1iv(this.addr,e)}function Hf(n,e){n.uniform2iv(this.addr,e)}function Gf(n,e){n.uniform3iv(this.addr,e)}function Vf(n,e){n.uniform4iv(this.addr,e)}function Wf(n,e){n.uniform1uiv(this.addr,e)}function Xf(n,e){n.uniform2uiv(this.addr,e)}function jf(n,e){n.uniform3uiv(this.addr,e)}function qf(n,e){n.uniform4uiv(this.addr,e)}function $f(n,e,t){const i=this.cache,r=e.length,s=Ir(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Js:a=sl;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Yf(n,e,t){const i=this.cache,r=e.length,s=Ir(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ol,s[a])}function Kf(n,e,t){const i=this.cache,r=e.length,s=Ir(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ll,s[a])}function Zf(n,e,t){const i=this.cache,r=e.length,s=Ir(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||al,s[a])}function Qf(n){switch(n){case 5126:return Uf;case 35664:return Df;case 35665:return If;case 35666:return Of;case 35674:return Ff;case 35675:return kf;case 35676:return Bf;case 5124:case 35670:return zf;case 35667:case 35671:return Hf;case 35668:case 35672:return Gf;case 35669:case 35673:return Vf;case 5125:return Wf;case 36294:return Xf;case 36295:return jf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return $f;case 35679:case 36299:case 36307:return Yf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return Zf}}class Jf{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nf(t.type)}}class em{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qf(t.type)}}class tm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function fl(n,e){n.seq.push(e),n.map[e.id]=e}function im(n,e,t){const i=n.name,r=i.length;for(ea.lastIndex=0;;){const s=ea.exec(i),a=ea.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){fl(t,h===void 0?new Jf(o,n,e):new em(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new tm(o),fl(t,u)),t=u}}}class Or{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);im(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ml(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const nm=37297;let rm=0;function sm(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const gl=new $e;function am(n){Je._getMatrix(gl,Je.workingColorSpace,n);const e=`mat3( ${gl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case or:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+sm(n.getShaderSource(e),a)}else return r}function om(n,e){const t=am(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const lm={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function hm(n,e){const t=lm[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fr=new J;function cm(){Je.getLuminanceCoefficients(Fr);const n=Fr.x.toFixed(4),e=Fr.y.toFixed(4),t=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function um(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jn).join(`
`)}function dm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function pm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function jn(n){return n!==""}function xl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _l(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ta(n){return n.replace(fm,gm)}const mm=new Map;function gm(n,e){let t=Ke[e];if(t===void 0){const i=mm.get(e);if(i!==void 0)t=Ke[i],Xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ta(t)}const vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(n){return n.replace(vm,xm)}function xm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ml(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const _m={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function ym(n){return _m[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mm={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function wm(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Mm[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const bm={302:"ENVMAP_MODE_REFRACTION"};function Sm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Em={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Tm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Em[n.combine]||"ENVMAP_BLENDING_NONE"}function Am(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rm(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ym(t),h=wm(t),u=Sm(t),c=Tm(t),d=Am(t),f=um(t),g=dm(s),v=r.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jn).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jn).join(`
`),m.length>0&&(m+=`
`)):(p=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jn).join(`
`),m=[Ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ke.tonemapping_pars_fragment:"",t.toneMapping!==0?hm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,om("linearToOutputTexel",t.outputColorSpace),cm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jn).join(`
`)),a=ta(a),a=xl(a,t),a=_l(a,t),o=ta(o),o=xl(o,t),o=_l(o,t),a=yl(a),o=yl(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Oi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=y+p+a,_=y+m+o,b=ml(r,r.VERTEX_SHADER,E),M=ml(r,r.FRAGMENT_SHADER,_);r.attachShader(v,b),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(U){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(b)||"",P=r.getShaderInfoLog(M)||"",I=D.trim(),z=F.trim(),k=P.trim();let re=!0,j=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,M);else{const ee=vl(r,b,"vertex"),se=vl(r,M,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+I+`
`+ee+`
`+se)}else I!==""?Xe("WebGLProgram: Program Info Log:",I):(z===""||k==="")&&(j=!1);j&&(U.diagnostics={runnable:re,programLog:I,vertexShader:{log:z,prefix:p},fragmentShader:{log:k,prefix:m}})}r.deleteShader(b),r.deleteShader(M),x=new Or(r,v),T=pm(r,v)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(v,nm)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}let Cm=0;class Pm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Lm(e),t.set(e,i)),i}}class Lm{constructor(e){this.id=Cm++,this.code=e,this.usedTimes=0}}function Nm(n){return n===1030||n===37490||n===36285}function Um(n,e,t,i,r,s){const a=new _o,o=new Pm,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,L,U,D,F){const P=U.fog,I=D.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,re=e.get(x.envMap||z,k),j=re&&re.mapping===306?re.image.height:null,ee=f[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const se=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Ce=se!==void 0?se.length:0;let ye=0;I.morphAttributes.position!==void 0&&(ye=1),I.morphAttributes.normal!==void 0&&(ye=2),I.morphAttributes.color!==void 0&&(ye=3);let Ge,Be,We,A;if(ee){const yt=oi[ee];Ge=yt.vertexShader,Be=yt.fragmentShader}else{Ge=x.vertexShader,Be=x.fragmentShader;const yt=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,yt,st),We=yt.id,A=st.id}const N=n.getRenderTarget(),O=n.state.buffers.depth.getReversed(),q=D.isInstancedMesh===!0,ne=D.isBatchedMesh===!0,$=!!x.map,B=!!x.matcap,K=!!re,ae=!!x.aoMap,ge=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,pe=!!x.displacementMap,fe=!!x.emissiveMap,Re=!!x.metalnessMap,He=!!x.roughnessMap,H=x.anisotropy>0,De=x.clearcoat>0,Ie=x.dispersion>0,C=x.retroreflectivity>0,w=x.iridescence>0,G=x.sheen>0,Y=x.transmission>0,te=H&&!!x.anisotropyMap,xe=De&&!!x.clearcoatMap,Me=De&&!!x.clearcoatNormalMap,X=De&&!!x.clearcoatRoughnessMap,ve=w&&!!x.iridescenceMap,_e=w&&!!x.iridescenceThicknessMap,Le=G&&!!x.sheenColorMap,ue=G&&!!x.sheenRoughnessMap,je=!!x.specularMap,Fe=!!x.specularColorMap,qe=!!x.specularIntensityMap,Ye=Y&&!!x.transmissionMap,W=Y&&!!x.thicknessMap,oe=!!x.gradientMap,de=!!x.alphaMap,Se=x.alphaTest>0,Ae=!!x.alphaHash,ce=!!x.extensions;let ze=0;x.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ze=n.toneMapping);const Ee={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:Be,defines:x.defines,customVertexShaderID:We,customFragmentShaderID:A,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:ne,batchingColor:ne&&D._colorsTexture!==null,instancing:q,instancingColor:q&&D.instanceColor!==null,instancingMorph:q&&D.morphTexture!==null,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$,matcap:B,envMap:K,envMapMode:K&&re.mapping,envMapCubeUVHeight:j,aoMap:ae,lightMap:ge,bumpMap:le,normalMap:he,displacementMap:pe,emissiveMap:fe,normalMapObjectSpace:he&&x.normalMapType===1,normalMapTangentSpace:he&&x.normalMapType===0,packedNormalMap:he&&x.normalMapType===0&&Nm(x.normalMap.format),metalnessMap:Re,roughnessMap:He,anisotropy:H,anisotropyMap:te,clearcoat:De,clearcoatMap:xe,clearcoatNormalMap:Me,clearcoatRoughnessMap:X,dispersion:Ie,retroreflection:C,iridescence:w,iridescenceMap:ve,iridescenceThicknessMap:_e,sheen:G,sheenColorMap:Le,sheenRoughnessMap:ue,specularMap:je,specularColorMap:Fe,specularIntensityMap:qe,transmission:Y,transmissionMap:Ye,thicknessMap:W,gradientMap:oe,opaque:x.transparent===!1&&x.blending===1&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:Se,alphaHash:Ae,combine:x.combine,mapUv:$&&g(x.map.channel),aoMapUv:ae&&g(x.aoMap.channel),lightMapUv:ge&&g(x.lightMap.channel),bumpMapUv:le&&g(x.bumpMap.channel),normalMapUv:he&&g(x.normalMap.channel),displacementMapUv:pe&&g(x.displacementMap.channel),emissiveMapUv:fe&&g(x.emissiveMap.channel),metalnessMapUv:Re&&g(x.metalnessMap.channel),roughnessMapUv:He&&g(x.roughnessMap.channel),anisotropyMapUv:te&&g(x.anisotropyMap.channel),clearcoatMapUv:xe&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(x.sheenRoughnessMap.channel),specularMapUv:je&&g(x.specularMap.channel),specularColorMapUv:Fe&&g(x.specularColorMap.channel),specularIntensityMapUv:qe&&g(x.specularIntensityMap.channel),transmissionMapUv:Ye&&g(x.transmissionMap.channel),thicknessMapUv:W&&g(x.thicknessMap.channel),alphaMapUv:de&&g(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(he||H),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&($||de),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:O,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:ye,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:$&&x.map.isVideoTexture===!0&&Je.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&Je.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===2,flipSided:x.side===1,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ce&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&x.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)T.push(L),T.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(T,x),y(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function y(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function E(x){const T=f[x.type];let L;if(T){const U=oi[T];L=tu.clone(U.uniforms)}else L=x.uniforms;return L}function _(x,T){let L=u.get(T);return L!==void 0?++L.usedTimes:(L=new Rm(n,T,x,r),h.push(L),u.set(T,L)),L}function b(x){if(--x.usedTimes===0){const T=h.indexOf(x);h[T]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:E,acquireProgram:_,releaseProgram:b,releaseShaderCache:M,programs:h,dispose:S}}function Dm(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Im(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,f,g,v,p,m,y){y.reversedDepth===!0&&(p=-p);const E=o(d,f,g,v,p,m);g.transmission>0?i.push(E):g.transparent===!0?r.push(E):t.push(E)}function h(d,f,g,v,p,m){const y=o(d,f,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||Im),i.length>1&&i.sort(f||wl),r.length>1&&r.sort(f||wl)}function c(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:h,finish:c,sort:u}}function Om(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new bl,n.set(i,[a])):r>=s.length?(a=new bl,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new it};break;case"SpotLight":t={position:new J,direction:new J,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function km(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Bm=0;function zm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hm(n){const e=new Fm,t=km(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new J);const r=new J,s=new gt,a=new gt;function o(h){let u=0,c=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,E=0,_=0,b=0,M=0,S=0,x=0,T=0,L=0;h.sort(zm);for(let D=0,F=h.length;D<F;D++){const P=h[D],I=P.color,z=P.intensity,k=P.distance;let re=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===1030?re=P.shadow.map.texture:re=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=I.r*z,c+=I.g*z,d+=I.b*z;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],z);L++}else if(P.isSunLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,se=t.get(P);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=se,i.sunShadowMap[g]=re;const Ce=ee.getViewportCount();for(let ye=0;ye<Ce;ye++)i.sunShadowMatrix[v+ye]=ee.getMatrix(ye),i.sunShadowCascade[v+ye]=ee._cascadeData[ye];v+=Ce,g++}i.sun[f]=j,f++}else if(P.isDirectionalLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,se=t.get(P);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,i.directionalShadow[p]=se,i.directionalShadowMap[p]=re,i.directionalShadowMatrix[p]=P.shadow.matrix,b++}i.directional[p]=j,p++}else if(P.isSpotLight){const j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(I).multiplyScalar(z),j.distance=k,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[y]=j;const ee=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,ee.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[y]=ee.matrix,P.castShadow){const se=t.get(P);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,i.spotShadow[y]=se,i.spotShadowMap[y]=re,S++}y++}else if(P.isRectAreaLight){const j=e.get(P);j.color.copy(I).multiplyScalar(z),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=j,E++}else if(P.isPointLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){const ee=P.shadow,se=t.get(P);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,se.shadowCameraNear=ee.camera.near,se.shadowCameraFar=ee.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=re,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=j,m++}else if(P.isHemisphereLight){const j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(z),j.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[_]=j,_++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;const U=i.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==y||U.rectAreaLength!==E||U.hemiLength!==_||U.numSunShadows!==g||U.numDirectionalShadows!==b||U.numPointShadows!==M||U.numSpotShadows!==S||U.numSpotMaps!==x||U.numLightProbes!==L)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=m,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=L,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=y,U.rectAreaLength=E,U.hemiLength=_,U.numSunShadows=g,U.numDirectionalShadows=b,U.numPointShadows=M,U.numSpotShadows=S,U.numSpotMaps=x,U.numLightProbes=L,i.version=Bm++)}function l(h,u){let c=0,d=0,f=0,g=0,v=0,p=0;const m=u.matrixWorldInverse;for(let y=0,E=h.length;y<E;y++){const _=h[y];if(_.isSunLight){const b=i.sun[c];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),c++}else if(_.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(_.isSpotLight){const b=i.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),g++}else if(_.isRectAreaLight){const b=i.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const b=i.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Sl(n){const e=new Hm(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){r.push(d)}function h(){e.setup(t)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Gm(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Sl(n),e.set(r,[o])):s>=a.length?(o=new Sl(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wm=`uniform sampler2D shadow_pass;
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
}`,Xm=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],jm=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],El=new gt,qn=new J,ia=new J;function qm(n,e,t){let i=new Io;const r=new et,s=new et,a=new rt,o=new ru,l=new su,h={},u=t.maxTextureSize,c={0:1,1:0,2:2},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Vm,fragmentShader:Wm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Nt;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Dt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(M,S,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===2&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const T=n.getRenderTarget(),L=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),D=n.state;D.setBlending(0),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=m!==this.type;F&&S.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=M.length;P<I;P++){const z=M[P],k=z.shadow;if(k===void 0){Xe("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const re=k.getFrameExtents();r.multiply(re),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,k.mapSize.y=s.y));const j=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=j,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===3){if(z.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new $t(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Wn(r.x,r.y,1015),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=1026,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=1003,k.map.depthTexture.magFilter=1003}else z.isPointLight?(k.map=new rl(r.x),k.map.depthTexture=new Jc(r.x,1014)):(k.map=new $t(r.x,r.y),k.map.depthTexture=new Wn(r.x,r.y,1014)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=1026,this.type===1?(k.map.depthTexture.compareFunction=j?518:515,k.map.depthTexture.minFilter=1006,k.map.depthTexture.magFilter=1006):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=1003,k.map.depthTexture.magFilter=1003);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const ee=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,x);for(let se=0;se<ee;se++){const Ce=k.getCamera(se);if(z.isPointLight){const ye=k.camera,Ge=k.matrix,Be=z.distance||ye.far;Be!==ye.far&&(ye.far=Be,ye.updateProjectionMatrix()),qn.setFromMatrixPosition(z.matrixWorld),ye.position.copy(qn),ia.copy(ye.position),ia.add(Xm[se]),ye.up.copy(jm[se]),ye.lookAt(ia),ye.updateMatrixWorld(),Ge.makeTranslation(-qn.x,-qn.y,-qn.z),El.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),k._frustum.setFromProjectionMatrix(El,ye.coordinateSystem,ye.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,se),n.clear();else{se===0&&(n.setRenderTarget(k.map),n.clear());const ye=k.getViewport(se);a.set(s.x*ye.x,s.y*ye.y,s.x*ye.z,s.y*ye.w),D.viewport(a)}i=k.getFrustum(se),_(S,x,Ce,z,this.type)}k.isPointLightShadow!==!0&&this.type===3&&y(k,x),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,L,U)};function y(M,S){const x=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new $t(r.x,r.y,{format:1030,type:1016}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,x,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,x,f,v,null)}function E(M,S,x,T){let L=null;const U=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)L=U;else if(L=x.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const D=L.uuid,F=S.uuid;let P=h[D];P===void 0&&(P={},h[D]=P);let I=P[F];I===void 0&&(I=L.clone(),P[F]=I,S.addEventListener("dispose",b)),L=I}if(L.visible=S.visible,L.wireframe=S.wireframe,T===3?L.side=S.shadowSide!==null?S.shadowSide:S.side:L.side=S.shadowSide!==null?S.shadowSide:c[S.side],L.alphaMap=S.alphaMap,L.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,L.map=S.map,L.clipShadows=S.clipShadows,L.clippingPlanes=S.clippingPlanes,L.clipIntersection=S.clipIntersection,L.displacementMap=S.displacementMap,L.displacementScale=S.displacementScale,L.displacementBias=S.displacementBias,L.wireframeLinewidth=S.wireframeLinewidth,L.linewidth=S.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const D=n.properties.get(L);D.light=x}return L}function _(M,S,x,T,L){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===3)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);const D=e.update(M),F=M.material;if(Array.isArray(F)){const P=D.groups;for(let I=0,z=P.length;I<z;I++){const k=P[I],re=F[k.materialIndex];if(re&&re.visible){const j=E(M,re,T,L);M.onBeforeShadow(n,M,S,x,D,j,k),n.renderBufferDirect(x,null,D,j,M,k),M.onAfterShadow(n,M,S,x,D,j,k)}}}else if(F.visible){const P=E(M,F,T,L);M.onBeforeShadow(n,M,S,x,D,P,null),n.renderBufferDirect(x,null,D,P,M,null),M.onAfterShadow(n,M,S,x,D,P,null)}}const U=M.children;for(let D=0,F=U.length;D<F;D++)_(U[D],S,x,T,L)}function b(M){M.target.removeEventListener("dispose",b);for(const S in h){const x=h[S],T=M.target.uuid;T in x&&(x[T].dispose(),delete x[T])}}}function $m(n,e){function t(){let W=!1;const oe=new rt;let de=null;const Se=new rt(0,0,0,0);return{setMask:function(Ae){de!==Ae&&!W&&(n.colorMask(Ae,Ae,Ae,Ae),de=Ae)},setLocked:function(Ae){W=Ae},setClear:function(Ae,ce,ze,Ee,yt){yt===!0&&(Ae*=Ee,ce*=Ee,ze*=Ee),oe.set(Ae,ce,ze,Ee),Se.equals(oe)===!1&&(n.clearColor(Ae,ce,ze,Ee),Se.copy(oe))},reset:function(){W=!1,de=null,Se.set(-1,0,0,0)}}}function i(){let W=!1,oe=!1,de=null,Se=null,Ae=null;return{setReversed:function(ce){if(oe!==ce){const ze=e.get("EXT_clip_control");ce?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),oe=ce;const Ee=Ae;Ae=null,this.setClear(Ee)}},getReversed:function(){return oe},setTest:function(ce){ce?N(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function(ce){de!==ce&&!W&&(n.depthMask(ce),de=ce)},setFunc:function(ce){if(oe&&(ce=Ac[ce]),Se!==ce){switch(ce){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=ce}},setLocked:function(ce){W=ce},setClear:function(ce){Ae!==ce&&(Ae=ce,oe&&(ce=1-ce),n.clearDepth(ce))},reset:function(){W=!1,de=null,Se=null,Ae=null,oe=!1}}}function r(){let W=!1,oe=null,de=null,Se=null,Ae=null,ce=null,ze=null,Ee=null,yt=null;return{setTest:function(st){W||(st?N(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(st){oe!==st&&!W&&(n.stencilMask(st),oe=st)},setFunc:function(st,qt,ni){(de!==st||Se!==qt||Ae!==ni)&&(n.stencilFunc(st,qt,ni),de=st,Se=qt,Ae=ni)},setOp:function(st,qt,ni){(ce!==st||ze!==qt||Ee!==ni)&&(n.stencilOp(st,qt,ni),ce=st,ze=qt,Ee=ni)},setLocked:function(st){W=st},setClear:function(st){yt!==st&&(n.clearStencil(st),yt=st)},reset:function(){W=!1,oe=null,de=null,Se=null,Ae=null,ce=null,ze=null,Ee=null,yt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,h=new WeakMap;let u={},c={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,E=null,_=null,b=null,M=null,S=null,x=new it(0,0,0),T=0,L=!1,U=null,D=null,F=null,P=null,I=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,re=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=re>=1):j.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=re>=2);let ee=null,se={};const Ce=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),Ge=new rt().fromArray(Ce),Be=new rt().fromArray(ye);function We(W,oe,de,Se){const Ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(W,ce),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<de;ze++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(oe+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return ce}const A={};A[n.TEXTURE_2D]=We(n.TEXTURE_2D,n.TEXTURE_2D,1),A[n.TEXTURE_CUBE_MAP]=We(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[n.TEXTURE_2D_ARRAY]=We(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),A[n.TEXTURE_3D]=We(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),N(n.DEPTH_TEST),a.setFunc(3),le(!1),he(1),N(n.CULL_FACE),ae(0);function N(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function O(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function q(W,oe){return d[W]!==oe?(n.bindFramebuffer(W,oe),d[W]=oe,W===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=oe),W===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function ne(W,oe){let de=g,Se=!1;if(W){de=f.get(oe),de===void 0&&(de=[],f.set(oe,de));const Ae=W.textures;if(de.length!==Ae.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,ze=Ae.length;ce<ze;ce++)de[ce]=n.COLOR_ATTACHMENT0+ce;de.length=Ae.length,Se=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Se=!0);Se&&n.drawBuffers(de)}function $(W){return v!==W?(n.useProgram(W),v=W,!0):!1}const B={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};B[103]=n.MIN,B[104]=n.MAX;const K={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function ae(W,oe,de,Se,Ae,ce,ze,Ee,yt,st){if(W===0){p===!0&&(O(n.BLEND),p=!1);return}if(p===!1&&(N(n.BLEND),p=!0),W!==5){if(W!==m||st!==L){if((y!==100||b!==100)&&(n.blendEquation(n.FUNC_ADD),y=100,b=100),st)switch(W){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",W);break}else switch(W){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case 3:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",W);break}E=null,_=null,M=null,S=null,x.set(0,0,0),T=0,m=W,L=st}return}Ae=Ae||oe,ce=ce||de,ze=ze||Se,(oe!==y||Ae!==b)&&(n.blendEquationSeparate(B[oe],B[Ae]),y=oe,b=Ae),(de!==E||Se!==_||ce!==M||ze!==S)&&(n.blendFuncSeparate(K[de],K[Se],K[ce],K[ze]),E=de,_=Se,M=ce,S=ze),(Ee.equals(x)===!1||yt!==T)&&(n.blendColor(Ee.r,Ee.g,Ee.b,yt),x.copy(Ee),T=yt),m=W,L=!1}function ge(W,oe){W.side===2?O(n.CULL_FACE):N(n.CULL_FACE);let de=W.side===1;oe&&(de=!de),le(de),W.blending===1&&W.transparent===!1?ae(0):ae(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);const Se=W.stencilWrite;o.setTest(Se),Se&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),fe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(W){U!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),U=W)}function he(W){W!==0?(N(n.CULL_FACE),W!==D&&(W===1?n.cullFace(n.BACK):W===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),D=W}function pe(W){W!==F&&(k&&n.lineWidth(W),F=W)}function fe(W,oe,de){W?(N(n.POLYGON_OFFSET_FILL),(P!==oe||I!==de)&&(P=oe,I=de,a.getReversed()&&(oe=-oe),n.polygonOffset(oe,de))):O(n.POLYGON_OFFSET_FILL)}function Re(W){W?N(n.SCISSOR_TEST):O(n.SCISSOR_TEST)}function He(W){W===void 0&&(W=n.TEXTURE0+z-1),ee!==W&&(n.activeTexture(W),ee=W)}function H(W,oe,de){de===void 0&&(ee===null?de=n.TEXTURE0+z-1:de=ee);let Se=se[de];Se===void 0&&(Se={type:void 0,texture:void 0},se[de]=Se),(Se.type!==W||Se.texture!==oe)&&(ee!==de&&(n.activeTexture(de),ee=de),n.bindTexture(W,oe||A[W]),Se.type=W,Se.texture=oe)}function De(){const W=se[ee];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ie(){try{n.compressedTexImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function w(){try{n.texSubImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function G(){try{n.texSubImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function xe(){try{n.texStorage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function Me(){try{n.texStorage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function X(){try{n.texImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function ve(){try{n.texImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function _e(W){return c[W]!==void 0?c[W]:n.getParameter(W)}function Le(W,oe){c[W]!==oe&&(n.pixelStorei(W,oe),c[W]=oe)}function ue(W){Ge.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Ge.copy(W))}function je(W){Be.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Be.copy(W))}function Fe(W,oe){let de=h.get(oe);de===void 0&&(de=new WeakMap,h.set(oe,de));let Se=de.get(W);Se===void 0&&(Se=n.getUniformBlockIndex(oe,W.name),de.set(W,Se))}function qe(W,oe){const de=h.get(oe).get(W);l.get(oe)!==de&&(n.uniformBlockBinding(oe,de,W.__bindingPointIndex),l.set(oe,de))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},c={},ee=null,se={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,E=null,_=null,b=null,M=null,S=null,x=new it(0,0,0),T=0,L=!1,U=null,D=null,F=null,P=null,I=null,Ge.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:N,disable:O,bindFramebuffer:q,drawBuffers:ne,useProgram:$,setBlending:ae,setMaterial:ge,setFlipSided:le,setCullFace:he,setLineWidth:pe,setPolygonOffset:fe,setScissorTest:Re,activeTexture:He,bindTexture:H,unbindTexture:De,compressedTexImage2D:Ie,compressedTexImage3D:C,texImage2D:X,texImage3D:ve,pixelStorei:Le,getParameter:_e,updateUBOMapping:Fe,uniformBlockBinding:qe,texStorage2D:xe,texStorage3D:Me,texSubImage2D:w,texSubImage3D:G,compressedTexSubImage2D:Y,compressedTexSubImage3D:te,scissor:ue,viewport:je,reset:Ye}}function Ym(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,u=new WeakMap,c=new Set;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,w){return g?new OffscreenCanvas(C,w):lr("canvas")}function p(C,w,G){let Y=1;const te=Ie(C);if((te.width>G||te.height>G)&&(Y=G/Math.max(te.width,te.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const xe=Math.floor(Y*te.width),Me=Math.floor(Y*te.height);d===void 0&&(d=v(xe,Me));const X=w?v(xe,Me):d;return X.width=xe,X.height=Me,X.getContext("2d").drawImage(C,0,0,xe,Me),Xe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+xe+"x"+Me+")."),X}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function m(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,w,G,Y,te,xe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;Y&&(Me=e.get("EXT_texture_norm16"),Me||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=w;if(w===n.RED&&(G===n.FLOAT&&(X=n.R32F),G===n.HALF_FLOAT&&(X=n.R16F),G===n.UNSIGNED_BYTE&&(X=n.R8),G===n.UNSIGNED_SHORT&&Me&&(X=Me.R16_EXT),G===n.SHORT&&Me&&(X=Me.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.R8UI),G===n.UNSIGNED_SHORT&&(X=n.R16UI),G===n.UNSIGNED_INT&&(X=n.R32UI),G===n.BYTE&&(X=n.R8I),G===n.SHORT&&(X=n.R16I),G===n.INT&&(X=n.R32I)),w===n.RG&&(G===n.FLOAT&&(X=n.RG32F),G===n.HALF_FLOAT&&(X=n.RG16F),G===n.UNSIGNED_BYTE&&(X=n.RG8),G===n.UNSIGNED_SHORT&&Me&&(X=Me.RG16_EXT),G===n.SHORT&&Me&&(X=Me.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RG8UI),G===n.UNSIGNED_SHORT&&(X=n.RG16UI),G===n.UNSIGNED_INT&&(X=n.RG32UI),G===n.BYTE&&(X=n.RG8I),G===n.SHORT&&(X=n.RG16I),G===n.INT&&(X=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGB8UI),G===n.UNSIGNED_SHORT&&(X=n.RGB16UI),G===n.UNSIGNED_INT&&(X=n.RGB32UI),G===n.BYTE&&(X=n.RGB8I),G===n.SHORT&&(X=n.RGB16I),G===n.INT&&(X=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),G===n.UNSIGNED_INT&&(X=n.RGBA32UI),G===n.BYTE&&(X=n.RGBA8I),G===n.SHORT&&(X=n.RGBA16I),G===n.INT&&(X=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&Me&&(X=Me.RGB16_EXT),G===n.SHORT&&Me&&(X=Me.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),w===n.RGBA){const ve=xe?or:Je.getTransfer(te);G===n.FLOAT&&(X=n.RGBA32F),G===n.HALF_FLOAT&&(X=n.RGBA16F),G===n.UNSIGNED_BYTE&&(X=ve===at?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Me&&(X=Me.RGBA16_EXT),G===n.SHORT&&Me&&(X=Me.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function b(C,w){let G;return C?w===null||w===1014||w===1020?G=n.DEPTH24_STENCIL8:w===1015?G=n.DEPTH32F_STENCIL8:w===1012&&(G=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===1014||w===1020?G=n.DEPTH_COMPONENT24:w===1015?G=n.DEPTH_COMPONENT32F:w===1012&&(G=n.DEPTH_COMPONENT16),G}function M(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){const w=C.target;w.removeEventListener("dispose",S),T(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&c.delete(w)}function x(C){const w=C.target;w.removeEventListener("dispose",x),U(w)}function T(C){const w=i.get(C);if(w.__webglInit===void 0)return;const G=C.source,Y=f.get(G);if(Y){const te=Y[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&L(C),Object.keys(Y).length===0&&f.delete(G)}i.remove(C)}function L(C){const w=i.get(C);n.deleteTexture(w.__webglTexture);const G=C.source,Y=f.get(G);delete Y[w.__cacheKey],a.memory.textures--}function U(C){const w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let te=0;te<w.__webglFramebuffer[Y].length;te++)n.deleteFramebuffer(w.__webglFramebuffer[Y][te]);else n.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)n.deleteFramebuffer(w.__webglFramebuffer[Y]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=C.textures;for(let Y=0,te=G.length;Y<te;Y++){const xe=i.get(G[Y]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(G[Y])}i.remove(C)}let D=0;function F(){D=0}function P(){return D}function I(C){D=C}function z(){const C=D;return C>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,C}function k(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function re(C,w){const G=i.get(C);if(C.isVideoTexture&&H(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){const Y=C.image;if(Y===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{O(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function j(C,w){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){O(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function ee(C,w){const G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){O(G,C,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function se(C,w){const G=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&G.__version!==C.version){q(G,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const Ce={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},ye={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},Ge={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function Be(C,w){if(w.type===1015&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===1006||w.magFilter===1007||w.magFilter===1005||w.magFilter===1008||w.minFilter===1006||w.minFilter===1007||w.minFilter===1005||w.minFilter===1008)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ce[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ce[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ce[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ye[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ye[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===1003||w.minFilter!==1005&&w.minFilter!==1008||w.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function We(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",S));const Y=w.source;let te=f.get(Y);te===void 0&&(te={},f.set(Y,te));const xe=k(w);if(xe!==C.__cacheKey){te[xe]===void 0&&(te[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[xe].usedTimes++;const Me=te[C.__cacheKey];Me!==void 0&&(te[C.__cacheKey].usedTimes--,Me.usedTimes===0&&L(w)),C.__cacheKey=xe,C.__webglTexture=te[xe].texture}return G}function A(C,w,G){return Math.floor(Math.floor(C/G)/w)}function N(C,w,G,Y){const te=C.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,Y,w.data);else{te.sort((_e,Le)=>_e.start-Le.start);let xe=0;for(let _e=1;_e<te.length;_e++){const Le=te[xe],ue=te[_e],je=Le.start+Le.count,Fe=A(ue.start,w.width,4),qe=A(Le.start,w.width,4);ue.start<=je+1&&Fe===qe&&A(ue.start+ue.count-1,w.width,4)===Fe?Le.count=Math.max(Le.count,ue.start+ue.count-Le.start):(++xe,te[xe]=ue)}te.length=xe+1;const Me=t.getParameter(n.UNPACK_ROW_LENGTH),X=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let _e=0,Le=te.length;_e<Le;_e++){const ue=te[_e],je=Math.floor(ue.start/4),Fe=Math.ceil(ue.count/4),qe=je%w.width,Ye=Math.floor(je/w.width),W=Fe;t.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(n.TEXTURE_2D,0,qe,Ye,W,1,G,Y,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Me),t.pixelStorei(n.UNPACK_SKIP_PIXELS,X),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function O(C,w,G){let Y=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=n.TEXTURE_3D);const te=We(C,w),xe=w.source;t.bindTexture(Y,C.__webglTexture,n.TEXTURE0+G);const Me=i.get(xe);if(xe.version!==Me.__version||te===!0){if(t.activeTexture(n.TEXTURE0+G),!(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)){const oe=Je.getPrimaries(Je.workingColorSpace),de=w.colorSpace===""?null:Je.getPrimaries(w.colorSpace),Se=w.colorSpace===""||oe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let X=p(w.image,!1,r.maxTextureSize);X=De(w,X);const ve=s.convert(w.format,w.colorSpace),_e=s.convert(w.type);let Le=_(w.internalFormat,ve,_e,w.normalized,w.colorSpace,w.isVideoTexture);Be(Y,w);let ue;const je=w.mipmaps,Fe=w.isVideoTexture!==!0,qe=Me.__version===void 0||te===!0,Ye=xe.dataReady,W=M(w,X);if(w.isDepthTexture)Le=b(w.format===1027,w.type),qe&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,Le,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,Le,X.width,X.height,0,ve,_e,null));else if(w.isDataTexture)if(je.length>0){Fe&&qe&&t.texStorage2D(n.TEXTURE_2D,W,Le,je[0].width,je[0].height);for(let oe=0,de=je.length;oe<de;oe++)ue=je[oe],Fe?Ye&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue.width,ue.height,ve,_e,ue.data):t.texImage2D(n.TEXTURE_2D,oe,Le,ue.width,ue.height,0,ve,_e,ue.data);w.generateMipmaps=!1}else Fe?(qe&&t.texStorage2D(n.TEXTURE_2D,W,Le,X.width,X.height),Ye&&N(w,X,ve,_e)):t.texImage2D(n.TEXTURE_2D,0,Le,X.width,X.height,0,ve,_e,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Fe&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,W,Le,je[0].width,je[0].height,X.depth);for(let oe=0,de=je.length;oe<de;oe++)if(ue=je[oe],w.format!==1023)if(ve!==null)if(Fe){if(Ye)if(w.layerUpdates.size>0){const Se=Ko(ue.width,ue.height,w.format,w.type);for(const Ae of w.layerUpdates){const ce=ue.data.subarray(Ae*Se/ue.data.BYTES_PER_ELEMENT,(Ae+1)*Se/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ae,ue.width,ue.height,1,ve,ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ue.width,ue.height,X.depth,ve,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Le,ue.width,ue.height,X.depth,0,ue.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?Ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ue.width,ue.height,X.depth,ve,_e,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Le,ue.width,ue.height,X.depth,0,ve,_e,ue.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Fe&&qe&&t.texStorage2D(n.TEXTURE_2D,W,Le,je[0].width,je[0].height);for(let oe=0,de=je.length;oe<de;oe++)ue=je[oe],w.format!==1023?ve!==null?Fe?Ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ue.width,ue.height,ve,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Le,ue.width,ue.height,0,ue.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?Ye&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue.width,ue.height,ve,_e,ue.data):t.texImage2D(n.TEXTURE_2D,oe,Le,ue.width,ue.height,0,ve,_e,ue.data)}else if(w.isDataArrayTexture)if(Fe){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,W,Le,X.width,X.height,X.depth),Ye)if(w.layerUpdates.size>0){const oe=Ko(X.width,X.height,w.format,w.type);for(const de of w.layerUpdates){const Se=X.data.subarray(de*oe/X.data.BYTES_PER_ELEMENT,(de+1)*oe/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,X.width,X.height,1,ve,_e,Se)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ve,_e,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,X.width,X.height,X.depth,0,ve,_e,X.data);else if(w.isData3DTexture)Fe?(qe&&t.texStorage3D(n.TEXTURE_3D,W,Le,X.width,X.height,X.depth),Ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ve,_e,X.data)):t.texImage3D(n.TEXTURE_3D,0,Le,X.width,X.height,X.depth,0,ve,_e,X.data);else if(w.isFramebufferTexture){if(qe)if(Fe)t.texStorage2D(n.TEXTURE_2D,W,Le,X.width,X.height);else{let oe=X.width,de=X.height;for(let Se=0;Se<W;Se++)t.texImage2D(n.TEXTURE_2D,Se,Le,oe,de,0,ve,_e,null),oe>>=1,de>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),X.parentNode!==oe){oe.appendChild(X),c.add(w),oe.onpaint=de=>{const Se=de.changedElements;for(const Ae of c)Se.includes(Ae.image)&&(Ae.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,X);else{const de=n.RGBA,Se=n.RGBA,Ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,de,Se,Ae,X)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(je.length>0){if(Fe&&qe){const oe=Ie(je[0]);t.texStorage2D(n.TEXTURE_2D,W,Le,oe.width,oe.height)}for(let oe=0,de=je.length;oe<de;oe++)ue=je[oe],Fe?Ye&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ve,_e,ue):t.texImage2D(n.TEXTURE_2D,oe,Le,ve,_e,ue);w.generateMipmaps=!1}else if(Fe){if(qe){const oe=Ie(X);t.texStorage2D(n.TEXTURE_2D,W,Le,oe.width,oe.height)}Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,_e,X)}else t.texImage2D(n.TEXTURE_2D,0,Le,ve,_e,X);m(w)&&y(Y),Me.__version=xe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function q(C,w,G){if(w.image.length!==6)return;const Y=We(C,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);const xe=i.get(te);if(te.version!==xe.__version||Y===!0){t.activeTexture(n.TEXTURE0+G);const Me=Je.getPrimaries(Je.workingColorSpace),X=w.colorSpace===""?null:Je.getPrimaries(w.colorSpace),ve=w.colorSpace===""||Me===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const _e=w.isCompressedTexture||w.image[0].isCompressedTexture,Le=w.image[0]&&w.image[0].isDataTexture,ue=[];for(let ce=0;ce<6;ce++)!_e&&!Le?ue[ce]=p(w.image[ce],!0,r.maxCubemapSize):ue[ce]=Le?w.image[ce].image:w.image[ce],ue[ce]=De(w,ue[ce]);const je=ue[0],Fe=s.convert(w.format,w.colorSpace),qe=s.convert(w.type),Ye=_(w.internalFormat,Fe,qe,w.normalized,w.colorSpace),W=w.isVideoTexture!==!0,oe=xe.__version===void 0||Y===!0,de=te.dataReady;let Se=M(w,je);Be(n.TEXTURE_CUBE_MAP,w);let Ae;if(_e){W&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ye,je.width,je.height);for(let ce=0;ce<6;ce++){Ae=ue[ce].mipmaps;for(let ze=0;ze<Ae.length;ze++){const Ee=Ae[ze];w.format!==1023?Fe!==null?W?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,Ee.width,Ee.height,Fe,Ee.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,Ye,Ee.width,Ee.height,0,Ee.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,0,0,Ee.width,Ee.height,Fe,qe,Ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze,Ye,Ee.width,Ee.height,0,Fe,qe,Ee.data)}}}else{if(Ae=w.mipmaps,W&&oe){Ae.length>0&&Se++;const ce=Ie(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ye,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Le){W?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ue[ce].width,ue[ce].height,Fe,qe,ue[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ye,ue[ce].width,ue[ce].height,0,Fe,qe,ue[ce].data);for(let ze=0;ze<Ae.length;ze++){const Ee=Ae[ze].image[ce].image;W?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,Ee.width,Ee.height,Fe,qe,Ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,Ye,Ee.width,Ee.height,0,Fe,qe,Ee.data)}}else{W?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Fe,qe,ue[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ye,Fe,qe,ue[ce]);for(let ze=0;ze<Ae.length;ze++){const Ee=Ae[ze];W?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,0,0,Fe,qe,Ee.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze+1,Ye,Fe,qe,Ee.image[ce])}}}m(w)&&y(n.TEXTURE_CUBE_MAP),xe.__version=te.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ne(C,w,G,Y,te,xe){const Me=s.convert(G.format,G.colorSpace),X=s.convert(G.type),ve=_(G.internalFormat,Me,X,G.normalized,G.colorSpace),_e=i.get(w),Le=i.get(G);if(Le.__renderTarget=w,!_e.__hasExternalTextures){const ue=Math.max(1,w.width>>xe),je=Math.max(1,w.height>>xe);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,xe,ve,ue,je,w.depth,0,Me,X,null):t.texImage2D(te,xe,ve,ue,je,0,Me,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),He(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,te,Le.__webglTexture,0,Re(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,te,Le.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(C,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){const Y=w.depthTexture,te=Y&&Y.isDepthTexture?Y.type:null,xe=b(w.stencilBuffer,te),Me=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;He(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(w),xe,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(w),xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,C)}else{const Y=w.textures;for(let te=0;te<Y.length;te++){const xe=Y[te],Me=s.convert(xe.format,xe.colorSpace),X=s.convert(xe.type),ve=_(xe.internalFormat,Me,X,xe.normalized,xe.colorSpace);He(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(w),ve,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(w),ve,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ve,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function B(C,w,G){const Y=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(w.depthTexture);if(te.__renderTarget=w,(!te.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y){if(te.__webglInit===void 0&&(te.__webglInit=!0,w.depthTexture.addEventListener("dispose",S)),te.__webglTexture===void 0){te.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Be(n.TEXTURE_CUBE_MAP,w.depthTexture);const _e=s.convert(w.depthTexture.format),Le=s.convert(w.depthTexture.type);let ue;w.depthTexture.format===1026?ue=n.DEPTH_COMPONENT24:w.depthTexture.format===1027&&(ue=n.DEPTH24_STENCIL8);for(let je=0;je<6;je++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,ue,w.width,w.height,0,_e,Le,null)}}else re(w.depthTexture,0);const xe=te.__webglTexture,Me=Re(w),X=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ve=w.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===1026)He(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,X,xe,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,ve,X,xe,0);else if(w.depthTexture.format===1027)He(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,X,xe,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,ve,X,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function K(C){const w=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",te)};Y.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=Y}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let Y=0;Y<6;Y++)B(w.__webglFramebuffer[Y],C,Y);else{const Y=C.texture.mipmaps;Y&&Y.length>0?B(w.__webglFramebuffer[0],C,0):B(w.__webglFramebuffer,C,0)}else if(G){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=n.createRenderbuffer(),$(w.__webglDepthbuffer[Y],C,!1);else{const te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,xe)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),$(w.__webglDepthbuffer,C,!1);else{const te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,xe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(C,w,G){const Y=i.get(C);w!==void 0&&ne(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&K(C)}function ge(C){const w=C.texture,G=i.get(C),Y=i.get(w);C.addEventListener("dispose",x);const te=C.textures,xe=C.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=w.version,a.memory.textures++),xe){G.__webglFramebuffer=[];for(let X=0;X<6;X++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[X]=[];for(let ve=0;ve<w.mipmaps.length;ve++)G.__webglFramebuffer[X][ve]=n.createFramebuffer()}else G.__webglFramebuffer[X]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let X=0;X<w.mipmaps.length;X++)G.__webglFramebuffer[X]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Me)for(let X=0,ve=te.length;X<ve;X++){const _e=i.get(te[X]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&He(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let X=0;X<te.length;X++){const ve=te[X];G.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[X]);const _e=s.convert(ve.format,ve.colorSpace),Le=s.convert(ve.type),ue=_(ve.internalFormat,_e,Le,ve.normalized,ve.colorSpace,C.isXRRenderTarget===!0),je=Re(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,je,ue,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,G.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),$(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Be(n.TEXTURE_CUBE_MAP,w);for(let X=0;X<6;X++)if(w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)ne(G.__webglFramebuffer[X][ve],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve);else ne(G.__webglFramebuffer[X],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(w)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let X=0,ve=te.length;X<ve;X++){const _e=te[X],Le=i.get(_e);let ue=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Le.__webglTexture),Be(ue,_e),ne(G.__webglFramebuffer,C,_e,n.COLOR_ATTACHMENT0+X,ue,0),m(_e)&&y(ue)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(X=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,Y.__webglTexture),Be(X,w),w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)ne(G.__webglFramebuffer[ve],C,w,n.COLOR_ATTACHMENT0,X,ve);else ne(G.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,X,0);m(w)&&y(X),t.unbindTexture()}C.depthBuffer&&K(C)}function le(C){const w=C.textures;for(let G=0,Y=w.length;G<Y;G++){const te=w[G];if(m(te)){const xe=E(C),Me=i.get(te).__webglTexture;t.bindTexture(xe,Me),y(xe),t.unbindTexture()}}}const he=[],pe=[];function fe(C){if(C.samples>0){if(He(C)===!1){const w=C.textures,G=C.width,Y=C.height;let te=n.COLOR_BUFFER_BIT;const xe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(C),X=w.length>1;if(X)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);const ve=C.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);const Le=i.get(w[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,te,n.NEAREST),l===!0&&(he.length=0,pe.length=0,he.push(n.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(he.push(xe),pe.push(xe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);const Le=i.get(w[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Re(C){return Math.min(r.maxSamples,C.samples)}function He(C){const w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function H(C){const w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function De(C,w){const G=C.colorSpace,Y=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Un&&G!==""&&(Je.getTransfer(G)===at?(Y!==1023||te!==1009)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),w}function Ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.getTextureUnits=P,this.setTextureUnits=I,this.setTexture2D=re,this.setTexture2DArray=j,this.setTexture3D=ee,this.setTextureCube=se,this.rebindTextures=ae,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=He,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Km(n,e){function t(i,r=""){let s;const a=Je.getTransfer(r);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===36196||i===37492)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===37496)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return s.COMPRESSED_R11_EAC;if(i===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return s.COMPRESSED_RG11_EAC;if(i===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===37808)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===36492)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`;class Jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new si({vertexShader:Zm,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Ms(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eg extends Fi{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new Jm,m={},y=t.getContextAttributes();let E=null,_=null;const b=[],M=[],S=new et;let x=null,T=null;const L=new Wt;L.viewport=new rt;const U=new Wt;U.viewport=new rt;const D=[L,U],F=new ou;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let N=b[A];return N===void 0&&(N=new Us,b[A]=N),N.getTargetRaySpace()},this.getControllerGrip=function(A){let N=b[A];return N===void 0&&(N=new Us,b[A]=N),N.getGripSpace()},this.getHand=function(A){let N=b[A];return N===void 0&&(N=new Us,b[A]=N),N.getHandSpace()};function z(A){const N=M.indexOf(A.inputSource);if(N===-1)return;const O=b[N];O!==void 0&&(O.update(A.inputSource,A.frame,h||a),O.dispatchEvent({type:A.type,data:A.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",re);for(let A=0;A<b.length;A++){const N=M[A];N!==null&&(M[A]=null,b[A].disconnect(N))}P=null,I=null,p.reset();for(const A in m)delete m[A];if(e.setRenderTarget(E),f=null,d=null,c=null,r=null,_=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(S.width,S.height,!1),T!==null){const A=T.camera;A.fov=T.fov,A.zoom=T.zoom,A.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){s=A,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){o=A,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(A){h=A},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(A){if(r=A,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let N=null,O=null,q=null;y.depth&&(q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,N=y.stencil?1027:1026,O=y.stencil?1020:1014);const ne={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(ne),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new $t(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Wn(d.textureWidth,d.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const N={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,N),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new $t(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),We.setContext(r),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(A){for(let N=0;N<A.removed.length;N++){const O=A.removed[N],q=M.indexOf(O);q>=0&&(M[q]=null,b[q].disconnect(O))}for(let N=0;N<A.added.length;N++){const O=A.added[N];let q=M.indexOf(O);if(q===-1){for(let $=0;$<b.length;$++)if($>=M.length){M.push(O),q=$;break}else if(M[$]===null){M[$]=O,q=$;break}if(q===-1)break}const ne=b[q];ne&&ne.connect(O)}}const j=new J,ee=new J;function se(A,N,O){j.setFromMatrixPosition(N.matrixWorld),ee.setFromMatrixPosition(O.matrixWorld);const q=j.distanceTo(ee),ne=N.projectionMatrix.elements,$=O.projectionMatrix.elements,B=ne[14]/(ne[10]-1),K=ne[14]/(ne[10]+1),ae=(ne[9]+1)/ne[5],ge=(ne[9]-1)/ne[5],le=(ne[8]-1)/ne[0],he=($[8]+1)/$[0],pe=B*le,fe=B*he,Re=q/(-le+he),He=Re*-le;if(N.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(He),A.translateZ(Re),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),ne[10]===-1)A.projectionMatrix.copy(N.projectionMatrix),A.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const H=B+Re,De=K+Re,Ie=pe-He,C=fe+(q-He),w=ae*K/De*H,G=ge*K/De*H;A.projectionMatrix.makePerspective(Ie,C,w,G,H,De),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function Ce(A,N){N===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(N.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(r===null)return;let N=A.near,O=A.far;p.texture!==null&&(p.depthNear>0&&(N=p.depthNear),p.depthFar>0&&(O=p.depthFar)),F.near=U.near=L.near=N,F.far=U.far=L.far=O,(P!==F.near||I!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,I=F.far),F.layers.mask=A.layers.mask|6,L.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;const q=A.parent,ne=F.cameras;Ce(F,q);for(let $=0;$<ne.length;$++)Ce(ne[$],q);ne.length===2?se(F,L,U):F.projectionMatrix.copy(L.projectionMatrix),T===null&&A.isPerspectiveCamera&&(T={camera:A,fov:A.fov,zoom:A.zoom}),ye(A,F,q)};function ye(A,N,O){O===null?A.matrix.copy(N.matrixWorld):(A.matrix.copy(O.matrixWorld),A.matrix.invert(),A.matrix.multiply(N.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(N.projectionMatrix),A.projectionMatrixInverse.copy(N.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Es*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(A){l=A,d!==null&&(d.fixedFoveation=A),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=A)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(A){return m[A]};let Ge=null;function Be(A,N){if(u=N.getViewerPose(h||a),g=N,u!==null){const O=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let q=!1;O.length!==F.cameras.length&&(F.cameras.length=0,q=!0);for(let $=0;$<O.length;$++){const B=O[$];let K=null;if(f!==null)K=f.getViewport(B);else{const ge=c.getViewSubImage(d,B);K=ge.viewport,$===0&&(e.setRenderTargetTextures(_,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(_))}let ae=D[$];ae===void 0&&(ae=new Wt,ae.layers.enable($),ae.viewport=new rt,D[$]=ae),ae.matrix.fromArray(B.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(B.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(K.x,K.y,K.width,K.height),$===0&&(F.matrix.copy(ae.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),q===!0&&F.cameras.push(ae)}const ne=r.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=i.getBinding();const $=c.getDepthInformation(O[0]);$&&$.isValid&&$.texture&&p.init($,r.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let $=0;$<O.length;$++){const B=O[$].camera;if(B){let K=m[B];K||(K=new Vo,m[B]=K);const ae=c.getCameraImage(B);K.sourceTexture=ae}}}}for(let O=0;O<b.length;O++){const q=M[O],ne=b[O];q!==null&&ne!==void 0&&ne.update(q,N,h||a)}Ge&&Ge(A,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),g=null}const We=new Zo;We.setAnimationLoop(Be),this.setAnimationLoop=function(A){Ge=A},this.dispose=function(){}}}const tg=new gt,Tl=new $e;Tl.set(-1,0,0,0,1,0,0,0,1);function ig(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Xo(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),c(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,E):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===1&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===1&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),E=y.envMap,_=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tl),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function c(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ng(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){const M=b.program;i.uniformBlockBinding(_,M)}function h(_,b){let M=r[_.id];M===void 0&&(p(_),M=u(_),r[_.id]=M,_.addEventListener("dispose",y));const S=b.program;i.updateUBOMapping(_,S);const x=e.render.frame;s[_.id]!==x&&(d(_),s[_.id]=x)}function u(_){const b=c();_.__bindingPointIndex=b;const M=n.createBuffer(),S=_.__size,x=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function c(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const b=r[_.id],M=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let x=0,T=M.length;x<T;x++){const L=M[x];if(Array.isArray(L))for(let U=0,D=L.length;U<D;U++)f(L[U],x,U,S);else f(L,x,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,M,S){if(v(_,b,M,S)===!0){const x=_.__offset,T=_.value;if(Array.isArray(T)){let L=0;for(let U=0;U<T.length;U++){const D=T[U],F=m(D);g(D,_.__data,L),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,_.__data)}}function g(_,b,M){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,M)}function v(_,b,M,S){const x=_.value,T=b+"_"+M;if(S[T]===void 0)return typeof x=="number"||typeof x=="boolean"?S[T]=x:ArrayBuffer.isView(x)?S[T]=x.slice():S[T]=x.clone(),!0;{const L=S[T];if(typeof x=="number"||typeof x=="boolean"){if(L!==x)return S[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(L.equals(x)===!1)return L.copy(x),!0}}return!1}function p(_){const b=_.uniforms;let M=0;const S=16;for(let T=0,L=b.length;T<L;T++){const U=Array.isArray(b[T])?b[T]:[b[T]];for(let D=0,F=U.length;D<F;D++){const P=U[D],I=Array.isArray(P.value)?P.value:[P.value];for(let z=0,k=I.length;z<k;z++){const re=I[z],j=m(re),ee=M%S,se=ee%j.boundary,Ce=ee+se;M+=se,Ce!==0&&S-Ce<j.storage&&(M+=S-Ce),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=j.storage}}}const x=M%S;return x>0&&(M+=S-x),_.__size=M,_.__cache={},this}function m(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),b}function y(_){const b=_.target;b.removeEventListener("dispose",y);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function E(){for(const _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:h,dispose:E}}const rg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let li=null;function sg(){return li===null&&(li=new Do(rg,16,16,1030,1016),li.name="DFG_LUT",li.minFilter=1006,li.magFilter=1006,li.wrapS=1001,li.wrapT=1001,li.generateMipmaps=!1,li.needsUpdate=!0),li}class ag{constructor(e={}){const{canvas:t=Ec(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:f=1009}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const v=f,p=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),y=new Uint32Array(4),E=new Int32Array(4),_=new J;let b=null,M=null;const S=[],x=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let U=!1,D=null,F=null,P=null,I=null;this._outputColorSpace=Gt;let z=0,k=0,re=null,j=-1,ee=null;const se=new rt,Ce=new rt;let ye=null;const Ge=new it(0);let Be=0,We=t.width,A=t.height,N=1,O=null,q=null;const ne=new rt(0,0,We,A),$=new rt(0,0,We,A);let B=!1;const K=new Io;let ae=!1,ge=!1;const le=new gt,he=new J,pe=new rt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function He(){return re===null?N:1}let H=i;function De(R,V){return t.getContext(R,V)}let Ie,C,w,G,Y,te,xe,Me,X,ve,_e,Le,ue,je,Fe,qe,Ye,W,oe,de,Se,Ae,ce;try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r186"),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",qt,!1),H===null){const V="webgl2";if(H=De(V,R),H===null)throw De(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(R){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",qt,!1),nt("WebGLRenderer: "+R.message),R}function ze(){Ie=new sf(H),Ie.init(),Se=new Km(H,Ie),C=new $p(H,Ie,e,Se),w=new $m(H,Ie),C.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),F=H.createFramebuffer(),P=H.createFramebuffer(),I=H.createFramebuffer(),G=new lf(H),Y=new Dm,te=new Ym(H,Ie,w,Y,C,Se,G),xe=new rf(L),Me=new hu(H),Ae=new jp(H,Me),X=new af(H,Me,G,Ae),ve=new cf(H,X,Me,Ae,G),W=new hf(H,C,te),Fe=new Yp(Y),_e=new Um(L,xe,Ie,C,Ae,Fe),Le=new ig(L,Y),ue=new Om,je=new Gm(Ie),Ye=new Xp(L,xe,w,ve,g,l),qe=new qm(L,ve,C),ce=new ng(H,G,C,w),oe=new qp(H,Ie,G),de=new of(H,Ie,G),G.programs=_e.programs,L.capabilities=C,L.extensions=Ie,L.properties=Y,L.renderLists=ue,L.shadowMap=qe,L.state=w,L.info=G}v!==1009&&(T=new df(v,t.width,t.height,o,r,s));const Ee=new eg(L,H);this.xr=Ee,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=Ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(We,A,!1))},this.getSize=function(R){return R.set(We,A)},this.setSize=function(R,V,ie=!0){if(Ee.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}We=R,A=V,t.width=Math.floor(R*N),t.height=Math.floor(V*N),ie===!0&&(t.style.width=R+"px",t.style.height=V+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(We*N,A*N).floor()},this.setDrawingBufferSize=function(R,V,ie){We=R,A=V,N=ie,t.width=Math.floor(R*ie),t.height=Math.floor(V*ie),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(v===1009){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(se)},this.getViewport=function(R){return R.copy(ne)},this.setViewport=function(R,V,ie,Q){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,V,ie,Q),w.viewport(se.copy(ne).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,V,ie,Q){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,V,ie,Q),w.scissor(Ce.copy($).multiplyScalar(N).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(R){w.setScissorTest(B=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){q=R},this.getClearColor=function(R){return R.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,ie=!0){let Q=0;if(R){let Z=!1;if(re!==null){const me=re.texture.format;Z=p.has(me)}if(Z){const me=re.texture.type,be=m.has(me),Te=Ye.getClearColor(),Pe=Ye.getClearAlpha(),Ve=Te.r,Ze=Te.g,tt=Te.b;be?(y[0]=Ve,y[1]=Ze,y[2]=tt,y[3]=Pe,H.clearBufferuiv(H.COLOR,0,y)):(E[0]=Ve,E[1]=Ze,E[2]=tt,E[3]=Pe,H.clearBufferiv(H.COLOR,0,E))}else Q|=H.COLOR_BUFFER_BIT}V&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",qt,!1),Ye.dispose(),ue.dispose(),je.dispose(),Y.dispose(),xe.dispose(),ve.dispose(),Ae.dispose(),ce.dispose(),_e.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",eo),Ee.removeEventListener("sessionend",to),Di.stop()};function yt(R){R.preventDefault(),co("WebGLRenderer: Context Lost."),U=!0}function st(){co("WebGLRenderer: Context Restored."),U=!1;const R=G.autoReset,V=qe.enabled,ie=qe.autoUpdate,Q=qe.needsUpdate,Z=qe.type;ze(),G.autoReset=R,qe.enabled=V,qe.autoUpdate=ie,qe.needsUpdate=Q,qe.type=Z}function qt(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ni(R){const V=R.target;V.removeEventListener("dispose",ni),vc(V)}function vc(R){xc(R),Y.remove(R)}function xc(R){const V=Y.get(R).programs;V!==void 0&&(V.forEach(function(ie){_e.releaseProgram(ie)}),R.isShaderMaterial&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ie,Q,Z,me){V===null&&(V=fe);const be=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Te=Mc(R,V,ie,Q,Z);w.setMaterial(Q,be);let Pe=ie.index,Ve=1;if(Q.wireframe===!0){if(Pe=X.getWireframeAttribute(ie),Pe===void 0)return;Ve=2}const Ze=ie.drawRange,tt=ie.attributes.position;let Oe=Ze.start*Ve,ot=(Ze.start+Ze.count)*Ve;me!==null&&(Oe=Math.max(Oe,me.start*Ve),ot=Math.min(ot,(me.start+me.count)*Ve)),Pe!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,Pe.count)):tt!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,tt.count));const xt=ot-Oe;if(xt<0||xt===1/0)return;Ae.setup(Z,Q,Te,ie,Pe);let ut,dt=oe;if(Pe!==null&&(ut=Me.get(Pe),dt=de,dt.setIndex(ut)),Z.isMesh)Q.wireframe===!0?(w.setLineWidth(Q.wireframeLinewidth*He()),dt.setMode(H.LINES)):dt.setMode(H.TRIANGLES);else if(Z.isLine){let ft=Q.linewidth;ft===void 0&&(ft=1),w.setLineWidth(ft*He()),Z.isLineSegments?dt.setMode(H.LINES):Z.isLineLoop?dt.setMode(H.LINE_LOOP):dt.setMode(H.LINE_STRIP)}else Z.isPoints?dt.setMode(H.POINTS):Z.isSprite&&dt.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const ft=Z._multiDrawStarts,Ne=Z._multiDrawCounts,Ct=Z._multiDrawCount,Ii=Pe?Me.get(Pe).bytesPerElement:1,Ht=Y.get(Q).currentProgram.getUniforms();for(let ri=0;ri<Ct;ri++)Ht.setValue(H,"_gl_DrawID",ri),dt.render(ft[ri]/Ii,Ne[ri])}else if(Z.isInstancedMesh)dt.renderInstances(Oe,xt,Z.count);else if(ie.isInstancedBufferGeometry){const ft=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ne=Math.min(ie.instanceCount,ft);dt.renderInstances(Oe,xt,Ne)}else dt.render(Oe,xt)};function Ja(R,V,ie,Q){D!==null&&R.isNodeMaterial&&D.setObject(Q,R),ae===!0&&Fe.setState(R,ie,!1),R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,ar(R,V,Q),R.side=0,R.needsUpdate=!0,ar(R,V,Q),R.side=2):ar(R,V,Q)}this.compile=function(R,V,ie=null){ie===null&&(ie=R),D!==null&&D.renderStart(R,V,ie),M=je.get(ie),M.init(V),x.push(M),ie.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),R!==ie&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),ge=this.localClippingEnabled,ae=Fe.init(this.clippingPlanes,ge),ae===!0&&Fe.setGlobalState(this.clippingPlanes,V),D!==null&&qe.render(M.state.shadowsArray,ie,V);const Q=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const me=Z.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){const Te=me[be];Ja(Te,ie,V,Z),Q.add(Te)}else Ja(me,ie,V,Z),Q.add(me)}),M=x.pop(),D!==null&&D.renderEnd(),Q},this.compileAsync=function(R,V,ie=null){const Q=this.compile(R,V,ie);return new Promise(Z=>{function me(){if(Q.forEach(function(be){const Te=Y.get(be).currentProgram;(Te===void 0||Te.isReady())&&Q.delete(be)}),Q.size===0){Z(R);return}setTimeout(me,10)}Ie.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ws=null;function _c(R){ws&&ws(R)}function eo(){Di.stop()}function to(){Di.start()}const Di=new Zo;Di.setAnimationLoop(_c),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){ws=R,Ee.setAnimationLoop(R),R===null?Di.stop():Di.start()},Ee.addEventListener("sessionstart",eo),Ee.addEventListener("sessionend",to),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(R,V);const ie=Ee.enabled===!0&&Ee.isPresenting===!0,Q=T!==null&&(re===null||ie)&&T.begin(L,re);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(V),V=Ee.getCamera()),R.isScene===!0&&R.onBeforeRender(L,R,V,re),M=je.get(R,x.length),M.init(V),M.state.textureUnits=te.getTextureUnits(),x.push(M),le.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K.setFromProjectionMatrix(le,2e3,V.reversedDepth),ge=this.localClippingEnabled,ae=Fe.init(this.clippingPlanes,ge),b=ue.get(R,S.length),b.init(),S.push(b),Ee.enabled===!0&&Ee.isPresenting===!0){const me=L.xr.getDepthSensingMesh();me!==null&&bs(me,V,-1/0,L.sortObjects)}bs(R,V,0,L.sortObjects),b.finish(),D!==null&&D.updateLights(M.state.lightsArray),L.sortObjects===!0&&b.sort(O,q),Re=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Re&&Ye.addToRenderList(b,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Fe.beginShadows();const Z=M.state.shadowsArray;if(qe.render(Z,R,V),ae===!0&&Fe.endShadows(),(Q&&T.hasRenderPass())===!1){const me=b.opaque,be=b.transmissive;if(M.setupLights(),V.isArrayCamera){const Te=V.cameras;if(be.length>0)for(let Pe=0,Ve=Te.length;Pe<Ve;Pe++){const Ze=Te[Pe];no(me,be,R,Ze)}Re&&Ye.render(R);for(let Pe=0,Ve=Te.length;Pe<Ve;Pe++){const Ze=Te[Pe];io(b,R,Ze,Ze.viewport)}}else be.length>0&&no(me,be,R,V),Re&&Ye.render(R),io(b,R,V)}re!==null&&k===0&&(te.updateMultisampleRenderTarget(re),te.updateRenderTargetMipmap(re)),Q&&T.end(L),R.isScene===!0&&R.onAfterRender(L,R,V),Ae.resetDefaultState(),j=-1,ee=null,x.pop(),x.length>0?(M=x[x.length-1],te.setTextureUnits(M.state.textureUnits),ae===!0&&Fe.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?b=S[S.length-1]:b=null,D!==null&&D.renderEnd()};function bs(R,V,ie,Q){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLightProbeGrid)M.pushLightProbeGrid(R);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(K)){Q&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(le);const me=ve.update(R),be=R.material;be.visible&&b.push(R,me,be,ie,pe.z,null,V)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(K))){const me=ve.update(R),be=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),pe.copy(me.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(le)),Array.isArray(be)){const Te=me.groups;for(let Pe=0,Ve=Te.length;Pe<Ve;Pe++){const Ze=Te[Pe],tt=be[Ze.materialIndex];tt&&tt.visible&&b.push(R,me,tt,ie,pe.z,Ze,V)}}else be.visible&&b.push(R,me,be,ie,pe.z,null,V)}}const Z=R.children;for(let me=0,be=Z.length;me<be;me++)bs(Z[me],V,ie,Q)}function io(R,V,ie,Q){const{opaque:Z,transmissive:me,transparent:be}=R;M.setupLightsView(ie),ae===!0&&Fe.setGlobalState(L.clippingPlanes,ie),Q&&w.viewport(se.copy(Q)),Z.length>0&&sr(Z,V,ie),me.length>0&&sr(me,V,ie),be.length>0&&sr(be,V,ie),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function no(R,V,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){const tt=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new $t(1,1,{generateMipmaps:!0,type:tt?1016:1009,minFilter:1008,samples:Math.max(4,C.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const Z=M.state.transmissionRenderTarget[Q.id],me=Q.viewport||se;Z.setSize(me.z*L.transmissionResolutionScale,me.w*L.transmissionResolutionScale);const be=L.getRenderTarget(),Te=L.getActiveCubeFace(),Pe=L.getActiveMipmapLevel();L.setRenderTarget(Z),L.getClearColor(Ge),Be=L.getClearAlpha(),Be<1&&L.setClearColor(16777215,.5),L.clear(),Re&&Ye.render(ie);const Ve=L.toneMapping;L.toneMapping=0;const Ze=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),ae===!0&&Fe.setGlobalState(L.clippingPlanes,Q),sr(R,ie,Q),te.updateMultisampleRenderTarget(Z),te.updateRenderTargetMipmap(Z),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Oe=0,ot=V.length;Oe<ot;Oe++){const xt=V[Oe],{object:ut,geometry:dt,material:ft,group:Ne}=xt;if(ft.side===2&&ut.layers.test(Q.layers)){const Ct=ft.side;ft.side=1,ft.needsUpdate=!0,ro(ut,ie,Q,dt,ft,Ne),ft.side=Ct,ft.needsUpdate=!0,tt=!0}}tt===!0&&(te.updateMultisampleRenderTarget(Z),te.updateRenderTargetMipmap(Z))}L.setRenderTarget(be,Te,Pe),L.setClearColor(Ge,Be),Ze!==void 0&&(Q.viewport=Ze),L.toneMapping=Ve}function sr(R,V,ie){const Q=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,me=R.length;Z<me;Z++){const be=R[Z],{object:Te,geometry:Pe,group:Ve}=be;let Ze=be.material;Ze.allowOverride===!0&&Q!==null&&(Ze=Q),Te.layers.test(ie.layers)&&ro(Te,V,ie,Pe,Ze,Ve)}}function ro(R,V,ie,Q,Z,me){D!==null&&Z.isNodeMaterial&&D.setObject(R,Z),R.onBeforeRender(L,V,ie,Q,Z,me),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(L,V,ie,Q,R,me),Z.transparent===!0&&Z.side===2&&Z.forceSinglePass===!1?(Z.side=1,Z.needsUpdate=!0,L.renderBufferDirect(ie,V,Q,Z,R,me),Z.side=0,Z.needsUpdate=!0,L.renderBufferDirect(ie,V,Q,Z,R,me),Z.side=2):L.renderBufferDirect(ie,V,Q,Z,R,me),R.onAfterRender(L,V,ie,Q,Z,me)}function ar(R,V,ie){V.isScene!==!0&&(V=fe);const Q=Y.get(R),Z=M.state.lights,me=M.state.shadowsArray,be=Z.state.version,Te=_e.getParameters(R,Z.state,me,V,ie,M.state.lightProbeGridArray),Pe=_e.getProgramCacheKey(Te);let Ve=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;const Ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=xe.get(R.envMap||Q.environment,Ze),Q.envMapRotation=Q.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",ni),Ve=new Map,Q.programs=Ve);let tt=Ve.get(Pe);if(tt!==void 0){if(Q.currentProgram===tt&&Q.lightsStateVersion===be)return ao(R,Te),tt}else Te.uniforms=_e.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,ie,Te),R.onBeforeCompile(Te,L),tt=_e.acquireProgram(Te,Pe),Ve.set(Pe,tt),Q.uniforms=Te.uniforms;const Oe=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=Fe.uniform),ao(R,Te),Q.needsLights=bc(R),Q.lightsStateVersion=be,Q.needsLights&&(Oe.ambientLightColor.value=Z.state.ambient,Oe.lightProbe.value=Z.state.probe,Oe.sunLights.value=Z.state.sun,Oe.sunLightShadows.value=Z.state.sunShadow,Oe.directionalLights.value=Z.state.directional,Oe.directionalLightShadows.value=Z.state.directionalShadow,Oe.spotLights.value=Z.state.spot,Oe.spotLightShadows.value=Z.state.spotShadow,Oe.rectAreaLights.value=Z.state.rectArea,Oe.ltc_1.value=Z.state.rectAreaLTC1,Oe.ltc_2.value=Z.state.rectAreaLTC2,Oe.pointLights.value=Z.state.point,Oe.pointLightShadows.value=Z.state.pointShadow,Oe.hemisphereLights.value=Z.state.hemi,Oe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Oe.sunShadowCascade.value=Z.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Z.state.spotLightMatrix,Oe.spotLightMap.value=Z.state.spotLightMap,Oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.lightProbeGrid=M.state.lightProbeGridArray.length>0,Q.currentProgram=tt,Q.uniformsList=null,tt}function so(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Or.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function ao(R,V){const ie=Y.get(R);ie.outputColorSpace=V.outputColorSpace,ie.batching=V.batching,ie.batchingColor=V.batchingColor,ie.instancing=V.instancing,ie.instancingColor=V.instancingColor,ie.instancingMorph=V.instancingMorph,ie.skinning=V.skinning,ie.morphTargets=V.morphTargets,ie.morphNormals=V.morphNormals,ie.morphColors=V.morphColors,ie.morphTargetsCount=V.morphTargetsCount,ie.numClippingPlanes=V.numClippingPlanes,ie.numIntersection=V.numClipIntersection,ie.vertexAlphas=V.vertexAlphas,ie.vertexTangents=V.vertexTangents,ie.toneMapping=V.toneMapping}function yc(R,V){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;_.setFromMatrixPosition(V.matrixWorld);for(let ie=0,Q=R.length;ie<Q;ie++){const Z=R[ie];if(Z.texture!==null&&Z.boundingBox.containsPoint(_))return Z}return null}function Mc(R,V,ie,Q,Z){V.isScene!==!0&&(V=fe),te.resetTextureUnits();const me=V.fog,be=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Te=re===null?L.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Je.workingColorSpace,Pe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ve=xe.get(Q.envMap||be,Pe),Ze=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,tt=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Oe=!!ie.morphAttributes.position,ot=!!ie.morphAttributes.normal,xt=!!ie.morphAttributes.color;let ut=0;Q.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ut=L.toneMapping);const dt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ft=dt!==void 0?dt.length:0,Ne=Y.get(Q),Ct=M.state.lights;if(ae===!0&&(ge===!0||R!==ee)){const ht=R===ee&&Q.id===j;Fe.setState(Q,R,ht)}let Ii=!1;Q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ct.state.version||Ne.outputColorSpace!==Te||Z.isBatchedMesh&&Ne.batching===!1||!Z.isBatchedMesh&&Ne.batching===!0||Z.isBatchedMesh&&Ne.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ne.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ne.instancing===!1||!Z.isInstancedMesh&&Ne.instancing===!0||Z.isSkinnedMesh&&Ne.skinning===!1||!Z.isSkinnedMesh&&Ne.skinning===!0||Z.isInstancedMesh&&Ne.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ne.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ne.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ne.instancingMorph===!1&&Z.morphTexture!==null||Ne.envMap!==Ve||Q.fog===!0&&Ne.fog!==me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Fe.numPlanes||Ne.numIntersection!==Fe.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==tt||Ne.morphTargets!==Oe||Ne.morphNormals!==ot||Ne.morphColors!==xt||Ne.toneMapping!==ut||Ne.morphTargetsCount!==ft||!!Ne.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Ii=!0):(Ii=!0,Ne.__version=Q.version);let Ht=Ne.currentProgram;Ii===!0&&(Ht=ar(Q,V,Z),D&&Q.isNodeMaterial&&D.onUpdateProgram(Q,Ht,Ne));let ri=!1,bi=!1,Qi=!1;const lt=Ht.getUniforms(),vt=Ne.uniforms;if(w.useProgram(Ht.program)&&(ri=!0,bi=!0,Qi=!0),Q.id!==j&&(j=Q.id,bi=!0),Ne.needsLights){const ht=yc(M.state.lightProbeGridArray,Z);Ne.lightProbeGrid!==ht&&(Ne.lightProbeGrid=ht,bi=!0)}if(ri||ee!==R){w.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),lt.setValue(H,"projectionMatrix",R.projectionMatrix),lt.setValue(H,"viewMatrix",R.matrixWorldInverse);const ht=lt.map.cameraPosition;ht!==void 0&&ht.setValue(H,he.setFromMatrixPosition(R.matrixWorld)),C.logarithmicDepthBuffer&&lt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&lt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),ee!==R&&(ee=R,bi=!0,Qi=!0)}if(Ne.needsLights&&(Ct.state.sunShadowMap.length>0&&lt.setValue(H,"sunShadowMap",Ct.state.sunShadowMap,te),Ct.state.directionalShadowMap.length>0&&lt.setValue(H,"directionalShadowMap",Ct.state.directionalShadowMap,te),Ct.state.spotShadowMap.length>0&&lt.setValue(H,"spotShadowMap",Ct.state.spotShadowMap,te),Ct.state.pointShadowMap.length>0&&lt.setValue(H,"pointShadowMap",Ct.state.pointShadowMap,te)),Z.isSkinnedMesh){lt.setOptional(H,Z,"bindMatrix"),lt.setOptional(H,Z,"bindMatrixInverse");const ht=Z.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),lt.setValue(H,"boneTexture",ht.boneTexture,te))}Z.isBatchedMesh&&(lt.setOptional(H,Z,"batchingTexture"),lt.setValue(H,"batchingTexture",Z._matricesTexture,te),lt.setOptional(H,Z,"batchingIdTexture"),lt.setValue(H,"batchingIdTexture",Z._indirectTexture,te),lt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&lt.setValue(H,"batchingColorTexture",Z._colorsTexture,te));const Si=ie.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&W.update(Z,ie,Ht),(bi||Ne.receiveShadow!==Z.receiveShadow)&&(Ne.receiveShadow=Z.receiveShadow,lt.setValue(H,"receiveShadow",Z.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(vt.envMapIntensity.value=V.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=sg()),bi){if(lt.setValue(H,"toneMappingExposure",L.toneMappingExposure),Ne.needsLights&&wc(vt,Qi),me&&Q.fog===!0&&Le.refreshFogUniforms(vt,me),Le.refreshMaterialUniforms(vt,Q,N,A,M.state.transmissionRenderTarget[R.id]),Ne.needsLights&&Ne.lightProbeGrid){const ht=Ne.lightProbeGrid;vt.probesSH.value=ht.texture,vt.probesMin.value.copy(ht.boundingBox.min),vt.probesMax.value.copy(ht.boundingBox.max),vt.probesResolution.value.copy(ht.resolution)}Or.upload(H,so(Ne),vt,te)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Or.upload(H,so(Ne),vt,te),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&lt.setValue(H,"center",Z.center),lt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),lt.setValue(H,"normalMatrix",Z.normalMatrix),lt.setValue(H,"modelMatrix",Z.matrixWorld),Q.uniformsGroups!==void 0){const ht=Q.uniformsGroups;for(let Nn=0,Ji=ht.length;Nn<Ji;Nn++){const lo=ht[Nn];ce.update(lo,Ht),ce.bind(lo,Ht)}}return Ht}function wc(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function bc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(R,V,ie){const Q=Y.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Y.get(R.texture).__webglTexture=V,Y.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const ie=Y.get(R);ie.__webglFramebuffer=V,ie.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ie=0){re=R,z=V,k=ie;let Q=null,Z=!1,me=!1;if(R){const be=Y.get(R);if(be.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(H.FRAMEBUFFER,be.__webglFramebuffer),se.copy(R.viewport),Ce.copy(R.scissor),ye=R.scissorTest,w.viewport(se),w.scissor(Ce),w.setScissorTest(ye),j=-1;return}else if(be.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(be.__hasExternalTextures)te.rebindTextures(R,Y.get(R.texture).__webglTexture,Y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ve=R.depthTexture;if(be.__boundDepthTexture!==Ve){if(Ve!==null&&Y.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}const Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(me=!0);const Pe=Y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Pe[V])?Q=Pe[V][ie]:Q=Pe[V],Z=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?Q=Y.get(R).__webglMultisampledFramebuffer:Array.isArray(Pe)?Q=Pe[ie]:Q=Pe,se.copy(R.viewport),Ce.copy(R.scissor),ye=R.scissorTest}else se.copy(ne).multiplyScalar(N).floor(),Ce.copy($).multiplyScalar(N).floor(),ye=B;if(ie!==0&&(Q=F),w.bindFramebuffer(H.FRAMEBUFFER,Q)&&w.drawBuffers(R,Q),w.viewport(se),w.scissor(Ce),w.setScissorTest(ye),Z){const be=Y.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,ie)}else if(me){const be=V;for(let Te=0;Te<R.textures.length;Te++){const Pe=Y.get(R.textures[Te]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Te,Pe.__webglTexture,ie,be)}}else if(R!==null&&ie!==0){const be=Y.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,be.__webglTexture,ie)}j=-1};function oo(R){const V=Y.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=C.textureFormatReadable(R.format),V.__typeReadable=C.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,ie,Q,Z,me,be,Te=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){w.bindFramebuffer(H.FRAMEBUFFER,Pe);try{const Ve=R.textures[Te],Ze=Ve.format,tt=Ve.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);const Oe=oo(Ve);if(Oe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Q&&ie>=0&&ie<=R.height-Z&&H.readPixels(V,ie,Q,Z,Se.convert(Ze),Se.convert(tt),me)}finally{const Ve=re!==null?Y.get(re).__webglFramebuffer:null;w.bindFramebuffer(H.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,V,ie,Q,Z,me,be,Te=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe)if(V>=0&&V<=R.width-Q&&ie>=0&&ie<=R.height-Z){w.bindFramebuffer(H.FRAMEBUFFER,Pe);const Ve=R.textures[Te],Ze=Ve.format,tt=Ve.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);const Oe=oo(Ve);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ot),H.bufferData(H.PIXEL_PACK_BUFFER,me.byteLength,H.STREAM_READ),H.readPixels(V,ie,Q,Z,Se.convert(Ze),Se.convert(tt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const xt=re!==null?Y.get(re).__webglFramebuffer:null;w.bindFramebuffer(H.FRAMEBUFFER,xt);const ut=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Tc(H,ut,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ot),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ot),H.deleteSync(ut),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,ie=0){const Q=Math.pow(2,-ie),Z=Math.floor(R.image.width*Q),me=Math.floor(R.image.height*Q),be=V!==null?V.x:0,Te=V!==null?V.y:0;te.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,ie,0,0,be,Te,Z,me),w.unbindTexture()},this.copyTextureToTexture=function(R,V,ie=null,Q=null,Z=0,me=0){let be,Te,Pe,Ve,Ze,tt,Oe,ot,xt;const ut=R.isCompressedTexture?R.mipmaps[me]:R.image;if(ie!==null)be=ie.max.x-ie.min.x,Te=ie.max.y-ie.min.y,Pe=ie.isBox3?ie.max.z-ie.min.z:1,Ve=ie.min.x,Ze=ie.min.y,tt=ie.isBox3?ie.min.z:0;else{const vt=Math.pow(2,-Z);be=Math.floor(ut.width*vt),Te=Math.floor(ut.height*vt),R.isDataArrayTexture?Pe=ut.depth:R.isData3DTexture?Pe=Math.floor(ut.depth*vt):Pe=1,Ve=0,Ze=0,tt=0}Q!==null?(Oe=Q.x,ot=Q.y,xt=Q.z):(Oe=0,ot=0,xt=0);const dt=Se.convert(V.format),ft=Se.convert(V.type);let Ne;V.isData3DTexture?(te.setTexture3D(V,0),Ne=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(te.setTexture2DArray(V,0),Ne=H.TEXTURE_2D_ARRAY):(te.setTexture2D(V,0),Ne=H.TEXTURE_2D),w.activeTexture(H.TEXTURE0),w.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),w.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),w.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);const Ct=w.getParameter(H.UNPACK_ROW_LENGTH),Ii=w.getParameter(H.UNPACK_IMAGE_HEIGHT),Ht=w.getParameter(H.UNPACK_SKIP_PIXELS),ri=w.getParameter(H.UNPACK_SKIP_ROWS),bi=w.getParameter(H.UNPACK_SKIP_IMAGES);w.pixelStorei(H.UNPACK_ROW_LENGTH,ut.width),w.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ut.height),w.pixelStorei(H.UNPACK_SKIP_PIXELS,Ve),w.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),w.pixelStorei(H.UNPACK_SKIP_IMAGES,tt);const Qi=R.isDataArrayTexture||R.isData3DTexture,lt=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const vt=Y.get(R),Si=Y.get(V),ht=Y.get(vt.__renderTarget),Nn=Y.get(Si.__renderTarget);w.bindFramebuffer(H.READ_FRAMEBUFFER,ht.__webglFramebuffer),w.bindFramebuffer(H.DRAW_FRAMEBUFFER,Nn.__webglFramebuffer);for(let Ji=0;Ji<Pe;Ji++)Qi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Y.get(R).__webglTexture,Z,tt+Ji),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Y.get(V).__webglTexture,me,xt+Ji)),H.blitFramebuffer(Ve,Ze,be,Te,Oe,ot,be,Te,H.DEPTH_BUFFER_BIT,H.NEAREST);w.bindFramebuffer(H.READ_FRAMEBUFFER,null),w.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Y.has(R)){const vt=Y.get(R),Si=Y.get(V);w.bindFramebuffer(H.READ_FRAMEBUFFER,P),w.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let ht=0;ht<Pe;ht++)Qi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,Z,tt+ht):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,Z),lt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Si.__webglTexture,me,xt+ht):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Si.__webglTexture,me),Z!==0?H.blitFramebuffer(Ve,Ze,be,Te,Oe,ot,be,Te,H.COLOR_BUFFER_BIT,H.NEAREST):lt?H.copyTexSubImage3D(Ne,me,Oe,ot,xt+ht,Ve,Ze,be,Te):H.copyTexSubImage2D(Ne,me,Oe,ot,Ve,Ze,be,Te);w.bindFramebuffer(H.READ_FRAMEBUFFER,null),w.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else lt?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ne,me,Oe,ot,xt,be,Te,Pe,dt,ft,ut.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ne,me,Oe,ot,xt,be,Te,Pe,dt,ut.data):H.texSubImage3D(Ne,me,Oe,ot,xt,be,Te,Pe,dt,ft,ut):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,me,Oe,ot,be,Te,dt,ft,ut.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,me,Oe,ot,ut.width,ut.height,dt,ut.data):H.texSubImage2D(H.TEXTURE_2D,me,Oe,ot,be,Te,dt,ft,ut);w.pixelStorei(H.UNPACK_ROW_LENGTH,Ct),w.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ii),w.pixelStorei(H.UNPACK_SKIP_PIXELS,Ht),w.pixelStorei(H.UNPACK_SKIP_ROWS,ri),w.pixelStorei(H.UNPACK_SKIP_IMAGES,bi),me===0&&V.generateMipmaps&&H.generateMipmap(Ne),w.unbindTexture()},this.initRenderTarget=function(R){Y.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),w.unbindTexture()},this.resetState=function(){z=0,k=0,re=null,w.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const kt=n=>n?.currentCSSZoom||1;function Ue(n,e){const t=n.ownerDocument.defaultView.getComputedStyle(n,e),i=kt(n);if(i===1||n.ownerSVGElement)return t;const r=s=>s.includes("px")?s.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(a,o)=>`${parseFloat(o)*i}px`):s;return new Proxy(t,{get:(s,a)=>{const o=Reflect.get(s,a,s);return typeof o=="string"?r(o):a==="getPropertyValue"?l=>r(s.getPropertyValue(l)):typeof o=="function"?o.bind(s):o}})}const na=14,Al=n=>n.ownerDocument.defaultView;function $n(n){const{transform:e,translate:t}=Al(n).getComputedStyle(n),i=kt(n),r={x:0,y:0};if(e&&e!=="none"){const s=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!s)return null;const a=s[2].split(",").map(Number),[o,l,h,u,c,d]=s[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(o-1)>.001||Math.abs(u-1)>.001||Math.abs(l)>.001||Math.abs(h)>.001)return null;[r.x,r.y]=[c*i,d*i]}if(t&&t!=="none"){const{offsetWidth:s=0,offsetHeight:a=0}=n,[o,l="0"]=t.split(" "),h=(u,c)=>i*(parseFloat(u)||0)*(u.endsWith("%")?c/100:1);r.x+=h(o,s),r.y+=h(l,a)}return r}const Li=new Map,ra=new WeakMap,Rl=500;function og(n){const{transform:e,translate:t,opacity:i,filter:r,scale:s}=n.style??{},a=`${e} ${t}`,o=`${i} ${r} ${s}`,l=performance.now(),h=ra.get(n);if(h?.at===a&&h.look===o)return!1;if(!h||l-h.since>Rl||h.look!==o)return Li.delete(n),ra.set(n,{at:a,look:o,since:l,times:1,looked:h&&h.look!==o?l:h?.looked??0}),!1;if(Object.assign(h,{at:a,since:l,times:h.times+1}),h.times<4||l-h.looked<600)return!1;const u=!Li.has(n);return Li.set(n,l),u}const lg=n=>Li.has(n)||(ra.get(n)?.times??0)>1;function hg(){let n=!1;for(const[e,t]of Li)performance.now()-t<Rl&&e.isConnected||(Li.delete(e),n=!0);return n}const Vi=({playState:n,timeline:e})=>n==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),Cl=n=>Nl(n)||cg(n),cg=({element:n,slides:e})=>!!e&&n.isConnected&&(Li.has(n)||n.getAnimations().some(Vi));function ug(n){const e=new Set,t=new Set,i=new Map;for(const r of n.getAnimations?.()??[]){const s=r.effect;if(!Vi(r)||!s?.target||s.pseudoElement||Wi.has(s.target))continue;const a=s.getKeyframes();if("transitionProperty"in r){for(const[c,d]of Object.entries(a[a.length-1]??{}))/color$|^boxShadow$/i.test(c)&&i.set(s.target,{...i.get(s.target),[c]:String(d)});const u=parseFloat(String(a[a.length-1]?.opacity??""));(u<.02||u>.98)&&i.set(s.target,{...i.get(s.target),opacity:String(u)})}const o=a.some(u=>"transform"in u||"translate"in u),l=!a.some(u=>"scale"in u||"rotate"in u||/scale|rotate|skew/.test(String(u.transform??""))),h=s.getComputedTiming().iterations===1/0;o&&l&&(h||"transitionProperty"in r)?e.add(s.target):h&&t.add(s.target)}for(const r of Li.keys())r.ownerDocument===n&&!Wi.has(r)&&e.add(r);return{slides:e,idle:t,ends:i}}function sa(n,e){if(e.transform==="none"&&e.translate==="none")return null;const t=Al(n);let i=n.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const r=i.getBoundingClientRect();if(r.width<160||r.height<60||r.height>t.innerHeight*.95&&r.width>t.innerWidth*.95)return null;const s=l=>l.width>r.width*.8&&l.width<r.width*1.1&&l.height<r.height*1.1,a=l=>{const[h,u]=[Math.max(...l.map(c=>c.right))-Math.min(...l.map(c=>c.left)),Math.max(...l.map(c=>c.bottom))-Math.min(...l.map(c=>c.top))];return h>r.width*1.7||u>r.height*1.7&&l.every(c=>c.height>r.height*.8)},o=l=>[...l.children].filter(h=>h.getClientRects().length&&h.getBoundingClientRect().height>20);for(const[l,h]of[[n,!0],[n.parentElement,!1]]){const u=o(l);if(u.length<2||u.length>(h?24:8)||!h&&!u.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const c=u.map(d=>d.getBoundingClientRect());if(c.every(s)&&a(c))return{window:i,slides:u}}return null}const xi=n=>n.some(e=>e.mover)?n.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):n;function aa(n){if(!n.mover)return n;const{box:e,ride:t}=n.mover;if(t){const a=ha(n,n.mover),[o,l]=[Math.max(e.x,a.x),Math.max(e.y,a.y)];return{x:o,y:l,w:Math.max(0,Math.min(e.x+e.w,a.x+a.w)-o),h:Math.max(0,Math.min(e.y+e.h,a.y+a.h)-l)}}const i=$n(n.mover.element)??{x:0,y:0},[r,s]=[Math.max(e.x,n.x+i.x),Math.max(e.y,n.y+i.y)];return{x:r,y:s,w:Math.max(0,Math.min(e.x+e.w,n.x+i.x+n.w)-r),h:Math.max(0,Math.min(e.y+e.h,n.y+i.y+n.h)-s)}}const dg=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,pg=48,fg=24,mg=4e3,kr=new WeakSet,oa=new WeakSet,hi=new Set,Pl=3,Br=n=>n.ownerDocument.defaultView,Mn=n=>Br(n).getComputedStyle(n),zr=n=>!!n&&dg.test(`${n.getAttribute("class")??""} ${n.getAttribute("aria-roledescription")??""} ${n.getAttribute("data-slot")??""} ${n.tagName}`),Hr=n=>[...n.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function gg(n){return oa.has(n)||kr.has(n)?!1:(oa.add(n),!0)}function vg(n){const e=n.parentElement;if(!e||hi.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=n.getBoundingClientRect();if(t.width<200||t.height<120||t.height>Br(n).innerHeight*1.1)return!1;const i=[...e.children].filter(r=>{const s=r.getBoundingClientRect();return Math.abs(s.left-t.left)<40&&Math.abs(s.top-t.top)<40&&Math.abs(s.width-t.width)<24&&Math.abs(s.height-t.height)<24});for(const r of hi)r.isConnected||hi.delete(r);return i.length<2||i.length<Hr(e).length||hi.size>=Pl||!i.every(r=>r.querySelector("img,video,picture")||r.matches("img,video,picture")||r.textContent.trim())||e.querySelector("iframe,canvas")?!1:(hi.add(e),!0)}function xg(n){const e=n.childElementCount;if(e<2||e>12||hi.size>=Pl)return!1;const t=Hr(n);if(t.length<2||t.some(a=>a.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>Br(n).innerHeight*1.1||!t.every(a=>{const o=a.getBoundingClientRect();return Math.abs(o.left-i.left)<2&&Math.abs(o.top-i.top)<2&&Math.abs(o.width-i.width)<2&&Math.abs(o.height-i.height)<2}))return!1;const r=t.map(a=>parseFloat(Mn(a).opacity));if(r.filter(a=>a>.98).length!==1||r.filter(a=>a<.02).length!==t.length-1)return!1;const s=t.map(a=>a.matches("img,video,picture")||!!a.querySelector("img,video,picture"));return s.some(a=>a!==s[0])||!s[0]&&!t.every(a=>a.textContent.trim())||n.querySelector("iframe,canvas")?!1:(hi.add(n),!0)}function Ll(n){for(let e=n;e;e=e.parentElement)if(kr.has(e)||hi.has(e))return!0;return!1}function _g(n,e,t){if(hi.has(n)||xg(n)){const y=Hr(n);if(y.length>1)return{window:n,row:n,slides:y,down:!1,native:!1,alone:!0}}const[i,r]=[e.overflowX,e.overflowY].map(y=>y!=="visible");if(!i&&!r||n.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:s,clientHeight:a,scrollWidth:o,scrollHeight:l}=n;if(s<120||a<40)return null;const h=n.getBoundingClientRect(),u=Br(n);if(h.height>u.innerHeight*1.2)return null;const c=/auto|scroll/.test(e.overflowX)&&o>s+8,d=!c&&/auto|scroll/.test(e.overflowY)&&l>a+8&&oa.has(n),f=c||d,g=f||kr.has(n),[v,p]=[h.width,h.height];let m=n;for(let y=0;y<6;y++){const E=Hr(m),_=E.filter(z=>Mn(z).position!=="absolute"),b=_.length?_:E;if(!b.length)return null;const M=b.map(z=>z.getBoundingClientRect()),[S,x]=[Math.min(...M.map(z=>z.left)),Math.max(...M.map(z=>z.right))],[T,L]=[Math.min(...M.map(z=>z.top)),Math.max(...M.map(z=>z.bottom))],U=M.filter(z=>Math.min(z.bottom,M[0].bottom)-Math.max(z.top,M[0].top)>Math.min(z.height,M[0].height)*.5).length>b.length*.8,D=M.filter(z=>Math.abs(z.left-M[0].left)<24).length>b.length*.8,F=b.length>1&&U&&i&&x-S>v+8,P=b.length>1&&!F&&D&&r&&L-T>p+8;if((F||P)&&(!f||F===c)){if(b.length>pg||M.some(j=>j.width<40||j.height<24))return null;const z=M.every(j=>F?j.width>v*.8:j.height>p*.8);if(!g){if(m.getAnimations().some(Ge=>Ge.effect?.getComputedTiming().iterations===1/0)||z||P&&!z)return null;const j=[m,...b],ee=j.some(Ge=>t.has(Ge)),se=ee&&j.some(Ge=>Ge.getAnimations().length);if(ee&&!se)return null;const Ce=j.some(Ge=>{const Be=$n(Ge);return!Be||Math.abs(Be.x)+Math.abs(Be.y)>1}),ye=zr(n)||zr(m)||zr(n.parentElement)||zr(n.closest("[aria-roledescription]"))||/transform/.test(Mn(m).willChange);if(!se&&!Ce&&!ye)return null}if(n.querySelector("iframe")||sa(m,Mn(m)))return null;const k=b.map(j=>{const ee=Mn(j);return`${ee.transform} ${ee.translate} ${ee.scale} ${ee.rotate} ${ee.opacity}`}),re=!f&&b.length<=fg&&k.some(j=>j!==k[0]);return kr.add(n),{window:n,row:m,slides:b,down:!F,native:f,alone:re}}const[I]=[...b].sort((z,k)=>k.scrollWidth*k.scrollHeight-z.scrollWidth*z.scrollHeight);if(b.length>1&&I.getBoundingClientRect().height<(L-T)*.7)return null;m=I}return null}function yg(n){if($n(n))return()=>{};const{style:e}=n,t=n.getAttribute("style");for(const[i,r]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,r,"important");return()=>{t===null?n.removeAttribute("style"):n.setAttribute("style",t),e.setProperty("transition","none","important"),n.getBoundingClientRect(),t===null?n.removeAttribute("style"):n.setAttribute("style",t)}}function Mg({window:n,native:e,down:t,slides:i},r){const[s,a]=[n.getBoundingClientRect(),r.getBoundingClientRect()],o={x:a.left-s.left,y:a.top-s.top};if(hi.has(n))return o;if(!e)return t?{x:o.x,y:0}:{x:0,y:o.y};const l=kt(n);return{x:o.x+n.scrollLeft*l,y:o.y+n.scrollTop*l}}const wg={x:0,y:0,sx:1,sy:1,alpha:1};function la(n){const{ride:e}=n;if(!e)return{...wg,...n.element.isConnected&&$n(n.element)};const t=performance.now(),{live:i,window:r,ref:s,rest:a,size:o}=e;if(t-i.at<3||!s.isConnected)return i;const[l,h]=[r.getBoundingClientRect(),s.getBoundingClientRect()];if(i.at=t,!h.width||!h.height)return i.alpha=0,i;const u={x:h.left-l.left-a.x,y:h.top-l.top-a.y,sx:1,sy:1,alpha:1};if(e.alone){const[c,d]=[h.width/o.w,h.height/o.h];Math.abs(c-1)>.004&&(u.sx=c),Math.abs(d-1)>.004&&(u.sy=d);const{opacity:f,visibility:g}=Mn(s);u.alpha=g==="visible"?parseFloat(f):0}return(Math.abs(u.x-i.x)+Math.abs(u.y-i.y)>.2||Math.abs(u.alpha-i.alpha)>.01||Math.abs(u.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,u)}const Nl=({ride:n})=>!!n&&performance.now()-n.moved<170&&performance.now()-n.began<mg;function ha({x:n,y:e,w:t,h:i},r){const s=la(r),a=r.ride?.slides[0]??{x:0,y:0};return{x:a.x+(n-a.x)*s.sx+s.x,y:a.y+(e-a.y)*s.sy+s.y,w:t*s.sx,h:i*s.sy}}const ca=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function Ul(n){let e=n;for(;e.on?.ride;)e=e.on;return e}function bg(n,e){const t=ha(Ul(n),e),{box:i}=e,[r,s]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:a,alpha:o}=la(e);return ca(.6,.95,Math.max(0,r)*Math.max(0,s)/(t.w*t.h||1))*ca(.9,.995,a)*ca(.6,.98,o)}const Dl=(n,e)=>{const t=e.on?.top??0;return t+(n.top-t)*bg(n,e)},At=new Map,Il=new WeakMap,ua=new WeakSet,Sg=8,Ol=260,Fl=2e4;let da=0;const Gr=n=>da=Math.max(da,performance.now()+n),kl=(n,e)=>n.width>=4&&n.height>=4&&n.height<=420&&n.width*n.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Eg(n){const e=n.ownerDocument.defaultView;let t=(n.closest("svg")?.parentElement??n).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||ua.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!kl(i,e))return null;for(let r=t.parentElement;r&&!r.matches("body,html,main,header,nav,section,article,footer,li,a,button");r=r.parentElement){const s=r.getBoundingClientRect(),{backgroundColor:a,borderTopWidth:o,boxShadow:l}=e.getComputedStyle(r);if(!kl(s,e)||s.height>i.height*1.25+8||l!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(a))break;[t,i]=[r,s]}return t}const Vr=n=>{for(let e=n;e&&At.size;e=e.parentElement)if(At.has(e))return e;return null},Tg=n=>At.has(n);function Ag(n,e){if(!n?.isConnected)return null;const t=performance.now(),i=Vr(n);if(i){const l=At.get(i),{width:h,height:u}=i.getBoundingClientRect();return Math.abs(h-l.w)<1.5&&Math.abs(u-l.h)<1.5?(t-l.last>Ol&&l.bursts++,Object.assign(l,{dirty:!0,last:t}),"known"):(At.delete(i),ua.add(i),"found")}if(t<da)return null;const r=Eg(n);if(!r)return null;const{width:s,height:a}=r.getBoundingClientRect(),o=Il.get(r);if(!o)return Il.set(r,{since:t,last:t,bursts:1,w:s,h:a}),null;if(Math.abs(o.w-s)>1.5||Math.abs(o.h-a)>1.5)return o.bursts>1&&ua.add(r),Object.assign(o,{w:s,h:a,last:t}),null;if(t-o.last>Ol&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<2&&!(t-o.since>200&&e(r)))return null;if(At.size>=Sg){const[l]=[...At].sort((h,u)=>h[1].last-u[1].last)[0];if(t-At.get(l).last<Fl/2)return null;At.delete(l)}for(const l of At.keys())r.contains(l)&&At.delete(l);return At.set(r,{dirty:!0,w:s,h:a,last:t,bursts:o.bursts}),"found"}function Rg(){for(const[n,{last:e,bursts:t}]of At)(!n.isConnected||t<3&&performance.now()-e>Fl)&&At.delete(n)}function Cg(n){const e=At.get(n),t=!e||e.dirty;return e&&(e.dirty=!1),t||n.getAnimations({subtree:!0}).some(Vi)}const Bl=n=>{const e=At.get(n);e&&(e.dirty=!0)},Yn=64,Pg=130,Lg=650,zl=4e3,Hl=900,Ng=.25,Wi=new Set,Wr=new Set,Ug=.01,Gl=["transform","translate","scale","rotate","opacity","filter"],Dg=/^(transform|translate|scale|rotate|opacity)$/,Vl=n=>Gl.some(e=>n.getPropertyValue(e)),Ig=({style:n})=>`${n.transform}|${n.translate}|${n.scale}|${n.opacity}`;class Og{constructor(e,t,i){this.host=e,this.top=t,this.quiet=i,this.texture.minFilter=this.texture.magFilter=1003,this.texture.generateMipmaps=!1}host;top;quiet;all=[];awake=0;latest=0;looked=0;shown=0;usual=16;seen=new WeakMap;habits=new WeakSet;texture=new Do(new Float32Array(Yn*4*4),Yn,4,1023,1015);uniforms={uActs:{value:this.texture},uActing:{value:0}};playing=[];wake(e=1500){this.awake=Math.max(this.awake,performance.now()+e),e>1e3&&(this.latest=this.awake+4e3)}get busy(){return this.playing.length>0}get leaves(){return this.playing.some(e=>e.leaving&&e.element.isConnected)}get large(){return this.all.some(({rest:e,shots:t})=>{const i=e??t[0];return(i.r-i.l)*(i.b-i.top)>innerWidth*innerHeight*.2})}note(e){if(this.quiet||!(e instanceof HTMLElement))return;const t=performance.now(),i=Ig(e),r=this.seen.get(e);if(r?.key===i)return;const s=r&&t-r.at<220?r.times+1:0,a=(r?.alone??0)+(s===1&&t>this.awake?1:0);this.seen.set(e,{key:i,at:t,times:s,alone:a}),a>1&&this.habits.add(e),s>0&&t<this.awake&&this.add(e)}enter(e){const t=performance.now();if(!(this.quiet||t>this.awake)){this.awake=Math.max(this.awake,Math.min(this.latest,t+1200));for(const i of e)if(!(!(i instanceof HTMLElement)||i===this.host||!i.isConnected))for(const r of[i,...i.querySelectorAll("[style]")]){if(!(r instanceof HTMLElement)||!Vl(r.style))continue;const{opacity:s,transform:a,translate:o}=getComputedStyle(r),l=a!=="none"||o!=="none";(parseFloat(s)<.6||l&&(r.style.willChange||Fg(r)))&&this.add(r)}}}add(e){if(this.all.length>=Yn||Wi.has(e)||this.habits.has(e)||!this.fits(e))return;const t={element:e,shots:[],last:pa(),rest:null,room:null,clip:null,late:!1,delay:0,doubt:null,doubts:0,leaving:!1,done:!1,stays:!1,fresh:!0},i=this.shot(e);i&&(t.shots.push(i),this.all.push(t),Wi.add(e),this.found.push(t))}found=[];fits(e){if(e.closest('[aria-hidden="true"]')||this.host.contains(e)||e===document.body||e===document.documentElement||Ll(e)||Vr(e))return!1;const{width:t,height:i,top:r,bottom:s}=e.getBoundingClientRect();if(t*i<40||s<-innerHeight||r>innerHeight*4)return!1;const a=Ue(e);if(a.display==="inline"||a.display==="contents"||sa(e,a))return!1;for(let o=e;o&&o!==document.body;o=o.parentElement){const{position:l,overflowX:h}=o===e?a:getComputedStyle(o);if(l==="fixed"||l==="sticky"||o!==e&&h!=="visible"&&o.clientWidth<innerWidth*.95&&e.scrollWidth>o.clientWidth*1.3)return!1}return!0}shot(e){if(!e.isConnected)return null;const t=e.getBoundingClientRect();if(!t.width&&!t.height)return null;const i=this.top();let r=1;for(let s=e;s&&s!==document.body;s=s.parentElement){const{opacity:a}=getComputedStyle(s);a!=="1"&&(r*=parseFloat(a))}return{t:pa(),l:t.left,r:t.right,top:t.top+i,b:t.bottom+i,alpha:r}}follow(e){const t=this.looked;if(this.looked=e,e<this.awake)for(const i of document.getAnimations()){const{target:r,pseudoElement:s}=i.effect??{};if(!(r instanceof HTMLElement)||s||Wi.has(r)||!Vi(i))continue;const{iterations:a,endTime:o}=i.effect.getComputedTiming();a===1/0||Number(o)>zl||Number(o)<60||i.effect.getKeyframes().some(l=>Object.keys(l).some(h=>Dg.test(h)))&&this.add(r)}for(const i of this.all){const r=i.shots[i.shots.length-1],s=this.shot(i.element);if(!s){i.leaving=!0;continue}const a=s.alpha-r.alpha,o=i.shots.length>1?r.alpha-i.shots[i.shots.length-2].alpha:0;if(Math.abs(a)>.3&&a*o<0&&(i.doubt||i.last>t-1)&&!(i.doubts>3&&e-i.doubt.t>300)){i.doubts++,i.doubt??=s;continue}i.doubt=null,i.doubts=0,Math.abs(s.l-r.l)+Math.abs(s.r-r.r)+Math.abs(s.top-r.top)+Math.abs(s.b-r.b)>.05||Math.abs(s.alpha-r.alpha)>.002?(t-r.t>40&&i.shots.length>1&&i.shots.push({...r,t}),i.shots.push(s),i.last=e,i.done=i.stays=!1,i.fresh||(s.alpha<r.alpha?i.leaving||=s.alpha<i.shots[0].alpha*.6:i.leaving&&s.alpha>r.alpha+.01&&this.found.push(Object.assign(i,{leaving:!1,done:!1,stays:!1,fresh:!0,shots:[r,s],rest:null})))):i.shots.length===1&&(r.t=e),i.shots.length>400&&i.shots.splice(1,100)}}at(e,t){const{shots:i,rest:r,element:s}=e,a=i[i.length-1],o=t-e.delay;if(i.length>1&&o<a.t){let h=i.length-1;for(;h>0&&i[h-1].t>o;)h--;const[u,c]=[i[Math.max(0,h-1)],i[h]];return u===c||c.t-u.t<.1?c:kg(u,c,Math.max(0,Math.min(1,(o-u.t)/(c.t-u.t))))}if(e.leaving)return a;const l=Bg(a,r);return l&&i.length>1&&t-e.last>Pg?null:(t-Math.max(...this.all.map(h=>h.last))<Lg||s.isConnected&&s.getAnimations().some(Vi))&&t-i[0].t<zl+e.delay?a:(l||this.habits.add(s),e.stays=!l,null)}show(e,t,i){const{playing:r}=this,s=this.texture.image.data;let a=!1;const o=e-this.shown,l=Math.max(0,o-Math.max(34,this.usual*1.6));if(o<400&&(this.usual+=(o-this.usual)*.15),this.shown=e,!l)for(const h of r)h.late&&h.shots.length>2&&(h.delay=Math.max(0,h.delay-o*Ng));if(l&&l<1e3)for(const h of r)h.late&&!h.done&&(h.delay=Math.min(Hl,h.delay+l)),h.last=Math.min(e,h.last+l);return r.forEach((h,u)=>{const c=h.rest,d=h.done?null:this.at(h,e);d||(h.done=!0);const f=(m,...y)=>s.set(y,(m*Yn+u)*4),g=d??(h.stays?h.shots[h.shots.length-1]:c),v=h.room;f(0,v.x,v.y,v.x+v.w,v.y+v.h),f(1,(g.l+g.r-c.l-c.r)/2,(g.top+g.b-c.top-c.b)/2,(g.r-g.l)/Math.max(.01,c.r-c.l),(g.b-g.top)/Math.max(.01,c.b-c.top));const{clip:p}=h;p?f(2,p.x-t,p.y+i,p.x+p.w-t,p.y+p.h+i):f(2,-1e6,-1e6,1e6,1e6),f(3,c.alpha>.01?Math.min(1,g.alpha/c.alpha):g.alpha,(c.l+c.r)/2-t,(c.top+c.b)/2+i,0)}),r.length&&r.every(h=>h.done||h.leaving&&(!h.element.isConnected||e-h.last>400))&&(a=!0),this.uniforms.uActing.value=r.length,this.texture.needsUpdate=r.length>0,a}play(e,t){const i=pa();for(const r of e)r.fresh=!1,r.delay=t?Math.min(Hl,Math.max(0,i-r.shots[0].t)):0,r.late=t;this.playing=[...this.playing.filter(r=>!e.includes(r)),...e].sort((r,s)=>r.element.compareDocumentPosition(s.element)&Node.DOCUMENT_POSITION_PRECEDING?1:-1).slice(0,Yn),this.found=this.found.filter(r=>!e.includes(r))}clear(e=this.all){const t=new Set(e);for(const{element:i}of t)Wi.delete(i),Wr.delete(i);this.all=this.all.filter(i=>!t.has(i)),this.found=this.found.filter(i=>!t.has(i)),this.playing=this.playing.filter(i=>!t.has(i)),this.playing.length||(this.uniforms.uActing.value=0)}rested(e,t=null){if(!this.all.length)return e();const i=!!t,r=t?this.all.filter(a=>t.some(o=>a.element.contains(o.element))):this.all,s=[];if(!t){Wr.clear();for(const{element:a,leaving:o}of this.all)o&&Wr.add(a)}for(const{element:a}of r){if(!a.isConnected)continue;const o=a.getAnimations().filter(c=>{const d=c.effect?.getComputedTiming();return d&&d.iterations!==1/0&&Vi(c)});for(const c of o){const d=c.currentTime;c.currentTime=i?0:Number(c.effect.getComputedTiming().endTime)-Ug,s.push(()=>c.currentTime=d)}if(o.some(c=>"transitionProperty"in c)||!Vl(a.style))continue;const l=a.getAttribute("style"),{style:h}=a,u=[["transition","none"]];for(const c of Gl)h.getPropertyValue(c)&&u.push([c,c==="opacity"?"1":"none"]);for(const[c,d]of u)h.setProperty(c,d,"important");s.push(()=>{const c=()=>l===null?a.removeAttribute("style"):a.setAttribute("style",l);c(),h.setProperty("transition","none","important"),a.getBoundingClientRect(),c()})}try{const a=e();for(const o of t??this.all)o.rest||(o.rest=this.shot(o.element),o.clip=this.clipOf(o.element));return a}finally{for(const a of s)a()}}clipOf(e){let t=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){const{overflowX:r,overflowY:s}=getComputedStyle(i);if(r==="visible"&&s==="visible")continue;const a=i.getBoundingClientRect();if(a.width>innerWidth*.97)continue;const o=t??{l:-1e6,t:-1e6,r:1e6,b:1e6},l=this.top();r!=="visible"&&([o.l,o.r]=[Math.max(o.l,a.left),Math.min(o.r,a.right)]),s!=="visible"&&([o.t,o.b]=[Math.max(o.t,a.top+l),Math.min(o.b,a.bottom+l)]),t=o}return t&&{x:t.l,y:t.t,w:t.r-t.l,h:t.b-t.t}}dispose(){this.clear(),this.texture.dispose()}}const Fg=n=>{const{left:e,right:t}=n.getBoundingClientRect();return e>=innerWidth*.98||t<=innerWidth*.02},pa=()=>Number(document.timeline.currentTime??performance.now()),kg=(n,e,t)=>({t:n.t+(e.t-n.t)*t,l:n.l+(e.l-n.l)*t,r:n.r+(e.r-n.r)*t,top:n.top+(e.top-n.top)*t,b:n.b+(e.b-n.b)*t,alpha:n.alpha+(e.alpha-n.alpha)*t}),Bg=(n,e)=>Math.abs(n.l-e.l)+Math.abs(n.r-e.r)+Math.abs(n.top-e.top)+Math.abs(n.b-e.b)<1.5&&Math.abs(n.alpha-e.alpha)<.02,Kn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Xt=(n,e,t)=>{const i=Kn((n-e)/(t-e));return i*i*(3-2*i)},zg=([n,e,t])=>n+e+t>1.5,Wl=(n,e)=>{const t=n.x+(e.x-n.x)*.5;return{a:{x:t,y:n.y},b:{x:t,y:e.y}}},Hg=(n,e,t)=>{const{a:i,b:r}=Wl(n,e),s=(a,o,l,h)=>(1-t)**3*a+3*(1-t)**2*t*o+3*(1-t)*t*t*l+t**3*h;return{x:s(n.x,i.x,r.x,e.x),y:s(n.y,i.y,r.y,e.y)}};class Gg{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];hush=0;leave(){this.hush=performance.now()+700,this.picked=-1}ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:r,open:s}=e,a=Math.min(2,window.devicePixelRatio||1),[o,l]=[Math.round(r.width*a),Math.round(r.height*a)];(t.width!==o||t.height!==l)&&(t.width=o,t.height=l),i.setTransform(a,0,0,a,0,0),i.clearRect(0,0,r.width,r.height);const h=Xt(s,.55,1);h<=0||(this.measures(e,h),this.passed=[],this.wires(e,h),this.areas=[],r.width>=1024&&this.notes(e,h),this.parts.progress&&this.progress(e,h),this.parts.rulers&&this.rulers(e,h))}fade(e,t){return Xt(e,-10,t*.08)*(1-Xt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:r,track:s},a){const{g:o}=this,l=e.width/2+e.gutter,h=t.project(l+25,s.y-i);this.head=h.y;const u=!this.areas.some(g=>g.note.side>0&&h.y>g.y-14&&h.y<g.y+g.h+14),c=h.x<r.width-44;this.readout+=((u&&c?1:0)-this.readout)*.16,this.inset+=((c?0:1)-this.inset)*.16,o.font=`500 ${Kn(12.5*h.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const d=.95*a*Xt(h.y,-10,24)*(1-Xt(h.y,r.height*.95,r.height)),f=`${Math.round(s.done*100)}%`;for(const[g,v,p]of[[this.readout,"left",h.x],[this.inset,"right",t.project(l-22,s.y-i).x]]){if(g<.01)continue;o.textAlign=v;const m=v==="right"&&zg(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${m},${d*g})`,o.fillText(f,p,h.y)}}rulers({scan:e,path:t,scroll:i,view:r},s){const{g:a}=this,o=e.width/2+e.gutter;a.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let h=l;h<=Math.min(e.height,i+t.bottom);h+=500)for(const u of[-1,1]){const c=t.project(u*(o+25),h-i);if(this.areas.some(v=>v.note.side===u&&c.y>v.y-12&&c.y<v.y+v.h+12)||u>0&&Math.abs(c.y-this.head)<20)continue;a.font=`${Kn(11.5*c.scale,8,15)}px ${this.mono}`;const d=a.measureText(String(h)).width+4;if(u<0?c.x<d:c.x>r.width-d)continue;const f=this.dots,g=u<0?this.free(`${h}`,c.x-d,c.y-7,d,14)*(f.length&&c.x-d<f[0].x+12&&c.y>f[0].y-16&&c.y<f[f.length-1].y+16?0:1):1;a.textAlign=u<0?"right":"left",a.fillStyle=`rgba(255,255,255,${.5*g*s*this.fade(c.y,r.height)})`,a.fillText(String(h),c.x,c.y)}}measures({labels:e,path:t,scroll:i,view:r,things:s},a){const{g:o}=this;o.textBaseline="middle";for(const l of e){const h=s.shown[l.thing]??1,u=l.y-i;if(u<t.top-100||u>t.bottom+100)continue;const c=t.project(l.x,u,l.h),d=this.fade(c.y,r.height)*(1-Xt(u,t.bottom*.45,t.bottom*.8));d<=.01||c.x<56||c.x>r.width-56||(o.font=`${Kn(12*c.scale,8.5,14)}px ${this.mono}`,o.textAlign=l.align<0?"right":l.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*a*d*h*h})`,o.fillText(l.text,c.x,c.y))}}wires({scan:e,path:t,scroll:i,ahead:r,view:s,track:a,things:o,acting:l},h){const{g:u,dots:c}=this,d=e.sections[0]?.y??0,f=d+(i-r+t.current-d)*Xt(a.done,0,.07),g=f+Math.max(0,e.height-f)*Xt(a.done,.8,1);let v=0;if(e.sections.forEach((M,S)=>{M.y<=g&&(v=S)}),e.sections[this.picked]&&(v=this.picked),v!==this.active&&(this.active=v,this.onActive(v)),o.wire=[],!c.length)return;l&&this.hush&&(this.hush=Math.max(this.hush,performance.now()+60));const p=this.hush>performance.now();p||(this.hush=0),e.sections.forEach((M,S)=>{this.strength[S]=(this.strength[S]??0)+((S===v&&!p?1:0)-(this.strength[S]??0))*(p?.3:.12)});const m=-(e.width/2+e.gutter),y=performance.now(),E=1-Math.exp(-Math.min(50,y-this.last)/110);this.last=y;const _=e.sections.map(M=>({targets:this.settled(M,y,E)})).flatMap(({targets:M},S)=>M.map(x=>({target:x,i:S}))).flatMap(({target:M,i:S})=>{const x=c[S],T=this.strength[S];if(!x||T<.01)return[];const L=M.y-i;if(L<t.top||L>t.bottom)return[];const U=t.project(M.x,L,M.h),D=M.x-m>170?t.project(m,L,M.h):U,F=T*h*Xt(U.y,-10,50)*(1-Xt(U.y,s.height*.8,s.height*.95))*Xt(D.x-x.x,16,60);return F<=.01?[]:[{dot:x,rim:D,p:U,alpha:F,lit:T,pale:M.pale}]});for(const{dot:M,rim:S,alpha:x,lit:T}of _){if(x<.05)continue;const L=Array.from({length:33},(U,D)=>Hg(M,S,D/32));this.passed.push(...L),T>.4&&o.wire.push(...L)}const b=[{ink:"255,255,255"}];if(_.some(M=>M.pale)){const M=new Path2D,[S,x]=[t.top,t.bottom];for(let L=0;L<=40;L++){const U=t.project(m,S+(x-S)*L/40);M.lineTo(U.x,U.y)}M.lineTo(s.width,s.height*2),M.lineTo(s.width,-s.height);const T=new Path2D(M);T.rect(-s.width,-s.height*4,s.width*4,s.height*12),b[0].area=T,b.push({ink:"20,20,24",area:M,pale:!0},{ink:"255,255,255",area:M,pale:!1})}for(const{ink:M,area:S,pale:x}of b){u.save(),S&&u.clip(S,"evenodd"),u.lineWidth=1;for(const{dot:T,rim:L,p:U,alpha:D,lit:F,pale:P}of _){if(x!==void 0&&x!==P)continue;const{a:I,b:z}=Wl(T,L);u.strokeStyle=`rgba(${M},${.55*D})`;const k=Math.hypot(U.x-T.x,U.y-T.y)*1.3;u.setLineDash(F>.985?[]:[k*F,k*2]),u.beginPath(),u.moveTo(T.x,T.y),u.bezierCurveTo(I.x,I.y,z.x,z.y,L.x,L.y),u.lineTo(U.x,U.y),u.stroke(),u.setLineDash([]),u.fillStyle=`rgba(${M},${D})`,u.beginPath(),u.arc(U.x,U.y,2.2*F,0,6.2832),u.fill()}u.restore()}}settled({name:e,targets:t},i,r){const s=this.ends.get(e);if(!t.length&&s&&i-s.since<900)return s.at;const a=s?.at.length===t.length,o=t.map((l,h)=>{const u=a?s.at[h]:void 0;if(!u||Math.abs(u.y-l.y)>700)return{...l};const c=(d,f)=>Math.abs(f-d)<.3?f:d+(f-d)*r;return{x:c(u.x,l.x),y:c(u.y,l.y),h:c(u.h,l.h),pale:l.pale}});return this.ends.set(e,{at:o,since:i}),o}free(e,t,i,r,s){const a=this.passed.some(h=>h.x>t-8&&h.x<t+r+8&&h.y>i-6&&h.y<i+s+6),o=this.room.get(e)??(a?0:1),l=o+((a?0:1)-o)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:r,hit:s},a){const{g:o}=this,l=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const h of e.notes){const u=h.y-i;if(u<t.top||u>t.bottom)continue;const c=t.project(h.x,u,h.h),{side:d}=h,f=Kn(17*c.scale,11,21),g=20*c.scale,v=c.y-g,p=t.project(d*l,u).x+d*22*c.scale;o.font=`500 ${f}px ${this.sans}`;const m=o.measureText(h.text).width,y=d<0?p-m-200:r.width-24-p-m,E=a*this.fade(c.y,r.height)*Xt(y,-6,14)*(d<0?this.free(`${h.text} ${h.y}`,p-m,v-f*1.7,m,f*1.7+4):1);if(E<=.01)continue;const _=s.link===h.link?1:0,b=o.createLinearGradient(p,0,p+d*(m+40),0);b.addColorStop(0,`rgba(3,3,4,${.92*E})`),b.addColorStop(.75,`rgba(3,3,4,${.92*E})`),b.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=b,o.fillRect(d<0?p-m-40:p,v-f*1.7,m+40,f*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*_)*E})`,o.lineWidth=1,o.beginPath(),o.moveTo(c.x,c.y),o.lineTo(c.x+d*g,v),o.lineTo(p+d*(m+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${E})`,o.beginPath(),o.arc(c.x,c.y,2,0,6.2832),o.fill(),o.textAlign=d<0?"right":"left",o.fillText(h.text,p,v-f*.45),this.areas.push({note:h,x:d<0?p-m:p,y:v-f*1.7,w:m,h:f*2.1})}}}const wn=new WeakMap,Xi=new WeakSet,fa=new WeakMap,Vg=9e3,Wg=n=>performance.now()-(fa.get(n)??-1e6)<Vg,Xg=n=>[n,...n.children].some(e=>Xi.has(e)),jg=n=>{const e=ma.get(n);return wn.get(n)??(e&&Zn(n)?e:n)},qg=420,$g=6e3,Yg=[90,700,1600,3200];let _i=null;function Xl(n,e){if(e.every((i,r)=>r%4!==3||i===0))return!0;if(n.tagName!=="CANVAS"||!e.every((i,r)=>i===(r%4===3?255:0)))return!1;const t=n;try{return t.getContext("2d")?!1:!(t.getContext("webgl2")??t.getContext("webgl"))?.getContextAttributes()?.preserveDrawingBuffer}catch{return!1}}function Zn(n){_i??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),_i.clearRect(0,0,24,24);try{return _i.drawImage(n,0,0,24,24),Xl(n,_i.getImageData(0,0,24,24).data)}catch{return!1}}const ma=new WeakMap;function Kg(n,e){const t=n.width*n.height;if(!t||wn.has(n)||Xi.has(n))return n;const i=ma.get(n);if(!e)return i&&Zn(n)?i:n;if(t>4e6||Zn(n))return n;const r=i&&i.width===n.width&&i.height===n.height?i:Object.assign(document.createElement("canvas"),{width:n.width,height:n.height}),s=r.getContext("2d");return s.clearRect(0,0,r.width,r.height),s.drawImage(n,0,0),ma.set(n,r),n}const jl=new WeakMap;function Zg(n,e){if(!n.width||!n.height||!n.isConnected)return!1;_i??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),_i.clearRect(0,0,24,24);let t;try{_i.drawImage(n,0,0,24,24),{data:t}=_i.getImageData(0,0,24,24)}catch{return _i=null,!1}if(Xl(n,t))return!1;const i=String.fromCharCode(...t);if(jl.get(n)===i&&!e)return!1;jl.set(n,i);const r=wn.get(n)??(Xi.has(n)||fa.has(n)?document.createElement("canvas"):null);if(r){(r.width!==n.width||r.height!==n.height)&&([r.width,r.height]=[n.width,n.height]);const s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.drawImage(n,0,0),wn.set(n,r)}return!0}function Qg(n,e){return Promise.all([...new Set(n)].map(t=>{if(t?.tagName!=="CANVAS"||wn.has(t)||Xi.has(t)||Wg(t))return;Xi.add(t);const i=t;return!i.width||!i.height||!Zn(i)?void Xi.delete(t):new Promise(r=>{const s=i.ownerDocument.defaultView;let a=!1;const o=[i,i.parentElement].filter(p=>p!==null),l=o.map(p=>p.getAttribute("style")),h=()=>o.forEach((p,m)=>l[m]===null?p.removeAttribute("style"):p.setAttribute("style",l[m])),u=()=>{a||(a=!0,Xi.delete(i),f.disconnect(),h(),r())};let c=!0;const d=()=>{if(a||Zn(i))return;const p=document.createElement("canvas");[p.width,p.height]=[i.width,i.height],p.getContext("2d").drawImage(i,0,0),wn.set(i,p),c||e(i),u()},f=new s.ResizeObserver(()=>{d(),s.requestAnimationFrame(d)});o.forEach(p=>f.observe(p));const g=()=>{a||s.requestAnimationFrame(()=>{d(),setTimeout(g)})};g();const v=()=>{if(!a){s.dispatchEvent(new s.Event("resize"));for(const p of o)p!==i&&(p.style.width=`${p.getBoundingClientRect().width-1}px`);setTimeout(()=>!a&&h(),90)}};for(const p of Yg)setTimeout(v,p);setTimeout(()=>{c=!1,r()},qg),setTimeout(()=>{a||fa.set(i,performance.now()),u()},$g)})}))}const Xr=new WeakMap,ql=(n,e)=>{const[t,i]=[n.x+n.w/2,n.y+n.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},jr=(n,e)=>Math.abs(n.w-e.w)<8&&Math.abs(n.h-e.h)<8,Jg=(n,e)=>{const[t,i]=[Math.max(n.y,...n.clips.map(a=>a.y)),Math.max(n.x,...n.clips.map(a=>a.x))],[r,s]=[Math.min(n.y+n.h,...n.clips.map(a=>a.y+a.h)),Math.min(n.x+n.w,...n.clips.map(a=>a.x+a.w))];return r-t>e.h*1.6||s-i>e.w*1.6},e0=(n,e)=>{const t=n.mover?.element??n.element;return!t||e.contains(t)||t.contains(e)},t0=(n,e)=>ql(n,e)&&!Jg(n,e)&&!jr(n,e)&&n.clips.every(t=>t.x<n.x+n.w&&t.x+t.w>n.x&&t.y<Math.min(n.y+n.h,e.y+e.h)&&t.y+t.h>Math.max(n.y,e.y));function $l(n,e,t){if(!e&&!t)return n;const i=s=>({...s,x:s.x+e,y:s.y+t}),r={...i(n),clips:n.clips.map(i),masks:n.masks?.map(i)};return r.kind==="text"&&(r.over&&=i(r.over),r.baseline+=t,r.lines=r.lines.map(s=>({...s,y:s.y+t}))),r}function i0(n){const e=n.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=m=>{for(;m;m=m.on)if(m===t)return!0;return!1},r=n.ops.filter(m=>t0(m,t)&&e0(m,t.element)),s=n.solids.filter(m=>m!==t&&i(m)),a=n.cuts.filter(m=>i(m.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:r.flatMap(m=>m.mover?.again?m.mover.ops:m.mover?[]:[m]),solids:s,cuts:a,bare:0}),l=Xr.get(t.element),h=performance.now(),u=r.reduce((m,y)=>m+(y.mover?y.mover.ops.length:1),0)+s.length+a.length;if(u&&(!l||!jr(l,t)||u>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){Xr.set(t.element,o());continue}if(!l||!jr(l,t))continue;const c=t.element.getBoundingClientRect();if(!(c.bottom>0&&c.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(h-(l.bare||=h)>1200){u?Xr.set(t.element,o()):Xr.delete(t.element);continue}if(u){const[m,y,E]=[new Set(r),new Set(s),new Set(a)];n.ops=n.ops.filter(_=>!m.has(_)),n.solids=n.solids.filter(_=>!y.has(_)),n.cuts=n.cuts.filter(_=>!E.has(_))}const[d,f]=[t.x-l.x,t.y-l.y],g=new Map;for(const m of l.solids)g.set(m,{...m,x:m.x+d,y:m.y+f,cy:m.cy+f,link:t.link});for(const m of g.values())m&&(m.on=g.get(m.on)??t);let v=-1;n.ops.forEach((m,y)=>{ql(m,t)&&jr(m,t)&&(v=y)});const p=new Map(l.ops.map(m=>[m,$l(m,d,f)]));n.ops.splice(v+1||n.ops.length,0,...p.values()),n.solids.push(...g.values()),n.cuts.push(...l.cuts.map(m=>({...m,op:p.get(m.op)??$l(m.op,d,f),cy:m.cy+f,link:t.link,on:g.get(m.on)??t})))}}const Yl=({ops:n,solids:e})=>n.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(r=>t.x>=r.x-1&&t.y>=r.y-1&&t.x+t.w<=r.x+r.w+1&&t.y+t.h<=r.y+r.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(r=>r.top))}]}),qr=new WeakMap,$r=new WeakSet,n0=n=>qr.get(n),r0=n=>$r.has(n),s0=(n,{w:e,h:t})=>n.ownerDocument===document&&"showPopover"in n&&!n.hasAttribute("popover")&&e>=160&&t>=90,a0=n=>1-(1-n)**3,Kl=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Zl=n=>1-Kl(-.05,.17,n)*(1+(.78-1)*Kl(.72,1.05,n)),o0=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${Zl(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,l0=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${(1-Zl(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function Ql(n,e,t,[i,r,s,a]){const[o,l,h,u]=[r.x-s.x,a.x-s.x,r.y-s.y,a.y-s.y],[c,d]=[i.x-r.x+s.x-a.x,i.y-r.y+s.y-a.y],f=o*u-l*h||1e-9,g=(c*u-l*d)/f,v=(o*d-c*h)/f,[p,m,y]=[(r.x-i.x+g*r.x)/n,(r.y-i.y+g*r.y)/n,g/n],[E,_,b]=[(a.x-i.x+v*a.x)/t,(a.y-i.y+v*a.y)/t,v/t];return`matrix3d(${[p,m,0,y,E,_,0,b,0,0,1,0,i.x-E*e,i.y-_*e,0,1-b*e].map(M=>M.toFixed(9)).join(",")})`}class h0{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if($r.has(e.target)||qr.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>qr.has(i))}set(e,t,i){const{style:r}=e.frame,s=e.ours.get(t);s?s.mine=i:e.ours.set(t,{value:r.getPropertyValue(t),priority:r.getPropertyPriority(t),mine:i}),r.setProperty(t,i,"important"),e.ours.get(t).mine=r.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[r,s]=[e.offsetWidth,e.offsetHeight],a=document.createElement("div");for(const u of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])a.style.setProperty(u,i.getPropertyValue(u));Object.assign(a.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${r}px`,height:`${s}px`,maxWidth:"100%",pointerEvents:"none"}),a.setAttribute("aria-hidden","true");const o=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(u=>[u,i.getPropertyValue(u)]),l={frame:e,place:a,box:t,w:r,h:s,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};qr.set(a,e),$r.add(e);for(const[u,c]of o)c&&this.set(l,u,c);const h={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${r}px`,height:`${s}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[u,c]of Object.entries(h))this.set(l,u,c);e.after(a),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:r,ours:s,watch:a}=e;a.disconnect(),r.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[o,{value:l,priority:h,mine:u}]of s)t.style.getPropertyValue(o)!==u||!t.style.getPropertyPriority(o)||(l?t.style.setProperty(o,l,h):t.style.removeProperty(o));i.remove(),$r.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:r,seen:s}]of this.panes)if(!(s<.5||r.length<4)&&r.every((a,o)=>(r[(o+1)%4].x-a.x)*(t-a.y)-(r[(o+1)%4].y-a.y)*(e-a.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const r=this.fit(i,t);i.h*r>t.height-88&&this.set(i,"height",`${(t.height-88)/r}px`)}fit({w:e,h:t},i){const r=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(r,(i.height-150)/t),i.width<768?r:Math.min(r,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:r,view:s},a){const o=performance.now(),l=Math.min(50,o-this.last);if(this.last=o,!a.length&&!this.panes.size)return;const h=new Map(a.map(u=>[u.frame,u]));for(const u of[...this.panes.values()])(!u.frame.isConnected||!u.place.isConnected||!h.has(u.frame))&&(this.front===u&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(u));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[u,{box:c,h:d}]of h){r===1&&!this.panes.has(u)&&u.isConnected&&this.lift(u,c);const f=this.panes.get(u);if(!f)continue;f.box=c;const g=this.front===f,v=Math.max(c.y,i+t.top-60),p=Math.min(c.y+c.h,i+t.bottom+60),m=p-v>8,y=g||m&&r>.98?1:0;if(f.seen=this.reduced?y:y>f.seen?Math.min(1,f.seen+l/260):r<1?Math.max(0,f.seen-l/120):y,this.set(f,"opacity",f.seen.toFixed(3)),this.set(f,"visibility",f.seen>0?"visible":"hidden"),f.veil.style.visibility=f.seen>0&&!g?"visible":"hidden",!m&&!g)continue;const[E,_]=m?[v,p]:[c.y,c.y+c.h],b=(T,L)=>t.project(T-e.width/2,L-i,d);let M=[b(c.x,E),b(c.x+c.w,E),b(c.x+c.w,_),b(c.x,_)];const[S,x]=[(E-c.y)/c.h*f.h,(_-E)/c.h*f.h];if(g){const T=this.fit(f,s),[L,U]=[(s.width-f.w*T)/2,Math.max(72,(s.height-f.h*T)/2+22)],D=[[0,S],[f.w,S],[f.w,S+x],[0,S+x]],F=a0(this.near);M=M.map((P,I)=>({x:P.x+(L+D[I][0]*T-P.x)*F,y:P.y+(U+D[I][1]*T-P.y)*F}))}f.quad=M,this.set(f,"transform",Ql(f.w,S,x,M)),f.veil.style.clipPath=`polygon(${M.map(T=>`${T.x.toFixed(1)}px ${T.y.toFixed(1)}px`).join(",")})`,f.veil.style.opacity=f.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const Yr=new Map,Kr=new Set;function ga(n){if(!Yr.has(n)){Yr.set(n,null);const e=c0(n).then(t=>{Yr.set(n,t)},()=>{});Kr.add(e),e.finally(()=>Kr.delete(e))}return Yr.get(n)}async function Jl(n){return Kr.size?(await Promise.race([Promise.all(Kr),new Promise(e=>setTimeout(e,n))]),!0):!1}async function c0(n){const e=await fetch(n,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,r)=>{const s=new FileReader;s.onload=()=>i(s.result),s.onerror=r,s.readAsDataURL(t)})}const u0="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class d0{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:r,by:s}of e.raise??[])for(const a of i.querySelectorAll(r))this.raised.set(a,s);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),r=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",s=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",a=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!r&&!(s&&i>=15||a)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,r,s){if(e.matches(u0)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!r.filled&&!r.lined&&!r.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const a=this.guess(e,t,i,r,s);if(!a||s&&Math.abs(s.w-i.w)<6&&Math.abs(s.h-i.h)<6)return null;let o=0;for(let l=s;l;l=l.on)o++;return o>2?null:[a[0],a[1]*this.k]}guess(e,t,i,{filled:r,lined:s,shadow:a},o){const{w:l,h}=i,u=r||s||a,c=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(h>640||c||l<10||h<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||h<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,h)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?u?["field",3]:null:!u||t.display==="inline"?null:d&&h<=84&&l<=460?["button",h<26?3:5]:h<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(f=>f.nodeType===3&&f.data.trim().length>2)?null:["tag",3]:l<=96&&h<=96?Math.abs(l-h)<16?["tile",4]:null:l>=90&&h>=40?l/h>24?null:["card",o?4:6]:null}stands(e,t,i,r){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(r?3:4.5)*this.k}}const ci=[0,0,0,0],Zr="dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]",p0="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",f0='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',va="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",ct=n=>!n||n==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(n);function Jt(n){const e=[];let t=0,i=0,r="";for(let s=0;s<n.length;s++){const a=n[s];a==="\\"?s++:r?r=a===r?"":r:a==='"'||a==="'"?r=a:a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(n.slice(i,s).trim()),i=s+1)}return e.push(n.slice(i).trim()),e}const Qr=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,Jr=n=>/^url\((["']?)(.*)\1\)$/s.exec(n)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function eh(n,e){const t=n&&(n.on?ke.doc.querySelector(n.on):ke.doc.documentElement);if(!n||!t)return e();const i={cls:t.getAttribute("class"),attr:n.attribute&&t.getAttribute(n.attribute[0])},r=new CSSStyleSheet;r.replaceSync("*,*::before,*::after{transition:none!important}"),ke.doc.adoptedStyleSheets=[...ke.doc.adoptedStyleSheets,r],n.remove&&t.classList.remove(...n.remove.split(/\s+/)),n.add&&t.classList.add(...n.add.split(/\s+/)),n.attribute&&t.setAttribute(...n.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),n.attribute&&(i.attr==null?t.removeAttribute(n.attribute[0]):t.setAttribute(n.attribute[0],i.attr)),Ue(t).color,ke.doc.adoptedStyleSheets=ke.doc.adoptedStyleSheets.filter(s=>s!==r)}}const yi={at:null};function m0(n,e,t){const i=Math.min(...n.map(c=>c.reach.from)),r=Math.max(...n.map(c=>c.reach.to)),s=n.some(c=>c.anchor()),a=Math.abs(i+r-e)/2,o=!s&&a<e*.12?e/2:(i+r)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:s?Math.round(o-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,r-o)+40)*2)),h=Math.round(s?o-l/2:Math.min(e-l,Math.max(0,o-l/2)));if(s||yi.at?.view!==e)return{left:h,width:l};if(!s&&a<e*.12){const c=Math.max(l/2,e/2-yi.at.left,yi.at.left+yi.at.width-e/2);return{left:Math.round(e/2-c),width:Math.round(c*2)}}const u=Math.min(h,yi.at.left);return{left:u,width:Math.max(h+l,yi.at.left+yi.at.width)-u}}function g0(n,e){const t=[],i=new Map;Rg();for(const f of n){tr(f.doc);const{dark:g}=f.settings,v=ug(f.doc),p=eh(g,()=>{const m=f.first?_0(f.scroller):null,y=v0(f.scroller).filter(_=>_!==m?.hung),E=ah(y,m,f.scroller);try{const _=new Qa(f,e,v);return i.set(_,y),_.lane=m,_.collect()?_:null}finally{E()}});if(p)t.push(p);else if(f.first)return null}const r=n[0].scroller.width,{left:s,width:a}=m0(t,r,n[0].settings.width);let o=0;const l=t.map(f=>{tr(f.source.doc);const g=ah(i.get(f),f.lane,f.source.scroller);try{const v=f.finish(a,s,o);return o=v.to,v}finally{g()}}),h=f=>l.flatMap(g=>g[f]),u=[];for(const f of l){const g=u.length;u.push(...f.links);const v=f.ops.flatMap(({mover:p})=>p?.ride?[...p.ride.solids,...p.ride.cuts]:[]);for(const p of[...f.solids,...f.cuts,...f.notes,...v])p.link>=0&&(p.link+=g)}const c={ops:h("ops"),solids:h("solids"),cuts:h("cuts")};i0(c);let d=h("sections");for(;d.length>16;)d=d.filter((f,g)=>g%3!==2);return{left:s+t[0].anchor(),width:a,height:o,gutter:r>=768?24:8,parts:l.map(({from:f,to:g,background:v,doc:p,shift:m})=>({from:f,to:g,background:v,doc:p,shift:m})),background:l[0].background,ground:l[0].ground,...c,links:u,sections:d,notes:h("notes"),find:f=>{for(const g of l){const v=g.find(f);if(v)return v}return null},remarks:h("remarks"),scene:l.some(f=>f.scene)}}let es=[];function v0(n){es=[];const e=n.top<1;return[...n.root.querySelectorAll("*")].filter(t=>{const i=Ue(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")&&!(x0(t,n)&&es.push(t))})}function x0(n,e){const t=n.getBoundingClientRect();if(t.height<e.view*.7||t.width<e.width*.6)return!1;const i=n.parentElement.getBoundingClientRect().height;return i<t.height+e.view*1.2?!1:[...n.parentElement.children].filter(r=>r!==n&&!/absolute|fixed/.test(Ue(r).position)).reduce((r,s)=>r+s.getBoundingClientRect().height,t.height)<i*.6}const xa=new Set,Qn=new WeakMap;let th=0;const Jn=new Set;let bn=null;const ih=new WeakMap,nh=72;function _0(n){const{width:e,view:t}=n;if(n.inner)return null;const{documentElement:i,body:r}=n.root.ownerDocument,s=n.most<t*.3&&i.scrollWidth>e*1.8&&![i,r].some(o=>/hidden|clip/.test(Ue(o).overflowX));if(!s&&n.most<t*1.2)return null;const a=ih.get(n.root);if(a&&a.hung.isConnected&&a.panels.every(o=>o.isConnected))return a;for(const o of s?[r]:n.root.querySelectorAll("*")){const{position:l}=Ue(o);if(!s&&l!=="fixed"&&l!=="sticky")continue;const h=[...o.querySelectorAll("div,section,article,li,a,main,figure")].flatMap(_=>{const b=_.getBoundingClientRect();return b.width<e*.3||b.height<t*(s?.15:.4)||b.width>e*1.02||b.height>t*1.02||En(_)?[]:[{one:_,box:b,left:Math.round(b.left)}]}),u=(_,b)=>Math.abs(_.width-b.width)<=b.width*.1&&Math.abs(_.height-b.height)<=b.height*.1&&Math.abs(_.top-b.top)<=4,c=_=>new Set(h.filter(({box:b})=>u(b,_)).map(({left:b})=>b)).size;let[d,f]=[null,0];for(const{box:_}of h.slice(0,40))c(_)>f&&([d,f]=[_,c(_)]);if(!d||f<3)continue;const g=h.filter(({box:_})=>u(_,d)),v=new Map;for(const{one:_,left:b}of g)!v.has(b)&&!g.some(M=>M.left!==b&&_.contains(M.one))&&v.set(b,_);const p=[...v].sort(([_],[b])=>_-b).map(([,_])=>_);if(p.length<3)continue;const m=p.slice(1).map((_,b)=>_.getBoundingClientRect().left-p[b].getBoundingClientRect().left);if(m.some(_=>_<d.width*.9||_>d.width*1.6)||Math.max(...m)*p.length<e*1.8)continue;const y=(n.root.textContent??"").length-(o.textContent??"").length;if(l==="fixed"&&y>(o.textContent??"").length+400||l==="sticky"&&(o.parentElement?.getBoundingClientRect().height??0)<n.height*.7)continue;const E={hung:o,panels:p,to:0};return ih.set(n.root,E),E}return null}function y0(n,e){const t=[],i=n.panels[0].getBoundingClientRect().width/(n.panels[0].offsetWidth*kt(n.panels[0])||1),r=n.panels[0].offsetWidth*kt(n.panels[0])<=e.width*1.02,s=r?1:i||1;if(r&&Math.abs(i-1)>.002&&i>.05){const l=n.hung.getAttribute("style");n.hung.style.setProperty("scale",String(1/i),"important"),t.push(()=>l===null?n.hung.removeAttribute("style"):n.hung.setAttribute("style",l))}const a=n.panels[0].getBoundingClientRect();let o=Math.max(nh,Math.min(a.top,160));return n.panels.forEach(l=>{const h=l.getAttribute("style");l.style.setProperty("translate","none","important");const u=l.getBoundingClientRect(),c=Math.max(0,...[...l.children].map(d=>d.getBoundingClientRect()).filter(d=>d.width).map(d=>u.top-d.top));o+=c,l.style.setProperty("translate",`${((e.width-u.width)/2-u.left)/s}px ${(o-e.top-u.top)/s}px`,"important"),o+=u.height+nh,t.push(()=>h===null?l.removeAttribute("style"):l.setAttribute("style",h))}),n.to=o,()=>t.forEach(l=>l())}function M0(n){const e=[];for(const t of n){xa.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{xa.clear(),e.forEach(t=>t())}}const rh=new WeakMap;function w0(n){const e=er.get(n.root.ownerDocument);if(!e?.isConnected)return null;const t=[e,...e.querySelectorAll("*")].slice(0,600);if(n.top<8)return void rh.set(e,new Map(t.map(a=>[a,a.getAttribute("style")])));const i=rh.get(e);if(!i)return null;const r=(a,o)=>o===null?a.removeAttribute("style"):a.setAttribute("style",o),s=t.flatMap(a=>{const o=a.getAttribute("style");return i.has(a)&&i.get(a)!==o?[[a,o]]:[]});for(const[a]of s)r(a,i.get(a));return()=>s.forEach(([a,o])=>r(a,o))}function sh(n){for(const e of Jn)e.isConnected||Jn.delete(e);for(const e of new Set([...Jn,...n.root.querySelectorAll('[style*="opacity"]')])){const{top:t,bottom:i,height:r}=e.getBoundingClientRect();r>4&&i>0&&t<n.view&&parseFloat(getComputedStyle(e).opacity)>=.95&&Qn.set(e,++th)}}function ah(n,e,t){const i=M0(n),r=e&&y0(e,t),s=w0(t);return bn=e,()=>{bn=null,s?.(),r?.(),i()}}const oh=new WeakSet,ji=new WeakMap;class ei{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((r,s)=>[r,s]).sort((r,s)=>r[0].z-s[0].z||r[1]-s[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const b0=6,ts={most:110,kept:84,titleMost:52,titleKept:36},lh=new WeakMap;function hh(n){const e=n.root.ownerDocument,t=lh.get(e);if(t!==void 0&&(!t||t.isConnected))return t;let i=null;if(!n.inner&&n.most>200){const r=o=>o.matches("script,style,template,noscript")?0:o.childElementCount?[...o.children].reduce((l,h)=>l+r(h),0):o.textContent.trim().length,s=r(e.body);let a=[...e.body.children];for(let o=0;o<6&&s>80&&!i&&a.length;o++)a=a.filter(l=>r(l)>s*.7),i=a.find(l=>{const{width:h,height:u,top:c}=l.getBoundingClientRect();return Ue(l).position==="fixed"&&h>n.width*.95&&u>n.view*.9&&Math.abs(c)<8&&!l.matches(Zr)})??null,a=a.flatMap(l=>[...l.children]);i&&![...i.querySelectorAll("*")].slice(0,800).some(o=>o.getBoundingClientRect().top>n.view*1.2)&&(i=null)}return lh.set(e,i),i}const er=new WeakMap;class Qa{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new d0(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new ei(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,r=null){if(this.mover||i.turn||this.movers>=na||t.position==="fixed")return!1;const s=$n(e),a=e.getBoundingClientRect();if(!s||a.width<24||a.height<8)return!1;const o=(t.position==="absolute"?i.held:i.clips).filter(v=>!v.turn),[l,h]=[Math.max(-1e4,...o.map(v=>v.x)),Math.max(-1e4,...o.map(v=>v.y))],u={x:l,y:h,w:Math.min(1e6,...o.map(v=>v.x+v.w))-l,h:Math.min(1e6,...o.map(v=>v.y+v.h))-h};if(u.w<8||u.h<8)return!1;const c={element:e,box:u,masks:i.masks,ops:[],on:i.solid};r&&(c.slides=r.slides,this.paged.push(c),this.plates.has(r.window)||this.plates.set(r.window,this.plate(r.slides,u,i)),c.on=this.plates.get(r.window)??i.solid);const d=new ei(0);if(this.mover=c,this.slid=s,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},c.ops=d.flat([]).filter(v=>v.alpha>.02),this.tidy(c.ops),!c.ops.length)return!0;if(u.h>this.scroller.view*1.6){const[v,p]=[Math.min(...c.ops.map(y=>y.y)),Math.max(...c.ops.map(y=>y.y+y.h))],m=Math.max(u.y,v+s.y-160);[u.h,u.y]=[Math.min(u.y+u.h,p+s.y+160)-m,m]}this.movers++;const f=parseInt(t.zIndex),g=new ei(Number.isNaN(f)?0:f);return(g.z<0?i.context.under:i.context.over).push(g),g.flow.push({...this.common(u,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:ci,mover:c}),!0}tidy(e){const t=r=>Math.round(r*64)/64,i=new Set;for(const r of e)for(const s of[r,...r.clips,...r.masks??[],...r.kind==="text"?[...r.lines,r.over]:[]])if(!(!s||i.has(s))){i.add(s);for(const a of["x","y","w","h","baseline"])typeof s[a]=="number"&&(s[a]=t(s[a]))}}rows=new Map;alone=null;ride(e,t,i,r){const s=i.clips.filter(p=>!p.turn),a=this.boxOf(r.window.getBoundingClientRect()),[o,l]=[Math.max(a.x,...s.map(p=>p.x)),Math.max(a.y,...s.map(p=>p.y))],h={x:o,y:l,w:Math.min(a.x+a.w,...s.map(p=>p.x+p.w))-o,h:Math.min(a.y+a.h,...s.map(p=>p.y+p.h))-l};if(this.mover||i.turn||this.movers>=na||h.w<40||h.h<24)return!1;this.movers++;const{window:u,slides:c,alone:d}=r,f=this.slot(c,h),g=(p,m,y)=>{const E=d?yg(p):()=>{},[_,b]=[u.getBoundingClientRect(),p.getBoundingClientRect()],M=Mg(r,p),S=new ei(0),x={element:d?p:e,box:{...h},masks:i.masks,ops:[],on:i.solid,slides:m};this.mover=x,this.slid={x:b.left-_.left-M.x,y:b.top-_.top-M.y},x.ride={window:u,ref:p,rest:M,alone:d,size:{w:b.width,h:b.height},slides:m.map(F=>this.boxOf(F.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[T,L,U]=[this.solids.length,this.cuts.length,this.links.length];y({...i,clips:[],held:[],masks:void 0,context:S,layer:S}),this.mover=null,this.slid={x:0,y:0},E();for(const F of[...this.solids.slice(T),...this.cuts.slice(L)])F.ride=x;x.ops=S.flat([]).filter(F=>F.alpha>.02);const D=new Set([...x.ride.slides,...this.solids.slice(T),...this.links.slice(U)]);for(const F of D)for(const P of["x","y","w","h"])F[P]=Math.round(F[P]*64)/64;return this.tidy(x.ops),x.ops.length?(this.paged.push({...x,element:e,slides:c,box:d?f:x.ride.slides[0]}),x):null},v=p=>{p&&i.layer.flow.push({...this.common(p.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:ci,mover:p})};if(!d)v(g(c[0],c,p=>this.inside(e,t,p)));else{const p=c.map(m=>({mover:g(m,[m],y=>{this.alone=m,this.walk(m,y),this.alone=null}),z:parseInt(Ue(m).zIndex)||0}));for(const{mover:m}of p.sort((y,E)=>y.z-E.z))v(m)}return!0}slot(e,t){const i=e.map(h=>{const u=this.boxOf(h.getBoundingClientRect()),[c,d]=[Math.max(u.x,t.x),Math.max(u.y,t.y)],f={x:c,y:d,w:Math.max(0,Math.min(u.x+u.w,t.x+t.w)-c),h:Math.max(0,Math.min(u.y+u.h,t.y+t.h)-d)};return{seen:f,much:f.w*f.h*parseFloat(Ue(h).opacity)}}),r=Math.max(...i.map(h=>h.much)),{x:s,y:a,w:o,h:l}=i.find(h=>h.much>r*.9).seen;return{x:Math.round(s),y:Math.round(a),w:o,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const r=e[0].getBoundingClientRect(),s=f=>{for(let g=f;g;){const[v,p]=[g.getBoundingClientRect(),Ue(g)];if(v.width<r.width*.85||v.height<t.h*.8)return null;const m=this.surface(p,i.behind);if(m.filled||m.lined||m.shadow)return g;const y=[...g.children].filter(E=>E.getClientRects().length);g=y.length===1?y[0]:void 0}return null},a=e.map(s);if(!a[0])return null;const o=f=>{if(!f)return"";const g=Ue(f),{width:v,height:p}=f.getBoundingClientRect();return[Math.round(v),Math.round(p),g.backgroundColor,g.backgroundImage,g.border,g.borderRadius,g.boxShadow,g.opacity].join("|")};if(a.some(f=>o(f)!==o(a[0])))return null;const[l,h]=[Ue(a[0]),a[0].getBoundingClientRect()],u={x:t.x+h.left-r.left,y:t.y+h.top-r.top,w:h.width,h:h.height},[c,d]=[{...i},ns(l,u)];this.raise(a[0],l,u,d,c,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,u,d,c,a[0]);for(const f of a)this.faces.add(f);return c.solid===i.solid?null:c.solid}lies(e){const t=this.boxOf(e.getBoundingClientRect());this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(a=>a.element.contains(e)),r=i?.slides.find(a=>a.contains(e));if(!i||!r)return t;const s=this.boxOf(r.getBoundingClientRect());return i.ride?.alone&&s.w&&([t.w,t.h]=[t.w/s.w*i.box.w,t.h/s.h*i.box.h]),{...t,x:i.box.x+t.x-s.x,y:i.box.y+t.y-s.y}}beats(e){if(this.mover||this.movers>=b0||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=na||t.position==="fixed")return!1;const r=this.boxOf(e.getBoundingClientRect());if(r.w<2||r.h<2)return!1;const s=Math.min(40,10+r.h*.5),a=[...t.position==="absolute"?i.held:i.clips].filter(E=>!E.turn),[o,l]=[Math.max(r.x-s,...a.map(E=>E.x)),Math.max(r.y-s,...a.map(E=>E.y))],h={x:o,y:l,w:Math.min(r.x+r.w+s,...a.map(E=>E.x+E.w))-o,h:Math.min(r.y+r.h+s,...a.map(E=>E.y+E.h))-l};if(h.w<4||h.h<4)return!1;const{source:u,pictures:c,moving:d}=this,f={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let g=null;const v={element:e,box:h,at:{...r},masks:i.masks,ops:[],on:i.solid,again:()=>(tr(u.doc),g??=new Qa(u,c,d),eh(u.settings.dark,()=>g.part(e,f)))},p=new ei(0);this.mover=v,this.place(e,t,{...r},{...i,clips:[],held:[],masks:void 0,context:p,layer:p},{...i,context:p,layer:p},t.position!=="static",!1),this.mover=null,v.ops=p.flat([]),this.movers++;const m=parseInt(t.zIndex),y=new ei(Number.isNaN(m)?0:m);return(y.z<0?i.context.under:i.context.over).push(y),y.flow.push({...this.common(h,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:ci,mover:v}),!0}drawing(e,t){if(!this.drawn)return fh(e,t);const i=`${Ue(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,r=this.drawn.get(e);if(r?.as===i)return r.src;const s=fh(e,t);return this.drawn.set(e,{as:i,src:s}),s}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=Ue(e),r=this.boxOf(e.getBoundingClientRect()),s=new ei(0);return this.mover={element:e,box:r,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...r},{...t,context:s,layer:s},{...t,context:s,layer:s},i.position!=="static",!1),{ops:s.flat([]).filter(a=>a.alpha>.004),x:r.x,y:r.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const r of this.raw)r.kind!=="fill"||r.paint.includes("gradient(")||r.masks||r.alpha<1||r.turn||r.w<t*.97||r.h<i*.92||r.clips.some(s=>s.h<i*.92)||(this.background=qi(r.paint,this.background));return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==ke.doc.body;i=i.parentElement)for(const r of i.parentElement.children){const s=r.getBoundingClientRect();r===i||s.height<8||s.top>=60||(s.height<180&&s.width>200?(this.offset.y=this.tucked(r,s),this.walk(r,e),this.offset.y=0):s.height>this.scroller.view*.9&&this.behind(r,s,e))}this.offset.y=t}behind(e,t,i){const{scroller:r}=this,s=t.width>120&&t.width<r.width*.4,a=t.width>r.width*.97;if(!s&&!(a&&!e.matches(Zr)&&this.free()))return;const o=new ei(a?-1:0);(a?i.context.under:i.context.over).push(o),this.pinned=!0;const l=this.solids.length;this.walk(e,{...i,context:o,layer:o}),this.pinned=!1;for(const u of[...o.flat([]),...this.solids.slice(l)])this.outside.add(u);if(a){const u=Math.round(r.view*.3),c=o.flat([]).at(-1),d=Lt(this.background).map(f=>Math.round(f*255)).join(" ");c&&o.over.push(Object.assign(new ei(1e9),{flow:[{...c,kind:"fill",x:0,y:r.view-u,w:r.width,h:u+1,clips:[],masks:void 0,alpha:1,turn:null,filter:"",blend:"",r:ci,mover:void 0,paint:`linear-gradient(rgb(${d} / 0), rgb(${d}))`}]}))}const h=!/fixed|absolute/.test(Ue(e).position);if(s&&h)for(const u of o.flat([]))u.kind==="fill"&&u.h>r.view*.9&&u.x<t.left+2&&u.w>t.width-2&&(u.h=Math.max(u.h,r.height))}held=[];outside=new Set;free(){const{scroller:e}=this;return!this.page.flat([]).some(t=>t.alpha>.2&&t.y<e.view*.6&&t.y+t.h>100&&t.w>40&&t.h>8&&t.kind!=="shadow"&&!(t.kind==="fill"&&(ct(t.paint)||/gradient\(.*[, /]0\)/.test(t.paint))))}lane=null;banner=[];row=new Set;bar(e,t){const i=this.raw.filter(c=>c.kind!=="shadow"&&c.alpha>.1&&c.y>=t&&c.y+c.h<t+130&&c.w<this.scroller.width*.5).filter(c=>c.kind==="text"||c.kind==="image"||c.kind==="ring"),r=[i.filter(c=>c.x<8),i.filter(c=>c.x+c.w>e-8)].map((c,d)=>{if(!c.some(p=>d?p.x+p.w>e+2:p.x<-2))return null;const f=new Set(c);for(const p of f)for(const m of i)Math.max(p.x-m.x-m.w,m.x-p.x-p.w)<48&&m.y<p.y+p.h&&m.y+m.h>p.y&&f.add(m);const g=[...f],v={x:Math.min(...g.map(p=>p.x)),y:Math.min(...g.map(p=>p.y)),w:0,h:0};return v.w=Math.max(...g.map(p=>p.x+p.w))-v.x,v.h=Math.max(...g.map(p=>p.y+p.h))-v.y,{box:v,by:d?e-28-v.x-v.w:28-v.x,group:f}}),[s,a]=r;if(!s&&!a)return;const o=i.filter(c=>!s?.group.has(c)&&!a?.group.has(c)&&c.x<e&&c.x+c.w>0),l=r.filter(c=>c!==null),[h,u]=[s?28+s.box.w+20:0,a?e-28-a.box.w-20:e];if(!(h>u||o.some(c=>l.some(({box:d})=>c.y<d.y+d.h&&c.y+c.h>d.y)&&(c.x<h-20||c.x+c.w>u+20))))for(const{box:c,by:d}of l){const f=new Set,g=v=>v.x>c.x-26&&v.x+v.w<c.x+c.w+26&&v.y>c.y-26&&v.y+v.h<c.y+c.h+26;this.each(this.raw,v=>{g(v)&&f.add(v)},v=>v);for(const v of f)v.x+=d}}finish(e,t,i){const{settings:r,scroller:s,scope:a,source:o}=this,l=this.boxOf(a.getBoundingClientRect());let h=Math.round(a===s.root?this.lane?.to??s.height:l.y+l.h),u=o.first||a===s.root?0:l.y;const c=o.first&&!o.last&&s.most<4;if(!o.first||!o.last){const _=this.raw.filter(S=>S.alpha>.1&&(S.kind==="text"||S.kind==="ring"||S.kind==="image"&&S.h<s.view*.9)),[b,M]=[Math.min(..._.map(S=>S.y)),Math.max(..._.map(S=>S.y+S.h))];(!o.first||c)&&Number.isFinite(b)&&(u=Math.max(u,b-72)),Number.isFinite(M)&&(h=Math.min(h,Math.round(M+(o.last?48:72))))}const d=i-Math.round(u);this.shift(this.raw,Math.round(t+this.anchor()),d);const f=o.first&&!c?h+d:this.fold(i,h+d);for(const _ of this.banner){if(_.w<=e)continue;const b=(e-24)/_.w;Object.assign(_,{x:12,w:_.w*b,h:_.h*b})}o.first&&s.width>=768&&this.bar(e,i);const[g,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],p=this.raw.filter(_=>s.width>=768&&_.kind!=="fill"&&_.w<220&&_.h<220&&!this.row.has(_)&&(_.x+_.w<=g+1||_.x>=v-1)),m=new Set(p.filter(_=>_.x<-2||_.x+_.w>e+2)),y=[...m];for(const _ of m)for(const b of p)Math.max(_.x-b.x-b.w,b.x-_.x-_.w)<30&&Math.max(_.y-b.y-b.h,b.y-_.y-_.h)<24&&m.add(b);if(m.size>y.length*2)for(const _ of[...m])y.includes(_)||m.delete(_);const E=this.raw.filter(_=>_.x<e&&_.x+_.w>0&&_.y<f&&_.y+_.h>i&&!m.has(_));if(this.cuts=this.cuts.filter(_=>!m.has(_.op)),!o.first||!o.last){const _={x:-10,y:i,w:e+20,h:f-i,r:ci,turn:null};for(const b of E)(b.y<i||b.y+b.h>f)&&(b.clips=[...b.clips,_])}return this.under(),this.level(e,i,f),{from:i,to:f,shift:d,doc:o.doc,background:this.background,ground:Lt(this.background),ops:E,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(a,e,i,f),notes:r.names===!1?[]:this.notes(a,e),find:_=>{const b=o.doc.querySelector(_),M=b&&this.boxOf(b.getBoundingClientRect());return M&&M.w>0?M:null},remarks:this.remarks,scene:this.staged||es.length>0}}ground(e){for(let i=e;i;i=i.parentElement){const r=Ue(i).backgroundColor;if(!ct(r))return r}const t=Ue(ke.doc.body).backgroundColor;return ct(t)?Ue(ke.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen||this.staged)return{from:0,to:e};let t=[];for(const p of this.raw){if(p.alpha<.25||p.w>e*.9||p.y+p.h<=0||p.kind!=="text"&&p.kind!=="image"&&p.kind!=="ring"&&!p.mover)continue;let[m,y]=[p.x,p.x+p.w];for(const _ of p.clips)[m,y]=[Math.max(m,_.x),Math.min(y,_.x+_.w)];if(y-m<2)continue;const E=p.kind==="ring"||p.clips.some(_=>this.frames.has(_))?0:Math.min(p.h,400)*(y-m);t.push({from:m,to:y,y:p.y,much:E,text:p.kind==="text",op:p,off:p.h>24&&(p.mover?.ride?p.mover.ride.slides.some(_=>_.x+_.w>e+8):!p.mover&&p.x+p.w>e+8)&&y>e-2})}if(!t.length)return{from:0,to:e};if(this.scroller.most<4&&this.source.last&&this.raw.some(p=>(p.kind==="image"||p.mover)&&p.alpha>.4&&p.w>e*.6&&p.h>this.scroller.view*.6))return{from:0,to:e};const i=t.filter(p=>p.op.alpha>.4&&p.op.h>6);if(this.scroller.most<4&&this.source.last&&i.some(p=>p.from<e*.12)&&i.some(p=>p.to>e*.88))return{from:0,to:e};const r=(p,m)=>{let y=0;const E=p.reduce((b,M)=>b+M.much,0),_=[...p].sort((b,M)=>m(b)-m(M));return m(_.find(b=>(y+=b.much)>E*.02)??_[0])},s=t.filter(p=>p.off);if(s.length){const p=b=>s.some(M=>b.y+b.op.h>M.y-4&&b.y<M.y+M.op.h+4),m=t.filter(b=>!p(b)),y=m.filter(b=>b.text&&b.from<Math.min(...s.map(M=>M.from))-110),[E,_]=y.length?[r(y,b=>b.from),-r(y,b=>-b.to)]:[0,e];if(y.length>3&&Math.abs(E+_-e)/2<e*.1){const b=M=>(M.from>_||M.to<E)&&s.some(S=>M.y>S.y&&M.y<S.y+S.op.h+260);this.row=new Set(t.filter(M=>p(M)||b(M)).map(M=>M.op)),t=m.filter(M=>!b(M))}}const a=t.filter(p=>p.text),o=a.length?-r(a,p=>-p.to)-r(a,p=>p.from):e;this.banner=this.raw.filter(p=>p.kind==="image"&&p.y>this.scroller.height-this.scroller.view&&p.w>o*1.35&&Math.abs(p.x+p.w/2-e/2)<20);for(const p of this.banner){const m=t.findIndex(y=>!y.text&&y.y===p.y&&y.to-y.from>o);m>=0&&t.splice(m,1)}let[l,h]=[r(t,p=>p.from),-r(t,p=>-p.to)];const u=[];let c=null;for(const p of[...t].sort((m,y)=>m.y-y.y||m.from-y.from))p.text?c&&Math.abs(p.y-c.y)<2&&p.from>=c.to-4&&p.from-c.to<c.h*.6?c.to=Math.max(c.to,p.to):u.push(c={from:p.from,to:p.to,y:p.y,h:p.op.h}):u.push(p);for(let p=0;p<3;p++)for(const m of u)m.from<l&&m.to>l+20&&(l=m.from),m.to>h&&m.from<h-20&&(h=m.to);const[d,f]=[l,h],g=p=>p<160||p>this.scroller.height-160?e*.06:4;for(const p of t)p.from<l&&p.from>d-g(p.y)&&(l=p.from),p.to>h&&p.to<f+g(p.y)&&(h=p.to);for(const p of this.raw)p.kind!=="fill"||p.alpha<.5||p.w<160||p.h<160||p.w>e*.5||p.x>=l&&p.x+p.w<=h||p.paint.includes("gradient(")||qi(p.paint,this.background)===qi(this.background,this.background)||t.filter(m=>m.text&&m.from>=p.x&&m.to<=p.x+p.w&&m.y>=p.y&&m.y<=p.y+p.h).length>3&&([l,h]=[Math.min(l,p.x),Math.max(h,p.x+p.w)]);h-l<e*.98&&this.banner.push(...this.raw.filter(p=>p.kind==="image"&&!!p.live&&!this.banner.includes(p)&&p.live.tagName==="CANVAS"&&p.w>e*.95&&p.h<this.scroller.view*.9&&p.y+p.h>this.scroller.height-160&&!a.some(m=>m.y>p.y&&m.y<p.y+p.h)));const v=this.anchor();return{from:Math.max(0,l)-v,to:Math.min(e,h)-v}}stays(e){return e===this.scroller.root||e===hh(this.scroller)?!0:!this.source.first||this.scroller.most>=4&&!this.staged?!1:this.source.last&&this.onScreen?!0:!e.matches(Zr)&&!e.querySelector(`:scope>:is(${Zr})`)}get onScreen(){return this.wholly()}get staged(){return this.scene??=(()=>{const{scroller:e}=this;if(e.inner||e.most<e.view||!this.source.last)return!1;const t=ke.doc.createTreeWalker(this.scope,1,r=>Ue(r).position==="fixed"||Ue(r).display==="none"?2:1);let i=0;for(let r=t.nextNode(),s=0;r;r=t.nextNode()){if((r.matches("img,video,canvas,svg,iframe")||[...r.childNodes].some(a=>a.nodeType===3&&a.data.trim()))&&!r.matches("script,style,noscript,template")){const{width:a,height:o}=r.getBoundingClientRect();if(a>4&&o>4&&++i>4)return!1}if(++s>4e3)return!1}return[...this.scope.querySelectorAll("*")].some(r=>{if(Ue(r).position!=="fixed")return!1;const{width:s,height:a}=r.getBoundingClientRect(),o=l=>{const h=l.getBoundingClientRect();return h.width>40&&h.height>8&&(h.left>e.width*2||h.right<-e.width||h.top>e.view*2||h.bottom<-e.view)};return s>e.width*.9&&a>e.view*.9&&!!r.textContent.trim()&&![...r.querySelectorAll("*")].slice(0,600).some(o)})})()}scene;wholly(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(Ue(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,r=>{r.x-=t,r.y+=i},r=>r+i),this.left=t,this.offset.y+=i}each(e,t,i){const r=new Set,s=a=>{!a||r.has(a)||(r.add(a),t(a))};for(const a of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(s(a),a.mover&&(s(a.mover.box),s(a.mover.at??null),a.mover.masks?.forEach(s),a.mover.ride?.slides.forEach(s)),a.clips.forEach(s),a.masks?.forEach(s),a.kind==="text"){s(a.over),a.baseline=i(a.baseline);for(const o of a.lines)o.y=i(o.y)}this.solids.forEach(s),this.links.forEach(s);for(const{box:a}of this.paged)s(a);for(const a of this.cuts)s(a.op),a.cy=a.op.y+a.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(l=>l.lift>=3).map(l=>l.op)),r=this.raw.filter(l=>l.alpha>.1&&l.y<t&&l.y+l.h>e&&(l.kind==="text"||l.h<this.scroller.view*.5||l.kind==="image"&&l.w<this.scroller.width*.9)).map(l=>({top:l.y,bottom:l.y+l.h,title:i.has(l)})).sort((l,h)=>l.top-h.top),s=[];let a=e,o=!1;for(const l of r){const[h,u]=o?[ts.titleMost,ts.titleKept]:[ts.most,ts.kept];l.top-a>h&&s.push({at:a+u/2,by:l.top-a-u}),l.bottom>a&&([a,o]=[l.bottom,l.title])}return s.length?(this.folded=l=>s.reduce((h,{at:u,by:c})=>h-Math.min(c,Math.max(0,l-u)),l),this.each(this.raw,l=>{const h=this.folded(l.y);l.h=this.folded(l.y+l.h)-h,l.y=h},this.folded),this.folded(t)):t}folded=e=>e;under(){const e=new Map(this.raw.map((a,o)=>[a,o])),t=this.raw.filter(a=>a.kind==="fill"&&!a.mover&&a.w*a.h>4e3&&a.alpha>.9&&!a.turn&&S0(a.paint));if(!t.length)return;const i=(a,o,l,h)=>t.some(u=>{if(e.get(u)<=o||h&&(!u.element||h.contains(u.element)))return!1;let[c,d,f,g]=[u.x,u.y,u.x+u.w,u.y+u.h];for(const m of u.clips)[c,d,f,g]=[Math.max(c,m.x),Math.max(d,m.y),Math.min(f,m.x+m.w),Math.min(g,m.y+m.h)];const v=Math.min(f,a.x+a.w)-Math.max(c,a.x),p=Math.min(g,a.y+a.h)-Math.max(d,a.y);return v>0&&p>0&&v*p>a.w*a.h*l});this.cuts=this.cuts.filter(a=>a.ride||!i(a.op,e.get(a.op)??1/0,.4));const r=new Map;this.raw.forEach((a,o)=>a.element&&!r.has(a.element)&&r.set(a.element,o));const s=new Map(this.solids.map(a=>[a,null]));for(const a of r.keys()){const o=this.solidOf.get(a);o&&s.get(o)===null&&s.set(o,a)}this.solids=this.solids.filter(a=>{const o=s.get(a);return a.ride||!o||!i(a,r.get(o),.85,o)})}level(e,t,i){const r=c=>!!c.ride||c.x>=-1&&c.x+c.w<=e+1&&c.y>=t-1&&c.y+c.h<=i+1;this.links=this.links.map(c=>c.y+c.h>t&&c.y<i?c:{...c,w:0,h:0});const s=Math.min(1.3,Math.max(1,e/820)),a=this.solids.filter(c=>c.kind==="cell"),[o,l]=[Math.min(...a.map(c=>c.lift)),Math.max(...a.map(c=>c.lift))];for(const c of this.solids)c.kind==="cell"&&(c.lift=l-o<.02?0:this.pieces.cell((c.lift-o)/(l-o),c.w)),c.lift*=s;for(const c of this.cuts)c.lift*=s;this.solids=this.solids.filter(c=>c.lift>.3&&r(c));const h=new Set(this.solids),u=c=>{for(;c&&!h.has(c);)c=c.on;return c};for(const c of this.solids){const d=c.on=u(c.on);c.base=d?.top??0,c.top=Math.round((c.base+c.lift)*4)/4,c.cy=d?.cy??c.y+c.h/2,c.delay=d?.delay??c.x/e*.8}this.cuts=this.cuts.filter(c=>c.ride||r(c.op));for(const c of this.cuts)c.on=u(c.on),c.on?Object.assign(c,{cy:c.on.cy,delay:c.on.delay}):c.delay=c.op.x/e*1.1;for(const c of[...this.solids,...this.cuts]){if(!c.ride)continue;const{box:d,ride:f}=c.ride;c.cy=c.ride.on?.cy??d.y+d.h/2,c.delay=c.ride.on?.delay??Math.min(.5,c.delay),"op"in c?f.cuts.push(c):f.solids.push(c)}this.solids=this.solids.filter(c=>!c.ride),this.cuts=this.cuts.filter(c=>!c.ride)}styleOf(e){const t=Ue(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(r,s)=>{if(typeof s=="string"&&s in i)return i[s];if(s==="webkitTextFillColor"&&i.color&&r.webkitTextFillColor===r.color)return i.color;const a=Reflect.get(r,s,r);return typeof a=="function"?a.bind(r):a}}):t}walk(e,t){if(r0(e)||Wr.has(e)||e.matches(p0)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const r=this.mover?null:sa(e,i),s=ji.has(e)&&e.matches("header,nav,:has(header,nav)");if(!(bn&&bn.hung.contains(e)&&bn.panels.some(f=>e.contains(f)))&&(r||this.moving.slides.has(e)&&!s)&&!this.rows.has(e)&&this.slide(e,i,t,r)||(Tg(e)||this.beats(e))&&this.patch(e,i,t))return;const a={...t};(this.moving.idle.has(e)||En(e)&&[...this.moving.idle,...this.moving.slides].some(f=>e.contains(f)))&&(a.idle=!0);const o=e.getBoundingClientRect(),l=this.boxOf(o),{position:h}=i;if((h==="sticky"||xa.has(e))&&o.height<160&&o.width>200&&!e.childElementCount&&!e.textContent.trim())return;const u=h!=="static",c=h==="absolute"||h==="fixed";u&&h!=="fixed"&&this.scroller.top<8&&o.top<60&&o.bottom>4&&o.height<180&&o.width>this.scroller.width*.6&&ji.set(e,o.top);const d=h==="relative"&&i.transform!=="none"&&ji.has(e)?ji.get(e)-o.top-this.scroller.top:0;if(d>4&&d<=o.height+4){const f=this.offset.y;this.offset.y+=d,this.place(e,i,this.boxOf(o),a,t,u,c),this.offset.y=f;return}if(h==="fixed"&&bn?.hung!==e&&!this.stays(e)){if(this.pinned)return this.place(e,i,l,a,t,u,c);if(this.opens(e,o)){const p=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(o),a,t,u,c),this.pinned=!1,this.offset.y=p;return}const f=o.top+this.tucked(e,o),g=o.width>=16&&o.height>=16&&o.height<=120&&i.pointerEvents!=="none"&&(e.matches("a,button,img,svg")||!!e.querySelector("a,button"))&&o.left>=0&&o.right<=this.scroller.width;if(e.matches(dh)||e.childElementCount<3&&e.querySelector(`:scope>:is(${dh})`)){if(o.width<8||o.height>this.scroller.view*.9)return;const p=this.offset.y;[...ke.doc.querySelectorAll("[aria-expanded=true]")].some(m=>{for(let y=m;y;y=y.parentElement)if(Ue(y).position==="fixed")return!0;return!1})&&(this.offset.y=0),this.place(e,i,this.boxOf(o),a,t,u,c),this.offset.y=p;return}if(f>60||o.height>180&&!oh.has(e)||o.width<200&&!g||i.visibility==="hidden"||!this.source.first)return;oh.add(e),this.held.push(e);const v=this.offset.y;this.offset.y=this.tucked(e,o),l.y=o.top+this.offset.y,this.place(e,i,l,a,t,u,c),this.offset.y=v;return}this.place(e,i,l,a,t,u,c)}opening(){if(!this.source.first||this.staged)return null;const{scroller:e}=this,t=ke.doc;if(e.top<8&&!er.get(t)){let r=null;for(let a=this.scope.querySelector("h1");a&&a!==t.body;a=a.parentElement)Ue(a).position==="fixed"&&(r=a);const s=r?.getBoundingClientRect();r&&s&&s.height>e.view*(s.width>e.width*.9?.6:.9)&&Math.abs(s.top)<8&&!r.closest("dialog,[role=dialog],[aria-modal]")&&!r.contains(this.scroller.root)&&Ue(r).visibility==="visible"&&parseFloat(Ue(r).opacity)>.5&&er.set(t,r)}const i=er.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening();return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():!1}tucked(e,t){return this.scroller.top<8&&(t.bottom>4||!ji.has(e))&&ji.set(e,t.top),Math.max(0,(ji.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let r=e;r.tagName!=="MAIN";r=r.parentElement){if(r.nextElementSibling&&r.closest("main"))return!1;if(!r.parentElement)break}return!0}place(e,t,i,r,s,a,o){r.element=e;let l=parseFloat(!this.mover&&this.moving.ends.get(e)?.opacity||t.opacity);const h=l<.98&&(er.get(ke.doc)===e||this.arriving(e,t,l,o));if((h||e===this.alone||this.lasting(e,l))&&(l=1),l<.02)return void(Jn.size<400&&Jn.add(e));if(o&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(o&&t.clip.startsWith("rect(")){const[S,x,T,L]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(T-S<=1||x-L<=1)return}r.alpha*=l;const u=uh(t);u&&(r.turn=r.turn?is(r.turn,u):u);const c=h?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;c!=="none"&&(r.filter=`${r.filter} ${c}`.trim()),t.mixBlendMode!=="normal"&&(e.childElementCount&&!En(e)&&!r.group?[r.group,r.blend]=[{blend:t.mixBlendMode},""]:r.blend=t.mixBlendMode),o&&(r.clips=r.held);const d=parseInt(t.zIndex),f=a||/flex|grid/.test(e.parentElement?Ue(e.parentElement).display:""),g=f&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||T0(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(a||g){const S=new ei(f&&!Number.isNaN(d)?d:0);(S.z<0?s.context.under:s.context.over).push(S),r.layer=S,g&&(r.context=S)}t.textDecorationLine!=="none"&&t.textDecorationLine?r.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(r.deco=null);const v=r.turn?this.sizeOf(e,t,i,r.turn):i,p=t.visibility==="visible",m=ns(t,v),y=this.linkOf(e,t,i,p);y>=0&&(r.link=y);const E=h||v.w<=0||v.h<=0?[]:this.masksOf(t,v,m,r.turn);E.length&&(r.masks=[...r.masks??[],...E]);const _=this.surface(t,r.behind);if(p&&i.w>2&&i.h>2&&!r.turn&&this.raise(e,t,i,m,r,_),ct(t.backgroundColor)||(r.behind=qi(t.backgroundColor,r.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(r.clips=[...r.clips,{...v,r:ci,turn:r.turn,path:t.clipPath}]),p&&v.w>0&&v.h>0&&e!==ke.doc.documentElement&&!this.faces.has(e)){const S=e===ke.doc.body&&!g?this.page.own:r.layer.own.length||!(a||g)?r.layer.flow:r.layer.own,x=t.display==="inline"&&!r.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(T=>T.width>.5):[];if(x.length>1)for(const[T,L]of x.entries()){const[U,D]=[T===0,T===x.length-1],F=m.map((P,I)=>(I===0||I===3?U:D)?P:0);this.paintBox(S,t,this.boxOf(L),F,r,e)}else this.paintBox(S,t,v,m,r,e)}if(!this.mover&&!r.turn&&e!==this.scroller.root){const S=_g(e,t,this.moving.slides);S&&this.rows.set(S.row,S)}const b=e===this.scroller.root||e===hh(this.scroller)?null:this.clipOf(t,v,m,r.turn);if(b&&(r.clips=[...r.clips,b]),(a||u)&&(r.held=r.clips),p&&this.replaced(e,t,v,m,r))return;const M=this.rows.get(e);M&&this.ride(e,t,r,M)||this.inside(e,t,r)}inWindow(e){const{top:t,bottom:i,height:r}=e.getBoundingClientRect(),{view:s}=this.scroller;return Math.min(i,s)-Math.max(t,0)>Math.min(r,s)*.3}lasting(e,t){if(this.inWindow(e))return t>=.95?Qn.set(e,++th):Qn.delete(e),!1;const i=Qn.get(e);if(t>=.95||!i)return!1;const r=e.getBoundingClientRect();return![...e.parentElement?.children??[]].some(s=>{if(s===e||(Qn.get(s)??0)<i)return!1;const a=s.getBoundingClientRect();return Math.min(a.right,r.right)-Math.max(a.left,r.left)>r.width*.5&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>r.height*.5})}arriving(e,t,i,r){if(this.settings.reveal&&e.matches(this.settings.reveal)||mt(e,"IMG")||mt(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const s=e.style?.opacity;if(r&&this.waits(e)||r&&this.covers(e))return!1;if(s)return t.pointerEvents!=="none"||!r;if(r||this.doubled(e))return!1;const a=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s",{width:o,height:l}=e.getBoundingClientRect(),h=l>200&&o>this.scroller.width*.4;return i<.05&&(a||h)}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName)return!1;const r=i.getBoundingClientRect();return Math.abs(r.left-t.left)+Math.abs(r.top-t.top)+Math.abs(r.width-t.width)+Math.abs(r.height-t.height)<8&&parseFloat(Ue(i).opacity)>.9&&Ue(i).visibility==="visible"})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const r=i.getBoundingClientRect();return r.width>40&&t.left<r.left+8&&t.right>r.right-8&&t.bottom>r.bottom-8&&t.top<r.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const r=Ue(i);if(r.position!=="absolute"||parseFloat(r.opacity)<.3||r.visibility!=="visible"||i.textContent!==e.textContent)return!1;const s=i.getBoundingClientRect();return s.width>=t.width*.9&&s.height>=t.height*.9})}framed(e,t,i,r){let s=null;try{s=e.contentDocument}catch{}if(!s?.defaultView||!s.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const[a,o,l]=[ke.doc,this.slid,r.layer.flow.length],h=e.getBoundingClientRect(),[u,c]=[h.left+e.clientLeft,h.top+e.clientTop];this.framing=!0,tr(s),this.slid={x:o.x-u,y:o.y-c};try{const d=Ue(s.body),f={...t,r:i,turn:null};this.frames.add(f);const g=[...r.clips,f],v={...r,clips:g,held:g,title:0};for(const p of[Ue(s.documentElement).backgroundColor,d.backgroundColor])ct(p)||(r.layer.flow.push({...this.common(t,r),kind:"fill",paint:p,r:i}),v.behind=qi(p,v.behind));this.inside(s.body,d,v)}finally{this.slid=o,this.framing=!1,tr(a)}return r.layer.flow.length>l||r.layer.over.length>0}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const r=e.tagName==="DETAILS"&&!e.open,s=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const a=mt(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(s??e).childNodes;for(const o of a)r&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,...t.group&&{group:t.group},idle:t.idle,element:t.element}}sizeOf(e,t,i,r){const s="offsetWidth"in e;let a=s?e.offsetWidth*kt(e):parseFloat(t.width),o=s?e.offsetHeight*kt(e):parseFloat(t.height);return(!a||!o)&&([a,o]=[i.w/(Math.hypot(r[0],r[1])||1),i.h/(Math.hypot(r[2],r[3])||1)]),{x:i.x+(i.w-a)/2,y:i.y+(i.h-o)/2,w:a,h:o}}linkOf(e,t,i,r){if(!e.matches(va)||t.pointerEvents==="none"||!r)return-1;let s=i;for(const a of e.querySelectorAll(":scope > span")){if(Ue(a).position!=="absolute")continue;const o=this.boxOf(a.getBoundingClientRect());o.w*o.h>s.w*s.h&&(s=o)}for(const a of["::before","::after"]){const o=Ue(e,a);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const l=_a(e),h=l&&this.boxOf(l.getBoundingClientRect());h&&h.w*h.h>s.w*s.h&&(s=h)}}return s.w<2||s.h<2?-1:this.links.push({x:s.x,y:s.y,w:s.w,h:s.h,element:e,field:e.matches(f0),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:r}=this.links[t.link];if(r||t.solid?.link===t.link)return 0;const[s,a]=[this.links[t.link],t.solid];return a&&s.w*s.h>a.w*a.h*.8?(a.link<0&&(a.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!ct(e.backgroundColor)&&ch(e.backgroundColor,t)>.008||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),r=["Top","Right","Bottom","Left"].filter(a=>parseFloat(e[`border${a}Width`])>0&&e[`border${a}Style`]!=="none"&&!ct(e[`border${a}Color`])).length,s=e.boxShadow!=="none"&&Jt(e.boxShadow).some(a=>!ct(Qr.exec(a)?.[0]??"")&&E0(a));return{filled:i,lined:r===4,shadow:s}}raise(e,t,i,r,s,a){if(this.mover&&(!this.mover.ride||this.mover.masks))return;const o=this.pieces.title(e,t);if(o&&s.solid?.kind!=="button"&&(s.title=o),a.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,R0(i,t),t.backgroundColor,s.alpha,s);const l=this.pieces.kind(e,t,i,a,s.solid);if(!l||!this.whole(i,s)||/blur/.test(s.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(va)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(s.layer.z<0||/absolute|fixed/.test(t.position)))return;const[h,u]=l,c=E=>!E.childElementCount&&!E.textContent?.trim()&&!E.matches(va);if(h==="tile"&&!this.pieces.asked(e)&&c(e)&&[...e.parentElement?.children??[]].filter(c).length>5||h==="image"&&this.seeThrough(e,a.filled)||h==="image"&&s.solid&&Math.abs(s.solid.y-i.y)<7&&Math.abs(s.solid.h-i.h)<14)return;const d=!a.lined&&!a.shadow&&ct(t.backgroundColor),f=h!=="image"&&d?Jr(Jt(t.backgroundImage)[0]):null;if(f&&this.pictures.seeThrough(this.address(f)))return;const g=f?this.address(f):h==="image"&&mt(e,"IMG")&&!a.lined&&!a.shadow?this.address(this.sourceOf(e)):"",v=mt(e,"VIDEO")&&!a.lined&&!a.shadow?this.pictures.filmGround(e):g&&this.pictures.ground(g);if(v&&Lt(s.behind).every((E,_)=>Math.abs(E-v[_])<.035)||h==="card"&&!a.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||h==="card"&&!a.filled&&!a.shadow&&Math.max(...r)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const p=s.clips.filter(E=>!E.path&&!E.turn&&Math.abs(E.x-i.x)<6&&Math.abs(E.y-i.y)<6&&Math.abs(E.w-i.w)<12&&Math.abs(E.h-i.h)<12).map(E=>Math.max(...E.r)),m=Math.min(Math.max(...r,...p),i.w/2,i.h/2),y={...i,r:m,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:h,link:s.link,on:s.solid,element:e};this.solids.push(y),this.solidOf.set(e,y),s.solid=y}ruled(e,t){if(ct(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Lt(t.backgroundColor,"#fff").some((r,s)=>Math.abs(r-Lt(this.background,"#fff")[s])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(r=>{const s=r?.getBoundingClientRect();if(!s?.width)return!1;const a=Math.max(s.left-i.right,i.left-s.right,s.top-i.bottom,i.top-s.bottom);return a>-1.5&&a<2.5})}whole(e,t){if(t.masks)return!1;let[i,r,s,a]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,r,s,a]=[Math.max(i,o.x),Math.max(r,o.y),Math.min(s,o.x+o.w),Math.min(a,o.y+o.h)]);return Math.max(0,s-i)*Math.max(0,a-r)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:En(e)?!0:mt(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):mt(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,r){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const s=c=>parseFloat(e[`border${c}Width`])||0,[a,o,l,h]=[s("Top"),s("Right"),s("Bottom"),s("Left")],u={x:t.x+h,y:t.y+a,w:t.w-h-o,h:t.h-a-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(u,{y:u.y-1e4,h:u.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(u,{x:u.x-1e4,w:u.w+2e4}),{...u,r:i.map(c=>Math.max(0,c-Math.max(a,h))),turn:r}}paintBox(e,t,i,r,s,a){const o=this.common(i,s),l=t.boxShadow==="none"?[]:Jt(t.boxShadow).reverse(),h=(c,d)=>{if(c.includes("inset")!==d)return;const f=Qr.exec(c)?.[0]??"",[g=0,v=0,p=0,m=0]=(c.replace(f,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);ct(f)||!g&&!v&&!p&&!m||e.push({...o,kind:"shadow",color:f,r,dx:g,dy:v,blur:p,spread:m,inset:d})};if(l.forEach(c=>h(c,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const c=Jt(t.backgroundImage)[0];c.includes("gradient(")?s.ink={paint:c,box:{...i}}:ct(t.backgroundColor)||(s.ink={paint:t.backgroundColor,box:{...i}})}else{if(!ct(t.backgroundColor)){const c=t,[d,f,g,v]=["Top","Right","Bottom","Left"].map(m=>/^(padding|content)-box$/.test(t.backgroundClip)&&ct(c[`border${m}Color`])&&parseFloat(c[`border${m}Width`])||0),p=d||f||g||v?{x:i.x+v,y:i.y+d,w:Math.max(0,i.w-v-f),h:Math.max(0,i.h-d-g)}:i;e.push({...o,...p,kind:"fill",paint:t.backgroundColor,r:p===i?r:r.map(m=>Math.max(0,m-Math.max(d,v)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,r,o,a)}l.forEach(c=>h(c,!0)),this.borders(e,t,o,r);const u=parseFloat(t.outlineWidth);if(u&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!ct(t.outlineColor)){const c=u+(parseFloat(t.outlineOffset)||0);e.push({...o,...A0(i,c),kind:"ring",color:t.outlineColor,r:r.map(d=>d?d+c:0),width:u})}}masksOf(e,t,i,r){const s=e,a=Jt(e.maskImage||s.webkitMaskImage||"none").filter(c=>c!=="none");if(!a.length)return[];const o={...t,r:i,turn:r},l=(c,d)=>{const f=Jt(c);return f[d%f.length]},h=`${e.maskComposite} ${s.webkitMaskComposite}`;if(a.length>1&&/exclude|subtract|xor/.test(h)){const c=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(s[`padding${d}`])||0)+(parseFloat(s[`border${d}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:c("Top"),r:c("Right"),b:c("Bottom"),l:c("Left")}}]}const u=a.flatMap((c,d)=>{const f={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},g=Jr(c);return g?[{...o,src:this.address(g),fit:f}]:c.includes("gradient(")?[{...o,paint:c,fit:f}]:[]});return/intersect|source-in/.test(h)?u:u.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,ke.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),ke.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,r,s,a){const o=Jt(t.backgroundImage),l=(h,u)=>{const c=Jt(h);return c[u%c.length]};for(let h=o.length-1;h>=0;h--){const u=o[h];if(u==="none")continue;const c={size:l(t.backgroundSize,h),position:l(t.backgroundPosition,h),repeat:l(t.backgroundRepeat,h)},d=l(t.backgroundBlendMode,h),f=d==="normal"?s:{...s,blend:d};l(t.backgroundAttachment,h)==="fixed"&&c.size==="auto"&&(c.size="cover");const g=Jr(u);g?e.push({...f,kind:"image",src:this.address(g),fit:c,r}):u.includes("gradient(")?e.push({...f,kind:"fill",paint:u,r,fit:c}):a&&!this.remarks.includes(`background ${u.slice(0,24)}`)&&this.remarks.push(`background ${u.slice(0,24)}`)}}borders(e,t,i,r){const s=l=>{const[h,u]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:u==="none"||u==="hidden"||ct(h)?0:parseFloat(t[`border${l}Width`]),color:h,style:u}},a=[s("Top"),s("Right"),s("Bottom"),s("Left")],[o]=a;if(a.every(l=>l.width===o.width&&l.color===o.color&&l.style===o.style)&&o.width&&(o.style==="solid"||r.some(l=>l>0)))e.push({...i,kind:"ring",color:o.color,r,width:o.width});else if(a.some(l=>l.width)){const l=h=>parseFloat(t.getPropertyValue(`border-${h}-width`))||0;e.push({...i,kind:"sides",sides:a,...r.some(h=>h>0)&&{round:{r,by:[l("top"),l("right"),l("bottom"),l("left")]}}})}}replaced(e,t,i,r,s){const a=s.layer.flow,o=()=>{const c=p=>parseFloat(t.getPropertyValue(p))||0,[d,f,g,v]=["top","right","bottom","left"].map(p=>c(`border-${p}-width`)+c(`padding-${p}`));return{x:i.x+v,y:i.y+d,w:i.w-v-f,h:i.h-d-g}},l=c=>{a.push(c),this.pieces.stands(e,t,i,s.solid)&&s.alpha>.5&&!s.turn&&this.cut(c,this.pieces.stands(e,t,i,s.solid),s)},h={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(mt(e,"IMG")){const c=this.sourceOf(e),d=o();if(!c||d.w<1||d.h<1)return!0;const f={...this.common(d,s),kind:"image",src:this.address(c),fit:h,r};return this.solidOf.has(e)||!this.pictures.seeThrough(f.src)?a.push(f):l(f),!0}if(En(e)){const c=this.cells(e,s),d=o();return d.w>0&&d.h>0&&(c?f=>a.push(f):l)({...this.common(d,s),kind:"image",src:this.drawing(e,d),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:ci}),!0}if(mt(e,"CANVAS")||mt(e,"VIDEO")){const c=mt(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",d={...this.common(o(),s),kind:"image",src:c?this.address(c):"",fit:h,r};return c||(d.live=mt(e,"CANVAS")?Kg(e,this.inWindow(e)):e),a.push(d),!0}const u=n0(e);if(u||mt(e,"IFRAME")){if(!u&&this.framed(e,o(),r,s))return!0;const c=u??e,d=!!u||!s.turn&&s.alpha>.5&&s0(c,i);return a.push({...this.common(d?i:o(),s),kind:"fill",paint:d?"transparent":"rgba(127, 127, 127, 0.18)",r,...d&&{pane:c}}),this.remarks.push(`iframe ${c.src.slice(0,80)}`),!0}return mt(e,"INPUT")||mt(e,"TEXTAREA")||mt(e,"SELECT")?(this.field(e,t,o(),s),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const r=i[Math.floor(i.length/2)].getBoundingClientRect();if(r.width<3||r.width>26||Math.abs(r.width-r.height)>3)return!1;for(const s of i){const a=Ue(s),o=this.boxOf(s.getBoundingClientRect());Math.abs(o.w-r.width)>1||Math.abs(o.h-r.height)>1||this.cell(s,o,a.fill,parseFloat(a.fillOpacity)*parseFloat(a.opacity),t)}return!0}cell(e,t,i,r,s){if(this.mover||s.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const a=ch(i,s.behind)*r;this.solids.push({...t,r:0,lift:a,top:a,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:s.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const r=a=>Lt(a,i.behind).reduce((o,l)=>o+l,0),s=e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&r(e.paint)<r(i.behind));this.cuts.push({op:e,lift:t,low:s,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,r){if(mt(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const b=e.type==="radio",M=b?[50,50,50,50]:[2,2,2,2],S=this.common(i,r);if(e.type==="range")r.layer.flow.push({...S,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const x=(e.type==="checkbox"||b)&&e.checked;r.layer.flow.push({...S,kind:"fill",paint:x?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:M}),r.layer.flow.push({...S,kind:"ring",color:x?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:M,width:1})}return}const s=mt(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,a=!s&&!mt(e,"SELECT"),o=mt(e,"INPUT")&&e.type==="password",l=a?e.placeholder:o?"\u2022".repeat(s.length):s;if(!l)return;const h=Sn(l,a?Ue(e,"::placeholder").textTransform:t.textTransform),u=a?Ue(e,"::placeholder").letterSpacing:t.letterSpacing,c=a?Ue(e,"::placeholder").color:t.color,d=a&&parseFloat(Ue(e,"::placeholder").opacity)||1,f=rs(t),g=ss(f),v=mt(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),p=ti(h,f,u),m=parseFloat(t.lineHeight)||g.ascent+g.descent,y=mt(e,"TEXTAREA")?i.y+m/2:i.y+i.h/2,E=v||t.textAlign==="center"?i.x+(i.w-p)/2:i.x,_={...i,r:ci,turn:r.turn};r.layer.flow.push({...this.common({x:E,y:y-m/2,w:p,h:m},r),alpha:r.alpha*d,clips:[...r.clips,_],kind:"text",text:h,font:f,paint:c,over:null,spacing:u==="normal"?"0px":u,baseline:y+(g.ascent-g.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const r=t.listStyleType;if(r==="none"||t.visibility!=="visible")return;const s=/^disclosure-(open|closed)$/.exec(r)?.[1],a=ke.doc.createRange();a.selectNodeContents(e);const o=a.getClientRects()[0];if(!o)return;const l=t.listStylePosition==="inside",h=Ue(e,"::marker"),u=rs(h.fontSize?h:t),c=ss(u),d=this.boxOf(e.getBoundingClientRect()),f=[...e.parentElement?.children??[]].filter(x=>x.tagName==="LI").indexOf(e),g=e.parentElement?.start??1,v=e.value||g+f,p=String.fromCharCode(97+(v-1)%26),m=s?s==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${p}.`,"upper-alpha":`${p.toUpperCase()}.`}[r]??(/^["']/.test(r)?r.slice(1,-1):`${v}.`),y=parseFloat(t.fontSize),E=m==="\u2022"||m==="\u25E6"||m==="\u25AA",_=parseFloat(t.lineHeight)||c.ascent+c.descent,b=E?y*.36:ti(m,u),M=this.boxOf(o).y,S=l?this.boxOf(o).x-b-y*(s?.12:.3):d.x-b-y*.3;if(E){const x=c.ascent*2/3,T=(x+1)/4,L=l?this.boxOf(o).x-T*2-8:d.x-x-8,[U,D]=[L+T,M+(o.height-c.ascent-c.descent)/2+(c.ascent-x)*1.5+T];i.layer.flow.push({...this.common({x:U-T,y:D-T,w:T*2,h:T*2},i),kind:"fill",paint:h.color||t.color,r:m==="\u25AA"?ci:[T,T,T,T]});return}i.layer.flow.push({...this.common({x:S,y:M,w:b,h:o.height},i),kind:"text",text:m,font:u,paint:h.color||t.color,over:null,spacing:"0px",baseline:M+(Math.min(_,o.height)-c.ascent-c.descent)/2+c.ascent,lines:[],rtl:!1})}pseudo(e,t,i,r){const s=Ue(e,t),{content:a}=s;if(a==="none"||a==="normal"||s.display==="none"||s.visibility!=="visible")return;let o=parseFloat(s.opacity);if(o<.02)return;const l=[...a.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(k=>k[1].replace(/\\(.)/g,"$1")).join(""),h=Jr(a.split(" / ")[0]),u=rs(s),c=ss(u),d=uh(s),f={...r,alpha:r.alpha*o};s.filter!=="none"&&(f.filter=`${f.filter} ${s.filter}`.trim()),s.mixBlendMode!=="normal"&&(f.blend=s.mixBlendMode);const g=k=>parseFloat(k)||0,v={t:g(s.paddingTop)+g(s.borderTopWidth),r:g(s.paddingRight)+g(s.borderRightWidth),b:g(s.paddingBottom)+g(s.borderBottomWidth),l:g(s.paddingLeft)+g(s.borderLeftWidth)},p=parseFloat(s.lineHeight)||c.ascent+c.descent,m=s.boxSizing==="border-box";let y=g(s.width)+(m?0:v.l+v.r),E=g(s.height)+(m?0:v.t+v.b);(s.width==="auto"||s.display==="inline")&&(y=(l?ti(l,u,s.letterSpacing):0)+v.l+v.r),(s.height==="auto"||s.display==="inline")&&(E=(l?p:0)+v.t+v.b);let _,b;const M=s.position==="absolute"||s.position==="fixed";if(M){if(s.position==="fixed")return;const k=_a(e)??ke.doc.documentElement,re=this.boxOf(k.getBoundingClientRect()),j=Ue(k),ee={x:re.x+g(j.borderLeftWidth),y:re.y+g(j.borderTopWidth)};if(k===ke.doc.documentElement&&Object.assign(ee,{x:-this.left,y:0}),_=ee.x+g(s.left)+g(s.marginLeft),b=ee.y+g(s.top)+g(s.marginTop),r.turn&&k!==ke.doc.documentElement){const{offsetWidth:se=re.w,offsetHeight:Ce=re.h}=k,[ye,Ge]=[_-re.x+y/2-se/2,b-re.y+E/2-Ce/2],[Be,We,A,N]=r.turn;_=re.x+re.w/2+Be*ye+A*Ge-y/2,b=re.y+re.h/2+We*ye+N*Ge-E/2}}else{const k=this.boxOf(e.getBoundingClientRect()),re={x:k.x+g(i.borderLeftWidth)+g(i.paddingLeft),y:k.y+g(i.borderTopWidth)+g(i.paddingTop)},j={x:k.x+k.w-g(i.borderRightWidth)-g(i.paddingRight),y:k.y+k.h-g(i.borderBottomWidth)-g(i.paddingBottom)},ee=i.display.includes("flex")||i.display.includes("grid"),se=s.display.startsWith("inline")||ee,Ce=ke.doc.createRange();Ce.selectNodeContents(e);const ye=[...Ce.getClientRects()].filter(q=>q.width>0),Ge=t==="::before"?ye[0]:ye.at(-1),Be=Ge&&this.boxOf(Ge),[We,A,N,O]=[g(s.marginLeft),g(s.marginRight),g(s.marginTop),g(s.marginBottom)];if(se&&!(ee&&i.flexDirection.startsWith("column"))){const q=ee?g(i.columnGap):0;Be?_=t==="::before"?Be.x-y-A-q:Be.x+Be.w+We+q:_=i.textAlign==="center"||ee&&i.justifyContent==="center"?re.x+(j.x-re.x-y)/2:re.x+We,b=(Be&&!ee?Be.y+Be.h/2:(re.y+j.y)/2)-E/2+(N-O)/2}else _=re.x+We,b=t==="::before"?re.y+N:j.y-E-O}const S=/matrix(3d)?\(([^)]+)\)/.exec(s.transform);if(S){const k=S[2].split(",").map(Number),[re,j]=S[1]?[k[12],k[13]]:[k[4],k[5]],[ee,se]=s.transformOrigin.split(" ").map(parseFloat),Ce=d??[1,0,0,1],[ye,Ge]=[y/2-ee,E/2-se];_+=re+ee+Ce[0]*ye+Ce[2]*Ge-y/2,b+=j+se+Ce[1]*ye+Ce[3]*Ge-E/2}if(s.translate&&s.translate!=="none"){const[k,re="0"]=s.translate.split(" "),j=(ee,se)=>g(ee)*(ee.endsWith("%")?se/100:1);_+=j(k,y),b+=j(re,E)}d&&(f.turn=f.turn?is(f.turn,d):d);const x={x:_,y:b,w:y,h:E};if(y<=0||E<=0)return;const T=parseInt(s.zIndex),L=M||s.position==="relative"?new ei(Number.isNaN(T)?0:T):null;L&&(L.z<0?r.context.under:r.context.over).push(L),M&&(f.clips=_a(e)===e?r.clips:r.held);const U=L?L.flow:r.layer.flow,D=this.masksOf(s,x,ns(s,x),f.turn);if(D.length&&(f.masks=[...f.masks??[],...D]),this.paintBox(U,s,x,ns(s,x),f,null),h&&U.push({...this.common(x,f),kind:"image",src:this.address(h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:ci}),!l.trim())return;const F=b+v.t+(E-v.t-v.b)/2,P=ti(l,u,s.letterSpacing),I=y-v.l-v.r,z=_+v.l+(s.textAlign==="center"||/flex|grid/.test(s.display)&&s.justifyContent==="center"?(I-P)/2:0);U.push({...this.common({x:z,y:F-p/2,w:P,h:p},f),kind:"text",text:Sn(l,s.textTransform),font:u,paint:ya(s),over:null,spacing:s.letterSpacing==="normal"?"0px":s.letterSpacing,baseline:F+(c.ascent-c.descent)/2,lines:[],rtl:!1})}text(e,t,i,r){const{data:s}=e;if(!s.trim()||i.fontSize==="0px")return;const a=rs(i),o=ss(a),l=ke.doc.createRange(),h=i.letterSpacing==="normal"?"0px":i.letterSpacing,u=r.ink&&ct(ya(i))?r.ink:null,c=u?.paint??ya(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:f}=i,g=parseFloat(d)>0&&!ct(f)?{color:f,width:parseFloat(d)}:void 0;if(ct(c)&&!g)return;const v=parseFloat(i.fontSize),p=i.direction==="rtl",m=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*kt(t)-(parseFloat(i.paddingRight)||0):1/0;let y=t;for(let x=0;x<3&&y&&!(parseInt(Ue(y).webkitLineClamp)>0);x++)y=y.parentElement;const E=y&&parseInt(Ue(y).webkitLineClamp)>0&&y.scrollHeight>y.clientHeight+2?y.getBoundingClientRect():null,_=(x,T,L)=>{if(r.turn||x.length>24||x.length<2||!/\d/.test(x)||Sn(x,i.textTransform)!==x||Math.abs(ti(x,a,h)-L)<Math.max(.6,L*.01))return;const U=[];let D=0;for(const F of x){l.setStart(e,T),l.setEnd(e,T+=F.length);const P=l.getBoundingClientRect();U.length||(D=P.left),U.push(P.left-D+(/\d/.test(F)?(P.width-ti(F,a))/2:0))}return U},b=r.title||r.link<0||v<9?0:this.worded(t,r);let M=null;const S=(x,T,L)=>{const U=this.boxOf(T);let D=U;if(r.turn){const z=ti(Sn(x,i.textTransform),a,h),k=o.ascent+o.descent;D={x:U.x+(U.w-z)/2,y:U.y+(U.h-k)/2,w:z,h:k}}const F=D.y+(D.h-o.ascent-o.descent)/2+o.ascent;if(D.x+D.w>m){const z=m-D.x;for(;x&&ti(`${x}\u2026`,a,h)>z;)x=x.slice(0,-1);x+="\u2026",L=void 0,D={...D,w:ti(x,a,h)}}const P={...this.common(D,r),kind:"text",text:Sn(x,i.textTransform),font:a,paint:c,over:u?.box??null,stroke:g,spacing:h,baseline:F,...L&&{places:L},lines:C0(r.deco??i,F,v),rtl:p};if(M?.lines.length&&P.lines.length&&Math.abs(M.baseline-F)<1&&D.x>M.x)for(const z of M.lines)z.w=D.x-M.x;M=P,r.layer.flow.push(P);const I=r.title||b;return I&&!r.turn&&!ct(c)&&r.alpha>.4&&this.cut(P,I,r),D.x+D.w<m};for(const x of s.matchAll(/\S+/gu)){l.setStart(e,x.index),l.setEnd(e,x.index+x[0].length);const T=l.getClientRects();if(!T.length)continue;if(E&&T[0].top>E.bottom-3){const F=M;if(!F)break;const P=this.boxOf(E).x+E.width-F.x;let{text:I}=F;for(;I&&ti(`${I}\u2026`,a,h)>P;)I=I.slice(0,-1);Object.assign(F,{text:`${I}\u2026`,w:ti(`${I}\u2026`,a,h),places:void 0});break}if(T.length===1){const[F]=T;if(F.width>0&&!S(x[0],F,_(x[0],x.index,F.width)))break;continue}let L="",U=null,D=x.index;for(const F of x[0]){l.setStart(e,D),l.setEnd(e,D+=F.length);const P=l.getClientRects()[0];if(!P)continue;U&&Math.abs(P.top-U.top)>2&&(S(L,U),L="",U=null),L+=F;const I=U??P;U=new DOMRect(Math.min(I.left,P.left),I.top,Math.max(I.right,P.right)-Math.min(I.left,P.left),I.height)}L&&U&&S(L,U)}}sections(e,t,i,r){const{settings:s}=this;let a=[];const o=A=>{const{y:N}=this.lies(A),O=es.find(q=>q!==A&&q.contains(A));return O?N-this.lies(O).y+this.lies(O.parentElement).y:N},l=A=>{if(!/\p{L}/u.test(A))return"";const N=A.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"").replace(/^[-–—•·|/\\]+\s+|\s+[-–—•·|/\\]+$/g,"").replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu,"$1").trim();if(N.length<=18)return N;const O=N.slice(0,18);return`${(O.lastIndexOf(" ")>7?O.slice(0,O.lastIndexOf(" ")):O).replace(/[\s.,;:…]+$/,"")}\u2026`};if(this.lane&&!s.sections){const A=O=>{const q=[...O.children].find(ne=>Bt(ne).trim());return q&&!En(q)?A(q):Bt(O)},N=O=>{const q=O.querySelector("h1,h2,h3,h4"),ne=[...O.children].find($=>$.getBoundingClientRect().height<40&&Bt($).trim());return l(O.getAttribute("aria-label")??(ne&&Bt(ne))??(q&&Mi(q))??A(O))};return this.lane.panels.map((O,q)=>({name:N(O)||(q?"":"Top"),y:o(O)-30,at:O})).filter(O=>O.name).map(({name:O,y:q,at:ne},$,B)=>{const K=this.lies(ne),ae={x:K.x-t/2,y:K.y+Math.min(K.h/2,150),h:this.solidOf.get(ne)?.top??0,pale:Lt(this.background).reduce((le,he)=>le+he,0)>1.5},ge=B[$+1]?.y??r;return{name:O,x:0,y:$?q:i,w:t,h:ge-($?q:i),targets:[ae]}})}s.sections&&(a=s.sections.flatMap(({name:A,at:N})=>{const O=ke.doc.querySelector(N);return O||this.remarks.push(`section "${A}": nothing matches ${N}`),O?[{name:A,y:o(O),at:O}]:[]}));const h=A=>{const N=Ue(A);return A.getBoundingClientRect().height<A.offsetHeight*kt(A)*.75?!1:A.getClientRects().length&&N.visibility==="visible"&&A.getBoundingClientRect().height>8&&A.getBoundingClientRect().width>4&&!A.closest("nav,footer,dialog,aside")},u=A=>{const N=A.closest('a,button,[role="button"]')??A.querySelector('a,button,[role="button"]');return!N||N.getBoundingClientRect().height>72||Bt(N).trim()!==Bt(A).trim()?!1:[N,...N.querySelectorAll("*")].some(O=>{const[q,ne]=[N.getBoundingClientRect(),O.getBoundingClientRect()];if(ne.width<q.width*.9||ne.height<q.height*.9)return!1;const $=Ue(O);return!ct($.backgroundColor)||$.backgroundImage!=="none"||$.boxShadow!=="none"||parseFloat($.borderTopWidth)>0&&parseFloat($.borderLeftWidth)>0})},c=A=>{const N=[...ke.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(N.some(A))return N;const O=[...ke.doc.querySelectorAll('a[href*="#"]')].filter(q=>q.getClientRects().length&&q.getBoundingClientRect().height<72&&A(q)&&Bt(q).trim());for(const q of O)for(let ne=q.parentElement;ne&&ne!==ke.doc.body;ne=ne.parentElement){const $=O.filter(B=>ne.contains(B));if(!(new Set($.map(A)).size<3)){if($.reduce((B,K)=>B+Bt(K).trim().length,0)>Bt(ne).trim().length*.7)return $;break}}return N},d=(A,N)=>{const[O,q]=[A.getBoundingClientRect(),N.getBoundingClientRect()];return O.top>q.top-8&&O.bottom<q.bottom+8&&(O.right<=q.left+4||O.left>=q.right-4)},f=A=>{const N=parseFloat(Ue(A).fontSize);return N<22&&A.getBoundingClientRect().height>N*2.2&&Bt(A).trim().length>60};let g=[...e.querySelectorAll("h1,h2")].filter(A=>h(A)&&!u(A)&&!f(A));g=g.filter(A=>{const N=A.getBoundingClientRect();return!g.some(O=>{if(O===A||O.getBoundingClientRect().left>N.left-60||O.getBoundingClientRect().top>N.top+8)return!1;let q=O;for(;q.parentElement&&!q.parentElement.contains(A);)q=q.parentElement;const ne=q.getBoundingClientRect();return q!==O&&ne.right<=N.left+4&&ne.bottom>N.bottom+this.scroller.view*.6&&ne.width>N.width*1.2})});const v=A=>{for(let N=A.parentElement,O=0;N&&N!==e&&O<6;N=N.parentElement,O++){const q=N.getAttribute("class"),ne=[...N.parentElement?.children??[]].filter(K=>K.tagName===N.tagName&&K.getAttribute("class")===q&&K.querySelector(A.tagName));if(ne.length<2)continue;const $=N.getBoundingClientRect();if(A.closest("article,li,a,figure")&&ne.some(K=>K!==N&&Math.abs(K.getBoundingClientRect().top-$.top)<8&&$.width>0))return!0;const B=Ue(N);return ne.length>2&&[B.borderLeftWidth,B.borderTopWidth,B.borderBottomWidth].every(K=>parseFloat(K)>0)&&!ct(B.borderLeftColor)&&$.height<this.scroller.view*.6}return!1},p=A=>{if(A.matches("h1"))return!1;const N=[...A.parentElement?.children??[]].find(q=>q.matches("h1")&&q.getClientRects().length),O=N?A.getBoundingClientRect().top-N.getBoundingClientRect().bottom:-1;return!!N&&O>-8&&O<60};g.filter(A=>!v(A)).length>1&&(g=g.filter(A=>!v(A))),g=g.filter(A=>!p(A));const m=[...e.querySelectorAll("h3,h4,h5,h6")].filter(A=>h(A)&&!u(A)),y=A=>{const N=A.length<3,O=B=>B.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim()||null,q=B=>{let K=B.parentElement;for(;K?.parentElement&&K.childElementCount===1;)K=K.parentElement;return K},ne=new Set(A.flatMap(({at:B})=>(B?.closest("section")?q(B.closest("section")):null)??[]));let $=[...e.querySelectorAll("section,[id]")].flatMap(B=>{const K=B.getBoundingClientRect();if(K.height<100||K.width<200||g.some(De=>B.contains(De))||B.closest("nav,footer,aside,dialog,header")||!B.matches("section")&&K.height<240)return[];const ae=[...B.querySelectorAll("*")].filter(De=>[...De.childNodes].some(Ie=>Ie.nodeType===3&&Ie.data.trim())).map(De=>({at:De,box:De.getBoundingClientRect()})).filter(({at:De,box:Ie})=>Ie.height>6&&Ie.width>6&&Ie.left<this.scroller.width&&Ue(De).visibility==="visible"),ge=Math.min(...ae.map(De=>De.box.top)),le=ae.filter(De=>De.box.top<ge+40).sort((De,Ie)=>De.box.left-Ie.box.left)[0];if(!le||ge>K.top+140)return[];const he=le.at.closest("a,button,li,label,[role=tab]");for(let De=le.at;De&&De!==B&&De.getBoundingClientRect().height<48;De=De.parentElement)O(De)&&(le.at=De);for(;le.at.parentElement!==B&&B.contains(le.at.parentElement)&&le.at.parentElement.getBoundingClientRect().height<48&&(O(le.at.parentElement)||Bt(le.at.parentElement).trim().length<=30);)le.at=le.at.parentElement;const pe=O(le.at)??Mi(le.at),[fe,Re]=[pe.trim(),l(pe)];if(!Re||fe.length>30||le.box.height>48||le.box.left>Math.min(...ae.map(De=>De.box.left))+60||he&&B.contains(he)&&!(he.matches("a")&&B.matches("section")))return[];const{fontWeight:He,fontSize:H}=Ue(le.at);return[{name:Re,y:o(B)-24,at:B,strong:parseInt(He)>=600||parseFloat(H)>=18}]});return $=$.filter((B,K)=>!$.some((ae,ge)=>ge<K&&(Math.abs(ae.y-B.y)<90||ae.name===B.name&&ae.at.contains(B.at)))&&!A.some(ae=>Math.abs(ae.y-B.y)<90)),new Set($.map(B=>B.name)).size<$.length?[]:$.length>2&&(N||$.length>=A.length-1)?$:$.filter(B=>B.strong&&B.at.matches("section")&&ne.has(q(B.at)))};if(!s.sections){const A=new Set,N=$=>$.pathname===ke.doc.location.pathname&&$.hash.length>1?ke.doc.getElementById(decodeURIComponent($.hash.slice(1))):null;for(const $ of c(N)){const B=N($);if(!B||A.has(B)||!e.contains(B)||!B.getClientRects().length||B.getBoundingClientRect().height<4&&!B.textContent.trim()&&![...g,...e.querySelectorAll("h3,h4,section,article")].some(le=>le.getClientRects().length&&o(le)>o(B)-8&&o(le)<o(B)+240))continue;A.add(B);const K=B.contains(e)||B.getBoundingClientRect().height>this.scroller.height*.8,ae=K&&e.querySelector("h1"),ge=K?ae&&Bt(ae).trim().length<=18&&l(Mi(ae))||"Top":l(Mi($));ge&&a.push({name:ge,y:o(B),at:B})}if(a.length>=3){const $=new Set([...A].map(B=>(B.matches("h1,h2")?B:B.querySelector("h1,h2"))?.tagName));for(const B of g){const K=o(B)-24,ae=l(Mi(B));ae&&$.has(B.tagName)&&![...A].some(ge=>ge.contains(B)||B.contains(ge)||d(B,ge))&&!a.some(ge=>Math.abs(ge.y-K)<90)&&a.push({name:ae,y:K,at:B})}}else{a=g.map(ae=>({name:l(Mi(ae)),y:o(ae)-24,at:ae})).filter(ae=>ae.name),a.length<3&&a.push(...y(a));let $=[];const B=ae=>ae.length?ae[ae.length-1].y-ae[0].y+1:0,K=[];for(const ae of a.length>2?[]:["H3","H4","H5","H6"]){const ge=m.filter(he=>he.tagName===ae),le=[];for(const he of ge.sort((pe,fe)=>o(pe)-o(fe))){const pe=l(Mi(he));pe&&(!le.length||o(he)-24-le[le.length-1].y>60)&&le.push({name:pe,y:o(he)-24,at:he})}!le.length||ge.length/le.length>2||new Set(le.map(he=>he.name)).size<le.length||(a.length+K.length<3&&K.push(...le.filter(he=>parseFloat(Ue(he.at).fontSize)>=19&&!K.some(pe=>Math.abs(pe.y-he.y)<90))),B(le)>B($)*1.3&&($=le))}a.push(...(K.length?K:$).filter(ae=>!a.some(ge=>Math.abs(ge.y-ae.y)<90)))}const O=a.flatMap(({at:$})=>$?[$.matches("h1,h2,h3,h4,h5,h6")?$:$.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter($=>$!==null&&!$.matches("h1"));if(O.length){const $=(he,pe)=>{const[fe,Re]=[he.getBoundingClientRect(),pe.getBoundingClientRect()];return Math.abs(o(he)-o(pe))<90&&(fe.right<=Re.left+4||fe.left>=Re.right-4)},B=he=>parseFloat(Ue(he).fontSize)*kt(he),K=O.map(B).sort((he,pe)=>he-pe)[Math.floor(O.length/2)],ae=[...g,...m].filter(he=>!O.includes(he)&&!he.matches("h1")&&B(he)>=Math.max(20,K*.72)&&!he.closest("li,a,button,figure,table")&&!v(he)&&!g.some(pe=>pe.matches("h1")&&$(pe,he))).sort((he,pe)=>o(he)-o(pe)),ge=ae.filter(he=>!ae.some(pe=>pe!==he&&Math.abs(o(pe)-o(he))<60)),le=[...a.map(he=>he.y+24),...ge.map(o),r].sort((he,pe)=>he-pe);for(const he of ge){const pe=o(he),fe=l(Mi(he)),Re=le.find(De=>De>pe+1)??r;if(!fe||Re-pe<260||a.some(De=>Math.abs(De.y+24-pe)<200))continue;const He=O.filter(De=>o(De)<pe).sort((De,Ie)=>o(Ie)-o(De))[0];let H=He??null;for(;H?.parentElement&&!O.some(De=>De!==He&&H.parentElement.contains(De));)H=H.parentElement;H?.contains(he)&&B(he)<K*.95||a.push({name:fe,y:pe-24,at:he})}}{const $=a.length<3,B=a.flatMap(({at:K})=>K?[K.closest("section")??K]:[]);for(const K of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const ae=K.getBoundingClientRect(),ge=K.getAttribute("aria-labelledby"),le=l(K.getAttribute("aria-label")??(ge&&ke.doc.getElementById(ge.split(" ")[0])?.textContent)??"");if(!le||ae.height<60||ae.width<200||Ue(K).visibility!=="visible"||g.some(pe=>K.contains(pe))||!$&&(ae.height<160||B.some(pe=>pe.contains(K)||K.contains(pe))||K.closest("nav,footer,aside,dialog,[role=dialog]")||!B.some(pe=>pe.matches("section")&&(pe.parentElement===K.parentElement||pe.parentElement===K.parentElement?.parentElement)))||K.querySelector("section[aria-label],section[aria-labelledby]"))continue;const he=o(K)-24;a.some(pe=>Math.abs(pe.y-he)<90)||a.push({name:le,y:he,at:K})}}a.length>=3&&a.push(...y(a)),a.sort(($,B)=>$.y-B.y),a=a.filter(($,B)=>B===0||$.y-a[B-1].y>(a[B-1].at?.matches("h1")?90:60)),a=a.filter($=>$.y>=i-40&&$.y<r);const q=$=>(a[$+1]?.y??r)-a[$].y,ne=new Map;if(a.forEach(($,B)=>{const K=ne.get($.name);(K===void 0||a[K].y-i<this.scroller.view&&q(B)>q(K)*1.5)&&ne.set($.name,B)}),a=a.filter(($,B)=>ne.get($.name)===B),this.staged?a=[{name:e.querySelector("h1")&&l(Mi(e.querySelector("h1")))||"Top",y:i}]:this.source.name&&!(this.source.first&&this.source.last)?a=[{name:this.source.name,y:i}]:(!a.length||a[0].y-i>500||a[0].y-i>100&&!a[0].at?.matches("h1")&&!a[0].at?.querySelector("h1"))&&a.unshift({name:this.source.name??"Top",y:i}),a.length>16){const $=(a.length-1)/15;a=Array.from({length:16},(B,K)=>a[Math.round(K*$)])}}const E=a[0]?.at;if(!s.sections&&E?.matches("h1")&&!a.some(A=>A.name==="Top")){const A=ke.doc.createRange();([...E.querySelectorAll("svg,img")].some(N=>{const O=N.getBoundingClientRect(),q=ke.doc.createTreeWalker(E,4);for(;q.nextNode();){const ne=q.currentNode;if(!/^\p{Ll}/u.test(ne.data))continue;A.setStart(ne,0),A.setEnd(ne,1);const $=A.getBoundingClientRect();if(Math.abs($.left-O.right)<4&&$.top<O.bottom&&$.bottom>O.top)return!0}return!1})||/^\p{Ll}\S*\s+\S+[\s…]/u.test(a[0].name))&&(a[0].name="Top")}a.sort((A,N)=>A.y-N.y);const _=A=>!this.outside.has(A)&&A.clips.every(N=>A.y+A.h/2>N.y&&A.y+A.h/2<N.y+N.h&&A.x+A.w>N.x&&A.x<N.x+N.w),b=[...this.raw,...this.cuts.map(A=>A.op)].filter(A=>A.kind==="text"&&A.alpha>.2&&_(A)),M=new Map(this.cuts.map(A=>[A.op,A.lift])),S=(A,N)=>A.x+A.w>N.x-2&&A.x<N.x+N.w+2&&A.y+A.h/2>N.y&&A.y+A.h/2<N.y+N.h,x=A=>A.reduce((N,O)=>!N||O.y+O.h/2<N.y||O.x<N.x&&O.y<N.y+N.h/2?O:N,null),T=[...b.map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:M.get(A)??0,solid:!1})),...this.raw.filter(A=>A.kind!=="text"&&A.kind!=="shadow"&&A.alpha>.2&&_(A)&&A.w>3&&A.h>3&&Math.max(A.w,A.h)<(A.kind==="image"?240:48)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:0,solid:!1})),...this.cuts.filter(A=>A.op.kind==="image"&&!A.on&&!this.outside.has(A.op)&&(A.op.w>=48||A.op.h>=48)).map(({op:A,lift:N})=>({x:A.x,y:A.y,w:A.w,h:A.h,top:N,solid:!0})),...this.solids.filter(A=>!A.on&&!this.outside.has(A)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:A.top,solid:!0})),...this.raw.filter(A=>A.kind==="fill"&&A.pane&&_(A)).map(A=>({x:A.x,y:A.y,w:A.w,h:A.h,top:0,solid:!0}))],L=new Map([...new Map(this.paged.map(A=>[Object.values(A.box).join(),A.box])).values()].map(A=>{const N=this.solids.find(q=>!q.on&&q.x<A.x+8&&q.y<A.y+8&&q.x+q.w>A.x+A.w-8&&q.y+q.h>A.y+A.h-8),O=N&&T.find(q=>q.solid&&q.x===N.x&&q.y===N.y&&q.w===N.w)||{x:A.x,y:A.y,w:A.w,h:A.h,top:N?.top??0,solid:!0};return T.includes(O)||T.push(O),[O,A]})),U=(A,N)=>{const O=(B,K)=>Lt(B,K).reduce((ae,ge)=>ae+ge,0)>1.5;let q=this.background,ne=!1;for(const B of this.raw)B.kind!=="fill"&&B.kind!=="image"||B.alpha<.6||B.turn||B.w<60||B.h<30||B.x>A||B.x+B.w<A||B.y>N||B.y+B.h<N||B.clips.some(K=>A<K.x||A>K.x+K.w||N<K.y||N>K.y+K.h)||(B.kind==="image"?ne=!0:B.paint.includes("gradient(")?[q,ne]=[qi(Qr.exec(B.paint)?.[0]??q,q),!1]:[q,ne]=[qi(B.paint,q),ne&&Lt(B.paint,"#000").join()!==Lt(B.paint,"#fff").join()]);if(!ne)return O(q,"#fff");const $=b.reduce((B,K)=>Math.abs(K.y+K.h/2-N)<60&&K.x>A-20&&(!B||K.x<B.x)?K:B,null);return $?.kind==="text"&&!$.paint.includes("gradient(")?!O($.paint,q):O(q,"#fff")},D=A=>{const N=A.y+Math.min(A.h/2,150);let O=A;for(const q of T)q.x<O.x-1&&q.y+2<N&&q.y+q.h-2>N&&(O=q);return{x:O.x-(O.solid?0:10)-t/2,y:N,h:O.top/(O.solid?1:2),pale:U(O.x-14,N)}},F=A=>A.reduce((N,O)=>!N||O.x<N.x?O:N,null),P=(A,N)=>A.x+A.w/2>N.x-4&&A.x+A.w/2<N.x+N.w+4&&A.y+A.h/2>N.y&&A.y+A.h/2<N.y+N.h,I=(A,N=[])=>{const O=T.filter(B=>P(B,A)&&!N.some(K=>P(B,K))),q=O.reduce((B,K)=>!B||K.y+K.h/2<B.y?K:B,null);if(!q)return null;const ne=F(O.filter(B=>B.y<q.y+q.h&&B.y+B.h>q.y)),$=O.find(B=>L.has(B))??F(O.filter(B=>B.solid));return $&&L.has($)?D($):D($&&$.x<ne.x-6?$:ne)},z=A=>this.lies(A),k=A=>!A.getClientRects().length&&Ue(A).display==="contents",re=A=>{const N=[...A.children];return N.filter(k).length>2?N.flatMap(O=>k(O)?[...O.children]:[O]):N},j=(A,N,O)=>{const q=new Map,ne=new Set,$=re(A);for(const le of $){if(le.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||A.matches("pre,code")||!le.getClientRects().length)continue;const he=z(le);if(he.h<12||he.w<60||he.y<N||he.y+he.h>O+30)continue;const pe=`${le.tagName} ${A.matches("ul,ol,dl")?"":le.getAttribute("class")??""}`;if(!T.some(fe=>P(fe,he))){he.h>80&&le.textContent.trim()&&ne.add(pe);continue}q.set(pe,[...q.get(pe)??[],he])}const B=$.filter(le=>le.getClientRects().length),K=B[0]?.querySelector("h2,h3,h4,h5,h6")?.tagName;if(B.length>2&&q.size>1&&K&&Ue(A).display.includes("grid")&&B.every(le=>le.tagName===B[0].tagName&&le.querySelectorAll(K).length===1)){const le=[...q.values()].flat();q.clear(),q.set("",le)}const ae=[...q].filter(([,le])=>le.length===1);for(const[le,[he]]of ae){const pe=ae.find(([fe,[Re]])=>fe!==le&&q.has(fe)&&fe.split(" ")[0]===le.split(" ")[0]&&Math.abs(Re.x-he.x)<6&&Math.abs(Re.w-he.w)<6&&Math.abs(Re.h-he.h)<he.h*.3);pe&&(q.get(pe[0]).push(...q.get(le)),q.delete(le))}const ge=[];for(const[le,he]of q){const pe=[];for(const fe of he.sort((Re,He)=>Re.y-He.y||Re.x-He.x)){const Re=pe[pe.length-1];Re&&fe.y<Re.y+Re.h-4?fe.x<Re.x&&(pe[pe.length-1]=fe):pe.push(fe)}(pe.length>1||ne.has(le)&&pe[0].h>80)&&Math.max(...pe.map(fe=>fe.x))-Math.min(...pe.map(fe=>fe.x))<40&&ge.push(pe)}return ge.length?ge:$.flatMap(le=>{if(le.matches("nav,footer,dialog,aside,svg,pre")||!le.getClientRects().length&&!k(le))return[];if(k(le))return j(le,N,O);const he=z(le);return he.y+he.h<N||he.y>O?[]:j(le,N,O)})},ee=A=>!g.some(N=>o(N)>o(A)-90&&o(N)<o(A)+200&&!d(N,A)),se=(A,N,O)=>{const q=z(A);let ne=A;for(;ne.parentElement&&ne.parentElement!==e&&e.contains(ne.parentElement)&&z(ne.parentElement).x>q.x-40;)ne=ne.parentElement;const $=z(ne);if(ne===A||$.x<t*.16||Math.min(O,$.y+$.h)-q.y<(O-N)*.5)return null;const B=T.filter(fe=>fe.x+fe.w<$.x+4&&fe.y<O&&fe.y+fe.h>N),K=this.raw.some(fe=>fe.kind==="image"&&fe.alpha>.5&&fe.w>200&&fe.h>160&&fe.x+fe.w<$.x+40&&fe.y<O-60&&fe.y+fe.h>q.y+60);if(!K&&!B.some(fe=>fe.w>60||fe.solid))return null;const ae=q.y+q.h-2,ge=fe=>Math.abs(fe[0].x-q.x)<t*.2,le=[...new Set([...ne.querySelectorAll("p")].map(fe=>fe.parentElement))].map(fe=>re(fe).filter(Re=>Re.matches("p")).map(z).filter(Re=>Re.h>12&&Re.h<90&&Re.y>ae&&Re.y+Re.h<O)).filter(fe=>K&&fe.length>2),he=[...j(ne,ae,O).filter(ge),...le.filter(ge)].sort((fe,Re)=>Re.length-fe.length)[0];if(!he){const fe=T.filter(He=>He.y>=ae&&He.y+He.h<=O&&P(He,$)).sort((He,H)=>He.y-H.y||He.x-H.x)[0];if(!fe)return null;const Re=fe.y+Math.min(fe.h/2,150);return{to:[{x:fe.x-(fe.solid?0:10)-t/2,y:Re,h:fe.top/(fe.solid?1:2),pale:U(fe.x-14,Re)}],x:$.x,points:!1}}const pe=he.flatMap(fe=>{const Re=T.filter(Ie=>P(Ie,fe)),He=F(Re.filter(Ie=>Ie.solid&&Ie.h>fe.h*.4))??F(Re);if(!He)return[];const H=He.y+Math.min(He.h/2,150),De=Ie=>!B.some(C=>C.h<60&&C.y-5<Ie&&C.y+C.h+5>Ie);for(let Ie=0;Ie<Math.max(He.h,fe.h);Ie+=3)for(const C of[H+Ie,H-Ie]){const w=F(Re.filter(G=>G.y<C&&G.y+G.h>C));if(C>fe.y&&C<fe.y+fe.h&&w&&De(C))return[{x:w.x-(w.solid?0:10)-t/2,y:C,h:w.top/(w.solid?1:2),pale:U(w.x-14,C)}]}return[]});return pe.length?{to:as(pe),x:$.x,points:le.includes(he)}:null},Ce=(A,N)=>{const O=this.solids.filter(ae=>ae.kind!=="image"&&ae.element!==A&&ae.element.contains(A)&&ae.w<t*.6&&ae.h>90&&ae.y+ae.h<=N+30).sort((ae,ge)=>ae.w*ae.h-ge.w*ge.h)[0];if(!O)return null;let q=O.element;for(;q&&q!==e&&Ue(q).position!=="absolute";)q=q.parentElement;const ne=T.filter(ae=>ae.x<O.x-8&&ae.y+ae.h>O.y&&ae.y<O.y+O.h);if(!q||q===e||!ne.length)return null;const $=O.y+Math.min(O.h/2,150),B=ae=>Math.min(20,...ne.map(ge=>Math.max(ge.y-ae,ae-ge.y-ge.h)));let K=$;for(let ae=0;ae<O.h/2-12;ae+=3)for(const ge of[$+ae,$-ae])ge>O.y+12&&ge<O.y+O.h-12&&B(ge)>B(K)+2&&(K=ge);return[{x:O.x-t/2,y:K,h:O.top,pale:U(O.x-14,K)}]},ye=[...new Set([...this.held,...ke.doc.querySelectorAll("nav,header,[role=navigation]")])].flatMap(A=>{if(!A.isConnected||A.ownerDocument!==ke.doc||!A.getClientRects().length||A.querySelector("h1"))return[];const N=z(A);return N.y<120&&N.h<160?[N]:[]}),Ge=(A,N,O,q)=>{const ne=Be(A,N,O,q),$=q?null:A&&(A.matches("h1,h2,h3,h4,h5,h6")?A:A.querySelector("h1,h2,h3,h4,h5,h6")),B=$&&Ce($,O);if(B)return B;const K=$&&se($,N,O);return K&&(K.points||ne.some(ae=>ae.x+t/2<K.x-20))?K.to:ne},Be=(A,N,O,q)=>{const ne=A&&(A.matches("h1,h2,h3,h4,h5,h6")?A:A.querySelector("h1,h2,h3,h4,h5,h6")),$=g.filter(C=>o(C)>N-30&&o(C)<O).sort((C,w)=>o(C)-o(w)),B=ne?[ne]:A&&!A.contains(e)&&ee(A)?[]:[$.find(C=>C.matches("h1")),...$].filter(C=>C!==void 0);let K=null,ae=null;for(const C of B)if(K=x(b.filter(w=>S(w,z(C)))),K){ae=C;break}if(q&&K&&ae?.matches("h1")&&(a.length>1||O-N<this.scroller.view*2))return[D({...K,top:M.get(K)??0,solid:!1})];const ge=K?K.y+K.h:N,le=j(e,ge-2,O),he=Math.max(1,Math.max(...T.filter(C=>C.y>=ge-2&&C.y+C.h<=O).map(C=>C.y+C.h),ge)-ge);for(const C of[...le]){const[w,G]=[C[0],C[C.length-1]];le.some(Y=>Y!==C&&Y.every(te=>te.w<t*.3&&te.h<130)&&w.w>Y[0].w*1.5&&Y[0].x+Math.max(...Y.map(te=>te.w))<=w.x+8&&Y[0].y<G.y+G.h&&Y[Y.length-1].y+Y[Y.length-1].h>w.y)&&le.splice(le.indexOf(C),1)}const pe=C=>C[C.length-1].y+C[C.length-1].h-C[0].y,fe=Math.min(...T.filter(C=>C.y>=ge-2&&C.y+C.h<=O).map(C=>C.x)),Re=C=>C.x+t/2<fe+t*.2,He=le.filter(C=>pe(C)>he*.2).flatMap(C=>{const w=C.flatMap(G=>I(G)??[]);return w.filter(Re).length>1?w.filter(G=>Re(G)||G.x+t/2<fe+t*.35):w.filter(Re)}),H=ne||!A||!ee(A)?null:le.filter(C=>pe(C)>he*.2).map(C=>C.flatMap(w=>{const G=T.some(Y=>Y.solid&&Y.h>120&&P(Y,w))?I(w):null;return G&&G.x+t/2>w.x-20?[G]:[]})).find(C=>C.length>2&&C.length>He.length);if(H)return as(H);if(!He.length&&K){const C=le.filter(w=>w.length>2&&pe(w)>he*.3&&Math.abs(w[0].x-K.x)<t*.06).flat().flatMap(w=>{const G=I(w);return G&&G.x+t/2>w.x-20?[G]:[]});if(C.length>2)return as(C)}if(!He.length){const C=this.raw.find(w=>w.kind==="image"&&w.w>t*.4&&w.h>120&&w.x<t*.2&&w.y>=ge-2&&w.y+w.h<=O+30);if(C)return[{x:C.x-4-t/2,y:C.y+C.h/2,h:0,pale:U(C.x-14,C.y+C.h/2)}]}if(He.length){const C=le.filter(w=>pe(w)>he*.2).flat();for(const w of this.raw){if(w.kind!=="image"||w.w<t*.35||w.w>t*.9||w.x<2||w.h<200||w.alpha<.5||w.x>fe+t*.2||w.y<ge-2||w.y+w.h>O+30)continue;const G=T.some(te=>te.x<w.x-2&&te.y<w.y+w.h&&te.y+te.h>w.y)||He.some(te=>te.y>w.y-12&&te.y<w.y+w.h+12),Y=w.y+Math.min(w.h/2,150);!G&&!C.some(te=>P(w,te))&&He.push({x:w.x-4-t/2,y:Y,h:0,pale:U(w.x-14,Y)})}}const De=He.length?null:T.filter(C=>C.solid&&C.w>t*.15&&C.h>90&&C.y>=ge-2&&C.y+C.h<=O+30).sort((C,w)=>C.y-w.y||C.x-w.x)[0],Ie=He.length?He:[De?D(De):I({x:0,y:ge-2,w:t,h:O-ge},ye.filter(C=>C.y+C.h>ge))??I({x:0,y:ge-2,w:t,h:O-ge})].filter(C=>C!==null);if(q&&K&&ae?.matches("h1")&&Ie.length>40)return[D({...K,top:M.get(K)??0,solid:!1})];if(!Ie.length){const C=this.raw.filter(w=>(w.kind==="image"||w.mover)&&w.alpha>.2&&w.y>=ge-30&&w.y+w.h<=O+60&&w.x<t*.6&&w.w*w.h>6e3).sort((w,G)=>G.w*G.h-w.w*w.h)[0];if(C){const[w,G]=[Math.max(0,C.x,...C.clips.filter(Y=>!Y.turn).map(Y=>Y.x)),C.y+Math.min(C.h/2,150)];return[{x:w-4-t/2,y:G,h:0,pale:U(w-14,G)}]}if(K)return[D({...K,top:M.get(K)??0,solid:!1})]}return as(Ie)},We=[...e.querySelectorAll("footer")].filter(A=>A.getClientRects().length&&!A.closest("article,li,blockquote")&&o(A)+A.getBoundingClientRect().height>r-300).map(o).sort((A,N)=>N-A)[0]??r;return a.map(({name:A,y:N,at:O},q)=>{const ne=q===0?i:Math.max(i,N),$=a[q+1]?.y??r,B=q===a.length-1&&We>ne+120&&We<$&&!(O&&O.closest("footer"))?We-4:$;return{name:A,x:0,y:ne,w:t,h:$-ne,targets:Ge(O,ne,B,this.source.first&&q===0)}})}notes(e,t){const{names:i}=this.settings,r=[],s=(a,o,l,h)=>{const u=(o??"").replace(/\s+/g," ").trim();if(!u||u.length>28||r.length>=40)return;const c=a.x+a.w/2<t/2-20?-1:1,d=c<0?a.x:a.x+a.w;(c<0?d>t*.2:d<t*.8)||r.some(f=>f.side===c&&Math.abs(f.y-a.y)<40)||r.push({text:u,x:d-t/2,y:a.y,h,side:c,link:l})};if(i){for(const a of e.querySelectorAll(i.at)){const o=this.solidOf.get(a),l=o&&this.solids.includes(o)?o:null,h=this.links.findIndex(u=>a.contains(u.element)||u.element.contains(a));s(l??this.boxOf(a.getBoundingClientRect()),(a.querySelector(i.name)??a).textContent,h,l?.top??0)}return r}for(const a of this.solids){if(a.kind!=="image"||a.w<140||a.w>t*.62)continue;let o=a.element.parentElement;for(let u=0;u<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");u++)o=o.parentElement;const l=o?.querySelectorAll("h2,h3,h4,h5,h6");if(!o||l?.length!==1)continue;const h=l[0].textContent;this.solids.filter(u=>u!==a&&u.kind==="image"&&!u.on&&o.contains(u.element)&&u.w>a.w*.6).length>1||s(a,h,a.link>=0?a.link:this.links.findIndex(u=>o.contains(u.element)),a.top)}return r.filter(a=>r.every(o=>o===a||o.text!==a.text))}}const S0=n=>!/gradient\(|url\(/.test(n)&&!ct(n)&&Lt(n,"#000").every((e,t)=>Math.abs(e-Lt(n,"#fff")[t])<.06),qi=(n,e)=>`rgb(${Lt(n,e).map(t=>Math.round(t*255)).join(", ")})`;function Bt(n){const e=ke.doc.createTreeWalker(n,4),t=ke.doc.createRange();let i="",r=null;for(;e.nextNode();){const s=e.currentNode;if(!s.data.trim()){i+=" ";continue}t.selectNodeContents(s);const a=t.getBoundingClientRect();r&&(a.left-r.right>2||a.top>=r.bottom-2||a.left<r.right-4&&a.top>r.top+r.height*.4)&&(i+=" "),i+=s.data,r=a}return i}const Mi=n=>Sn(Bt(n),Ue(n).textTransform==="capitalize"?"capitalize":"none");function E0(n){const[,,e=0,t=0]=n.replace(Qr,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function ch(n,e){const[t,i]=[Lt(n,e),Lt(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const T0=n=>n.position==="fixed"||n.position==="sticky"||/transform|opacity/.test(n.willChange)||n.perspective!=="none",A0=(n,e)=>({x:n.x-e,y:n.y-e,w:n.w+e*2,h:n.h+e*2}),is=(n,e)=>[n[0]*e[0]+n[2]*e[1],n[1]*e[0]+n[3]*e[1],n[0]*e[2]+n[2]*e[3],n[1]*e[2]+n[3]*e[3]];function uh(n){let e=[1,0,0,1];if(n.rotate&&n.rotate!=="none"){const i=parseFloat(n.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(n.scale&&n.scale!=="none"){const[i,r=i]=n.scale.split(" ").map(Number);e=is(e,[i,0,0,r])}const t=/matrix(3d)?\(([^)]+)\)/.exec(n.transform);if(t){const i=t[2].split(",").map(Number);e=is(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function R0(n,e){const t=ct(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:n.x+t,y:n.y+t,w:n.w-t*2,h:n.h-t*2}:n}function ns(n,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const h=n[l],u=parseFloat(h)||0;return h.includes("%")?u/100*Math.min(e.w,e.h):u}),[i,r,s,a]=t,o=Math.min(1,e.w/(i+r||1),e.w/(s+a||1),e.h/(i+a||1),e.h/(r+s||1));return t.map(l=>l*o)}function _a(n){for(let e=n;e;e=e.parentElement){const t=Ue(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const rs=n=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[n.fontStretch]??"",t=n.fontVariantCaps==="small-caps"?"small-caps ":"";return`${n.fontStyle} ${t}${n.fontWeight} ${e} ${n.fontSize} ${n.fontFamily}`},ya=n=>n.webkitTextFillColor||n.color,Sn=(n,e)=>e==="uppercase"?n.toUpperCase():e==="lowercase"?n.toLowerCase():e==="capitalize"?n.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,r)=>i+r.toUpperCase()):n;function C0(n,e,t){const i=n.textDecorationLine;if(i==="none"||!i)return[];const r=parseFloat(n.textDecorationThickness)||Math.max(1,t/16),s=parseFloat(n.textUnderlineOffset)||t*.12,a=[],o=n.textDecorationColor||n.color;return ct(o)?[]:(i.includes("underline")&&a.push({y:e+s,h:r,color:o}),i.includes("line-through")&&a.push({y:e-t*.28,h:r,color:o}),a)}const Ma=new WeakMap;let ke;function tr(n){let e=Ma.get(n);if(!e){const t=n.createElement("canvas");t.width=t.height=1,e={doc:n,win:n.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Ma.set(n,e)}ke=e}const P0=n=>Ma.get(n)?.metrics.clear(),dh="[role=menu],[role=listbox],[data-radix-popper-content-wrapper]",mt=(n,e)=>n.tagName===e,En=n=>n.tagName==="svg";function ss(n){let e=ke.metrics.get(n);if(!e){ke.g.font=n;const t=ke.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},ke.metrics.set(n,e)}return e}function ti(n,e,t="0px"){const{g:i}=ke;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:r}=i.measureText(n);return"letterSpacing"in i&&(i.letterSpacing="0px"),r}const ph=new Map;function Lt(n,e="#fff"){const t=`${n} ${e}`,i=ph.get(t);if(i)return i;const{g:r}=ke;r.fillStyle=e,r.fillRect(0,0,1,1),r.fillStyle=n,r.fillRect(0,0,1,1);const{data:s}=r.getImageData(0,0,1,1),a=[s[0]/255,s[1]/255,s[2]/255];return ph.set(t,a),a}const L0=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],N0={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function U0(n){const e=Ue(n),t=o=>o.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=Jt(e.fontFamily).map(t),r=[...n.textContent??""].map(o=>o.codePointAt(0));if(!r.length)return[];const s=[],a=(o,l)=>{for(const h of o){if("cssRules"in h&&a(h.cssRules,l),h.constructor.name!=="CSSFontFaceRule"||s.length>3)continue;const u=h.style,c=m=>u.getPropertyValue(m);if(!i.includes(t(c("font-family")))||/italic|oblique/.test(c("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(c("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),f=Number(e.fontWeight);if(d.length>1?f<d[0]||f>d[1]:f!==d[0])continue;const g=c("unicode-range").split(",").flatMap(m=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(m)?.slice(1).map(y=>y&&parseInt(y,16))??[]);if(g.length&&!r.some(m=>g.some((y,E)=>E%2===0&&m>=y&&m<=(g[E+1]??y))))continue;const v=/url\((["']?)(.*?)\1\)/.exec(c("src"))?.[2],p=v&&(v.startsWith("data:")?v:ga(new URL(v,l).href));p&&s.push(`@font-face{font-family:${c("font-family")};font-style:${c("font-style")||"normal"};font-weight:${c("font-weight")||"400"};src:url(${p})}`)}};for(const o of ke.doc.styleSheets)try{a(o.cssRules,o.href??ke.doc.baseURI)}catch{}return s}function D0(n){if(!wa.has(n)){const e=ga(n);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));wa.set(n,new DOMParser().parseFromString(t,"image/svg+xml"))}return wa.get(n)}const wa=new Map;function fh(n,e){const t=n.cloneNode(!0),i=[n,...n.querySelectorAll("*")],r=[t,...t.querySelectorAll("*")];i.forEach((u,c)=>{const d=ke.win.getComputedStyle(u),f=u.closest("defs,symbol")&&u.parentElement?ke.win.getComputedStyle(u.parentElement):null,g=u.parentElement&&ke.win.getComputedStyle(u.parentElement),v=c>0&&d.display==="none",p=v?[]:L0;r[c].removeAttribute("class"),r[c].setAttribute("style",p.map(m=>[m,d.getPropertyValue(m)]).filter(([m,y])=>y&&!(f&&/^(fill|stroke)/.test(m)&&f.getPropertyValue(m)===y&&!u.hasAttribute(m))&&(N0[m]!==y||c>0&&/^(fill|stroke)/.test(m)&&g?.getPropertyValue(m)!==y)&&!(c===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(m))&&!(m.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(m)&&!/^t(ext|span)$/i.test(u.tagName))&&!(m.startsWith("stop")&&u.tagName!=="stop")).map(([m,y])=>`${m}:${y.replace(/url\("[^"#]*#/g,'url("#')}`).join(";")),v&&/^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(u.tagName)&&r[c].setAttribute("style","display:none")}),i.forEach((u,c)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(u.tagName))return;const d=u.parentElement,f=u.getAttribute("attributeName")??"",g=d?.[f]?.animVal,v=r[i.indexOf(d)];g&&typeof g.value=="number"&&v?.setAttribute(f,String(g.value)),r[c].remove()});const s=document.createElementNS("http://www.w3.org/2000/svg","defs"),a=new Set,o=u=>{for(const c of u.querySelectorAll("use")){const[d,f]=(c.getAttribute("href")??c.getAttribute("xlink:href")??"").split("#");if(!f)continue;const g=d?D0(new URL(d,ke.doc.baseURI).href):null;if(d&&c.setAttribute("href",`#${f}`),a.has(f)||t.querySelector(`[id="${CSS.escape(f)}"]`))continue;const v=(d&&new URL(d,ke.doc.baseURI).pathname!==ke.doc.location.pathname?g:ke.doc)?.getElementById(f);if(!v)continue;a.add(f);const p=v.cloneNode(!0);s.append(p),o(p)}};o(t);for(const u of t.querySelectorAll("image")){const c=u.getAttribute("href")??u.getAttribute("xlink:href")??"";if(!c||c.startsWith("data:"))continue;const d=ga(new URL(c,ke.doc.baseURI).href);d&&u.setAttribute("href",d)}s.childNodes.length&&t.prepend(s);const l=[...n.querySelectorAll("text,tspan")].flatMap(u=>U0(u));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/kt(n)} ${e.h/kt(n)}`);const h=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*h)),t.setAttribute("height",String(e.h*h)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=Ue(n).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function as(n){const e=(r,s)=>r.filter((a,o)=>o===0||a.y-r[o-1].y>s),t=e(n.sort((r,s)=>r.y-s.y),8),i=t.slice(1).map((r,s)=>r.y-t[s].y).sort((r,s)=>r-s);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}class ba{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement,this.look(t.scroller)}doc;root;inner;win;page;look(e){const{doc:t}=this,i=(e?t.querySelector(e):null)??this.find();this.inner=!!i&&i!==t.documentElement&&i!==t.body,this.root=this.inner?i:t.body}renew(e){const{root:t}=this;return(this.inner?t.isConnected&&t.scrollHeight>t.clientHeight+4:this.page.scrollHeight>this.page.clientHeight+40)?!1:(this.look(e),this.root!==t)}find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let r=null;for(const s of t.body.querySelectorAll("*"))s.scrollHeight<s.clientHeight+40||s.clientHeight<i.innerHeight*.6||s.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(s).overflowY)&&(!r||s.scrollHeight>r.scrollHeight)&&(r=s);return r}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function mh(n,e){const t=[...n.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),Tn(e)])}}const Tn=n=>new Promise(e=>setTimeout(e,n));function I0(n,e){const{innerWidth:t,innerHeight:i}=n.defaultView;let r=0;for(const s of(e&&n.querySelector(e)||n.body).querySelectorAll("*")){const a=s.scrollHeight-s.clientHeight;a<=r||s.clientWidth<t*.4||s.clientHeight<i*.3||/auto|scroll/.test(n.defaultView.getComputedStyle(s).overflowY)&&(r=a)}return r}class O0{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:r}=this.settings,s=await Promise.all(e.map(async a=>{const{at:o,name:l,open:h,settings:u={}}=typeof a=="string"?{at:a}:a,c=document.createElement("iframe");c.setAttribute("scrolling","no"),c.setAttribute("aria-hidden","true"),c.tabIndex=-1,c.dataset.curved3dPage="",c.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const d=new Promise(v=>c.addEventListener("load",v,{once:!0}));c.src=o,this.host.append(c),await Promise.race([d,Tn(9e3)]);const f=c.contentDocument;if(!f?.body?.childElementCount)return this.missing.push(o),c.remove(),null;if(await Promise.race([f.fonts.ready,Tn(1500)]),await Promise.all([Tn(350),mh(f,2500)]),h){const v=f.querySelector(h);v?v.click():this.missing.push(`${o} ${h}`),await Tn(1400)}let g=0;for(let v=0;v<3;v++){const p=I0(f,u.content);if(p<8||g>6e3)break;g+=p,c.style.height=`${window.innerHeight+g}px`,await Tn(500)}return{frame:c,more:g,name:l??(f.querySelector("h1")?.textContent?.trim()||f.title),settings:{dark:t,width:i,picture:r,...u}}}));this.joined=s.filter(a=>a!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:r}=this,s=[{doc:document,scroller:e,settings:i,first:!0,last:!r.length,name:i.name}];return r.forEach(({frame:a,name:o,settings:l},h)=>{const u=a.contentDocument;s.push({doc:u,scroller:new ba(u,l),settings:l,first:!1,last:h===r.length-1,name:o})}),g0(s,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const gh=["top","right","bottom","left","width","height","margin-top","margin-right","margin-bottom","margin-left","padding-top","padding-right","padding-bottom","padding-left","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","overflow-x","overflow-y","color","background-color"],vh="[role=dialog],[role=alertdialog],[aria-modal=true]",F0=[[.5,.5],[.12,.5],[.88,.5],[.5,.12],[.5,.88]];class k0{constructor(e){this.host=e}host;up=new Map;before=new Map;timers=[];beat=0;get open(){return this.up.size>0}own=e=>e.attributeName==="style"&&this.up.has(e.target);expect(){"showPopover"in this.host&&(this.open||(this.before=this.over()),this.timers.forEach(clearTimeout),this.timers=[20,90,200,400,800,1500].map(e=>window.setTimeout(this.look,e)))}over(){const e=new Set,t=[];for(const[r,s]of F0){let a=-1;for(const o of document.elementsFromPoint(innerWidth*r,innerHeight*s).reverse()){if(o===this.host||o===document.body||o===document.documentElement)continue;let l=null,h=!1;for(let c=o;c&&c!==document.body;c=c.parentElement){if(!(c instanceof HTMLElement)||getComputedStyle(c).position!=="fixed")continue;l=c;const{width:d,height:f}=c.getBoundingClientRect();h||=d>innerWidth*.7&&f>innerHeight*.7}if(!l||l.hasAttribute("data-curved-3d-ignore"))continue;(h||l.matches(vh)||l.querySelector(vh))&&e.add(l);const u=t.indexOf(l);u>=0?a=Math.max(a,u):t.splice(++a,0,l)}}const i=t.filter(r=>{const{opacity:s,visibility:a}=getComputedStyle(r);return a==="visible"&&parseFloat(s)>.004});return new Map(i.map(r=>[r,e.has(r)]))}look=()=>{const e=this.over();for(const i of[...this.up.keys()])(!i.isConnected||!e.has(i)||this.before.has(i)&&!e.get(i))&&this.lower(i);const t=[...e].filter(([i,r])=>!this.before.has(i)||r&&!this.before.get(i));if(this.open||t.some(([,i])=>i))for(const[i]of t)this.up.has(i)||this.lift(i);this.open&&!this.beat&&(this.beat=window.setInterval(this.look,120)),this.open||this.rest()};rest(){clearInterval(this.beat),this.beat=0}lift(e){if(e.hasAttribute("popover")||e.matches(":modal"))return;const t=getComputedStyle(e),i=gh.map(s=>t.getPropertyValue(s));e.setAttribute("popover","manual");try{e.showPopover()}catch{e.removeAttribute("popover");return}const r=[];for(const[s,a]of gh.entries())t.getPropertyValue(a)===i[s]||e.style.getPropertyValue(a)||(e.style.setProperty(a,s<6?"auto":i[s],"important"),r.push(a));this.up.set(e,r)}lower(e){for(const t of this.up.get(e)??[])e.style.removeProperty(t);e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),this.up.delete(e)}dispose(){this.timers.forEach(clearTimeout),this.rest();for(const e of[...this.up.keys()])this.lower(e)}}const Sa="data-curved-hover",B0=450;class z0{constructor(e){this.changed=e}changed;sheet=null;known=new WeakMap;menu=null;going=0;over(e){if(this.menu){if(e&&this.menu.item.contains(e)){clearTimeout(this.going),this.going=0;return}this.going||(this.going=window.setTimeout(()=>this.leave(),B0))}if(!e||e.ownerDocument!==document)return;const t=this.menuOf(e);t&&this.enter(t,e)}menuOf(e){const t=this.known.get(e);if(t!==void 0)return t?.item.isConnected?t:null;let i=null;const r=[e];for(let s=e.parentElement,a=0;s&&a<4&&!i&&!/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(s.tagName)&&(r.push(s),!(s.getBoundingClientRect().height>120));s=s.parentElement,a++)for(const o of s.children){if(!(o instanceof HTMLElement)||o.contains(e)||!o.querySelector("a,button"))continue;const{position:l,display:h,visibility:u,opacity:c}=getComputedStyle(o);(h==="none"||u==="hidden"||parseFloat(c)<.05)&&(l==="absolute"||l==="fixed")&&(i={item:s,drop:o,chain:[...r]})}return this.known.set(e,i),i}enter(e,t){this.menu&&this.leave(),this.rules();const i=()=>{const{display:s,visibility:a,opacity:o}=getComputedStyle(e.drop);return`${s} ${a} ${o} ${e.drop.getAnimations().length}`},r=i();for(const s of e.chain)s.setAttribute(Sa,"");if(xh(e,t,!0),this.menu=e,i()!==r)return this.changed();window.setTimeout(()=>{if(this.menu===e){if(i()!==r)return this.changed();this.known.set(t,null),this.leave(!1)}},90)}leave(e=!0){clearTimeout(this.going),this.going=0;const{menu:t}=this;if(t){this.menu=null;for(const i of t.chain)i.removeAttribute(Sa);xh(t,t.chain[0],!1),e&&this.changed()}}rules(){if(this.sheet)return;const e=i=>{const{cssText:r}=i;if(!H0.test(r))return"";const s=i.cssRules;return s?.length&&!("selectorText"in i)?`${r.slice(0,r.indexOf("{")+1)}${[...s].map(e).join(`
`)}}`:r.replace(G0,`[${Sa}]`)};this.sheet=new CSSStyleSheet;let t="";for(const i of[...document.styleSheets,...document.adoptedStyleSheets])try{const r=[...i.cssRules].map(e).join(`
`);t+=i.media.length?`@media ${i.media.mediaText}{${r}}`:r}catch{}this.sheet.replaceSync(t),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}dispose(){this.leave(!1),this.sheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.sheet))}}const H0=/(?<!\\):hover\b/,G0=/(?<!\\):hover\b/g;function xh({item:n},e,t){const i=e.getBoundingClientRect(),r={bubbles:!0,cancelable:!0,composed:!0,view:window,clientX:i.x+i.width/2,clientY:i.y+i.height/2,relatedTarget:t?null:document.body},s={...r,pointerId:1,pointerType:"mouse",isPrimary:!0};if(t){e.dispatchEvent(new PointerEvent("pointerover",s)),n.dispatchEvent(new PointerEvent("pointerenter",{...s,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseover",r)),n.dispatchEvent(new MouseEvent("mouseenter",{...r,bubbles:!1}));return}e.dispatchEvent(new PointerEvent("pointerout",s)),n.dispatchEvent(new PointerEvent("pointerleave",{...s,bubbles:!1})),e.dispatchEvent(new MouseEvent("mouseout",r)),n.dispatchEvent(new MouseEvent("mouseleave",{...r,bubbles:!1}))}const _h=33,V0=300,yh=4,Ea=8,W0=24e6,Ta=()=>window.ImageDecoder;class X0{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>W0)throw new Error;const r=this.decoder=new(Ta())({data:i,type:"image/gif"});if(await Promise.all([r.tracks.ready,r.completed]),this.count=r.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:r}=this;r.width!==i.displayWidth&&([r.width,r.height]=[i.displayWidth,i.displayHeight]);const s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.drawImage(i,0,0);const a=(i.duration??0)/1e3;this.due=performance.now()+(a>10?a:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class j0{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.group||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||hs(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!Ta()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),r=[];for(const s of e.filter(a=>a.next<=t).sort((a,o)=>a.next-o.next)){if(performance.now()-i>yh)break;const{op:a}=s;if(!a.live){let l=this.reels.get(a.src);l||this.reels.set(a.src,l=new X0(a.src)),l.dead?s.next=1/0:l.turn(t)&&(s.time=t,s.paint({...a,src:"",live:l.canvas}),s.next=t+s.cost*Ea);continue}if(a.live.tagName==="CANVAS"){r.push(s);continue}const o=a.live;s.next=t+Math.max(_h,s.cost*Ea),!(o.readyState<2||s.ready&&o.currentTime===s.time)&&(s.time=o.currentTime,s.paint(a))}!r.length||this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const s=performance.now();for(const a of r){if(performance.now()-s>yh)break;const o=performance.now(),l=Zg(a.op.live,!a.ready);a.rest=l?0:a.rest+1,a.next=o+(a.rest>6?V0:Math.max(_h,a.cost*Ea)),l&&a.paint(a.op)}})))}}async function Aa(n,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=n;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function q0(n){try{const e=await fetch(n,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await Aa(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function $0(n){const e=Ta();if(!e)return null;try{const t=await fetch(n,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const r=i.tracks.selectedTrack?.frameCount??1,{image:s}=await i.decode({frameIndex:Math.floor((r-1)*.6)}),a=Object.assign(document.createElement("canvas"),{width:s.displayWidth,height:s.displayHeight});a.getContext("2d").drawImage(s,0,0),s.close(),i.close();const o=await new Promise(l=>a.toBlob(l));return o&&await Aa(URL.createObjectURL(o),!1)}catch{return null}}const Mh=new WeakMap,[Y0,K0]=[6e6,3200];async function Z0(n,e){const{naturalWidth:t,naturalHeight:i}=e;if(t*i<Y0||!/^(https?|blob):/.test(n))return;const r=Math.min(1,K0/Math.max(t,i));try{const s=await fetch(n,{mode:"cors",credentials:"omit",cache:"force-cache"});s.ok&&Mh.set(e,await createImageBitmap(await s.blob(),{resizeWidth:Math.round(t*r),resizeHeight:Math.round(i*r),resizeQuality:"high"}))}catch{}}const Ra=n=>Mh.get(n)??n;class Q0{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const r=Qg(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const s=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&s.add(l.src);for(const h of l.masks??[])h.src&&!this.found.has(h.src)&&s.add(h.src)}if(!s.size)return void await r;let a=!0;const o=Promise.all([...s].map(l=>{let h=this.coming.get(l);return h||this.coming.set(l,h=this.fetch(l)),h.then(()=>{a||i(l)})}));await Promise.race([o,new Promise(l=>setTimeout(l,t))]),a=!1,await r}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await $0(e):null)??await Aa(e,t)??(t?await q0(e):null);if(i&&await av(e,i)&&Ah.add(i),i&&await Z0(i.src,i),this.found.set(e,i),i)return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const r=(this.tries.get(e)??0)+1;this.tries.set(e,r),r<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(r-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let r=null;try{i.drawImage(e,0,0,24,24);const[s,...a]=[[1,1],[22,1],[1,22],[22,22]].map(([o,l])=>[...i.getImageData(o,l,1,1).data]);a.every(o=>o.every((l,h)=>Math.abs(l-s[h])<8))&&(r=[s[0]/255,s[1]/255,s[2]/255])}catch{}return this.films.set(e,r),r}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const r=24,s=document.createElement("canvas");s.width=s.height=r;const a=s.getContext("2d",{willReadFrequently:!0});let o=!1;try{a.drawImage(Ra(i),0,0,r,r);const{data:l}=a.getImageData(0,0,r,r),h=(c,d)=>l[(d*r+c)*4+3]<128,u=[0,r-1].flatMap(c=>[0,r-1].map(d=>[...l.slice((c*r+d)*4,(c*r+d)*4+4)]));u.every(c=>c[3]>250&&c.every((d,f)=>Math.abs(d-u[0][f])<5))&&this.grounds.set(e,[u[0][0]/255,u[0][1]/255,u[0][2]/255]),o=[h(1,1),h(r-2,1),h(1,r-2),h(r-2,r-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const wh=/drop-shadow\((?:[^()]|\([^()]*\))*\)/g,os=n=>{const e=/blur\(([\d.]+)px\)/.exec(n.filter),t=e?Number(e[1])*3:0,i=n.turn?Math.max(n.w,n.h):0;return(n.filter.includes("drop-shadow")?[...n.filter.matchAll(wh)].reduce((r,[s])=>Math.max(r,[...s.matchAll(/(-?[\d.]+)px/g)].reduce((a,[,o])=>a+Math.abs(Number(o))*1.5,0)),0):0)+t+i+(n.kind==="shadow"?n.blur*1.5+Math.abs(n.spread)+Math.max(Math.abs(n.dx),Math.abs(n.dy)):0)},Ni=(n,e)=>{const t=os(n);return n.x-t>e.x+e.w||n.x+n.w+t<e.x||n.y-t>e.y+e.h||n.y+n.h+t<e.y?!1:!n.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||n.x-t>=i.x+i.w||n.x+n.w+t<=i.x||n.y-t>=i.y+i.h||n.y+n.h+t<=i.y))};function ls(n,e,t,i,r,s){n.width=Math.round(e.w*t),n.height=Math.round(e.h*t);const a=n.getContext("2d",{alpha:!1});a.fillStyle=r,a.fillRect(0,0,n.width,n.height),a.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),a.translate(-e.x,-e.y),$i(a),Ca(a,i.filter(o=>Ni(o,e)),t,s)}function Ca(n,e,t,i){for(let r=0;r<e.length;r++){const{group:s}=e[r];if(!s){An(n,e[r],t,i);continue}const a=Object.assign(document.createElement("canvas"),{width:n.canvas.width,height:n.canvas.height}).getContext("2d");for($i(a),a.setTransform(n.getTransform());e[r]?.group===s;r++)An(a,e[r],t,i);r--,n.save(),n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation=Pa(s.blend),n.drawImage(a.canvas,0,0),n.restore()}}const Pa=n=>n==="plus-lighter"?"lighter":n;function $i(n){n.imageSmoothingQuality="high",n.textBaseline="alphabetic"}function J0(n,e,t,i){const r=n.getTransform(),s=os(e)+1,[a,o]=[Math.max(0,Math.floor(r.a*(e.x-s)+r.e)),Math.max(0,Math.floor(r.d*(e.y-s)+r.f))],l=Math.min(n.canvas.width,Math.ceil(r.a*(e.x+e.w+s)+r.e))-a,h=Math.min(n.canvas.height,Math.ceil(r.d*(e.y+e.h+s)+r.f))-o;if(l<=0||h<=0)return;const u=()=>{const d=Object.assign(document.createElement("canvas"),{width:l,height:h}).getContext("2d");return $i(d),d.setTransform(r.a,0,0,r.d,r.e-a,r.f-o),d},c=u();An(c,{...e,masks:void 0,blend:""},t,i);for(const d of e.masks){const f=u();d.turn&&La(f,d,d.turn),f.beginPath(),zt(f,d,d.r);const{hole:g}=d;if(g){const v={x:d.x+g.l,y:d.y+g.t,w:d.w-g.l-g.r,h:d.h-g.t-g.b};zt(f,v,d.r.map(p=>Math.max(0,p-g.t))),f.fill("evenodd")}else{f.clip();const v=d.src?i.get(d.src):null;if(d.src&&!v)return;try{Na(f,d,v?Th(v,d):null,d.fit,t,(p,m)=>v?p.drawImage(Ra(v),m.x,m.y,m.w,m.h):Sh(p,d.paint,m,m))}catch{continue}}c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="destination-in",c.drawImage(f.canvas,0,0)}n.save(),n.setTransform(1,0,0,1,0,0),e.blend&&(n.globalCompositeOperation=Pa(e.blend)),n.drawImage(c.canvas,a,o),n.restore()}function ev(n,e,t,i){const r=n.getTransform(),s=Number(/blur\(([\d.]+)px\)/.exec(e.filter)?.[1]??0),a=s&&!e.filter.includes("drop-shadow")?1/Math.max(1,Math.min(8,s*t/6)):1,o=os(e)+2,l=[Math.max(-o*r.a,r.a*(e.x-o)+r.e),Math.max(-o*r.d,r.d*(e.y-o)+r.f)].map(Math.floor),h=[Math.min(n.canvas.width+o*r.a,r.a*(e.x+e.w+o)+r.e),Math.min(n.canvas.height+o*r.d,r.d*(e.y+e.h+o)+r.f)].map(Math.ceil),[u,c]=[h[0]-l[0],h[1]-l[1]];if(u<=0||c<=0)return;const d=()=>{const v=Object.assign(document.createElement("canvas"),{width:Math.ceil(u*a),height:Math.ceil(c*a)}).getContext("2d");return $i(v),v},f=d();f.setTransform(r.a*a,0,0,r.d*a,(r.e-l[0])*a,(r.f-l[1])*a),e.turn&&La(f,e,e.turn),Eh(f,e,t*a,i);const g=d();g.filter=e.filter.replace(/(-?[\d.]+)px/g,(v,p)=>`${Number(p)*t*a}px`),g.drawImage(f.canvas,0,0),n.setTransform(1,0,0,1,0,0),n.drawImage(g.canvas,l[0],l[1],g.canvas.width/a,g.canvas.height/a)}function An(n,e,t,i){if(e.masks?.length)return J0(n,e,t,i);n.save();try{for(const r of e.clips){const s=os(e);!r.path&&!r.turn&&r.r.every(a=>!a)&&e.x-s>=r.x-.5&&e.y-s>=r.y-.5&&e.x+e.w+s<=r.x+r.w+.5&&e.y+e.h+s<=r.y+r.h+.5||n.clip(tv(r))}n.globalAlpha=e.alpha,e.blend&&(n.globalCompositeOperation=Pa(e.blend)),e.filter&&"filter"in n?ev(n,e,t,i):(e.turn&&La(n,e,e.turn),Eh(n,e,t,i))}catch{}n.restore()}function La(n,e,[t,i,r,s]){const[a,o]=[e.x+e.w/2,e.y+e.h/2];n.transform(t,i,r,s,a-t*a-r*o,o-i*a-s*o)}function zt(n,{x:e,y:t,w:i,h:r},s){s.every(a=>a<=0)?n.rect(e,t,i,r):n.roundRect(e,t,Math.max(0,i),Math.max(0,r),s.map(a=>Math.max(0,a)))}function tv(n){const e=new Path2D;if(n.path?iv(e,n):zt(e,n,n.r),!n.turn)return e;const[t,i,r,s]=n.turn,[a,o]=[n.x+n.w/2,n.y+n.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,r,s,a-t*a-r*o,o-i*a-s*o])),l}const St=(n,e)=>{let t=0,i=!1;for(const[,r,s,a]of n.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=a==="%"?Number(s)/100*e:Number(s);t+=r.startsWith("-")?-o:o,i=!0}return i?t:e/2};function iv(n,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")Jt(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((r,s)=>{const[a,o]=ui(r),l=[e.x+St(a,e.w),e.y+St(o,e.h)];s?n.lineTo(...l):n.moveTo(...l)}),n.closePath();else if(t==="circle"||t==="ellipse"){const[r,s="50% 50%"]=i.split(/\s*at\s*/),[a,o="50%"]=ui(s),[l,h]=[e.x+St(a,e.w),e.y+St(o,e.h)],[u,c=u]=ui(r),d=Math.min(l-e.x,e.x+e.w-l,h-e.y,e.y+e.h-h),f=(v,p)=>!v||/closest|farthest/.test(v)?d:St(v,p),g=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;n.ellipse(l,h,f(u,g||e.w),f(c,g||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[r,s]=i.split(/\s*round\s*/),[a,o=a,l=a,h=o]=ui(r),u={x:e.x+St(h,e.w),y:e.y+St(a,e.h),w:0,h:0};u.w=e.x+e.w-St(o,e.w)-u.x,u.h=e.y+e.h-St(l,e.h)-u.y;const c=s?Math.min(St(ui(s)[0],Math.min(e.w,e.h)),u.w/2,u.h/2):0;zt(n,u,[c,c,c,c])}else t==="path"?n.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):n.rect(e.x,e.y,e.w,e.h)}function ui(n){const e=[];let t=0,i="";for(const r of n.trim())r==="("&&t++,r===")"&&t--,/\s/.test(r)&&!t?(i&&e.push(i),i=""):i+=r;return i&&e.push(i),e}function nv(n,e,t){let[i,r]=[n.w,n.h];const s=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(s){const c=t.size==="cover"?Math.max(n.w/e.w,n.h/e.h):Math.min(n.w/e.w,n.h/e.h);[i,r]=[e.w*c,e.h*c]}}else{const[c,d="auto"]=ui(t.size||"auto"),[f,g]=[c==="auto",d==="auto"];i=f?e?.w??n.w:St(c,n.w),r=g?e?.h??n.h:St(d,n.h),f&&!g&&s&&(i=r*s),g&&!f&&s&&(r=i/s)}const a=(c,d,f)=>{const g={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[c]??c;let v=0;for(const[,p,m,y]of g.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const E=y==="%"?Number(m)/100*(d-f):Number(m);v+=p.startsWith("-")?-E:E}return v},[o,l="center"]=ui(t.position||"0% 0%"),[h,u=h]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:n.x+a(o,n.w,i),y:n.y+a(l,n.h,r),w:i,h:r,rx:h!=="no-repeat",ry:u!=="no-repeat"}}function Na(n,e,t,i,r,s){const a=nv(e,t,i);if(a.w<.5||a.h<.5)return;if(a.x<=e.x+.5&&a.y<=e.y+.5&&a.x+a.w>=e.x+e.w-.5&&a.y+a.h>=e.y+e.h-.5||!a.rx&&!a.ry)return s(n,a);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(a.w*r))),o.height=Math.max(1,Math.min(4096,Math.round(a.h*r)));const l=o.getContext("2d");$i(l),l.scale(o.width/a.w,o.height/a.h),s(l,{x:0,y:0,w:a.w,h:a.h});const h=n.createPattern(o,a.rx&&a.ry?"repeat":a.rx?"repeat-x":"repeat-y");h.setTransform(new DOMMatrix([a.w/o.width,0,0,a.h/o.height,a.x,a.y])),n.fillStyle=h,n.fillRect(e.x,e.y,e.w,e.h)}function bh(n,e,{x:t,y:i,w:r,h:s}){const[,a,o,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const h=Jt(l),u=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let c="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(h[0])||!u.test(h[0]))&&(c=h.shift()),c=c.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,f;if(o==="linear"){let E=Math.PI;const _=/(-?[\d.]+)(deg|turn|rad)/.exec(c);if(_)E=Number(_[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[_[2]];else if(c.startsWith("to ")){const[T,L,U,D]=["right","left","top","bottom"].map(z=>c.includes(z)),F=T||L,P=U||D,I=F&&P?Math.atan2(s,r):0;F&&P?E=U?T?I:-I:T?Math.PI-I:Math.PI+I:E=T?Math.PI/2:L?-Math.PI/2:U?0:Math.PI}const[b,M]=[Math.sin(E),-Math.cos(E)];f=Math.abs(r*b)+Math.abs(s*M)||1;const[S,x]=[t+r/2,i+s/2];d=T=>n.createLinearGradient(S-b*f/2,x-M*f/2,S+b*f*(T-.5),x+M*f*(T-.5))}else{const[E,_="50% 50%"]=c.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),b=L=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[L]??L,[M,S="50%"]=ui(_).map(b),[x,T]=[t+St(M,r),i+St(S,s)];if(o==="conic"){const L=/from (-?[\d.]+)(deg|turn|rad)/.exec(c),U=L?Number(L[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[L[2]]:0;f=360,d=()=>n.createConicGradient(U-Math.PI/2,x,T)}else{const[L,U,D,F]=[x-t,t+r-x,T-i,i+s-T].map(Math.abs),P=/circle/.test(E)||/^[\d.]+px$/.test(E.trim())&&!/ellipse/.test(E);let[I,z]=[0,0];const k=E.includes("closest")?Math.min:Math.max;if(/side/.test(E))[I,z]=P?[k(L,U,D,F),k(L,U,D,F)]:[k(L,U),k(D,F)];else if(/\d/.test(E)){const[j,ee=j]=ui(E.replace(/circle|ellipse/,""));[I,z]=[St(j,r),St(ee,P?r:s)]}else{const[j,ee]=[k(L,U),k(D,F)];[I,z]=P?[Math.hypot(j,ee),Math.hypot(j,ee)]:[j*Math.SQRT2,ee*Math.SQRT2]}f=I||1;const re=z/(I||1);d=j=>Object.assign(n.createRadialGradient(x,T,0,x,T,Math.max(.01,f*j)),{squash:{cy:T,by:re}})}}const g=[];for(const E of h){const _=ui(E),b=_.filter(S=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(S)).map(S=>{const x=/(-?[\d.]+)(turn|rad)/.exec(S);return x?Number(x[1])*(x[2]==="turn"?1:1/(Math.PI*2)):St(S.replace("deg","px"),f)/f}),M=_.find(S=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(S));if(M){b.length||g.push({color:M,at:null});for(const S of b)g.push({color:M,at:S})}}if(!g.length)return"transparent";g[0].at??=0,g[g.length-1].at??=1;let v=-1/0;for(const E of g)E.at!==null&&(v=E.at=Math.max(E.at,v));for(let E=1;E<g.length;E++){if(g[E].at!==null)continue;let _=E;for(;g[_].at===null;)_++;const[b,M]=[g[E-1].at,g[_].at];for(let S=E;S<_;S++)g[S].at=b+(M-b)*(S-E+1)/(_-E+1)}let p=g;if(a){const E=p[p.length-1].at-p[0].at;if(E>5e-4){const _=p;p=[];for(let b=Math.floor(-_[0].at/E)-1;b*E<=1+E&&p.length<3e3;b++)for(const M of _)p.push({color:M.color,at:M.at+b*E});p=p.filter((b,M)=>(p[M+1]?.at??1)>=0&&(p[M-1]?.at??0)<=1)}}const m=o==="conic"?1:Math.max(1,p[p.length-1].at),y=d(m);return p.forEach((E,_)=>{let{color:b}=E;if(ct(b)){const M=p[_-1]&&!ct(p[_-1].color)?p[_-1]:p.slice(_+1).find(S=>!ct(S.color));b=M?rv(M.color):"rgba(0,0,0,0)"}y.addColorStop(Math.min(1,Math.max(0,E.at/m)),b)}),y}const rv=n=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(n);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${n} r g b / 0)`};function Sh(n,e,t,i){const r=bh(n,e,t),s=r.squash;if(n.fillStyle=r,!s||Math.abs(s.by-1)<.001)return n.fillRect(i.x,i.y,i.w,i.h);const{cy:a,by:o}=s;o<5e-4||(n.save(),n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip(),n.transform(1,0,0,o,0,a-o*a),n.fillRect(i.x,a+(i.y-a)/o,i.w,i.h/o),n.restore())}function sv(n,e){if(n.turn||n.kind!=="fill"&&n.kind!=="image"||n.w<24||n.h<24||n.r.some(s=>s>0))return n;const t=s=>Math.round(s*e)/e,[i,r]=[t(n.x),t(n.y)];return{...n,x:i,y:r,w:t(n.x+n.w)-i,h:t(n.y+n.h)-r}}function Eh(n,e,t,i){const r=sv(e,t),{x:s,y:a,w:o,h:l}=r;switch(r.kind){case"fill":return r.paint.includes("gradient(")?(n.beginPath(),zt(n,r,r.r),n.clip(),Na(n,r,null,r.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(h,u)=>Sh(h,r.paint,u,u))):(n.fillStyle=r.paint,n.beginPath(),zt(n,r,r.r),n.fill());case"shadow":{const{spread:h,inset:u}=r,c=r.blur*2+Math.abs(r.dx)+Math.abs(r.dy)+Math.abs(h)+40,d=Math.ceil(r.w+c*4);n.shadowColor=r.color,n.shadowBlur=r.blur*t;const f=n.getTransform();n.shadowOffsetX=f.a*(r.dx+d)+f.c*r.dy,n.shadowOffsetY=f.b*(r.dx+d)+f.d*r.dy,n.fillStyle="#000";const g=new Path2D,v=x=>r.blur?x:Math.round(x*t)/t,[p,m]=[v(r.x),v(r.y)],[y,E]=[v(r.x+r.w)-p,v(r.y+r.h)-m];zt(g,{x:p,y:m,w:y,h:E},r.r);const _=new Path2D,b=u?-h:h,M={x:p-b-d,y:m-b,w:y+b*2,h:E+b*2};if(M.w<=0||M.h<=0)return;const S=r.r.map(x=>x>0?Math.max(0,x+b):0);return u?(n.clip(g),_.rect(M.x-c,M.y-c,M.w+c*2,M.h+c*2),zt(_,M,S),n.fill(_,"evenodd")):(g.rect(p-c,m-c,y+c*2,E+c*2),n.clip(g,"evenodd"),zt(_,M,S),n.fill(_))}case"ring":{const h=new Path2D;zt(h,r,r.r);const u=r.width;return o>u*2&&l>u*2&&zt(h,{x:s+u,y:a+u,w:o-u*2,h:l-u*2},r.r.map(c=>Math.max(0,c-u))),n.fillStyle=r.color,n.fill(h,"evenodd")}case"sides":{const[h,u,c,d]=r.sides.map(p=>p.width),[f,g]=[s+o,a+l],v=[[[s,a],[f,a],[f-u,a+h],[s+d,a+h]],[[f,a],[f,g],[f-u,g-c],[f-u,a+h]],[[f,g],[s,g],[s+d,g-c],[f-u,g-c]],[[s,g],[s,a],[s+d,a+h],[s+d,g-c]]];r.sides.forEach((p,m)=>{if(p.width){if(p.style==="dashed"||p.style==="dotted"){const y=p.width/2,E=[[s,a+y,f,a+y],[f-y,a,f-y,g],[s,g-y,f,g-y],[s+y,a,s+y,g]][m];return n.strokeStyle=p.color,n.lineWidth=p.width,n.lineCap=p.style==="dotted"&&p.width>1.5?"round":"butt",n.setLineDash(p.style==="dotted"?p.width>1.5?[.01,p.width*2]:[p.width,p.width]:[Math.max(3,p.width*2),Math.max(3,p.width*2)]),n.beginPath(),n.moveTo(E[0],E[1]),n.lineTo(E[2],E[3]),n.stroke()}if(n.fillStyle=p.color,n.beginPath(),r.round){const[y,E,_,b]=r.round.by,M=Math.min(o,l)/2,S=(re,j)=>re||j?[M*re/Math.max(re,j),M*j/Math.max(re,j)]:[M,M],[x,T,L,U]=[S(b,y),S(E,y),S(E,_),S(b,_)],D=[[s,a,s+x[0],a+x[1]],[f,a,f-T[0],a+T[1]],[f,g,f-L[0],g-L[1]],[s,g,s+U[0],g-U[1]]],[F,P]=[D[m],D[(m+1)%4]],I=new Path2D;zt(I,r,r.round.r);const z=r.round.r.map((re,j)=>({x:Math.max(0,re-[b,E,E,b][j]),y:Math.max(0,re-[y,y,_,_][j])}));o>b+E&&l>y+_&&I.roundRect(s+b,a+y,o-b-E,l-y-_,z);const k=new Path2D;return k.moveTo(F[0],F[1]),k.lineTo(P[0],P[1]),k.lineTo(P[2],P[3]),k.lineTo(F[2],F[3]),k.closePath(),n.save(),n.clip(k),n.fill(I,"evenodd"),n.restore()}v[m].forEach(([y,E],_)=>_?n.lineTo(y,E):n.moveTo(y,E)),n.fill()}});return}case"image":{const h=r.live?jg(r.live):i.get(r.src);if(!h||r.live&&!hs(r.live))return;n.beginPath(),zt(n,r,r.r),n.clip();const u=r.live?{w:r.live.videoWidth||r.live.width,h:r.live.videoHeight||r.live.height}:Th(h,r);return Na(n,r,u,r.fit,t,(c,d)=>c.drawImage(r.live?h:Ra(h),d.x,d.y,d.w,d.h))}case"text":{if(n.font=r.font,"letterSpacing"in n&&(n.letterSpacing=r.spacing),n.direction=r.rtl?"rtl":"ltr",n.textAlign="left",n.fillStyle=r.over?bh(n,r.paint,r.over):r.paint,r.stroke&&(n.strokeStyle=r.stroke.color,n.lineWidth=r.stroke.width,n.lineJoin="miter",n.miterLimit=4,n.strokeText(r.text,s,r.baseline)),r.places)[...r.text].forEach((h,u)=>n.fillText(h,s+r.places[u],r.baseline));else if("letterSpacing"in n||r.spacing==="0px")n.fillText(r.text,s,r.baseline);else{let h=s;for(const u of r.text)n.fillText(u,h,r.baseline),h+=n.measureText(u).width+parseFloat(r.spacing)}for(const h of r.lines)n.fillStyle=h.color,n.fillRect(s,h.y,h.w??o,h.h)}}}const Th=(n,e)=>{const{naturalWidth:t,naturalHeight:i}=n;if(!t)return{w:e.w,h:e.h};const r=Ah.has(n)?Math.min(e.w/t,e.h/i):1;return{w:t*r,h:i*r}},Ah=new WeakSet;async function av(n,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(n))return!1;const[t,...i]=n.startsWith("data:")?n.split(","):[];let r=null;try{r=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(n).then(a=>a.ok?a.text():null)}catch{r=t?i.join(","):null}const s=r&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(r)?.[0];return!!s&&/\sviewBox\s*=/.test(s)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(s)}const ov=n=>Ua.get(n)===!1||lv(n);function lv(n){const{currentSrc:e,crossOrigin:t}=n;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const Ua=new WeakMap;function hs(n){let e=Ua.get(n);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(n,0,0,1,1);const[,,,r]=i.getImageData(0,0,1,1).data;if("readyState"in n&&!r)return!1;e=!0}catch{e=!1}Ua.set(n,e)}return e}function Rh(n,{items:e,w:t,h:i},r,s){n.width=Math.ceil(t*r),n.height=Math.ceil(i*r);const a=n.getContext("2d");$i(a);for(const{cut:o,x:l,y:h,pad:u}of e){const{op:c}=o;a.setTransform(n.width/t,0,0,n.height/i,0,0),a.beginPath(),a.save(),a.rect(l,h,c.w+u*2,c.h+u*2),a.clip(),a.translate(l+u-c.x,h+u-c.y),An(a,{...c,filter:c.filter.replace(wh,"").trim(),clips:c.clips.filter(d=>!!d.path)},r,s),a.restore()}}const hv=9,cv=40,Ch=(n,e,t=0)=>n.x<e.x+e.w+t&&n.x+n.w+t>e.x&&n.y<e.y+e.h+t&&n.y+n.h+t>e.y,Da=(n,e)=>{const[t,i]=[Math.max(n.x,e.x),Math.max(n.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(n.x+n.w,e.x+e.w)-t),h:Math.max(0,Math.min(n.y+n.h,e.y+e.h)-i)}},uv=(n,e)=>{const[t,i]=[Math.min(n.x,e.x),Math.min(n.y,e.y)];return{x:t,y:i,w:Math.max(n.x+n.w,e.x+e.w)-t,h:Math.max(n.y+n.h,e.y+e.h)-i}};function Ph({x:n,y:e,w:t,h:i},r){const s=Math.min(t,i)/2,[a,o,l,h]=r.map(c=>Math.min(c,s)),u=c=>+c.toFixed(1);return`M${u(n+a)} ${u(e)}H${u(n+t-o)}A${u(o)} ${u(o)} 0 0 1 ${u(n+t)} ${u(e+o)}V${u(e+i-l)}A${u(l)} ${u(l)} 0 0 1 ${u(n+t-l)} ${u(e+i)}H${u(n+h)}A${u(h)} ${u(h)} 0 0 1 ${u(n)} ${u(e+i-h)}V${u(e+a)}A${u(a)} ${u(a)} 0 0 1 ${u(n+a)} ${u(e)}Z`}function dv(n,e){if(n.kind!=="image"||n.w<24||n.h<24||n.alpha<.5||n.turn||n.blend||n.group||n.masks)return!1;const{live:t}=n;if(!t)return/^https?:/.test(n.src)&&e.has(n.src)&&!e.get(n.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!hs(i)&&ov(i)}function pv({ops:n,solids:e,cuts:t},i){const r=[];return n.forEach((s,a)=>{if(r.length>=cv||!dv(s,i))return;const o=s.clips.reduce((y,E)=>E.turn?y:Da(y,E),s);if(o.w<24||o.h<24)return;const l=e.filter(y=>o.x>=y.x-2&&o.y>=y.y-2&&o.x+o.w<=y.x+y.w+2&&o.y+o.h<=y.y+y.h+2),h=Math.max(0,...l.map(y=>y.top)),u=[s.r,...s.clips.filter(y=>Math.abs(y.x-o.x)+Math.abs(y.y-o.y)+Math.abs(y.w-o.w)+Math.abs(y.h-o.h)<8).map(y=>y.r),...l.filter(y=>Math.abs(y.w-o.w)+Math.abs(y.h-o.h)<12).map(y=>typeof y.r=="number"?[y.r,y.r,y.r,y.r]:y.r)],c=[0,1,2,3].map(y=>Math.max(...u.map(E=>E[y]))),d=y=>Ch(y,o)&&y.w*y.h<o.w*o.h*.5,f=y=>y.kind==="fill"&&y.w>o.w*.9&&(y.paint.includes("gradient(")||!y.paint.startsWith("rgb(")),g=[...n.slice(a+1).filter(y=>y.kind!=="shadow"&&y.alpha>.1&&!y.mover&&d(y)&&!f(y)).map(y=>y.clips.reduce((E,_)=>_.turn?E:Da(E,_),y)).filter(y=>y.w>1&&y.h>1),...e.filter(y=>y.top>h+.1&&d(y)),...t.filter(y=>d(y.op)).map(y=>y.op)],v=[];for(const y of g){let E=Da({x:y.x-5,y:y.y-3,w:y.w+10,h:y.h+6},o);for(let _=0;_<v.length;_++)Ch(v[_],E,2)&&(E=uv(E,v[_]),v.splice(_,1),_=-1);E.w>0&&E.h>0&&v.push(E)}if(v.reduce((y,E)=>y+E.w*E.h,0)>o.w*o.h*.6)return;const p=y=>({...y,x:y.x-s.x,y:y.y-s.y}),m=[Ph(p(o),c),...v.map(y=>{const E=e.some(_=>Math.abs(_.w-_.h)<4&&(typeof _.r=="number"?_.r:_.r[0])>_.w*.4&&Math.abs(_.x+_.w/2-y.x-y.w/2)<4&&Math.abs(_.y+_.h/2-y.y-y.h/2)<6&&y.w<_.w+14)?y.w/2:6;return Ph(p(y),[E,E,E,E])})].join("");r.push({op:s,box:o,h,outline:m,key:`${s.live?s.live.currentSrc:s.src} ${Math.round(s.x)} ${Math.round(s.w)} ${Math.round(s.h)}`})}),r}class fv{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=l0}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,r=document.createElement(i?"video":"img"),s=document.createElement("div"),a={frame:s,own:r,twin:e,seen:0,ready:!1},{size:o,position:l}=t.fit;if(r.style.objectFit=/cover|contain/.exec(o)?.[0]??(o.startsWith("100%")?"fill":"none"),r.style.objectPosition=l,i){const h=r;Object.assign(h,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),h.addEventListener("loadeddata",()=>a.ready=!0)}else r.addEventListener("load",()=>a.ready=!0),r.src=t.src;return s.append(r),this.room.append(s),a}draw({scan:e,path:t,scroll:i,open:r}){const s=performance.now(),a=Math.min(50,s-this.last);if(this.last=s,e!==this.of||s-this.looked>700){this.of=e,this.looked=s,this.twins=r>.98?pv(e,this.pictures):this.twins;const l=new Set(this.twins.map(h=>h.key));for(const[h,u]of this.prints)l.has(h)||this.drop(h,u)}let o=0;for(const l of this.twins){const{op:h,box:u,h:c,key:d}=l,f=u.y+u.h>i+t.top&&u.y<i+t.bottom;let g=this.prints.get(d);const v=!!h.live;if(v&&f&&o++,!f||v&&o>hv){g&&(g.frame.style.visibility="hidden",g.seen=0,v&&g.own.pause());continue}g||this.prints.set(d,g=this.make(l));const{style:p}=g.frame;(g.twin.outline!==l.outline||!p.clipPath)&&(p.width=`${h.w}px`,p.height=`${h.h}px`,p.clipPath=`path(evenodd, "${l.outline}")`),g.twin=l;const m=g.own;v&&!this.still&&m.paused&&m.play().catch(()=>{}),g.seen=g.ready&&r>.98?Math.min(1,g.seen+a/260):r<1?Math.max(0,g.seen-a/120):g.seen,p.opacity=(g.seen*h.alpha).toFixed(3),p.visibility=g.seen>0?"visible":"hidden";const[y,E]=[Math.max(h.y,i+t.top-60),Math.min(h.y+h.h,i+t.bottom+60)],_=(b,M)=>t.project(b-e.width/2,M-i,c);p.transform=Ql(h.w,y-h.y,E-y,[_(h.x,y),_(h.x+h.w,y),_(h.x+h.w,E),_(h.x,E)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const Ia=32,mv=n=>-10-n,Lh=8,gv=.15,vv=34,xv=.17,_v=220;function yv(...n){const e=[];for(const{position:t,seeds:i,spins:r}of n)for(let s=0;s*3<t.length;s++){const a=-10-i[s*3+2];if(a<0)continue;const o=e[a]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,h,u]=[t[s*3],t[s*3+1],t[s*3+2]],[c,d,f,g]=[r[s*4],r[s*4+1],r[s*4+2],r[s*4+3]],v=g>5e5,p=g!==0&&!v,m=p?Math.hypot(l-c,h-d):0,[y,E]=p?[c,d]:[l,h];o.x0=Math.min(o.x0,y-m),o.x1=Math.max(o.x1,y+m),o.y0=Math.min(o.y0,E-m),o.y1=Math.max(o.y1,E+m),o.h=Math.max(o.h,u+(v?Math.max(0,f):0))}return e}const Mv=(n,e)=>Math.max(n.x0-e.x1,e.x0-n.x1,n.y0-e.y1,e.y0-n.y1),cs=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},wv=240,us=10;class bv{shown=new Float32Array(Ia).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Ia),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,r){const s=(e.y1-e.y0)/2,a={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const h of[e.x0,e.x1])for(const u of[t-s,t+s])for(const c of[0,e.h]){const d=i.project(h,u,c);a.x0=Math.min(a.x0,d.x),a.x1=Math.max(a.x1,d.x),a.y0=Math.min(a.y0,d.y),a.y1=Math.max(a.y1,d.y)}const o=Math.min(a.x0,r.width-a.x1);let l=cs(0,r.height*xv,a.y1);for(const h of this.taken){const u=h.y1-h.y0>100?r.height*gv:vv;l=Math.min(l,cs(Lh,Lh+u,Mv(a,h)))}return l*=r.width>=1024?cs(-30,4,o):cs(-2,10,o),{box:a,free:l}}plan(e,t,i){const{yaw:r,pitch:s}=e;e.yaw=e.pitch=0,e.bend(1);const a=e.top-300;this.stays=this.bounds.map(o=>{const l=[];for(let u=a;u<=e.bottom+300;u+=us){const c=this.at(o,u,e,t);l.push(c.box.y1>0&&c.box.y0<t.height?c.free:0)}let h=[0,0];for(let u=0;u<l.length;u++){let c=u;for(;l[c]>.3;)c++;c-u>h[1]-h[0]&&(h=[u,c]),u=c}if((h[1]-h[0])*us<wv)return[0,0];for(;h[0]>0&&l[h[0]]>0&&l[h[0]-1]<=l[h[0]];)h[0]--;for(;h[1]<l.length-1&&l[h[1]]>0&&l[h[1]+1]<=l[h[1]];)h[1]++;return[a+h[0]*us,a+h[1]*us]}),Object.assign(e,{yaw:r,pitch:s}),e.bend(i)}update(e,t,i,r,s){this.stays.length!==this.bounds.length&&this.plan(e,i,r);const a=this.fresh?1:1-Math.exp(-s/_v);this.fresh=!1,this.bounds.forEach((o,l)=>{const h=(o.y0+o.y1)/2-t,[u,c]=this.stays[l];if(h<=u||h>=c){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:f}=this.at(o,h,e,i);this.boxes[l]=d;const g=this.wire.some(v=>v.x>d.x0-10&&v.x<d.x1+10&&v.y>d.y0-10&&v.y<d.y1+10);this.shown[l]=Math.min(f,this.shown[l]+((g?0:f)-this.shown[l])*a)})}}function Oa(n,e){return n.setAttribute("act",new pt(new Float32Array(n.attributes.position.count).fill(-1),1)),n.userData.runs=e,n}function Sv(n,e){const t=n.attributes.act;t.array.fill(-1);for(const{of:i,from:r,to:s}of n.userData.runs)t.array.fill(e(i),r,s);t.needsUpdate=!0}class Nh{position=[];uv=[];shade=[];seed=[];runs=[];vertex(e,t,i,r,s,a,o,l){this.position.push(e,t,i),this.uv.push(r,s),this.shade.push(a,o),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new Nt;return e.setAttribute("position",new pt(new Float32Array(this.position),3)),e.setAttribute("uv",new pt(new Float32Array(this.uv),2)),e.setAttribute("shade",new pt(new Float32Array(this.shade),2)),e.setAttribute("seed",new pt(new Float32Array(this.seed),3)),Oa(e,this.runs)}}class Uh{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;runs=[];thing(e,t){this.seed=[e,t,mv(this.things++)]}segment(e,t,i=1){const r=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let s=0;s<r;s++)for(const a of[s/r,(s+1)/r])this.position.push(e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let r=0;r+1<e.length;r++)this.segment(e[r],e[r+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Nt;return e.setAttribute("position",new pt(new Float32Array(this.position),3)),e.setAttribute("alpha",new pt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new pt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new pt(new Float32Array(this.spins),4)),Oa(e,this.runs)}}const Ev=(n,e)=>.44+.2*e-.18*n;function Tv(n,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let a=0;a<=i&&i;a++){const o=a/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const r=n.h-2*e,s=Math.max(1,Math.ceil(r/20));if(r>.01)for(let a=1;a<=s;a++)t.push({y:e+r*a/s,inset:0});for(let a=1;a<=i;a++){const o=a/i*(Math.PI/2);t.push({y:n.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function Dh(n,e,t,i,r){const s=[t.cy,t.delay,r],a=[s[0],s[1],-1],o=Tv(t,t.r),[l,h]=[n.position.length/3,e.position.length/3],u=t.x-i,c=u+t.w,{top:d,base:f}=t,g=t.x+t.w/2,v=t.y+t.h/2,p=[...o.map(({y:E,inset:_})=>[c-_,t.y+E]),...o.toReversed().map(({y:E,inset:_})=>[u+_,t.y+E])];for(let E=0;E+1<o.length;E++){const _=o[E],b=o[E+1],M=[[u+_.inset,t.y+_.y],[u+b.inset,t.y+b.y],[c-b.inset,t.y+b.y],[c-_.inset,t.y+_.y]];for(const S of[0,1,2,0,2,3])n.vertex(M[S][0],M[S][1],d,M[S][0],M[S][1],1,1,s)}for(let E=0;E<p.length;E++){const[_,b]=p[E],[M,S]=p[(E+1)%p.length],x=Math.hypot(M-_,S-b);if(x<.01)continue;const T=Ev((S-b)/x,-(M-_)/x),L=F=>F+Math.sign(g-i-F)*Math.min(3,Math.abs(g-i-F)),U=F=>F+Math.sign(v-F)*Math.min(3,Math.abs(v-F)),D=[[_,b,d],[_,b,f],[M,S,f],[M,S,d]];for(const F of[0,1,2,0,2,3]){const[P,I,z]=D[F];n.vertex(P,I,z,L(P),U(I),T*(z===f?.72:1),1,z===f?a:s)}}e.seed=s;const m=t.top-t.base>5,y=(E,_)=>e.path(p.map(([b,M])=>[b,M,E]),!0,_);if(y(d,m?.42:.3),m){e.seed=a,y(f,.2),e.seed=s;for(const E of[u+t.r*.3,c-t.r*.3])e.segment([E,t.y+t.h-t.r*.3,f],[E,t.y+t.h-t.r*.3,d],.3)}n.runs.push({of:t,from:l,to:n.position.length/3}),e.runs.push({of:t,from:h,to:e.position.length/3})}const Fa=9,Av=.16;function Ih(n,e){const t=n.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*Av)+2:2})).sort((o,l)=>l.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,l)=>o+(l.cut.op.w+l.pad*2)*(l.cut.op.h+l.pad*2),0))*1.3));let[r,s,a]=[1,1,0];for(const o of t){const[l,h]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];r+l+1>i&&r>1&&([r,s,a]=[1,s+a+1,0]),[o.x,o.y]=[r,s],r+=l+1,a=Math.max(a,h)}return{items:t,w:Math.ceil(i),h:Math.ceil(s+a+1)}}function Oh(n,e,t,i){const r=[],s=[],a=[],o=[],l=[],h=[];for(let c=-1;c<Fa;c++){const d=c<0?-1:(c+1)/Fa;for(const{cut:f,x:g,y:v,pad:p}of n.items){const{op:m}=f,y=f.low;if(f.lift<2.6&&!y&&c>=0&&c%3!==2||y&&c>=0&&c<Fa-1)continue;const[E,_]=[m.x-p-e,m.x+m.w+p-e],b=m.h+p*2,M=Math.max(1,Math.ceil(b/22)),S=f.on?.top??0,x=t(f),T=s.length/3;for(let L=0;L<M;L++){const[U,D]=[b*L/M,b*(L+1)/M];for(const[F,P]of[[0,U],[0,D],[1,D],[0,U],[1,D],[1,U]])s.push(F?_:E,m.y-p+P,f.lift),a.push((g+(F?m.w+p*2:0))/n.w,(v+P)/n.h),o.push(f.cy,f.delay,x),l.push(S,y?c<0?-2:2:d),i&&r.push(...i(f))}h.push({of:m,from:T,to:s.length/3})}}const u=new Nt;return u.setAttribute("position",new pt(new Float32Array(s),3)),u.setAttribute("uv",new pt(new Float32Array(a),2)),u.setAttribute("seed",new pt(new Float32Array(o),3)),u.setAttribute("slab",new pt(new Float32Array(l),2)),i&&u.setAttribute("span",new pt(new Float32Array(r),4)),Oa(u,h)}const jt=121,Rn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),ka=n=>n*n*(3-2*n);class Rv{table=new Float32Array(jt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(jt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,r=i*(1-1/t.near),s=i*(1-1/t.far),a=_=>t.lean*(1-ka(Rn(_)));let o=0;const l=400;for(let _=0;_<l;_++)o+=Math.sin(a((_+.5)/l))/l;const h=(r-s)/o;let u=-e.height/2*(1-r/i),c=r;const d=h/l,f=e.height*(.5-t.anchor);let g=-1,v=-1;for(let _=0;_<l*3&&v<0;_++){const b=a((_+.5)/l);u+=Math.cos(b)*d,c-=Math.sin(b)*d;const M=u*i/(i-c);g<0&&M>=f&&(g=(_+1)*d,this.rest={y:u,z:c}),M>=e.height/2&&(v=(_+1)*d)}v<0&&(v=l*3*d),this.bottom=g,this.top=g-v;const p=Math.min(this.top-160,-e.height*.7),m=Math.max(this.bottom+320,e.height*.7);this.start=p,this.step=(m-p)/(jt-1);for(let _=0;_<jt;_++)this.lean[_]=a((g-(p+_*this.step))/h);this.bend(1);const{yaw:y,pitch:E}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:y,pitch:E}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:r}=this,s=i*(jt-1),a=c=>{const d=c*i/s;return this.lean[c]*ka(Rn(e*1.35-d*.35))},o=ka(Rn(e)),l=Math.round(-r/i),h=l*i+r,u=a(l);t[l*3]=this.rest.y*o-Math.cos(u)*h,t[l*3+1]=this.rest.z*o+Math.sin(u)*h,t[l*3+2]=u;for(const c of[1,-1])for(let d=l+c;d>=0&&d<jt;d+=c){const f=a(d),g=(f+t[(d-c)*3+2])/2;t[d*3]=t[(d-c)*3]-Math.cos(g)*i*c,t[d*3+1]=t[(d-c)*3+1]+Math.sin(g)*i*c,t[d*3+2]=f}}project(e,t,i=0){const r=(t-this.start)/this.step,s=Math.min(jt-2,Math.max(0,Math.floor(r))),a=r-s,o=this.table,l=o[s*3+2]+(o[s*3+5]-o[s*3+2])*Rn(a),h=o[s*3]+(o[s*3+3]-o[s*3])*a+Math.sin(l)*i;let u=o[s*3+1]+(o[s*3+4]-o[s*3+1])*a+Math.cos(l)*i;const c=e*Math.cos(this.yaw)+u*Math.sin(this.yaw);u=-e*Math.sin(this.yaw)+u*Math.cos(this.yaw);const d=h*Math.cos(this.pitch)-u*Math.sin(this.pitch);u=h*Math.sin(this.pitch)+u*Math.cos(this.pitch);const f=this.distance,g=f/Math.max(1,f-u);return{x:this.view.width/2+c*g,y:this.view.height/2-d*g,scale:g}}unproject(e,t,i=0){let r=0,s=0;for(let a=0;a<3;a++){let o=this.start,l=this.start+this.step*(jt-1);for(let c=0;c<24;c++)s=(o+l)/2,this.project(r,s,i).y<t?o=s:l=s;const h=this.project(0,s,i),u=(this.project(100,s,i).x-h.x)/100;r=(e-h.x)/(u||1)}return{x:r,s}}}function Fh(n,e){const t=n.width>=768,i=t?Math.min(1.75,Math.max(.74,n.width*.86/e)):1.12;return{lean:(t?69+5*Rn((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*Rn((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Ba=6,Ui=`
  #define HOVER 2.2
  #define HOVERS ${Ba}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${jt}];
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
    float at = clamp((s - uStart) / uStep, 0.0, ${(jt-1).toFixed(1)});
    int i = min(int(at), ${jt-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(jt-2).toFixed(1)}));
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
`,Cv=`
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
`,ds=`${Ui}${Ga}${za}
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
`,kh=`
  // Light from above and behind: it pools where the sheet turns up towards it.
  vec3 lit(vec3 page, float lean, float pale) {
    float light = exp(-pow((lean - 0.52) / 0.36, 2.0));
    vec3 there = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    return mix(page, mix(there, page * (0.9 + 0.09 * light), pale), uOpen);
  }
`,ps=`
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
  ${Yi}${kh}${Va}${Cn}${Ha}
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
  ${Yi}${kh}${Cn}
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
`,Bh=`${Ui}${Ga}${za}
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
`,zh=`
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
  ${Yi}${Va}${Cn}${Ha}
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
`,Hh=`${Ui}${Cv}${Ga}${za}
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
`,Gh=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Yi}${Va}${Cn}${Ha}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,fs=12,Pv=26,Lv=`${Ui}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,Nv=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${fs}];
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
    for (int i = 0; i < ${fs}; i++) {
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
`,Vh=`${Ui}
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
`,Wh=`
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
  ${Yi}${Cn}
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
`,Uv=`${Ui}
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
`,Dv=`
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
  ${Yi}${Cn}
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
`,Iv=`${Ui}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,Ov=`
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
`,Pn=Math.PI*2,Ki=(n,e)=>Array.from({length:n},(t,i)=>e(i));class Fv{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,r=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,r),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const r=this.size;return[this.at[0]+e*r*this.mirror,this.at[1]+t*r,i*r]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(r=>this.to(r)),t,i)}box(e,t,i,r,s,a,o=.5){const l=c=>[[e-r/2,t-s/2,c],[e+r/2,t-s/2,c],[e+r/2,t+s/2,c],[e-r/2,t+s/2,c]],[h,u]=[l(i),l(i+a)];this.poly(h,!0,o*.7),this.poly(u,!0,o),h.forEach((c,d)=>this.line(c,u[d],o))}circle(e,t,i,r,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*r,t+Math.sin(l/s*6.28318)*r,i]),!0,a)}disc(e,t,i,r,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*r,t,i+Math.sin(l/s*6.28318)*r]),!0,a)}label(e,t,i,r,s=0){const[a,o,l]=this.to([t,i,r]);this.labels.push({text:e,x:a,y:o,h:l,align:s*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,r,s){this.still(),this.line([t,i,r],[t,i,s],.35);for(const a of[r,s])this.line([t-4,i,a],[t+4,i,a],.35);this.label(e,t+8,i,(r+s)/2,1)}}function kv(n,e,t=5){return n.flatMap(([i,r],s)=>{const[a,o]=n[(s+n.length-1)%n.length],[l,h]=n[(s+1)%n.length],u=Math.hypot(a-i,o-r),c=Math.hypot(l-i,h-r),d=Math.min(e,u/2)/u,f=Math.min(e,c/2)/c;return Ki(t+1,g=>{const v=g/t,p=1-v;return[i+(a-i)*d*p*p+(l-i)*f*v*v,r+(o-r)*d*p*p+(h-r)*f*v*v]})})}const Bv=(n,e)=>Ki(n,t=>[Math.cos((t+.5)/n*Pn)*e,Math.sin((t+.5)/n*Pn)*e]);function Xh(n){const e=(i,r,s)=>{for(let a=0;a<r;a++){const o=a/r*6.28318+.3;n.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,s,18,.55)}};n.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),n.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(r,s)=>{const a=-.9+s/15*1.8;return[Math.cos(a)*i,0,74+Math.sin(a)*i]});n.poly([...t(76),...t(84).reverse()],!0,.55),n.line([0,0,0],[0,0,10],.5),n.circle(0,0,0,26,24,.4)}function jh(n){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?n.box(i,0,22+t*15,12,12,12,.6):n.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}n.box(0,0,0,200,40,6,.45),n.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])n.line([e,6,78],[e,6,86],.4)}function qh(n){n.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,r]=[Math.cos(t),Math.sin(t)],s=76-e*5;for(let a=0;a<6;a++){const o=kv(Bv(4,s*(1-a*.15)),24*(1-a*.12),7);n.poly(o.map(([l,h])=>[l*i-h*r,l*r+h*i,10+e*27]),!0,a?.34-a*.035:.9)}}}function $h(n,e,t){for(let i=0;i<4;i++)n.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const r=i/12*6.28318;n.line([e+Math.cos(r)*30,t+Math.sin(r)*30,0],[e+Math.cos(r)*30,t+Math.sin(r)*30,72],.22)}}function Yh(n){n.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,r=Math.sqrt(1-i*i),s=t*2.39996,a=[Math.cos(s)*r,Math.sin(s)*r,i],o=h=>[a[0]*h,a[1]*h,98+a[2]*h],l=62+7*Math.sin(t*1.7);n.line(o(30),o(l),.2),n.line(o(l),o(l+3.5),1)}n.poly(Ki(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function zv(n,e,t,i){n.seed=[-9999,0,-1];const r=-1400,s=e.height+1400;for(const a of[-1,1]){for(let o=0;o<=e.height;o+=50){const l=o%500===0?13:o%100===0?7:4;n.segment([a*(t+5),o,0],[a*(t+5+l),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,l)=>{let h=r+l*170;for(;h<s;){const u=520+(h*7+l*131)%460;n.segment([a*(t+o),h,0],[a*(t+o),Math.min(s,h+u),0],.15-l*.025),h+=u+180+h*3%160}});for(let o=r;o<s;o+=100)n.segment([a*(t+34),o,0],[a*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function Kh(n){n.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;n.poly(Ki(56,i=>{const r=i/56*Pn;return[Math.cos(r)*70,Math.sin(r)*70*Math.cos(t),82+Math.sin(r)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function Zh(n){n.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;n.poly(Ki(46,i=>{const r=(i/45-.5)*150,s=Math.exp(-((r/40)**2))*(46+30*Math.sin(r/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(r/7+e);return[r,t,12+Math.max(0,s)]}),!1,e===15?.95:.3+.02*e)}}function Hv(n,e,t){const i="http://www.w3.org/2000/svg";let r=[];const s=document.createElementNS(i,"svg");if(s.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const g=document.createElementNS(i,"path");g.setAttribute("d",e),s.append(g),document.body.append(s),r=[g]}else{const g=t.querySelector(e);r=[...(g?.closest("svg")??g?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const a=[];for(const g of r.slice(0,24)){const v=g.getTotalLength();if(!v)continue;const p=Math.min(260,Math.max(24,Math.round(v/2))),m=v/p;let y=[];for(let E=0;E<=p;E++){const _=g.getPointAtLength(E*m),b=y[y.length-1];b&&Math.hypot(_.x-b[0],_.y-b[1])>m*1.6&&(a.push(y),y=[]),y.push([_.x,_.y])}a.push(y)}s.remove();const o=a.flat();if(!o.length)return;const[l,h]=[Math.min(...o.map(g=>g[0])),Math.max(...o.map(g=>g[0]))],[u,c]=[Math.min(...o.map(g=>g[1])),Math.max(...o.map(g=>g[1]))],d=112/Math.max(h-l,c-u,.001);n.swaying(.5,66);const f=11;for(let g=0;g<f;g++){const v=(g/(f-1)-.5)*40,p=g===0||g===f-1?.85:.26;for(const m of a)m.length>2&&n.poly(m.map(([y,E])=>[(y-(l+h)/2)*d,v,(c-E)*d+14]),!0,p)}}function Qh(n){n.turning(.3,40);const e=72,t=(i,r)=>{const s=i/e*Pn*1.6+r*Math.PI;return[Math.cos(s)*34,Math.sin(s)*34,8+i/e*158]};for(const i of[0,1])n.poly(Ki(e+1,r=>t(r,i)),!1,.9);for(let i=2;i<e;i+=4)n.line(t(i,0),t(i,1),.3)}function Jh(n){n.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Pn;n.poly(Ki(150,i=>{const r=i/150*Pn,s=46+18*Math.cos(3*r)+7*Math.cos(t);return[Math.cos(2*r)*s,Math.sin(2*r)*s,62+30*Math.sin(3*r)+7*Math.sin(t)]}),!0,e?.3:.9)}}const ec=n=>{$h(n,-30,0),$h(n,44,-26)},Gv={layers:qh,burst:Yh,blossom:Xh,pixels:jh,rings:Kh,wave:Zh,drums:ec,helix:Qh,knot:Jh};function Vv(n,e,t,i){const r=e.width/2+e.gutter,s=r+(t?74:190);n.spin=[0,0,0,0],zv(n,e,r,t);const a=new Fv(n,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:u,at:c,side:d,from:f},g)=>{const v=e.find(c);if(!v)return void e.remarks.push(`shape "${u}": nothing matches ${c}`);const p=d==="left"||!d&&g%2===0?-1:1;a.place(p*s,v.y+Math.min(v.h/2,260),p,p>0?.3:0),u==="logo"?Hv(a,f??"header svg",document):Gv[u]?.(a)}),a.labels;const o=[qh,Xh,Kh,ec,Jh],l=[Yh,Zh,Qh,jh],h=(u,c,d,f)=>{const g=e.height-160-d,v=Math.min(u.length,Math.floor(g/f)+1),p=Math.max(f,g/Math.max(1,u.length-.5));for(let m=0;m<v;m++){let y=d+m*p;for(;e.notes.some(E=>E.side===c&&y>E.y-90&&y<E.y+210)&&y<e.height;)y+=30;if(m&&y>e.height-100)break;a.place(c*s,y,c,c>0?.3:0),u[m](a)}};return h(o,1,460,t?900:720),h(l,-1,900,t?1100:860),a.labels}const tc=1500,Wv=800,wi=6,ms=2,ic=2,Xv=4,jv=60,qv=40,$v=14e5;let nc=0;const rc=new WeakMap,ir=n=>rc.get(n)??(rc.set(n,++nc),nc),Yv=n=>!!n.blend||!!n.group;class Kv{constructor(e,t,i,r){this.renderer=e,this.pictures=t,this.view=i,this.quiet=r,this.films=new j0(t)}renderer;pictures;view;quiet;all=[];films;density=ms;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:r}=this.view();for(const s of xi(e.ops.filter(a=>!a.mover?.again)))t.size>=qv||s.w*s.h>i*r*1.5||!this.films.moves(s)||s.live&&!hs(s.live)||t.set(s,{bare:!this.films.solid(s)});return t}build(e,t,i,r,s){const a=new Map(this.all.map(u=>[u.key,u]));this.all=[];const o=e.width/2,l=new Set(e.solids),h=new Set(e.cuts.map(u=>u.op));e.ops.forEach((u,c)=>{const{mover:d}=u,f=(b,M)=>e.ops.slice(c+1).filter(S=>!S.mover&&!r.has(S)&&!Yv(S)&&S.alpha>.02&&!h.has(S)&&Ni(S,b)&&!e.solids.some(x=>x!==M&&x.top>(M?.top??0)&&S.x>=x.x-1&&S.y>=x.y-1&&S.x+S.w<=x.x+x.w+1&&S.y+S.h<=x.y+x.h+1));if(!d){if(!r.has(u))return;const b=hc(u),M=s.get(u)??e.solids.reduce((T,L)=>L.top>(T?.top??0)&&lc(L,b)?L:T,null),S=this.film(a,u,null,M,t,o,e.width),x=S?f(S,M):[];x.length&&this.add(a,null,M,S,x,void 0,t,o,i);return}let g=d.on;for(;g&&!l.has(g);)g=g.on;const v=Math.max(0,d.box.x),p={...d.box,x:v,w:Math.min(e.width,d.box.x+d.box.w)-v};if(p.w<ic||p.h<ic)return;const{ride:m}=d;m&&(m.cuts=m.cuts.filter(b=>!r.has(b.op)));const y=new Set(m?.cuts.filter(b=>b.op.kind==="text").map(b=>b.op));if(this.add(a,d,g,p,d.ops.filter(b=>!r.get(b)?.bare&&!y.has(b)),d.masks,t,o,i),d.ops.forEach((b,M)=>{if(!r.has(b))return;const S=m?.solids.reduce((T,L)=>L.top>(T?.top??0)&&lc(L,hc(b))?L:T,null)??null,x=this.film(a,b,d,S??g,t,o,e.width,S)?d.ops.slice(M+1).filter(T=>!r.has(T)&&!y.has(T)&&T.alpha>.02&&Ni(T,b)):[];x.length&&this.add(a,null,S??g,p,x,d.masks,t,o,i,d,S)}),m&&e.ops.slice(c+1).some(b=>b.mover?.ride?.window===m.window))return;const E=f(p,g),_=m?e.ops.reduce((b,{mover:M})=>(M?.ride?.window===m.window?M.ride.solids:[]).reduce((S,x)=>x.top>(S?.top??0)?x:S,b),null):null;E.length&&this.add(a,null,_?{..._,link:-1}:g,p,E,void 0,t,o,i)});for(const u of a.values())this.drop(u);return this.all.flatMap(u=>u.chunks.flatMap(c=>[c.mesh,...c.up]))}add(e,t,i,r,s,a,o,l,h,u=t,c=null){if(!s.length)return;const d=t?.again,f=u&&!d?{x:Math.min(...s.map(x=>x.x)),y:Math.min(...s.map(x=>x.y)),r:Math.max(...s.map(x=>x.x+x.w)),b:Math.max(...s.map(x=>x.y+x.h))}:{x:r.x,y:r.y,r:r.x+r.w,b:r.y+r.h};u&&!d&&([f.r,f.b]=[Math.min(f.r,f.x+14e3),Math.min(f.b,f.y+6e3)]);const g=t?.ride,v=`${g?`rides ${ir(u.element)} ${g.solids.length} ${g.cuts.length}`:t?"on":u?`along ${ir(u.element)}`:"over"} ${Object.values(r)} ${JSON.stringify(a??0)} ${d?`part ${ir(t.element)}`:h(s)}`,p=e.get(v);e.delete(v);const m={key:v,mover:t,rides:u,film:null,foot:c,box:r,ops:s,chunks:[],fade:p?.fade??null,stale:p?.stale??!1,next:p?.next??0,news:p?.news??0};p&&(p.fade=null),!m.fade&&a?.length&&(m.fade=this.fade(r,a));const y={...o,uBox:{value:new rt(r.x-l,r.y,r.w,r.h)},uStand:{value:new rt(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...sc(u,l),uFade:{value:m.fade},uFaded:{value:m.fade?1:0},uActOf:{value:-1},uNear:{value:t?3e-5:4e-5}},[E,_]=d?[1,1]:[Math.max(1,Math.ceil((f.r-f.x)/tc)),Math.max(1,Math.ceil((f.b-f.y)/tc))],[b,M]=[(f.r-f.x)/E,(f.b-f.y)/_],S=g?Zv(g.slides,f):Array.from({length:_*E},(x,T)=>({x:f.x+T%E*b,y:f.y+Math.floor(T/E)*M,w:b,h:M}));for(const[x,T]of S.entries()){const L=g?`${Object.values(T)} ${this.density} ${h(s.filter(k=>Ni(k,ac(T))))} ${h(g.cuts.map(k=>k.op).filter(k=>Ni(k,T)))}`:"",U=p?.chunks[x]??(g?[...e.values()].flatMap(k=>k.rides?.ride?.window===g.window?k.chunks:[]).find(k=>k.key===L&&k.map):void 0),D=U?.map??null,F=U?.cuts??null;U&&(U.map=U.cuts=null);const P=new mn({glslVersion:Oi,vertexShader:Vh,fragmentShader:Wh,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...y,uMap:{value:D},uArea:{value:new rt(T.x-l,T.y,T.w,T.h)},uPad:{value:wi}}}),I=new Dt(cc(r,l),P);I.frustumCulled=!1,I.renderOrder=3.5+Math.min(.4,this.all.length*.002);const z={key:L,area:T,map:D,mesh:I,up:[],packed:null,cuts:F};g&&this.raise(z,t,l,S),m.chunks.push(z)}this.all.push(m)}film(e,t,i,r,s,a,o,l=null){const h=(M,S)=>{const[x,T]=[Math.max(M.x,S.x),Math.max(M.y,S.y)];return{x,y:T,w:Math.min(M.x+M.w,S.x+S.w)-x,h:Math.min(M.y+M.h,S.y+S.h)-T}},u=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(M=>!M.turn).reduce(h,{x:t.x,y:t.y,w:t.w,h:t.h}),c=h(i?i.box:u,{x:0,y:-1e6,w:o,h:2e6});if(u.w<8||u.h<8||c.w<8||c.h<8)return null;const d=`plays ${t.live?`film ${ir(t.live)}`:t.src} ${i?ir(i.element):""} ${Object.values(u)} ${Object.values(c)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${r?r.top:0}`,f=e.get(d);e.delete(d);const g=f?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};g.op=t;const v=i?.masks,p={key:d,mover:null,rides:i,film:g,foot:l,box:c,ops:[t],chunks:[],fade:f?.fade??null,stale:!1,next:0,news:0};f&&(f.fade=null),!p.fade&&v?.length&&(p.fade=this.fade(c,v));const m=f?.chunks[0].map??null;f&&(f.chunks[0].map=null);const y=new mn({glslVersion:Oi,vertexShader:Vh,fragmentShader:Wh,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...s,uBox:{value:new rt(c.x-a,c.y,c.w,c.h)},uStand:{value:new rt(r?.top??0,r?.cy??0,r?.delay??0,r?r.link:-1)},...sc(i,a),uFade:{value:p.fade},uFaded:{value:p.fade?1:0},uActOf:{value:-1},uNear:{value:4e-5},uMap:{value:m},uArea:{value:new rt(u.x-a,u.y,u.w,u.h)},uPad:{value:0}}}),E=new Dt(cc(c,a),y);E.frustumCulled=!1,E.renderOrder=3.5+Math.min(.4,this.all.length*.002);const _={key:"",area:u,map:m,mesh:E,up:[],packed:null,cuts:null};p.chunks.push(_);const b=Math.min(ms,Math.max(1,this.films.fine(t)),Math.sqrt($v/(u.w*u.h)));return g.paint=M=>{const S=performance.now(),x=_.map?.image??gs(u,b),T=vs(x,u);T.clearRect(u.x,u.y,u.w,u.h),An(T,M,b,this.pictures),_.map?_.map.needsUpdate=!0:y.uniforms.uMap.value=_.map=this.texture(x,!0),g.ready=!0;const L=performance.now()-S;g.cost=g.cost?g.cost*.7+L*.3:Math.min(L,6)},m||(g.paint(t),t.live?.tagName==="CANVAS"&&(g.ready=!1)),this.all.push(p),c}update(e,t,i){const r=[];let s=!i,a=!1;for(const o of this.all){const{box:l,mover:h,rides:u}=o,c=Math.max(0,e-l.y-l.h,l.y-t);if(c>500){if(c>4e3&&!o.film)for(const g of o.chunks)this.empty(g);for(const g of o.chunks)oc(g,!1);continue}if(h?.again){i&&o.chunks[0].map?o.chunks[0].mesh.visible=!0:this.renew(o);continue}const d=u?.element.isConnected?la(u):null,f=u?.ride?.slides[0]??{x:0,y:0};for(const g of o.chunks){const{area:v,mesh:p}=g,{uniforms:m}=p.material,y=m.uPlace.value;d&&(y.set(d.x,d.y,d.sx,d.sy),m.uAlpha.value=d.alpha,o.foot&&(m.uStand.value.x=Dl(o.foot,u)));const E={x:f.x+(v.x-f.x)*y.z+y.x,y:f.y+(v.y-f.y)*y.w+y.y,w:v.w*y.z,h:v.h*y.w},_=m.uAlpha.value<.004,b=S=>!(_&&!S)&&E.x<l.x+l.w+S&&E.x+E.w>l.x-S&&E.y<l.y+l.h+S&&E.y+E.h>l.y-S;if(o.film){o.stale&&o.film.time<0&&o.film.paint(o.film.op),p.visible=!!g.map&&b(0),b(0)&&!c&&r.push(o.film);continue}const M=!g.map||o.stale;M&&b(400)&&(b(0)||!a)?(a=!0,this.paint(o,g)):M&&s&&u?.slides&&(s=!1,this.paint(o,g)),oc(g,!!g.map&&b(0))}o.stale=!1}!i&&r.length&&this.films.update(r,performance.now())}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const r=performance.now();if(r<e.next||!t.element.isConnected||i.map&&(e.news>jv||!Cg(t.element)))return;const{ops:s,x:a,y:o}=t.again();if(s.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(s,400,()=>{}).then(()=>Bl(t.element)),e.next=r+30,i.map))return Bl(t.element);const{box:l,at:h}=t,u={x:l.x-wi,y:l.y-wi,w:l.w+wi*2,h:l.h+wi*2},c=Math.min(ms,4096/u.w,4096/u.h),d=i.map?.image??gs(u,c),f=vs(d,u);f.clearRect(u.x,u.y,u.w,u.h),f.translate(h.x-a,h.y-o),Ca(f,s,c,this.pictures),i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(d,!0),i.mesh.visible=!0;const g=performance.now();e.next=Math.max(e.next,g+(g-r)*Xv-14)}assign(e){for(const{mover:t,rides:i,ops:r,chunks:s}of this.all){const a=e((t??i)?.element??r[0]?.element);for(const{mesh:o}of s)o.material.uniforms.uActOf.value=a}}late(e){for(const t of this.all)xi(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=ac(t.area),r=Math.min(e.rides?.slides?this.density:ms,4096/i.w,4096/i.h),s=gs(i,r),a=vs(s,i);if(Ca(a,e.ops.filter(l=>Ni(l,i)),r,this.pictures),t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const o=document.createElement("canvas");Rh(o,t.packed,this.density,this.pictures),t.cuts=this.texture(o);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,r){const s=t.ride,{area:a,mesh:o,cuts:l}=e,h=m=>r.findIndex(y=>m.x+m.w/2<y.x+y.w&&m.y+m.h/2<y.y+y.h)===r.indexOf(a),u=s.solids.filter(h),c=s.cuts.filter(m=>h(m.op)),d=Qv(s.ground),f={...o.material.uniforms,uSolid:o.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new rt(1,0,1,0)},uCuts:{value:l}},g=m=>[m.x-i,m.y,m.x+m.w-i,m.y+m.h],v=m=>g(Ul(m)),p=(m,y,E,_,b,M={},S={},x=!1)=>{y&&m.setAttribute("span",new pt(new Float32Array(y.flat()),4));const T=new mn({glslVersion:Oi,vertexShader:E,fragmentShader:_,uniforms:{...f,...S},defines:{RIDE:""},side:2,...M}),L=x?new zo(m,T):new Dt(m,T);L.frustumCulled=!1,L.renderOrder=b,L.visible=!1,e.up.push(L)};if(u.length){const[m,y]=[new Nh,new Uh],[E,_]=[[],[]];for(const b of u){Dh(m,y,b,i,b.link);const M=v(b);for(;E.length<m.position.length/3;)E.push(M);for(;_.length<y.position.length/3;)_.push(M)}p(m.geometry(),E,ds,ps,3.45),p(m.geometry(),E,ds,ps,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilZPass:7682},{uShadow:{value:1}}),p(y.geometry(),_,Hh,Gh,5,{transparent:!0,depthWrite:!1},{},!0)}if(c.length){e.packed=Ih(c,Math.min(2e3,3600/this.density));const m=Oh(e.packed,i,y=>y.on&&y.on.link>=0?y.on.link:y.link,y=>y.on?.ride?v(y.on):g(y.op));p(m,null,Bh,zh,4,{transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),r=gs(e,i),s={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return An(vs(r,e),s,i,this.pictures),this.texture(r)}texture(e,t=!1){const i=new Go(e);return i.generateMipmaps=!0,i.minFilter=1008,i.magFilter=1006,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:r}of[t.mesh,...t.up])i.dispose(),r.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function sc(n,e){const t=n?.ride?.slides[0];return{uPlace:{value:new rt(0,0,1,1)},uOrigin:{value:new et(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const ac=({x:n,y:e,w:t,h:i})=>({x:n-wi,y:e-wi,w:t+wi*2,h:i+wi*2});function oc({mesh:n,up:e},t){n.visible=t;for(const i of e)i.visible=t}const lc=(n,e)=>e.x>n.x-2&&e.y>n.y-2&&e.x+e.w<n.x+n.w+2&&e.y+e.h<n.y+n.h+2;function Zv(n,e){const t=e.b-e.y>e.r-e.x&&n.length>1&&Math.abs(n[1].x-n[0].x)<24,[i,r]=t?[e.y,e.b]:[e.x,e.r],s=n.map(o=>t?[o.y,o.y+o.h]:[o.x,o.x+o.w]).sort((o,l)=>o[0]-l[0]),a=[i];return s.forEach(([,o],l)=>{const h=s[l+1],u=a[a.length-1];h&&h[0]>=o-1&&h[1]-u>Wv&&o<r&&a.push((o+h[0])/2)}),a.push(r),a.slice(1).map((o,l)=>t?{x:e.x,y:a[l],w:e.r-e.x,h:o-a[l]}:{x:a[l],y:e.y,w:o-a[l],h:e.b-e.y})}function Qv(n){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=n,e.fillRect(0,0,1,1);const[t,i,r]=[...e.getImageData(0,0,1,1).data].map(s=>s/255);return{color:new it().setRGB(t,i,r),light:t*.3+i*.59+r*.11}}function hc(n){return n.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,r]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:r,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-r}},n)}function gs(n,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(n.w*e)),height:Math.max(1,Math.round(n.h*e))})}function vs(n,e){const t=n.getContext("2d");return $i(t),t.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),t.translate(-e.x,-e.y),t}function cc(n,e){const t=Math.max(1,Math.ceil(n.h/16)),[i,r]=[n.x-e,n.x+n.w-e],s=new Float32Array(t*18);for(let o=0;o<t;o++){const[l,h]=[n.y+n.h*o/t,n.y+n.h*(o+1)/t];s.set([i,l,0,i,h,0,r,h,0,i,l,0,r,h,0,r,l,0],o*18)}const a=new Nt;return a.setAttribute("position",new pt(s,3)),a}const ja=4,Jv=1450,ex=1e3,tx=85,ix=170,nx=7,qa=1600,$a=15,rx=520,sx=260,Ya={link:-1,solid:null},ax=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,ox=n=>1-Math.pow(1-Math.pow(n,1.35),2.6);class lx{constructor(e,t,i,r,s,a,o){this.canvas=e,this.settings=t,this.scroller=i,this.pages=r,this.pictures=s,this.reduced=a,this.acts=o,this.renderer=new ag({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Un,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new Kv(this.renderer,s,()=>this.view,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new et},uHover:{value:Array.from({length:Ba},()=>new et(-7,0))},uScreen:{value:new et(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new J},uWide:{value:0},uClean:{value:null},uCleaned:{value:0},...o.uniforms}}canvas;settings;scroller;pages;pictures;reduced;acts;scan;path;open=0;hit=Ya;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new Gc;root=new Fn;camera=new Wt;view={width:1,height:1};shared;labels=[];things=new bv;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";standing=[];prints=[];widened={from:0,at:-1e4};onAct=()=>{};dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),mh(document,1500)]),P0(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(xi(t.ops),qa,this.late);const i=await Jl(qa);return this.dead||((i||xi(t.ops).some(r=>r.kind==="image"&&r.src&&!r.src.startsWith("data:")&&(e.seeThrough(r.src)||e.ground(r.src))))&&(t=this.pages.read(this.scroller,e)??t),await e.load(xi(t.ops),qa,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){const i=this.acts.all.length?90:700;let r=this.read();if(await Jl(i)){if(t())return null;r=this.read()}return!r||this.dead?!1:!e&&uc(r)===this.signature?(this.scan.links=r.links,this.follow(r),this.frames=Yl(r),this.scan.ops.forEach((s,a)=>s.element=r.ops[a]?.element),this.scan.solids.forEach((s,a)=>s.element=r.solids[a]?.element??s.element),this.enter(),!1):(await this.pictures.load(xi(r.ops),i,this.late),this.dead?!1:t()?null:(this.build(r),this.enter(),!0))}read(){return this.acts.rested(()=>this.pages.read(this.scroller,this.pictures))}shows(e){return this.scan.ops.some(t=>t.alpha>.02&&t.element&&e.contains(t.element))}hold(){const{left:e,width:t}=this.scan;yi.at={left:e,width:t,view:this.scroller.width}}enter(){const{acts:e}=this;e.all.length&&(e.clear(e.all.filter(t=>t.leaving||t.fresh&&(!t.rest||!this.shows(t.element)))),e.play(e.all.filter(t=>t.fresh),!0),this.act())}set(e){this.acts.rested(()=>{},e),this.acts.play(e.filter(t=>t.rest),!1),this.act()}act(){const{acts:e,scan:t}=this;for(const u of this.prints)this.root.remove(u),u.geometry.dispose(),u.material.dispose();this.prints=[];const i=t.width/2,{shift:r}=t.parts[0],s=(u,c)=>!!c&&u.element.contains(c),a=({rest:u})=>({x:u.l-t.left,y:u.top+r,w:u.r-u.l,h:u.b-u.top}),o=e.playing.filter(u=>e.playing.some(c=>{if(c===u||!c.element.contains(u.element))return!1;const d=a(u);return t.ops.some(f=>(f.kind==="fill"||f.kind==="image")&&!f.mover&&s(c,f.element)&&!s(u,f.element)&&f.x<=d.x+1&&f.y<=d.y+1&&f.x+f.w>=d.x+d.w-1&&f.y+f.h>=d.y+d.h-1)}));o.length&&e.clear(o);const{playing:l}=e,h=u=>{for(let c=l.length-1;c>=0;c--)if(s(l[c],u))return c;return-1};for(const u of this.standing)Sv(u,c=>l.length?h(c.element):-1);this.strips.assign(h);for(const[u,c]of l.entries()){const d=a(c);let[f,g,v,p]=[d.x,d.y,d.x+d.w,d.y+d.h];for(const m of t.ops)m.mover||m.kind==="shadow"||h(m.element)!==u||([f,g]=[Math.min(f,Math.max(m.x-2,d.x-xs)),Math.min(g,Math.max(m.y-2,d.y-xs))],[v,p]=[Math.max(v,Math.min(m.x+m.w+2,d.x+d.w+xs)),Math.max(p,Math.min(m.y+m.h+2,d.y+d.h+xs))]);c.room={x:f-i,y:g,w:v-f,h:p-g}}for(const u of this.tiles){const c=l.filter(({room:v})=>v.y<u.to&&v.y+v.h>u.from);if(u.clean?.dispose(),u.clean=null,u.uniforms.uCleaned.value=c.length?1:0,u.uniforms.uClean.value=null,!c.length)continue;const d=u.doc.createElement("canvas"),f=u.ops.filter(v=>h(v.element)<0),g=!f.some(v=>!(v.kind==="fill"&&v.w>t.width*.9)&&c.some(({room:p})=>Ni(v,{...p,x:p.x+i})));ls(d,u,g?.5:this.fine(u),f,u.background,this.pictures),u.uniforms.uClean.value=u.clean=this.texture(d,!1);for(const v of c){const{x:p,y:m,w:y,h:E}=v.room,[_,b]=[Math.max(m,u.from),Math.min(m+E,u.to)],M=t.solids.reduce((T,L)=>L.top>(T?.top??0)&&!s(v,L.element)&&h(L.element)<0&&p+i>=L.x-2&&m>=L.y-2&&p+i+y<=L.x+L.w+2&&m+E<=L.y+L.h+2?L:T,null),S=new mn({glslVersion:Oi,vertexShader:Uv,fragmentShader:Dv,side:2,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{...u.uniforms,uActOf:{value:l.indexOf(v)},uStand:{value:new rt(M?.top??0,M?.cy??0,M?.delay??0,M?M.link:-1)}}}),x=new Dt(pc(p,p+y,_,b),S);x.frustumCulled=!1,x.renderOrder=(M?3.2:.6)+l.indexOf(v)*.002,this.prints.push(x)}}this.prints.length&&this.root.add(...this.prints)}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},r)=>{const s=t[r]?.mover;if(!s)return;const{window:a,ref:o,rest:l,size:h,alone:u}=s.ride;i.element=s.element,Object.assign(i.ride,{window:a,ref:o,rest:l,size:h,alone:u})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=ha(t,e),{box:r}=e,[s,a]=[Math.max(i.x,r.x),Math.max(i.y,r.y)],[o,l]=[Math.min(i.x+i.w,r.x+r.w)-s,Math.min(i.y+i.h,r.y+r.h)-a];return o>4&&l>4?[{...t,x:s,y:a,w:o,h:l,top:Math.round(Dl(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}carryOn=()=>{};late=e=>{this.strips.late(e),this.scan?.ops.some(t=>t.kind==="image"&&(t.src===e||t.live===e)&&t.w>this.scan.width*.9)&&this.carryOn();for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)};build(e){const t=this.scan?.width,i={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.standing=[],this.trash=[],this.tiles=[],this.scan=e,this.signature=uc(e),this.frames=Yl(e),this.resize();const{shared:r,pictures:s}=this,a=e.width/2,o=e.width+e.gutter*2;t&&t<e.width&&this.open>.9&&!this.reduced&&(this.widened={from:t,at:performance.now()});const l={...r,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},h=[],u=this.path.near,c=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*u),c/o),this.strips.density=this.density;const d=dx(e),f=({from:P,to:I},z,k)=>z+k/2>=P&&z+k/2<I,g=d.map(P=>{const I=[...e.solids,...e.cuts.map(z=>z.op)].filter(z=>f(P,z.y,z.h)&&z.h<Za);return{top:Math.min(P.from,...I.map(z=>z.y-3)),end:Math.max(P.to,...I.map(z=>z.y+z.h+3))}}),v=(P,I)=>d.some((z,k)=>f(z,P,I)&&P>=g[k].top&&P+I<=g[k].end);e.solids=e.solids.filter(P=>v(P.y,P.h));const p=new Set(e.solids);e.cuts=e.cuts.filter(P=>v(P.op.y,P.op.h)&&(!P.on||p.has(P.on)));const m=new Uh,y=new Map(i.tiles.map(P=>[P.key,P])),E=new Set(e.cuts.filter(P=>P.op.kind==="text").map(P=>P.op)),_=this.strips.pick(e),b=new Map;for(const{op:P,on:I,lift:z,cy:k,delay:re,link:j}of e.cuts)_.has(P)&&b.set(P,{...P,r:0,lift:z,base:I?.top??0,top:(I?.top??0)+z,cy:k,delay:re,link:j,kind:"image",on:I,element:document.body});e.cuts=e.cuts.filter(P=>!b.has(P.op));for(const[P,{bare:I}]of _)(I||b.has(P))&&E.add(P);for(const[P,{from:I,to:z,background:k,doc:re}]of d.entries()){const{top:j,end:ee}=g[P],se={x:0,y:j-dc,w:e.width,h:ee-j+dc*2},Ce=e.ops.filter(B=>Ni(B,se)&&!E.has(B)),ye=e.cuts.filter(B=>B.op.y+B.op.h/2>=I&&B.op.y+B.op.h/2<z),Ge=ux(k,e),Be=Ge[0]*.3+Ge[1]*.59+Ge[2]*.11>.5,We={...l,uMap:{value:null},uCuts:{value:null},uGround:{value:new it().setRGB(...Ge)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uClean:{value:null},uCleaned:{value:0},uDark:{value:Be?.26:.5},uTile:{value:new J(se.w,se.y,se.h)}},A=ye.length?Ih(ye,Math.min(2e3,c/this.density)):null,N=`${I} ${z} ${se.y} ${se.h} ${e.width} ${this.density} ${k} ${Ka(Ce)} ${ye.length}`,O={...se,from:I,to:z,background:k,doc:re,ops:Ce,key:N,packed:A,uniforms:We,meshes:[],map:null,cuts:null,was:null,stale:!1,clean:null},q=y.get(N);if(q&&!q.stale)[O.map,O.cuts]=[q.map,q.cuts],[q.map,q.cuts]=[null,null],this.dress(O);else if(!this.reduced&&this.open>.9&&!this.acts.all.length&&!Ce.some(B=>B.mover)){const B=i.tiles.find(K=>K.map&&!K.was&&K.from===I&&K.to===z&&K.w===se.w&&K.y===se.y&&K.h===se.h&&!K.ops.some(ae=>ae.mover));B&&([O.was,B.map]=[B.map,null],We.uWas.value=O.was,We.uMix.value=0)}const ne=(B,K,ae,ge,le,he={})=>{const pe=this.mesh(B,K,ae,ge,le,he);return h.push(pe),pe};ne(nr(a+e.gutter,I,z),Wa,Xa,We,0);const $=new Nh;for(const B of e.solids)B.y+B.h/2>=I&&B.y+B.h/2<z&&Dh($,m,B,a,B.link);if($.position.length){const B=$.geometry();this.standing.push(B),O.meshes.push(ne(B,ds,ps,We,3)),O.meshes.push(ne(B,ds,ps,{...We,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilZPass:7682}))}if(A){const B=Oh(A,a,K=>K.on&&K.on.link>=0?K.on.link:K.link);this.standing.push(B),O.meshes.push(ne(B,Bh,zh,We,4,{transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}))}for(const B of O.meshes)B.visible=!!O.map;this.tiles.push(O)}const[M,S]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],x=P=>({...l,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new J(1,0,1)},uGround:{value:new it().setRGB(...P)}}),T=[x(M),x(S)];h.push(this.mesh(nr(a+e.gutter,-3200,0),Wa,Xa,T[0],0)),h.push(this.mesh(nr(a+e.gutter,e.height,e.height+3200),Wa,Xa,T[1],0));const L=P=>new J(...P[0]*.3+P[1]*.59+P[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const P=e.sections.map(I=>I.y).slice(0,fs);for(;P.length<fs;)P.push(-9999);h.push(this.mesh(nr(Pv,-40,e.height+40),Lv,Nv,{...l,uDot:{value:L(e.ground)},uTrack:{value:this.track},uStops:{value:P},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const U=[];this.carryOn=()=>[this.edgeColor(e,0),this.edgeColor(e,e.height-1)].forEach((P,I)=>{T[I].uGround.value.setRGB(...P),U[I]&&(U[I].value=L(P))});const D=this.view.width<768;if(this.settings.stars!==!1){const P=(k,re,j,ee,se,Ce={value:L(ee)})=>{U.push(Ce);const ye={value:e.width/Math.round(e.width/j)};h.push(this.mesh(nr(a,k,re),Iv,Ov,{...l,uPitch:ye,uDot:Ce,...se},.5,{transparent:!0,depthWrite:!1}))},I=Math.max(1,1.2/u);P(-3200,-4,(D?6.5:9)*I,M,{uTop:this.above,uEnd:{value:-4}});const z=e.height+6;P(z,e.height+3200,(D?5:6.5)*I,S,{uTop:this.below,uEnd:{value:z},uSince:this.arrived}),this.horizon()}h.push(...this.strips.build(e,l,Ka,_,b)),this.labels=Vv(m,e,D,this.settings.shapes),this.things.set(yv(m));const F=m.geometry();this.standing.push(F),h.push(this.mesh(F,Hh,Gh,l,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...h),this.renderer.compile(this.scene,this.camera),this.root.remove(...i.objects),this.prints=this.prints.filter(P=>(P.geometry.dispose(),P.material.dispose(),!1));for(const P of i.trash)P.dispose();for(const P of i.tiles)this.strip(P),this.fade(P);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,r,s,a={},o=!1){const l=new mn({glslVersion:Oi,vertexShader:t,fragmentShader:i,uniforms:r,side:2,...a});this.trash.push(l,e);const h=o?new zo(e,l):new Dt(e,l);return h.frustumCulled=!1,h.renderOrder=s,h}edgeColor(e,t){const i=document.createElement("canvas"),r=t>0?e.width/24:Math.min(24,e.width/24),s=t>0?Math.max(0,t+1-r*1.5):0;if(ls(i,{x:0,y:s,w:e.width,h:r},1/r,e.ops.filter(c=>(c.kind==="fill"||c.kind==="image"&&c.alpha>.5)&&!c.mover&&c.w>e.width*.9&&c.y<=s+1&&c.y+c.h>=s+r-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:a}=i.getContext("2d").getImageData(0,0,i.width,1),o=c=>a.reduce((d,f,g)=>g%4===c?d+f:d,0)/i.width/255,l=[o(0),o(1),o(2)],h=Math.max(...l),u=h>.12&&h<.62&&e.ops.some(c=>c.kind==="image"&&c.w>e.width*.9&&c.y<=s+1&&c.y+c.h>=s+r-1)?.2:1;return l.map(c=>c*u)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.clean?.dispose(),e.clean=e.uniforms.uClean.value=null,e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t,i=!1){const{path:r,middle:s,tiles:a}=this,[o,l]=[s+r.top,s+r.bottom],h=v=>Math.max(0,o-v.to,v.from-l),u=performance.now(),c=a.filter(v=>(!v.map||v.stale)&&h(v)<=t).sort((v,p)=>h(v)-h(p));for(const v of c)if(this.paint(v),this.painted=performance.now(),this.painted-u>e)break;const d=a.filter(v=>v.map),f=(this.view.width<768?26e6:72e6)/(this.density*this.density);let g=d.reduce((v,p)=>v+p.w*p.h,0);if(i&&!c.length){const v=a.filter(p=>!p.map||p.stale).sort((p,m)=>h(p)-h(m))[0];v&&g+v.w*v.h<f*.9&&(this.paint(v),this.painted=performance.now())}if(!(g<=f))for(const v of d.sort((p,m)=>h(m)-h(p))){if(g<=f||h(v)<300)break;g-=v.w*v.h,this.strip(v),this.dress(v)}}fine=e=>Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h);paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=this.fine(e),r=e.doc.createElement("canvas");if(ls(r,e,i,e.ops,e.background,t),e.map=this.texture(r,!1),e.packed){const s=e.doc.createElement("canvas");Rh(s,e.packed,i,t),e.cuts=this.texture(s,!0)}this.dress(e)}texture(e,t){const i=new Go(e);return i.generateMipmaps=!0,i.minFilter=1008,i.magFilter=1006,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=Fh(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new Rv(e,t);const{path:i,camera:r,shared:s}=this;this.widen(performance.now()),r.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,r.aspect=e.width/e.height,r.near=i.distance*.08,r.far=i.distance*6,r.position.set(0,0,i.distance),r.updateProjectionMatrix(),s.uClear.value=e.width>=1024?212/e.width*s.uScreen.value.x:0,s.uPath.value=i.table,s.uStart.value=i.start,s.uStep.value=i.step,s.uRange.value.set(i.top,i.bottom)}widen(e){const{path:t,view:i,scan:r,shared:s,widened:a}=this,o=Math.min(1,(e-a.at)/rx),l=1-(1-o)**3,h=a.from+(r.width-a.from)*l,u=o<1?h:r.width;s.uWide.value!==u/2&&(s.uWide.value=u/2,t.fit(i,Fh(i,u+r.gutter*2)),s.uPath.value=t.table,s.uStart.value=t.start,s.uStep.value=t.step,s.uRange.value.set(t.top,t.bottom),this.horizon())}frames=[];painted=0;moved=-1e4;drawn=0;out=()=>{};start(){const e=new Promise(t=>this.out=t);return this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick)),e}keepClear(e){this.things.keepClear(e)}close(){this.out(),this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:r}=this.path,s=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,s-r-12)-this.view.height/2-i)/(1-this.given/this.most)}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[r,s]=[t+this.scan.width/2,i+this.middle],a=this.scan.ops.find(({mover:o})=>o?.ride&&r>=o.box.x&&r<=o.box.x+o.box.w&&s>=o.box.y&&s<=o.box.y+o.box.h)?.mover.ride.window;return a&&a.scrollWidth>a.clientWidth+8&&/auto|scroll/.test(getComputedStyle(a).overflowX)?a:null}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e){const{left:t,top:i,right:r,bottom:s}=e.getBoundingClientRect();if(this.scan.ops.some(l=>l.mover?.slides&&e.contains(l.mover.element)))return!1;const a=this.scroller.top+this.scan.parts[0].shift,o=({x:l,y:h,w:u,h:c})=>l+u>t-this.scan.left&&l<r-this.scan.left&&h+c>i+a&&h<s+a;return!this.scan.cuts.some(l=>o(l.op))&&![...this.scan.solids,...this.riders()].some(l=>o(l)&&!(l.w>r-t&&l.h>s-i))}pick(e){if(this.open<.9)return Ya;const{scan:t,path:i}=this,r=t.width/2,s=h=>{const{x:u,s:c}=i.unproject(e.x,e.y,h);return{x:u+r,y:c+this.middle}},a=s(0),o=[...t.solids,...this.riders()].filter(h=>Math.abs(h.y+h.h/2-a.y)<h.h/2+60),l=[...new Set(o.map(h=>h.top))].sort((h,u)=>u-h);for(const h of l){const u=s(h),c=o.find(f=>f.top===h&&u.x>=f.x&&u.x<=f.x+f.w&&u.y>=f.y&&u.y<=f.y+f.h);if(!c)continue;const d=this.linkAt(u);return{link:d>=0?d:c.link,solid:c.link>=0?c:null}}return{link:this.linkAt(a),solid:null}}linkAt(e){let t=-1,i=1/0;if(this.scan.links.forEach((s,a)=>{const o=aa(s);o.w*o.h<i&&o.w>0&&e.x>=o.x&&e.x<=o.x+o.w&&e.y>=o.y&&e.y<=o.y+o.h&&([t,i]=[a,o.w*o.h])}),t>=0)return t;let r=nx;return this.scan.links.forEach((s,a)=>{const o=aa(s);if(o.w<=0||o.h>32||o.w>200)return;const l=Math.hypot(Math.max(o.x-e.x,0,e.x-o.x-o.w),Math.max(o.y-e.y,0,e.y-o.y-o.h));l<r&&([t,r]=[a,l])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+(this.path.lead-this.given*e)*this.open,e}get given(){return Math.min(this.path.lead,this.most*.5)}above={value:-1};below={value:1};horizon(){const{path:e,view:t,scan:i,given:r}=this;this.above.value=Math.min(-44,e.top+t.height/2+e.lead),this.below.value=Math.max(i.height+46,this.most+t.height/2+e.lead-r+e.bottom)}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now();this.acts.follow(e),this.acts.found.length&&this.onAct("new"),this.widen(t);const i=Math.min(50,e-this.last);this.last=e;const r=this.reduced?1:this.wanted?i/Jv:-i/ex;this.drawn<ja&&++this.drawn===ja?this.out():this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+(this.drawn<ja?0:r))),this.open=this.wanted?ox(this.progress):ax(this.progress);const s=this.position(),a=this.reduced?1:1-Math.exp(-i/tx);this.scroll+=(s-this.scroll)*a,Math.abs(s-this.scroll)<.05&&(this.scroll=s);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/ix));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},h=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*h,this.lean.y+=(l.y-this.lean.y)*h,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const u=e-this.moved<140,c=hx(this.scan),d=this.progress===1&&!c&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:5,this.progress<1||c?0:this.view.height*(u?.6:1.4),d),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=u?Ya:this.pick(this.pointer)),this.hover(i);for(const m of this.tiles)m.was&&(m.uniforms.uMix.value=Math.min(1,m.uniforms.uMix.value+i/sx),m.uniforms.uMix.value===1&&this.fade(m));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:f}=this;f.uOpen.value=this.open,this.reduced||(f.uTime.value=(e-this.started)/1e3),this.open>.45&&(f.uSince.value=this.reduced?99:f.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const g=f.uTouch.value,v=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;v&&g.set(v.x,v.s+this.middle,g.z),g.z+=((v?1:0)-g.z)*h,f.uDone.value=this.done*this.scan.height,f.uScroll.value=this.middle,this.acts.playing.length&&this.acts.show(e,this.scan.left+this.scan.width/2,this.scan.parts[0].shift)&&this.onAct("done"),this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,acting:this.acts.playing.length>0&&this.acts.large,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const p=performance.now()-t;this.cost.frames++,this.cost.total+=p,this.cost.worst=Math.max(this.cost.worst,p),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Ba;t>=0&&i&&!this.hovers.some(r=>r.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const r of this.hovers){const s=r.id===t?1:0;if(this.reduced)r.amount=s;else for(let a=e/1e3;a>0;a-=.008){const o=Math.min(.008,a);r.speed+=((s-r.amount)*$a*$a-2*$a*r.speed)*o,r.amount+=r.speed*o}}this.hovers=this.hovers.filter(r=>r.id===t||r.amount>.004),this.shared.uHover.value.forEach((r,s)=>r.set(this.hovers[s]?.id??-7,this.hovers[s]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,r=document.createElement("canvas");return ls(r,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,xi(t.ops).filter(s=>!s.mover),t.background,i),r.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const hx=n=>n.ops.some(e=>e.mover&&Cl(e.mover)),cx=(n,e)=>n==="mover"&&e?.again?e.at:n==="ride"||n==="live"||n==="pane"||n==="slides"||n==="element"||n==="on"?void 0:n==="turn"&&e?e.map(t=>Math.round(t*100)):e,Ka=n=>JSON.stringify(n.filter(e=>!e.idle),cx),uc=n=>`${n.width} ${n.height} ${n.links.length} ${Ka(n.ops)}`;function ux(n,e){if(n===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=n,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const xs=40,dc=24,Za=1100;function dx(n){const[e,t]=[260,620],i=[...n.solids.map(a=>[a.y-3,a.y+a.h+3]),...n.cuts.map(a=>[a.op.y-3,a.op.y+a.op.h+3])].sort((a,o)=>a[0]-o[0]),r=[];for(const[a,o]of i){const l=r[r.length-1];l&&a<=l[1]?l[1]=Math.max(l[1],o):r.push([a,o])}const s=[];for(const a of n.parts){let o=a.from;for(;o<a.to;){let l=Math.min(a.to,o+t);a.to-l<120&&(l=Math.min(a.to,o+Za));const h=l<a.to&&r.find(([u,c])=>l>u&&l<c);h&&(h[0]>=o+e?l=h[0]:h[1]<=o+Za&&(l=h[1])),l=Math.min(a.to,l),s.push({from:o,to:l,background:a.background,doc:a.doc}),o=l}}return s}const nr=(n,e,t)=>pc(-n,n,e,t);function pc(n,e,t,i){const r=Math.max(1,Math.ceil((i-t)/16)),s=new Float32Array(r*18);for(let o=0;o<r;o++){const l=t+(i-t)*o/r,h=t+(i-t)*(o+1)/r;s.set([n,l,0,n,h,0,e,h,0,n,l,0,e,h,0,e,l,0],o*18)}const a=new Nt;return a.setAttribute("position",new pt(s,3)),a}const px=`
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
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${o0}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,fc=n=>n.kind==="text"?n.text:n.kind==="image"?n.src:n.kind,mc=420,fx=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Ln=new Q0;let _s=null;const mx=()=>{const{style:n}=document.documentElement,e=["scrollbar-width","scrollbar-gutter"].map(i=>[i,n.getPropertyValue(i),n.getPropertyPriority(i)]),{overflowY:t}=getComputedStyle(document.documentElement);return window.innerWidth===document.documentElement.clientWidth&&document.documentElement.getBoundingClientRect().width>=window.innerWidth-.5?()=>{}:(t!=="hidden"&&n.setProperty("scrollbar-width","none","important"),n.setProperty("scrollbar-gutter","auto","important"),()=>{for(const[i,r,s]of e)r?n.setProperty(i,r,s):n.removeProperty(i);n.length||document.documentElement.removeAttribute("style")})},gx=()=>{let n=document.querySelector("[data-curved-3d-pages]");return n||(n=document.createElement("div"),n.dataset.curved3dPages="",n.setAttribute("data-curved-3d-ignore",""),n.inert=!0,document.body.append(n)),n},ys=n=>(_s?.of!==n&&(_s={of:n,is:new O0(n,gx())}),_s.is);async function vx(n){const e=ys(n);await e.open();const t=e.read(new ba(document,n),Ln);t&&await Ln.load(xi(t.ops),8e3,()=>{})}class xx{constructor(e){this.settings=e,this.unbar=mx();const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new ba(document,e);const i=this.host.attachShadow({mode:"open"}),r=new CSSStyleSheet;r.replaceSync(px),i.adoptedStyleSheets=[r],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const s=o=>i.querySelector(o);this.root=s(".root"),this.track=s(".track"),this.length=s(".length"),this.list=s("ul"),this.back=s(".back"),this.back.querySelector("span").textContent=t.back,s("nav").setAttribute("aria-label",t.sections),s(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this}),this.acts=new Og(this.host,()=>this.scroller.top,this.reduced),this.stage=new lx(this.canvas,e,this.scroller,ys(e),Ln,this.reduced,this.acts),this.overlay=new Gg(s(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new fv(s(".twins"),Ln,this.reduced),this.fronts=new k0(this.host),this.hovers=new z0(()=>{this.pressed=performance.now(),this.again(!1,!0),this.waits.push(window.setTimeout(()=>this.again(!1,!0),320))}),this.panes=new h0(i,this.back.parentElement,this.reduced),document.body.append(this.host);const a=kt(document.body);a!==1&&this.host.style.setProperty("zoom",String(1/a))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;acts;overlay;panes;fronts;hovers;twins;scroller;abort=new AbortController;observers=[];reduced=fx();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};unbar;closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:r}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted||(this.ready=!0,this.arrange(),i.scrollTop=r.top,e.onFrame=s=>{t.draw(s),this.twins.draw(s),this.panes.draw(s,e.frames),this.root.dataset.phase==="open"&&this.hovers.over(e.scan.links[s.hit.link]?.element??null),this.root.toggleAttribute("data-hot",s.hit.link>=0||!!this.over&&!!this.panes.at(this.over))},t.onActive=s=>{this.list.querySelectorAll("button").forEach((a,o)=>o===s?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))},e.onAct=s=>s==="done"?this.finish():this.begin(),e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),await e.start(),this.abort.signal.aborted||this.root.dataset.phase!=="loading")?!1:(this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.sweeps=1,this.sweep(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}sweeping=!1;sweeps=0;sweep=async()=>{const{scroller:e,track:t}=this;if(this.sweeping||this.waking||this.sweeps<1)return;const i=window.innerHeight*.85;if(e.most<40)return;this.sweeps--,this.sweeping=!0,Gr(1500);let r=e.top,s=!1;const a=performance.now(),o=()=>new Promise(l=>requestAnimationFrame(l));await o(),await o(),e.top<r-i/3&&(r=e.top);for(let l=r>i/2?0:i,h=0;h<15;l+=i,h++){const u=e.most;if(e.to(Math.min(l,u)),this.put=e.top,this.walked=performance.now(),await o(),await o(),sh(e),this.abort.signal.aborted)return;if(Math.abs(e.top-this.put)>i/3&&([r,s]=[e.top,!0]),l>=u||performance.now()-a>1200||this.went>a)break}!s&&this.root.dataset.phase==="open"&&(r=Math.min(t.scrollTop,e.most)),e.to(r),this.put=e.top,this.walked=performance.now(),await o(),this.sweeping=!1,s&&(this.jump=r,this.land())};woken=0;walked=-1e4;wake=async()=>{const{scroller:e}=this,t=performance.now();if(this.sweeping||t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,r=e.top,s=Math.min(e.most,i*14);if(s<40)return;Gr(2e3);const a=h=>{e.to(h),this.put=e.top,this.walked=performance.now()};this.waking=!0,r>i/2&&!this.gone&&(a(0),await new Promise(h=>setTimeout(h,400)));const o=h=>h.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(h=>{const{top:u,bottom:c,width:d,height:f}=h.getBoundingClientRect();return c>0&&u<window.innerHeight&&d>80&&f>60&&o(h)>3&&o(h)<200});for(const h of[!1,!0]){if(h&&l.filter(c=>!c.isConnected||o(c)<2).length<2)break;this.waking=!h;let u=h?i:Math.max(i,this.gone);for(;u<s+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.moved>t||this.pressed>t||performance.now()-t>(h?9e3:1500));u+=i)if(a(Math.min(u,s)),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),sh(e),!!h){if(await new Promise(c=>setTimeout(c,320)),this.moved>t||this.pressed>t)break;this.stage.glance(),this.again(!1,!0)}h||(this.gone=u<s+i?u:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),a(this.moved>t?Math.min(this.track.scrollTop,e.most):r);for(const h of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0)},h))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),this.panes.dispose(),this.fronts.dispose(),this.hovers.dispose(),this.stage.dispose(),this.acts.dispose(),yi.at=null,this.host.remove(),this.unbar(),_s?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(s=>s.name);[...t.querySelectorAll(".name")].map(s=>s.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((s,a)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=s,o.querySelector("button").addEventListener("click",()=>this.goTo(a)),a===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const r=[t,this.back].map(s=>s.getBoundingClientRect()).filter(s=>s.width);e.keepClear(r.map(s=>({x0:s.left,y0:s.top,x1:s.right,y1:s.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(s=>s.getBoundingClientRect()).filter(s=>s.width).map(s=>({x:s.x+s.width/2,y:s.y+s.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;again=(e=!1,t=!1,i=0)=>{if(!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const r=performance.now(),s=r+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-r):e?140:350*2**this.busy));this.timer&&this.due<=s&&!e||(clearTimeout(this.timer),this.due=s,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&(this.coming||this.acts.busy)&&this.kept<50)return this.kept++,this.again(e,t,90);if(this.kept=0,this.sweeping||this.waking&&this.stage.scan?.scene)return this.again(e,t,40);if(!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const a=performance.now()-this.moved,o=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<mc;if(o()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,mc-a),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const l=this.scroller.root;this.scroller.renew(this.settings.scroller)&&(this.grown?.unobserve(l),this.grown?.observe(this.scroller.root));const h=performance.now(),u=this.stage.refresh(e,o);this.watch?.takeRecords();const c=await u;if(c===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-h,this.busy=c&&!e&&!t?Math.min(5,this.busy+1):0,c&&this.arrange(),this.land(),c&&performance.now()-this.went<5e3&&this.sweep()},s-r))};begin(){const{acts:e,stage:t}=this;if(this.sweeping)return;if(this.waking||this.root.dataset.phase!=="open")return e.clear(e.found);const i=e.found.filter(r=>t.shows(r.element));i.length&&t.set(i),e.found.length&&!e.leaves&&this.arrive()}coming=!1;async arrive(){if(this.coming)return;this.coming=!0,clearTimeout(this.timer),this.timer=0,this.changed=!1;const e=this.stage.refresh();this.watch?.takeRecords();const t=await e;this.lastRead=performance.now(),this.coming=!1,t&&this.arrange(),this.land(),performance.now()-this.went<5e3&&this.sweep()}finish(){if(this.acts.all.some(e=>e.leaving))return void this.arrive();this.acts.clear(),this.stage.act(),this.again(!1,!0)}jump=-1;land(){this.jump<0||(this.track.scrollTo({top:this.jump,behavior:"instant"}),this.jump=-1)}went=-1e4;moveOn(){if(this.address===location.href)return;const[e,t]=[new URL(this.address),location];this.address=location.href,!(e.pathname===t.pathname&&e.search===t.search)&&(this.went=performance.now(),this.busy=0,this.stage.hold(),this.acts.wake(3e3),this.overlay.leave(),this.sweeps=3,this.rewake())}settle(e){if(Ll(e)||this.stage.carries(e))return!1;const t=Ag(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"}answer(e=!1){Gr(1500),this.acts.wake(),this.pressed=performance.now(),this.waking=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),e||this.again(!1,!0);const{scan:t}=this.stage,i=new Set(t.ops.map(fc));this.waits.push(window.setTimeout(()=>{const r=this.scroller.top+this.stage.scan.parts[0].shift;(this.stage.scan===t?[]:this.stage.scan.ops.filter(s=>!s.mover&&!i.has(fc(s))&&(s.y>r+window.innerHeight||s.y+s.h<r))).length>3&&this.rewake()},1100));for(const r of e?[900,1600]:[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),r))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&Cl(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&Nl(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}kept=0;held=0;watch;grown;listen(){const{root:e,stage:t,overlay:i,track:r,scroller:s}=this,{signal:a}=this.abort;r.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,Gr(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),(this.changed||document.getAnimations().some(M=>M.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:a,passive:!0}),window.addEventListener("scroll",M=>{if(M.target!==(s.inner?s.root:document)||this.fronts.open||this.sweeping||Math.abs(s.top-this.put)<1||performance.now()-this.walked<500)return;this.put=-1;const S=performance.now(),x=Math.abs(s.top-Math.min(r.scrollTop,s.most));if(!(x<=1||S-this.hands<300)){if(this.moveOn(),S-this.went<1200){if(this.acts.leaves)return r.scrollTo({top:s.top,behavior:"instant"});this.jump=s.top,this.waits.push(window.setTimeout(()=>this.land(),1500));return}x>140&&(this.gliding=S+900),r.scrollTo({top:s.top,behavior:S<this.gliding&&!this.reduced?"smooth":"instant"})}},{signal:a,capture:!0,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const M of["wheel","touchmove"])e.addEventListener(M,o,{signal:a,passive:!0});const l=M=>({x:M.clientX,y:M.clientY});let h=null,u=0;const c=(M,S)=>{const x=h??t.scrolls(S);x&&(h||x.style.setProperty("scroll-snap-type","none"),h=x,x.scrollBy({left:M,behavior:"instant"}),clearTimeout(u),u=window.setTimeout(()=>{h=null,x.style.removeProperty("scroll-snap-type")},180))};e.addEventListener("wheel",M=>{Math.abs(M.deltaX)>Math.abs(M.deltaY)*1.2&&c(M.deltaX,l(M))},{signal:a,passive:!0});let d=null;e.addEventListener("touchstart",({touches:[M]})=>d={x:M.clientX,y:M.clientY,sideways:!1},{signal:a,passive:!0}),e.addEventListener("touchmove",({touches:[M]})=>{if(!d)return;const[S,x]=[M.clientX-d.x,M.clientY-d.y];!d.sideways&&Math.abs(S)<Math.max(8,Math.abs(x)*1.5)||(c(-S,{x:d.x,y:d.y}),d={x:M.clientX,y:M.clientY,sideways:!0})},{signal:a,passive:!0}),r.addEventListener("pointerdown",o,{signal:a});let f=0,g=0;window.addEventListener("keydown",()=>this.fronts.expect(),{signal:a,capture:!0}),window.addEventListener("keydown",M=>{const S=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(M.key)&&(M.key!==" "||S)||(o(),M.ctrlKey||M.metaKey||M.altKey||M.defaultPrevented))return;M.preventDefault();const x=r.scrollHeight-r.clientHeight,T=r.clientHeight*.875,L=M.timeStamp-g<400?f:r.scrollTop,U={ArrowUp:-40,ArrowDown:40,PageUp:-T,PageDown:T," ":M.shiftKey?-T:T,Home:-x,End:x}[M.key];f=Math.max(0,Math.min(x,L+(M.key==="Home"||M.key==="End"?U*2:U))),g=M.timeStamp,r.scrollTo({top:f,behavior:this.reduced?"instant":"smooth"})},{signal:a,capture:!0});const v=M=>M.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",M=>{if(M.pointerType!=="mouse")return;this.stirred=performance.now();const S=l(M),x=i.noteAt(S);this.over=v(M)?null:S,t.setPointer(v(M)||x?null:S),x?t.point(x.link):v(M)&&t.point(-1)},{signal:a}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:a});for(const M of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(M,S=>S.stopPropagation(),{signal:a,passive:!0});for(const M of["click","auxclick"])e.addEventListener(M,S=>{if(v(S)||M==="auxclick"&&S.button!==1)return;const x=l(S),T=M==="click"&&this.panes.at(x);if(T)return this.panes.bring(T);this.press(i.noteAt(x)?.link??t.pick(x).link,S)},{signal:a});document.addEventListener("click",()=>this.acts.wake(),{signal:a,capture:!0}),document.addEventListener("focusin",M=>{if(this.host.contains(M.target))return;t.setPointer(null);const S=t.scan.links.findIndex(T=>T.element===M.target);t.point(S);const x=t.scan.links[S]&&aa(t.scan.links[S]);x?.w&&r.scrollTo({top:x.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:a});const p=M=>{M.key!=="Escape"||M.defaultPrevented||this.fronts.open||(this.panes.inFront?this.panes.release():this.close())};this.host.addEventListener("keydown",p,{signal:a}),window.addEventListener("keydown",M=>M.target!==this.host&&p(M),{signal:a});const m=new ResizeObserver(()=>{const M=`${e.clientWidth} ${e.clientHeight} ${s.height}`;if(M===y)return;const S=!y;y=M;const x=`${e.clientWidth} ${e.clientHeight}`;!S&&x!==E&&this.panes.dispose(),E=x,ys(this.settings).resize(),S||this.again(!0)});let y="",E="";m.observe(e),m.observe(document.body),s.inner?m.observe(s.root):m.observe(document.documentElement),this.grown=m;const _=new MutationObserver(M=>{if(this.moveOn(),this.root.dataset.phase==="open"&&!this.waking)for(const x of M)this.host.contains(x.target)||this.fronts.own(x)||(x.addedNodes.length?this.acts.enter(x.addedNodes):x.attributeName==="style"&&!this.follows.has(x.target)&&this.acts.note(x.target));const S=M.filter(x=>this.panes.own(x)||this.fronts.own(x)?!1:x.attributeName!=="style"||x.target===document.documentElement?!0:this.host.contains(x.target)||Xg(x.target)||Wi.has(x.target)?!1:Vr(x.target)?!0:this.follows.has(x.target)?!1:(og(x.target)&&this.again(!1,!0),!lg(x.target))).filter(x=>{const T=x.target.nodeType===1?x.target:x.target.parentElement;return!T||this.host.contains(T)||T===document.documentElement||T===document.body?!0:!this.settle(x.type==="childList"?T.firstElementChild??T:T)});S.some(x=>!this.host.contains(x.target)&&!x.target.closest?.("[data-curved-3d-ignore]"))&&this.again(!1,performance.now()-this.went<1200&&S.some(x=>x.type==="childList"))});this.watch=_,_.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),_.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const b=window.setInterval(()=>{hg()&&this.again(!1,!0);for(const M of document.getAnimations()){const{effect:S}=M,{target:x,pseudoElement:T}=S??{};Vi(M)&&x&&!T&&!this.host.contains(x)&&S.getComputedTiming().iterations!==1/0&&this.settle(x)}},300);for(const M of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])document.body.addEventListener(M,S=>{this.host.contains(S.target)||Vr(S.target)||(this.acts.wake(200),!(S instanceof TransitionEvent&&this.follows.has(S.target)&&/transform|translate|scale|opacity/.test(S.propertyName))&&(S instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(S.propertyName)||this.again(!1,!0)))},{signal:a,passive:!0});document.body.addEventListener("scroll",M=>{const S=M.target;S.nodeType===1&&S!==s.root&&!this.host.contains(S)&&gg(S)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.body.addEventListener("transitionrun",M=>{const S=M.target;M.propertyName==="opacity"&&!this.host.contains(S)&&vg(S)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.body.addEventListener("load",M=>{const{currentSrc:S}=M.target;S&&Ln.retry(S)},{signal:a,capture:!0}),document.body.addEventListener("playing",M=>{!this.host.contains(M.target)&&!xi(t.scan.ops).some(S=>S.kind==="image"&&S.live===M.target)&&this.again(!1,!0)},{signal:a,capture:!0}),this.observers.push(m,_,{disconnect:()=>clearInterval(b)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:r,field:s}=i;if(s&&r.ownerDocument===document){this.close(),this.closed.then(()=>r.focus());return}const{ctrlKey:a,metaKey:o,shiftKey:l,altKey:h,button:u}=t;if(r.ownerDocument!==document){const d=r.closest("a[href]");if(!d)return r.click(),this.answer();const f=document.createElement("a");return f.href=d.href,f.target=d.target,f.rel=d.rel,document.body.append(f),f.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:a,metaKey:o,shiftKey:l,altKey:h,button:u})),f.remove()}this.tap(r,t);const c=r.closest("a[href]");this.answer(!!c&&c.origin===location.origin&&c.pathname!==location.pathname)}tap(e,{ctrlKey:t,metaKey:i,shiftKey:r,altKey:s,button:a}){this.fronts.expect();const o=e.getBoundingClientRect(),l={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:r,altKey:s,button:a,clientX:o.x+o.width/2,clientY:o.y+o.height/2},h={...l,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...h,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...l,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",h)),e.dispatchEvent(new MouseEvent("mouseup",l)),e.dispatchEvent(new MouseEvent("click",l))}report(){const{stage:e}=this,{scan:t,cost:i}=e,r={};for(const a of t.solids)r[a.kind]=(r[a.kind]??0)+1;const s=ys(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(a=>({name:a.name,at:Math.round(a.y),lines:a.targets.map(o=>[Math.round(o.x),Math.round(o.y)])})),raised:{...r,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...Ln.blocked]},notes:[...new Set(t.remarks),...s.map(a=>`page not opened: ${a}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{xx as View,vx as warm};
